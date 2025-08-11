'use client';

import React, { useEffect, useRef, useState, forwardRef, useImperativeHandle } from 'react';
import { gsap } from 'gsap';
import type { 
  EmotionalState,
  AnimationType,
  InteractionType,
  MorphingConfig 
} from '@/types/animation';
import { AnimatedLetter, AnimatedLetterRef } from './AnimatedLetter';
import { GSAPUtils, ANIMATION_PRESETS } from '@/lib/animations/gsap-config';

export interface MorphingWordProps {
  initialWord: string;
  targetWords?: string[];
  morphingTrigger?: 'hover' | 'click' | 'scroll' | 'timeline' | 'auto';
  morphingConfig?: Partial<MorphingConfig>;
  
  // Word-level properties
  className?: string;
  style?: React.CSSProperties;
  emotionalState?: EmotionalState;
  autoMorph?: boolean;
  morphDelay?: number;
  
  // Character properties
  characterSpacing?: number;
  inheritCharacterPersonalities?: boolean;
  
  // Animation control
  onMorphStart?: (fromWord: string, toWord: string) => void;
  onMorphComplete?: (fromWord: string, toWord: string) => void;
  onMorphProgress?: (progress: number) => void;
  onLetterMorphComplete?: (letterIndex: number, fromChar: string, toChar: string) => void;
  
  // Interaction handlers
  onWordClick?: (word: string) => void;
  onWordHover?: (word: string) => void;
  
  // Accessibility
  ariaLabel?: string;
  reducedMotion?: boolean;
  
  // Performance
  preloadTargets?: boolean;
  
  // Debug
  debug?: boolean;
}

export interface MorphingWordRef {
  morphToWord: (targetWord: string, options?: MorphingAnimationOptions) => Promise<void>;
  morphToNext: () => Promise<void>;
  morphToPrevious: () => Promise<void>;
  pauseMorphing: () => void;
  resumeMorphing: () => void;
  setEmotionalState: (emotion: EmotionalState) => void;
  getCurrentWord: () => string;
  getTargetWords: () => string[];
  addTargetWord: (word: string) => void;
  removeTargetWord: (word: string) => void;
  resetToInitial: () => Promise<void>;
  cleanup: () => void;
}

interface MorphingAnimationOptions {
  duration?: number;
  ease?: string;
  stagger?: number;
  intermediateSteps?: number;
  preserveSpacing?: boolean;
  animationType?: 'fade' | 'scale' | 'rotate' | 'slide' | 'dissolve';
}

interface LetterMorphPlan {
  index: number;
  fromChar: string;
  toChar: string;
  action: 'keep' | 'change' | 'add' | 'remove';
  delay: number;
}

