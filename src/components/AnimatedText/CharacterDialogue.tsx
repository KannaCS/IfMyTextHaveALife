'use client';

import React, { useEffect, useRef, useState, forwardRef, useImperativeHandle } from 'react';
import { gsap } from 'gsap';
import type { 
  EmotionalState,
  AnimationType,
  InteractionType 
} from '@/types/animation';
import type { StoryCharacter } from '@/types/storyContent';
import { InteractiveText, InteractiveTextRef } from './InteractiveText';
import { CHARACTER_REGISTRY } from '@/data/characters';
import { animationManager } from '@/lib/animations';
import { GSAPUtils } from '@/lib/animations/gsap-config';

export interface DialogueAnimationCue {
  name: string;
  timing: 'before' | 'during' | 'after';
  target: 'character' | 'text' | 'container';
  animation: AnimationType;
  duration?: number;
  delay?: number;
  options?: Record<string, any>;
}

export interface CharacterDialogueProps {
  characterId: string;
  text: string;
  emotionalState?: EmotionalState;
  animationCues?: string[] | DialogueAnimationCue[];
  
  // Timing control
  autoPlay?: boolean;
  playbackSpeed?: number;
  letterRevealDelay?: number;
  wordRevealDelay?: number;
  
  // Visual presentation
  showCharacterName?: boolean;
  characterPortrait?: boolean;
  speechBubbleStyle?: 'classic' | 'modern' | 'minimal' | 'cosmic';
  typingIndicator?: boolean;
  
  // Animation behavior
  entranceAnimation?: AnimationType;
  exitAnimation?: AnimationType;
  emphasizedWords?: string[]; // Words to highlight with special animations
  morphableWords?: Array<{
    word: string;
    targets: string[];
    trigger?: 'hover' | 'click' | 'auto';
  }>;
  
  // Interaction
  allowSkip?: boolean;
  allowReplay?: boolean;
  requiresAcknowledgment?: boolean;
  
  // Event handlers
  onDialogueStart?: () => void;
  onDialogueComplete?: () => void;
  onDialogueSkipped?: () => void;
  onCharacterEmotionChange?: (oldEmotion: EmotionalState, newEmotion: EmotionalState) => void;
  onWordEmphasis?: (word: string, emphasis: string) => void;
  onUserInteraction?: (interactionType: InteractionType) => void;
  
  // Accessibility
  ariaLabel?: string;
  screenReaderText?: string;
  skipToEnd?: boolean;
  
  // Styling
  className?: string;
  style?: React.CSSProperties;
  
  // Performance
  reducedMotion?: boolean;
  
  // Debug
  debug?: boolean;
}

export interface CharacterDialogueRef {
  play: () => void;
  pause: () => void;
  resume: () => void;
  skip: () => void;
  replay: () => void;
  setPlaybackSpeed: (speed: number) => void;
  setEmotionalState: (emotion: EmotionalState) => void;
  getCurrentProgress: () => number;
  isPlaying: () => boolean;
  isComplete: () => boolean;
  cleanup: () => void;
}

interface DialogueState {
  isPlaying: boolean;
  isPaused: boolean;
  isComplete: boolean;
  currentProgress: number; // 0-1
  currentWordIndex: number;
  revealedCharacters: number;
}

