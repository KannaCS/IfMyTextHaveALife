'use client';

import React, { useEffect, useRef, useState, forwardRef, useImperativeHandle, useCallback } from 'react';
import { gsap } from 'gsap';
import type { 
  EmotionalState,
  InteractionType,
  AnimationType,
  ResponseAnimation 
} from '@/types/animation';
import type { StoryCharacter } from '@/types/storyContent';
import { AnimatedLetter, AnimatedLetterRef } from './AnimatedLetter';
import { MorphingWord, MorphingWordRef } from './MorphingWord';
import { CHARACTER_REGISTRY } from '@/data/characters';
import { animationManager } from '@/lib/animations';
import { GSAPUtils } from '@/lib/animations/gsap-config';

export interface InteractionConfig {
  type: InteractionType;
  responseAnimations: ResponseAnimation[];
  cooldownTime?: number;
  maxActivations?: number;
  requiredGesture?: string;
  hapticFeedback?: boolean;
  audioFeedback?: string;
}

export interface InteractiveTextProps {
  text: string;
  characters?: string[]; // Character IDs that appear in this text
  className?: string;
  style?: React.CSSProperties;
  
  // Text processing
  preserveSpaces?: boolean;
  wordSeparators?: string[];
  morphableWords?: Array<{
    word: string;
    targets: string[];
    trigger?: 'hover' | 'click' | 'auto';
  }>;
  
  // Interaction configuration
  interactions?: InteractionConfig[];
  globalInteractionCooldown?: number;
  
  // Emotional system
  emotionalState?: EmotionalState;
  emotionalContagion?: boolean; // Whether emotions spread between characters
  emotionalDecay?: number; // How quickly emotions fade
  
  // Animation orchestration
  entranceAnimation?: AnimationType;
  exitAnimation?: AnimationType;
  idleVariation?: boolean; // Add variety to idle animations
  
  // Event handlers
  onTextClick?: (wordIndex: number, word: string, characters: string[]) => void;
  onTextHover?: (wordIndex: number, word: string, characters: string[]) => void;
  onCharacterInteraction?: (characterId: string, interactionType: InteractionType) => void;
  onEmotionalStateChange?: (oldEmotion: EmotionalState, newEmotion: EmotionalState) => void;
  onInteractionCooldownComplete?: (interactionType: InteractionType) => void;
  
  // Accessibility
  ariaLabel?: string;
  ariaLive?: 'off' | 'polite' | 'assertive';
  reducedMotion?: boolean;
  screenReaderOptimized?: boolean;
  
  // Performance
  virtualization?: boolean;
  maxRenderDistance?: number;
  renderBudget?: number; // Max characters to animate simultaneously
  
  // Debug
  debug?: boolean;
  showInteractionHints?: boolean;
}

export interface InteractiveTextRef {
  setText: (newText: string) => void;
  addMorphableWord: (word: string, targets: string[], trigger?: string) => void;
  triggerInteraction: (type: InteractionType, target?: string) => void;
  setEmotionalState: (emotion: EmotionalState, propagate?: boolean) => void;
  playEntranceAnimation: () => Promise<void>;
  playExitAnimation: () => Promise<void>;
  pauseAllAnimations: () => void;
  resumeAllAnimations: () => void;
  getActiveCharacters: () => string[];
  getInteractionCooldowns: () => Record<InteractionType, number>;
  cleanup: () => void;
}

interface TextElement {
  type: 'character' | 'word' | 'space';
  content: string;
  index: number;
  characterIds: string[];
  morphable: boolean;
  morphTargets?: string[];
  morphTrigger?: string;
  ref: React.RefObject<AnimatedLetterRef | MorphingWordRef>;
}

interface InteractionCooldown {
  type: InteractionType;
  endTime: number;
  activationCount: number;
}