export const MorphingWord = forwardRef<MorphingWordRef, MorphingWordProps>(({
  initialWord,
  targetWords = [],
  morphingTrigger = 'auto',
  morphingConfig,
  className = '',
  style = {},
  emotionalState = 'neutral',
  autoMorph = true,
  morphDelay = 3000,
  characterSpacing = 0,
  inheritCharacterPersonalities = true,
  onMorphStart,
  onMorphComplete,
  onMorphProgress,
  onLetterMorphComplete,
  onWordClick,
  onWordHover,
  ariaLabel,
  reducedMotion = false,
  preloadTargets = true,
  debug = false,
}, ref) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const letterRefs = useRef<Map<number, AnimatedLetterRef>>(new Map());
  const morphTimelineRef = useRef<GSAPTimeline | null>(null);
  const autoMorphTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  const [currentWord, setCurrentWord] = useState(initialWord);
  const [targetWordList, setTargetWordList] = useState(targetWords);
  const [currentTargetIndex, setCurrentTargetIndex] = useState(0);
  const [isMorphing, setIsMorphing] = useState(false);
  const [currentEmotion, setCurrentEmotion] = useState<EmotionalState>(emotionalState);

  // Default morphing configuration
  const defaultMorphingConfig: MorphingConfig = {
    initialWord,
    targetWords: targetWordList,
    morphingTrigger,
    transitionDuration: 1.2,
    intermediateSteps: 0,
    ...morphingConfig,
  };

  // Initialize component
  useEffect(() => {
    if (autoMorph && targetWordList.length > 0 && morphingTrigger === 'auto') {
      startAutoMorphing();
    }

    return () => {
      cleanup();
    };
  }, []);

  // Handle target words changes
  useEffect(() => {
    setTargetWordList(targetWords);
    setCurrentTargetIndex(0);
  }, [targetWords]);

  // Handle emotional state changes
  useEffect(() => {
    if (currentEmotion !== emotionalState) {
      setCurrentEmotion(emotionalState);
      updateAllLettersEmotion(emotionalState);
    }
  }, [emotionalState]);

  const startAutoMorphing = () => {
    if (!targetWordList.length || reducedMotion) return;

    autoMorphTimeoutRef.current = setTimeout(async () => {
      if (!isMorphing) {
        await morphToNext();
      }
      startAutoMorphing(); // Schedule next morph
    }, morphDelay);
  };

  const stopAutoMorphing = () => {
    if (autoMorphTimeoutRef.current) {
      clearTimeout(autoMorphTimeoutRef.current);
      autoMorphTimeoutRef.current = null;
    }
  };

  const updateAllLettersEmotion = (emotion: EmotionalState) => {
    letterRefs.current.forEach((letterRef) => {
      letterRef.setEmotionalState(emotion);
    });
  };

  const createMorphPlan = (fromWord: string, toWord: string): LetterMorphPlan[] => {
    const plan: LetterMorphPlan[] = [];
    const maxLength = Math.max(fromWord.length, toWord.length);
    
    for (let i = 0; i < maxLength; i++) {
      const fromChar = fromWord[i] || '';
      const toChar = toWord[i] || '';
      
      let action: LetterMorphPlan['action'] = 'keep';
      
      if (!fromChar && toChar) action = 'add';
      else if (fromChar && !toChar) action = 'remove';
      else if (fromChar !== toChar) action = 'change';
      
      plan.push({
        index: i,
        fromChar,
        toChar,
        action,
        delay: i * (defaultMorphingConfig.transitionDuration / maxLength),
      });
    }
    
    if (debug) {
      console.log('📝 Morph plan:', plan);
    }
    
    return plan;
  };

  const morphToWord = async (
    targetWord: string, 
    options: MorphingAnimationOptions = {}
  ): Promise<void> => {
    if (isMorphing || !targetWord || targetWord === currentWord) return;

    const {
      duration = defaultMorphingConfig.transitionDuration,
      ease = 'power3.inOut',
      stagger = 0.05,
      intermediateSteps = 0,
      preserveSpacing = true,
      animationType = 'dissolve',
    } = options;

    setIsMorphing(true);
    onMorphStart?.(currentWord, targetWord);

    try {
      const morphPlan = createMorphPlan(currentWord, targetWord);
      
      // Create morphing timeline
      morphTimelineRef.current = gsap.timeline({
        onUpdate: () => {
          const progress = morphTimelineRef.current?.progress() || 0;
          onMorphProgress?.(progress);
        },
        onComplete: () => {
          setCurrentWord(targetWord);
          setIsMorphing(false);
          onMorphComplete?.(currentWord, targetWord);
          if (debug) console.log(`🎯 Morph complete: ${currentWord} → ${targetWord}`);
        },
      });

      // Execute morph plan
      for (const step of morphPlan) {
        await executeMorphStep(step, animationType, duration, ease, stagger);
      }

      morphTimelineRef.current.play();

    } catch (error) {
      console.error('❌ Morphing failed:', error);
      setIsMorphing(false);
    }
  };

  const executeMorphStep = async (
    step: LetterMorphPlan,
    animationType: string,
    duration: number,
    ease: string,
    stagger: number
  ): Promise<void> => {
    const letterRef = letterRefs.current.get(step.index);
    
    switch (step.action) {
      case 'keep':
        // Letter stays the same, maybe just a subtle pulse
        if (letterRef) {
          morphTimelineRef.current?.to(letterRef.getElement(), {
            scale: 1.05,
            duration: 0.2,
            ease: 'power2.out',
            yoyo: true,
            repeat: 1,
          }, step.delay);
        }
        break;

      case 'change':
        await morphLetter(step, letterRef, animationType, duration, ease);
        break;

      case 'add':
        await addLetter(step, animationType, duration, ease);
        break;

      case 'remove':
        await removeLetter(step, letterRef, animationType, duration, ease);
        break;
    }
  };

  const morphLetter = async (
    step: LetterMorphPlan,
    letterRef: AnimatedLetterRef | undefined,
    animationType: string,
    duration: number,
    ease: string
  ): Promise<void> => {
    if (!letterRef) return;

    const element = letterRef.getElement();
    if (!element) return;

    switch (animationType) {
      case 'dissolve':
        morphTimelineRef.current
          ?.to(element, {
            opacity: 0,
            scale: 0.8,
            rotation: 10,
            duration: duration * 0.4,
            ease: 'power2.in',
          }, step.delay)
          .call(() => {
            element.textContent = step.toChar;
            onLetterMorphComplete?.(step.index, step.fromChar, step.toChar);
          })
          .to(element, {
            opacity: 1,
            scale: 1,
            rotation: 0,
            duration: duration * 0.6,
            ease: 'back.out(1.7)',
          });
        break;

      case 'scale':
        morphTimelineRef.current
          ?.to(element, {
            scaleY: 0,
            duration: duration * 0.3,
            ease: 'power2.in',
          }, step.delay)
          .call(() => {
            element.textContent = step.toChar;
            onLetterMorphComplete?.(step.index, step.fromChar, step.toChar);
          })
          .to(element, {
            scaleY: 1,
            duration: duration * 0.7,
            ease: 'back.out(1.7)',
          });
        break;

      case 'rotate':
        morphTimelineRef.current
          ?.to(element, {
            rotationY: 90,
            duration: duration * 0.5,
            ease: 'power2.inOut',
          }, step.delay)
          .call(() => {
            element.textContent = step.toChar;
            onLetterMorphComplete?.(step.index, step.fromChar, step.toChar);
          })
          .to(element, {
            rotationY: 0,
            duration: duration * 0.5,
            ease: 'power2.inOut',
          });
        break;

      case 'slide':
        morphTimelineRef.current
          ?.to(element, {
            y: -20,
            opacity: 0,
            duration: duration * 0.4,
            ease: 'power2.in',
          }, step.delay)
          .call(() => {
            element.textContent = step.toChar;
            onLetterMorphComplete?.(step.index, step.fromChar, step.toChar);
          })
          .fromTo(element, 
            { y: 20 },
            {
              y: 0,
              opacity: 1,
              duration: duration * 0.6,
              ease: 'back.out(1.7)',
            }
          );
        break;
    }
  };

  const addLetter = async (
    step: LetterMorphPlan,
    animationType: string,
    duration: number,
    ease: string
  ): Promise<void> => {
    // This would involve dynamically adding a new AnimatedLetter component
    // For now, we'll handle this in the render method by checking the current word
    if (debug) {
      console.log(`➕ Adding letter '${step.toChar}' at position ${step.index}`);
    }
  };

  const removeLetter = async (
    step: LetterMorphPlan,
    letterRef: AnimatedLetterRef | undefined,
    animationType: string,
    duration: number,
    ease: string
  ): Promise<void> => {
    if (!letterRef) return;

    const element = letterRef.getElement();
    if (!element) return;

    morphTimelineRef.current?.to(element, {
      opacity: 0,
      scale: 0,
      rotation: 180,
      duration: duration * 0.6,
      ease: 'power2.in',
      onComplete: () => {
        onLetterMorphComplete?.(step.index, step.fromChar, '');
      },
    }, step.delay);
  };

  const morphToNext = async (): Promise<void> => {
    if (targetWordList.length === 0) return;
    
    const nextIndex = (currentTargetIndex + 1) % targetWordList.length;
    const nextWord = targetWordList[nextIndex];
    
    await morphToWord(nextWord);
    setCurrentTargetIndex(nextIndex);
  };

  const morphToPrevious = async (): Promise<void> => {
    if (targetWordList.length === 0) return;
    
    const prevIndex = currentTargetIndex === 0 ? targetWordList.length - 1 : currentTargetIndex - 1;
    const prevWord = targetWordList[prevIndex];
    
    await morphToWord(prevWord);
    setCurrentTargetIndex(prevIndex);
  };

  const resetToInitial = async (): Promise<void> => {
    await morphToWord(initialWord);
    setCurrentTargetIndex(0);
  };

  const cleanup = (): void => {
    stopAutoMorphing();
    
    if (morphTimelineRef.current) {
      morphTimelineRef.current.kill();
    }
    
    letterRefs.current.forEach((letterRef) => {
      letterRef.cleanup();
    });
    letterRefs.current.clear();
  };

  // Event handlers
  const handleWordClick = () => {
    if (morphingTrigger === 'click' && !isMorphing) {
      morphToNext();
    }
    onWordClick?.(currentWord);
  };

  const handleWordHover = () => {
    if (morphingTrigger === 'hover' && !isMorphing) {
      morphToNext();
    }
    onWordHover?.(currentWord);
  };

  // Imperative API
  useImperativeHandle(ref, () => ({
    morphToWord: (targetWord: string, options?: MorphingAnimationOptions) => 
      morphToWord(targetWord, options),
    morphToNext,
    morphToPrevious,
    pauseMorphing: stopAutoMorphing,
    resumeMorphing: startAutoMorphing,
    setEmotionalState: (emotion: EmotionalState) => {
      setCurrentEmotion(emotion);
      updateAllLettersEmotion(emotion);
    },
    getCurrentWord: () => currentWord,
    getTargetWords: () => targetWordList,
    addTargetWord: (word: string) => {
      setTargetWordList(prev => [...prev, word]);
    },
    removeTargetWord: (word: string) => {
      setTargetWordList(prev => prev.filter(w => w !== word));
    },
    resetToInitial,
    cleanup,
  }));

  // Render letters
  const renderLetters = () => {
    return currentWord.split('').map((char, index) => (
      <AnimatedLetter
        key={`${index}-${char}`}
        ref={(ref) => {
          if (ref) {
            letterRefs.current.set(index, ref);
          } else {
            letterRefs.current.delete(index);
          }
        }}
        type={getCharacterType(char)}
        emotionalState={currentEmotion}
        reducedMotion={reducedMotion}
        debug={debug}
        style={{
          marginRight: characterSpacing > 0 ? `${characterSpacing}px` : undefined,
        }}
      >
        {char}
      </AnimatedLetter>
    ));
  };

  const getCharacterType = (char: string): 'letter' | 'punctuation' | 'space' => {
    if (char === ' ') return 'space';
    if (/[.!?,:;]/.test(char)) return 'punctuation';
    return 'letter';
  };

  // Generate CSS classes
  const cssClasses = [
    'morphing-word',
    `morphing-word--${morphingTrigger}`,
    `morphing-word--${currentEmotion}`,
    isMorphing ? 'morphing-word--morphing' : '',
    reducedMotion ? 'morphing-word--reduced-motion' : '',
    debug ? 'morphing-word--debug' : '',
    className,
  ].filter(Boolean).join(' ');

  // Combine styles
  const combinedStyles: React.CSSProperties = {
    display: 'inline-block',
    cursor: morphingTrigger === 'click' ? 'pointer' : 'default',
    userSelect: 'none',
    position: 'relative',
    ...style,
  };

  // Debug styles
  if (debug) {
    combinedStyles.border = '1px dashed rgba(0, 0, 255, 0.3)';
    combinedStyles.backgroundColor = 'rgba(0, 0, 255, 0.05)';
  }

  return (
    <div
      ref={containerRef}
      className={cssClasses}
      style={combinedStyles}
      onClick={handleWordClick}
      onMouseEnter={handleWordHover}
      role="button"
      tabIndex={0}
      aria-label={ariaLabel || `Morphing word: ${currentWord}`}
      aria-live="polite"
      aria-atomic="true"
      data-current-word={currentWord}
      data-morphing={isMorphing}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && morphingTrigger === 'click') {
          e.preventDefault();
          handleWordClick();
        }
      }}
    >
      {renderLetters()}
      {debug && (
        <div
          style={{
            position: 'absolute',
            top: '-25px',
            left: '0',
            fontSize: '10px',
            color: 'blue',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
          }}
        >
          {currentWord} ({currentTargetIndex}/{targetWordList.length}) {isMorphing ? '🔄' : '⏸️'}
        </div>
      )}
    </div>
  );
});

MorphingWord.displayName = 'MorphingWord';

export default MorphingWord;