export const CharacterDialogue = forwardRef<CharacterDialogueRef, CharacterDialogueProps>(({
  characterId,
  text,
  emotionalState = 'neutral',
  animationCues = [],
  autoPlay = true,
  playbackSpeed = 1,
  letterRevealDelay = 50,
  wordRevealDelay = 200,
  showCharacterName = true,
  characterPortrait = false,
  speechBubbleStyle = 'modern',
  typingIndicator = true,
  entranceAnimation = 'awakening',
  exitAnimation = 'transition',
  emphasizedWords = [],
  morphableWords = [],
  allowSkip = true,
  allowReplay = false,
  requiresAcknowledgment = false,
  onDialogueStart,
  onDialogueComplete,
  onDialogueSkipped,
  onCharacterEmotionChange,
  onWordEmphasis,
  onUserInteraction,
  ariaLabel,
  screenReaderText,
  skipToEnd = false,
  className = '',
  style = {},
  reducedMotion = false,
  debug = false,
}, ref) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const characterPortraitRef = useRef<HTMLDivElement>(null);
  const speechBubbleRef = useRef<HTMLDivElement>(null);
  const interactiveTextRef = useRef<InteractiveTextRef>(null);
  const dialogueTimelineRef = useRef<GSAPTimeline | null>(null);
  const revealTimelineRef = useRef<GSAPTimeline | null>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const [character, setCharacter] = useState<StoryCharacter | null>(null);
  const [dialogueState, setDialogueState] = useState<DialogueState>({
    isPlaying: false,
    isPaused: false,
    isComplete: false,
    currentProgress: 0,
    currentWordIndex: 0,
    revealedCharacters: 0,
  });
  const [currentEmotion, setCurrentEmotion] = useState<EmotionalState>(emotionalState);
  const [revealedText, setRevealedText] = useState('');
  const [showTypingIndicator, setShowTypingIndicator] = useState(false);

  // Load character data
  useEffect(() => {
    const characterData = CHARACTER_REGISTRY[characterId];
    if (characterData) {
      setCharacter(characterData);
      setCurrentEmotion(characterData.animationMetadata.emotionalStates[emotionalState]?.animation === 'breathing' ? emotionalState : 'neutral');
    } else {
      console.warn(`Character not found: ${characterId}`);
    }
  }, [characterId]);

  // Handle emotional state changes
  useEffect(() => {
    if (currentEmotion !== emotionalState) {
      const oldEmotion = currentEmotion;
      setCurrentEmotion(emotionalState);
      onCharacterEmotionChange?.(oldEmotion, emotionalState);
      
      // Update character portrait animation
      updateCharacterPortraitEmotion(emotionalState);
    }
  }, [emotionalState]);

  // Auto-play setup
  useEffect(() => {
    if (autoPlay && character && !reducedMotion) {
      const delay = Math.random() * 500; // Small random delay for natural feel
      setTimeout(() => {
        play();
      }, delay);
    }

    return () => {
      cleanup();
    };
  }, [autoPlay, character]);

  const updateCharacterPortraitEmotion = (emotion: EmotionalState) => {
    if (!character || !characterPortraitRef.current) return;

    const emotionalState = character.animationMetadata.emotionalStates[emotion];
    if (emotionalState) {
      gsap.to(characterPortraitRef.current, {
        ...emotionalState.visualChanges,
        duration: emotionalState.duration,
        ease: 'power2.out',
      });
    }
  };

  const processAnimationCues = (cues: string[] | DialogueAnimationCue[], timing: 'before' | 'during' | 'after') => {
    const processedCues = cues.map(cue => {
      if (typeof cue === 'string') {
        // Convert string cues to full objects based on character's special abilities
        const ability = character?.animationMetadata.specialAbilities?.find(ability => ability === cue);
        if (ability) {
          return {
            name: ability,
            timing: 'during' as const,
            target: 'character' as const,
            animation: 'interaction' as AnimationType,
            duration: 1,
          };
        }
        return null;
      }
      return cue;
    }).filter(Boolean) as DialogueAnimationCue[];

    const relevantCues = processedCues.filter(cue => cue.timing === timing);
    
    relevantCues.forEach(cue => {
      executeAnimationCue(cue);
    });
  };

  const executeAnimationCue = (cue: DialogueAnimationCue) => {
    const delay = cue.delay || 0;
    
    setTimeout(() => {
      switch (cue.target) {
        case 'character':
          if (characterPortraitRef.current) {
            animationManager.playCharacterAnimation(
              character?.type as any,
              cue.animation,
              characterPortraitRef.current,
              cue.options
            );
          }
          break;

        case 'text':
          if (interactiveTextRef.current) {
            // Trigger text-level animation
            interactiveTextRef.current.setEmotionalState(currentEmotion, true);
          }
          break;

        case 'container':
          if (containerRef.current) {
            gsap.to(containerRef.current, {
              duration: cue.duration || 0.5,
              ease: 'power2.out',
              ...cue.options,
            });
          }
          break;
      }
      
      if (debug) {
        console.log(`🎭 Executed animation cue: ${cue.name}`, cue);
      }
    }, delay);
  };

  const play = async () => {
    if (!character || dialogueState.isPlaying) return;

    setDialogueState(prev => ({ ...prev, isPlaying: true, isPaused: false }));
    onDialogueStart?.();

    try {
      // Execute pre-dialogue animation cues
      processAnimationCues(animationCues, 'before');

      // Show entrance animation
      if (!reducedMotion) {
        await playEntranceAnimation();
      }

      // Start text revelation
      if (skipToEnd || reducedMotion) {
        revealAllText();
      } else {
        await startTextReveal();
      }

      // Execute post-dialogue animation cues
      processAnimationCues(animationCues, 'after');

      // Mark as complete
      setDialogueState(prev => ({ 
        ...prev, 
        isComplete: true, 
        isPlaying: false,
        currentProgress: 1 
      }));

      onDialogueComplete?.();

    } catch (error) {
      console.error('Error playing dialogue:', error);
      setDialogueState(prev => ({ ...prev, isPlaying: false }));
    }
  };

  const playEntranceAnimation = async (): Promise<void> => {
    if (!containerRef.current) return;

    return new Promise((resolve) => {
      gsap.fromTo(containerRef.current, 
        { 
          opacity: 0, 
          scale: 0.9, 
          y: 20 
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.8,
          ease: 'back.out(1.7)',
          onComplete: resolve,
        }
      );
    });
  };

  const startTextReveal = async (): Promise<void> => {
    if (!text) return;

    return new Promise((resolve) => {
      const words = text.split(' ');
      const totalCharacters = text.length;
      let revealedChars = 0;

      // Show typing indicator
      if (typingIndicator) {
        setShowTypingIndicator(true);
      }

      revealTimelineRef.current = gsap.timeline({
        onUpdate: () => {
          const progress = revealTimelineRef.current?.progress() || 0;
          setDialogueState(prev => ({ 
            ...prev, 
            currentProgress: progress,
            revealedCharacters: Math.floor(progress * totalCharacters),
          }));
        },
        onComplete: () => {
          setShowTypingIndicator(false);
          resolve();
        },
      });

      // Create staggered reveal animation
      words.forEach((word, wordIndex) => {
        const wordStartTime = wordIndex * (wordRevealDelay / 1000) * (1 / playbackSpeed);
        
        revealTimelineRef.current?.call(() => {
          setRevealedText(prev => {
            const newText = prev + (wordIndex > 0 ? ' ' : '') + word;
            setDialogueState(prev => ({ 
              ...prev, 
              currentWordIndex: wordIndex 
            }));
            return newText;
          });

          // Check for emphasized words
          if (emphasizedWords.includes(word)) {
            onWordEmphasis?.(word, 'reveal');
            // Add emphasis animation here
          }

          // Execute during-dialogue animation cues
          if (wordIndex === Math.floor(words.length / 2)) {
            processAnimationCues(animationCues, 'during');
          }

        }, undefined, wordStartTime);
      });

      revealTimelineRef.current.play();
    });
  };

  const revealAllText = () => {
    setRevealedText(text);
    setShowTypingIndicator(false);
    setDialogueState(prev => ({
      ...prev,
      currentProgress: 1,
      revealedCharacters: text.length,
      currentWordIndex: text.split(' ').length - 1,
    }));
  };

  const pause = () => {
    if (revealTimelineRef.current) {
      revealTimelineRef.current.pause();
    }
    setDialogueState(prev => ({ ...prev, isPaused: true, isPlaying: false }));
  };

  const resume = () => {
    if (revealTimelineRef.current) {
      revealTimelineRef.current.resume();
    }
    setDialogueState(prev => ({ ...prev, isPaused: false, isPlaying: true }));
  };

  const skip = () => {
    if (!allowSkip) return;

    if (revealTimelineRef.current) {
      revealTimelineRef.current.progress(1);
    }
    
    revealAllText();
    onDialogueSkipped?.();
    
    if (debug) {
      console.log('⏭️ Dialogue skipped');
    }
  };

  const replay = async () => {
    if (!allowReplay) return;

    // Reset state
    setDialogueState({
      isPlaying: false,
      isPaused: false,
      isComplete: false,
      currentProgress: 0,
      currentWordIndex: 0,
      revealedCharacters: 0,
    });
    setRevealedText('');

    // Restart
    await play();
  };

  const cleanup = () => {
    if (dialogueTimelineRef.current) {
      dialogueTimelineRef.current.kill();
    }
    
    if (revealTimelineRef.current) {
      revealTimelineRef.current.kill();
    }
    
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
    
    if (interactiveTextRef.current) {
      interactiveTextRef.current.cleanup();
    }
  };

  // Imperative API
  useImperativeHandle(ref, () => ({
    play,
    pause,
    resume,
    skip,
    replay,
    setPlaybackSpeed: (speed: number) => {
      // Update playback speed
    },
    setEmotionalState: (emotion: EmotionalState) => {
      setCurrentEmotion(emotion);
      updateCharacterPortraitEmotion(emotion);
    },
    getCurrentProgress: () => dialogueState.currentProgress,
    isPlaying: () => dialogueState.isPlaying,
    isComplete: () => dialogueState.isComplete,
    cleanup,
  }));

  // Event handlers
  const handleInteraction = (interactionType: InteractionType) => {
    if (interactionType === 'click' && allowSkip && dialogueState.isPlaying) {
      skip();
    }
    onUserInteraction?.(interactionType);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    switch (event.key) {
      case 'Enter':
      case ' ':
        if (allowSkip && dialogueState.isPlaying) {
          skip();
        } else if (dialogueState.isComplete && allowReplay) {
          replay();
        }
        break;
      case 'Escape':
        if (dialogueState.isPlaying) {
          pause();
        } else if (dialogueState.isPaused) {
          resume();
        }
        break;
    }
  };

  // Render components
  const renderCharacterPortrait = () => {
    if (!characterPortrait || !character) return null;

    return (
      <div
        ref={characterPortraitRef}
        className={`character-dialogue__portrait character-dialogue__portrait--${character.type}`}
        style={{
          fontSize: character.visualProperties.fontSize,
          fontFamily: character.visualProperties.fontFamily,
          color: character.visualProperties.color,
          fontWeight: character.visualProperties.fontWeight,
          ...character.visualProperties.customCSS,
        }}
        data-character-id={characterId}
      >
        {character.visualProperties.defaultContent}
      </div>
    );
  };

  const renderCharacterName = () => {
    if (!showCharacterName || !character) return null;

    return (
      <div className="character-dialogue__name">
        {character.name}
      </div>
    );
  };

  const renderTypingIndicator = () => {
    if (!showTypingIndicator || !typingIndicator) return null;

    return (
      <div className="character-dialogue__typing-indicator">
        <span>•</span>
        <span>•</span>
        <span>•</span>
      </div>
    );
  };

  const renderControls = () => {
    if (reducedMotion) return null;

    return (
      <div className="character-dialogue__controls">
        {allowSkip && dialogueState.isPlaying && (
          <button 
            onClick={skip}
            className="character-dialogue__control character-dialogue__control--skip"
            aria-label="Skip dialogue"
          >
            ⏭️
          </button>
        )}
        {allowReplay && dialogueState.isComplete && (
          <button 
            onClick={replay}
            className="character-dialogue__control character-dialogue__control--replay"
            aria-label="Replay dialogue"
          >
            🔁
          </button>
        )}
      </div>
    );
  };

  // Generate CSS classes
  const cssClasses = [
    'character-dialogue',
    `character-dialogue--${speechBubbleStyle}`,
    `character-dialogue--${currentEmotion}`,
    character ? `character-dialogue--${character.type}` : '',
    dialogueState.isPlaying ? 'character-dialogue--playing' : '',
    dialogueState.isPaused ? 'character-dialogue--paused' : '',
    dialogueState.isComplete ? 'character-dialogue--complete' : '',
    reducedMotion ? 'character-dialogue--reduced-motion' : '',
    debug ? 'character-dialogue--debug' : '',
    className,
  ].filter(Boolean).join(' ');

  // Combine styles
  const combinedStyles: React.CSSProperties = {
    position: 'relative',
    ...style,
  };

  return (
    <div
      ref={containerRef}
      className={cssClasses}
      style={combinedStyles}
      onClick={() => handleInteraction('click')}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="region"
      aria-label={ariaLabel || `Dialogue from ${character?.name || characterId}`}
      aria-live="polite"
      data-character-id={characterId}
      data-emotional-state={currentEmotion}
      data-progress={Math.round(dialogueState.currentProgress * 100)}
    >
      {renderCharacterPortrait()}
      
      <div 
        ref={speechBubbleRef}
        className="character-dialogue__speech-bubble"
      >
        {renderCharacterName()}
        
        <div className="character-dialogue__content">
          <InteractiveText
            ref={interactiveTextRef}
            text={revealedText}
            characters={[characterId]}
            emotionalState={currentEmotion}
            morphableWords={morphableWords}
            reducedMotion={reducedMotion}
            ariaLabel={screenReaderText || text}
            debug={debug}
            onCharacterInteraction={(charId, type) => handleInteraction(type)}
          />
          
          {renderTypingIndicator()}
        </div>
        
        {renderControls()}
      </div>

      {debug && (
        <div
          style={{
            position: 'absolute',
            bottom: '-30px',
            left: '0',
            fontSize: '10px',
            color: 'purple',
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            color: 'white',
            padding: '2px 6px',
            borderRadius: '3px',
            whiteSpace: 'nowrap',
          }}
        >
          {character?.name} | {Math.round(dialogueState.currentProgress * 100)}% | 
          Word {dialogueState.currentWordIndex} | 
          {dialogueState.isPlaying ? '▶️' : dialogueState.isPaused ? '⏸️' : '⏹️'}
        </div>
      )}
    </div>
  );
});

CharacterDialogue.displayName = 'CharacterDialogue';

export default CharacterDialogue;