export const InteractiveText = forwardRef<InteractiveTextRef, InteractiveTextProps>(({
  text,
  characters = [],
  className = '',
  style = {},
  preserveSpaces = true,
  wordSeparators = [' ', '\n', '\t'],
  morphableWords = [],
  interactions = [],
  globalInteractionCooldown = 100,
  emotionalState = 'neutral',
  emotionalContagion = true,
  emotionalDecay = 0.02,
  entranceAnimation = 'awakening',
  exitAnimation = 'transition',
  idleVariation = true,
  onTextClick,
  onTextHover,
  onCharacterInteraction,
  onEmotionalStateChange,
  onInteractionCooldownComplete,
  ariaLabel,
  ariaLive = 'polite',
  reducedMotion = false,
  screenReaderOptimized = false,
  virtualization = false,
  maxRenderDistance = 1000,
  renderBudget = 50,
  debug = false,
  showInteractionHints = false,
}, ref) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textElementsRef = useRef<TextElement[]>([]);
  const interactionTimelineRef = useRef<GSAPTimeline | null>(null);
  const emotionalTimelineRef = useRef<GSAPTimeline | null>(null);
  
  const [currentText, setCurrentText] = useState(text);
  const [currentEmotion, setCurrentEmotion] = useState<EmotionalState>(emotionalState);
  const [activeInteractions, setActiveInteractions] = useState<Set<string>>(new Set());
  const [interactionCooldowns, setInteractionCooldowns] = useState<Map<InteractionType, InteractionCooldown>>(new Map());
  const [visibleRange, setVisibleRange] = useState<{ start: number; end: number }>({ start: 0, end: Infinity });
  const [emotionalIntensities, setEmotionalIntensities] = useState<Map<string, number>>(new Map());

  // Parse text into interactive elements
  useEffect(() => {
    parseTextIntoElements();
  }, [currentText, morphableWords]);

  // Handle emotional state changes
  useEffect(() => {
    if (currentEmotion !== emotionalState) {
      handleEmotionalStateChange(emotionalState);
    }
  }, [emotionalState]);

  // Setup interaction cooldown cleanup
  useEffect(() => {
    const interval = setInterval(cleanupExpiredCooldowns, 100);
    return () => clearInterval(interval);
  }, []);

  // Setup emotional decay
  useEffect(() => {
    if (emotionalDecay > 0) {
      const interval = setInterval(processEmotionalDecay, 1000);
      return () => clearInterval(interval);
    }
  }, [emotionalDecay]);

  const parseTextIntoElements = () => {
    const elements: TextElement[] = [];
    const words = currentText.split(/(\s+)/);
    let globalIndex = 0;

    words.forEach((word, wordIndex) => {
      const isSpace = wordSeparators.some(sep => word.includes(sep));
      const morphableWord = morphableWords.find(mw => mw.word === word.trim());
      
      if (isSpace && preserveSpaces) {
        // Handle spaces
        word.split('').forEach((char, charIndex) => {
          if (char === ' ' || char === '\t' || char === '\n') {
            elements.push({
              type: 'space',
              content: char,
              index: globalIndex++,
              characterIds: characters.filter(id => CHARACTER_REGISTRY[id]?.type === 'space'),
              morphable: false,
              ref: React.createRef<AnimatedLetterRef>(),
            });
          }
        });
      } else if (morphableWord) {
        // Handle morphable words
        elements.push({
          type: 'word',
          content: word,
          index: globalIndex,
          characterIds: getWordCharacterIds(word),
          morphable: true,
          morphTargets: morphableWord.targets,
          morphTrigger: morphableWord.trigger,
          ref: React.createRef<MorphingWordRef>(),
        });
        globalIndex += word.length;
      } else {
        // Handle regular characters
        word.split('').forEach((char) => {
          const characterType = getCharacterType(char);
          const relevantCharacters = characters.filter(id => {
            const character = CHARACTER_REGISTRY[id];
            return character && character.type === characterType;
          });

          elements.push({
            type: 'character',
            content: char,
            index: globalIndex++,
            characterIds: relevantCharacters,
            morphable: false,
            ref: React.createRef<AnimatedLetterRef>(),
          });
        });
      }
    });

    textElementsRef.current = elements;
    
    if (debug) {
      console.log('📝 Parsed text elements:', elements.length, 'elements');
    }
  };

  const getWordCharacterIds = (word: string): string[] => {
    const wordCharacters: string[] = [];
    
    word.split('').forEach(char => {
      const characterType = getCharacterType(char);
      const relevantCharacters = characters.filter(id => {
        const character = CHARACTER_REGISTRY[id];
        return character && character.type === characterType;
      });
      wordCharacters.push(...relevantCharacters);
    });
    
    return [...new Set(wordCharacters)];
  };

  const getCharacterType = (char: string): 'letter' | 'punctuation' | 'space' | 'word' | 'sentence' | 'special' => {
    if (char === ' ' || char === '\t' || char === '\n') return 'space';
    if (/[.!?,:;]/.test(char)) return 'punctuation';
    if (/[a-zA-Z]/.test(char)) return 'letter';
    return 'special';
  };

  const handleEmotionalStateChange = (newEmotion: EmotionalState) => {
    const oldEmotion = currentEmotion;
    setCurrentEmotion(newEmotion);
    
    onEmotionalStateChange?.(oldEmotion, newEmotion);
    
    if (emotionalContagion) {
      propagateEmotionalState(newEmotion);
    } else {
      updateAllElementsEmotion(newEmotion);
    }
  };

  const propagateEmotionalState = (emotion: EmotionalState, intensity: number = 1.0) => {
    // Create emotional wave that spreads across text
    emotionalTimelineRef.current?.kill();
    emotionalTimelineRef.current = gsap.timeline();

    textElementsRef.current.forEach((element, index) => {
      const delay = index * 0.05; // Stagger effect
      const finalIntensity = Math.max(0, intensity - (index * 0.01)); // Decay over distance
      
      emotionalTimelineRef.current?.call(() => {
        updateElementEmotion(element, emotion, finalIntensity);
      }, undefined, delay);
    });
    
    emotionalTimelineRef.current.play();
  };

  const updateElementEmotion = (element: TextElement, emotion: EmotionalState, intensity: number = 1.0) => {
    if (element.type === 'word' && element.ref.current) {
      const morphingRef = element.ref.current as MorphingWordRef;
      morphingRef.setEmotionalState(emotion);
    } else if (element.ref.current) {
      const letterRef = element.ref.current as AnimatedLetterRef;
      letterRef.setEmotionalState(emotion);
    }
    
    emotionalIntensities.set(`${element.index}`, intensity);
  };

  const updateAllElementsEmotion = (emotion: EmotionalState) => {
    textElementsRef.current.forEach(element => {
      updateElementEmotion(element, emotion);
    });
  };

  const processEmotionalDecay = () => {
    if (emotionalDecay <= 0) return;
    
    const newIntensities = new Map(emotionalIntensities);
    let hasChanges = false;
    
    newIntensities.forEach((intensity, key) => {
      const newIntensity = Math.max(0, intensity - emotionalDecay);
      if (newIntensity !== intensity) {
        newIntensities.set(key, newIntensity);
        hasChanges = true;
        
        // If intensity drops below threshold, return to neutral
        if (newIntensity < 0.1 && currentEmotion !== 'neutral') {
          const elementIndex = parseInt(key);
          const element = textElementsRef.current[elementIndex];
          if (element) {
            updateElementEmotion(element, 'neutral', 0.1);
          }
        }
      }
    });
    
    if (hasChanges) {
      setEmotionalIntensities(newIntensities);
    }
  };

  const handleElementInteraction = useCallback((
    element: TextElement,
    interactionType: InteractionType,
    event?: React.MouseEvent
  ) => {
    // Check cooldowns
    if (isInteractionOnCooldown(interactionType)) {
      if (debug) console.log(`⏳ Interaction ${interactionType} on cooldown`);
      return;
    }

    // Find matching interaction config
    const interactionConfig = interactions.find(config => config.type === interactionType);
    if (!interactionConfig) {
      if (debug) console.log(`❌ No config found for interaction ${interactionType}`);
      return;
    }

    // Set cooldown
    setCooldown(interactionType, interactionConfig);

    // Trigger character interactions
    element.characterIds.forEach(characterId => {
      onCharacterInteraction?.(characterId, interactionType);
    });

    // Execute response animations
    executeResponseAnimations(element, interactionConfig.responseAnimations);

    // Handle special interactions
    if (interactionType === 'click' && element.type === 'word') {
      const wordIndex = Math.floor(element.index / 10); // Approximate word index
      onTextClick?.(wordIndex, element.content, element.characterIds);
    } else if (interactionType === 'hover' && element.type === 'word') {
      const wordIndex = Math.floor(element.index / 10);
      onTextHover?.(wordIndex, element.content, element.characterIds);
    }

    // Haptic feedback
    if (interactionConfig.hapticFeedback && 'vibrate' in navigator) {
      navigator.vibrate(50);
    }

    // Audio feedback
    if (interactionConfig.audioFeedback) {
      playAudioFeedback(interactionConfig.audioFeedback);
    }

    if (debug) {
      console.log(`🎯 Executed interaction:`, {
        type: interactionType,
        element: element.content,
        characterIds: element.characterIds,
      });
    }
  }, [interactions, onCharacterInteraction, onTextClick, onTextHover, debug]);

  const isInteractionOnCooldown = (interactionType: InteractionType): boolean => {
    const cooldown = interactionCooldowns.get(interactionType);
    return cooldown ? Date.now() < cooldown.endTime : false;
  };

  const setCooldown = (interactionType: InteractionType, config: InteractionConfig) => {
    const cooldownTime = config.cooldownTime || globalInteractionCooldown;
    const endTime = Date.now() + cooldownTime;
    
    setInteractionCooldowns(prev => {
      const newCooldowns = new Map(prev);
      const existing = newCooldowns.get(interactionType);
      
      newCooldowns.set(interactionType, {
        type: interactionType,
        endTime,
        activationCount: (existing?.activationCount || 0) + 1,
      });
      
      return newCooldowns;
    });
  };

  const cleanupExpiredCooldowns = () => {
    const now = Date.now();
    setInteractionCooldowns(prev => {
      const newCooldowns = new Map(prev);
      let hasChanges = false;
      
      newCooldowns.forEach((cooldown, type) => {
        if (now >= cooldown.endTime) {
          newCooldowns.delete(type);
          onInteractionCooldownComplete?.(type);
          hasChanges = true;
        }
      });
      
      return hasChanges ? newCooldowns : prev;
    });
  };

  const executeResponseAnimations = (element: TextElement, responseAnimations: ResponseAnimation[]) => {
    responseAnimations.forEach((responseAnimation, index) => {
      const delay = responseAnimation.delay || (index * 100);
      
      setTimeout(() => {
        if (element.ref.current) {
          if (element.type === 'word') {
            // Handle MorphingWord animations
            const morphingRef = element.ref.current as MorphingWordRef;
            // Custom morphing word animation handling
          } else {
            // Handle AnimatedLetter animations
            const letterRef = element.ref.current as AnimatedLetterRef;
            letterRef.playAnimation(responseAnimation.animation);
          }
        }
      }, delay);
    });
  };

  const playAudioFeedback = (audioId: string) => {
    // Audio feedback implementation
    if (debug) console.log(`🔊 Playing audio feedback: ${audioId}`);
  };

  const playEntranceAnimation = async (): Promise<void> => {
    if (reducedMotion) return;

    const timeline = gsap.timeline();
    
    textElementsRef.current.forEach((element, index) => {
      if (element.ref.current) {
        const ref = element.ref.current as AnimatedLetterRef;
        timeline.call(() => {
          ref.playAnimation(entranceAnimation);
        }, undefined, index * 0.05);
      }
    });

    return new Promise((resolve) => {
      timeline.call(resolve);
      timeline.play();
    });
  };

  const playExitAnimation = async (): Promise<void> => {
    if (reducedMotion) return;

    const timeline = gsap.timeline();
    
    textElementsRef.current.forEach((element, index) => {
      if (element.ref.current) {
        const ref = element.ref.current as AnimatedLetterRef;
        timeline.call(() => {
          ref.playAnimation(exitAnimation);
        }, undefined, index * 0.02);
      }
    });

    return new Promise((resolve) => {
      timeline.call(resolve);
      timeline.play();
    });
  };

  const cleanup = () => {
    if (interactionTimelineRef.current) {
      interactionTimelineRef.current.kill();
    }
    
    if (emotionalTimelineRef.current) {
      emotionalTimelineRef.current.kill();
    }
    
    textElementsRef.current.forEach(element => {
      if (element.ref.current) {
        if (element.type === 'word') {
          (element.ref.current as MorphingWordRef).cleanup();
        } else {
          (element.ref.current as AnimatedLetterRef).cleanup();
        }
      }
    });
  };

  // Imperative API
  useImperativeHandle(ref, () => ({
    setText: (newText: string) => {
      setCurrentText(newText);
    },
    addMorphableWord: (word: string, targets: string[], trigger?: string) => {
      // Add new morphable word to configuration
    },
    triggerInteraction: (type: InteractionType, target?: string) => {
      // Trigger interaction programmatically
    },
    setEmotionalState: (emotion: EmotionalState, propagate = true) => {
      if (propagate) {
        propagateEmotionalState(emotion);
      } else {
        updateAllElementsEmotion(emotion);
      }
    },
    playEntranceAnimation,
    playExitAnimation,
    pauseAllAnimations: () => {
      textElementsRef.current.forEach(element => {
        if (element.ref.current) {
          if (element.type === 'word') {
            (element.ref.current as MorphingWordRef).pauseMorphing();
          } else {
            (element.ref.current as AnimatedLetterRef).pauseAnimations();
          }
        }
      });
    },
    resumeAllAnimations: () => {
      textElementsRef.current.forEach(element => {
        if (element.ref.current) {
          if (element.type === 'word') {
            (element.ref.current as MorphingWordRef).resumeMorphing();
          } else {
            (element.ref.current as AnimatedLetterRef).resumeAnimations();
          }
        }
      });
    },
    getActiveCharacters: () => {
      const activeChars: string[] = [];
      textElementsRef.current.forEach(element => {
        activeChars.push(...element.characterIds);
      });
      return [...new Set(activeChars)];
    },
    getInteractionCooldowns: () => {
      const cooldowns: Record<InteractionType, number> = {} as any;
      interactionCooldowns.forEach((cooldown, type) => {
        cooldowns[type] = Math.max(0, cooldown.endTime - Date.now());
      });
      return cooldowns;
    },
    cleanup,
  }));

  // Render text elements
  const renderTextElements = () => {
    return textElementsRef.current.map((element, index) => {
      // Virtualization check
      if (virtualization && (index < visibleRange.start || index > visibleRange.end)) {
        return null;
      }

      const key = `${element.type}-${index}-${element.content}`;
      
      if (element.type === 'word' && element.morphable) {
        return (
          <MorphingWord
            key={key}
            ref={element.ref as React.RefObject<MorphingWordRef>}
            initialWord={element.content}
            targetWords={element.morphTargets || []}
            morphingTrigger={element.morphTrigger as any}
            emotionalState={currentEmotion}
            reducedMotion={reducedMotion}
            debug={debug}
            onWordClick={() => handleElementInteraction(element, 'click')}
            onWordHover={() => handleElementInteraction(element, 'hover')}
          />
        );
      } else {
        const characterId = element.characterIds[0]; // Use first matching character
        const character = characterId ? CHARACTER_REGISTRY[characterId] : undefined;
        
        return (
          <AnimatedLetter
            key={key}
            ref={element.ref as React.RefObject<AnimatedLetterRef>}
            characterId={characterId}
            personality={character?.personality}
            type={element.type as any}
            emotionalState={currentEmotion}
            reducedMotion={reducedMotion}
            debug={debug}
            onClick={() => handleElementInteraction(element, 'click')}
            onHover={() => handleElementInteraction(element, 'hover')}
            onDragStart={() => handleElementInteraction(element, 'drag')}
          >
            {element.content}
          </AnimatedLetter>
        );
      }
    });
  };

  // Generate CSS classes
  const cssClasses = [
    'interactive-text',
    `interactive-text--${currentEmotion}`,
    activeInteractions.size > 0 ? 'interactive-text--active' : '',
    reducedMotion ? 'interactive-text--reduced-motion' : '',
    screenReaderOptimized ? 'interactive-text--screen-reader' : '',
    debug ? 'interactive-text--debug' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div
      ref={containerRef}
      className={cssClasses}
      style={style}
      role="region"
      aria-label={ariaLabel || `Interactive text: ${currentText.slice(0, 50)}${currentText.length > 50 ? '...' : ''}`}
      aria-live={ariaLive}
      data-character-count={textElementsRef.current.length}
      data-emotional-state={currentEmotion}
      data-active-interactions={activeInteractions.size}
    >
      {renderTextElements()}
      {debug && (
        <div
          style={{
            position: 'absolute',
            top: '-30px',
            left: '0',
            fontSize: '10px',
            color: 'green',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            color: 'white',
            padding: '2px 6px',
            borderRadius: '3px',
          }}
        >
          {textElementsRef.current.length} elements | {currentEmotion} | 
          {interactionCooldowns.size} cooldowns | {activeInteractions.size} active
        </div>
      )}
    </div>
  );
});

InteractiveText.displayName = 'InteractiveText';

export default InteractiveText;