'use client';

import React, { useEffect, useRef, useState, forwardRef, useImperativeHandle } from 'react';
import { gsap } from 'gsap';
import type { 
  EmotionalState,
  AnimationType,
  InteractionType 
} from '@/types/animation';
import type { 
  StorySceneContent,
  StoryCharacter 
} from '@/types/storyContent';
import { CharacterDialogue, CharacterDialogueRef } from '../AnimatedText/CharacterDialogue';
import { InteractiveText, InteractiveTextRef } from '../AnimatedText/InteractiveText';
import { animationManager } from '@/lib/animations';
import { contentManager } from '@/lib/content/ContentManager';
import { CHARACTER_REGISTRY } from '@/data/characters';
import { GSAPUtils } from '@/lib/animations/gsap-config';

export interface SceneOrchestratorProps {
  sceneContent: StorySceneContent;
  onSceneStart?: () => void;
  onSceneComplete?: () => void;
  onSceneProgress?: (progress: number) => void;
  onCharacterAppear?: (characterId: string) => void;
  onCharacterDisappear?: (characterId: string) => void;
  onInteractionTriggered?: (interactionId: string, characterId?: string) => void;
  onEmotionalStateChange?: (characterId: string, emotion: EmotionalState) => void;
  
  // Control options
  autoPlay?: boolean;
  allowSkip?: boolean;
  allowInterruption?: boolean;
  
  // Visual options
  showDebugTimeline?: boolean;
  showCharacterStates?: boolean;
  
  // Performance options
  reducedMotion?: boolean;
  performanceLevel?: 'low' | 'medium' | 'high';
  
  className?: string;
  style?: React.CSSProperties;
}

export interface SceneOrchestratorRef {
  play: () => void;
  pause: () => void;
  resume: () => void;
  skip: () => void;
  reset: () => void;
  seekTo: (timeInSeconds: number) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  getProgress: () => number;
  isPlaying: () => boolean;
  isPaused: () => boolean;
  isComplete: () => boolean;
  triggerInteraction: (interactionId: string) => void;
  setEmotionalState: (characterId: string, emotion: EmotionalState) => void;
  getActiveCharacters: () => string[];
  cleanup: () => void;
}

interface SceneState {
  isPlaying: boolean;
  isPaused: boolean;
  isComplete: boolean;
  currentTime: number;
  progress: number;
  activeCharacters: Set<string>;
  characterStates: Map<string, {
    emotion: EmotionalState;
    isVisible: boolean;
    ref: React.RefObject<any>;
  }>;
  activeInteractions: Set<string>;
  completedInteractions: Set<string>;
}

interface AnimationQueueItem {
  id: string;
  type: 'background' | 'character' | 'dialogue' | 'interaction' | 'transition';
  startTime: number;
  duration: number;
  target?: string;
  characterId?: string;
  animation?: AnimationType;
  options?: any;
  onComplete?: () => void;
}

export const SceneOrchestrator = forwardRef<SceneOrchestratorRef, SceneOrchestratorProps>(({
  sceneContent,
  onSceneStart,
  onSceneComplete,
  onSceneProgress,
  onCharacterAppear,
  onCharacterDisappear,
  onInteractionTriggered,
  onEmotionalStateChange,
  autoPlay = true,
  allowSkip = true,
  allowInterruption = false,
  showDebugTimeline = false,
  showCharacterStates = false,
  reducedMotion = false,
  performanceLevel = 'medium',
  className = '',
  style = {},
}, ref) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const masterTimelineRef = useRef<GSAPTimeline | null>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const characterDialogueRefs = useRef<Map<string, CharacterDialogueRef>>(new Map());
  const interactiveTextRefs = useRef<Map<string, InteractiveTextRef>>(new Map());
  
  const [sceneState, setSceneState] = useState<SceneState>({
    isPlaying: false,
    isPaused: false,
    isComplete: false,
    currentTime: 0,
    progress: 0,
    activeCharacters: new Set(),
    characterStates: new Map(),
    activeInteractions: new Set(),
    completedInteractions: new Set(),
  });

  const [animationQueue, setAnimationQueue] = useState<AnimationQueueItem[]>([]);
  const [currentEmotionalArc, setCurrentEmotionalArc] = useState<EmotionalState[]>(sceneContent.emotionalArc);
  const [currentEmotionIndex, setCurrentEmotionIndex] = useState(0);

  // Initialize scene
  useEffect(() => {
    initializeScene();
    
    if (autoPlay && !reducedMotion) {
      const delay = 500; // Brief delay for setup
      setTimeout(() => {
        play();
      }, delay);
    }

    return () => {
      cleanup();
    };
  }, [sceneContent]);

  // Update progress tracking
  useEffect(() => {
    onSceneProgress?.(sceneState.progress);
  }, [sceneState.progress]);

  const initializeScene = () => {
    // Build animation queue from scene content
    const queue = buildAnimationQueue();
    setAnimationQueue(queue);

    // Initialize character states
    const characterStates = new Map();
    sceneContent.animationSequence.characterAnimations.forEach(charAnim => {
      characterStates.set(charAnim.characterId, {
        emotion: 'neutral' as EmotionalState,
        isVisible: false,
        ref: React.createRef(),
      });
    });
    
    setSceneState(prev => ({
      ...prev,
      characterStates,
      currentTime: 0,
      progress: 0,
      activeCharacters: new Set(),
    }));

    console.log(`🎬 Scene initialized: "${sceneContent.title}" (${sceneContent.duration}s)`);
  };

  const buildAnimationQueue = (): AnimationQueueItem[] => {
    const queue: AnimationQueueItem[] = [];

    // Add background animations
    sceneContent.animationSequence.backgroundAnimations.forEach((bgAnim, index) => {
      queue.push({
        id: `bg-${index}-${bgAnim.target}`,
        type: 'background',
        startTime: bgAnim.startTime,
        duration: bgAnim.duration,
        target: bgAnim.target,
        animation: bgAnim.animation,
        options: { loop: bgAnim.loop },
      });
    });

    // Add character animations
    sceneContent.animationSequence.characterAnimations.forEach((charAnim, index) => {
      queue.push({
        id: `char-${index}-${charAnim.characterId}`,
        type: 'character',
        startTime: charAnim.startTime,
        duration: charAnim.duration,
        characterId: charAnim.characterId,
        animation: charAnim.animation,
        options: charAnim.options,
      });
    });

    // Add dialogue animations
    sceneContent.content.characterDialogues.forEach((dialogue, index) => {
      queue.push({
        id: `dialogue-${index}-${dialogue.characterId}`,
        type: 'dialogue',
        startTime: dialogue.timing,
        duration: 5, // Estimated dialogue duration
        characterId: dialogue.characterId,
        options: {
          text: dialogue.text,
          animationCues: dialogue.animationCues,
        },
      });
    });

    // Add interaction triggers
    sceneContent.interactions.forEach((interaction, index) => {
      if (interaction.triggerTime !== undefined) {
        queue.push({
          id: `interaction-${index}-${interaction.id}`,
          type: 'interaction',
          startTime: interaction.triggerTime,
          duration: 0.1,
          options: interaction,
        });
      }
    });

    // Sort by start time
    queue.sort((a, b) => a.startTime - b.startTime);

    return queue;
  };

  const play = () => {
    if (sceneState.isPlaying) return;

    setSceneState(prev => ({ ...prev, isPlaying: true, isPaused: false }));
    onSceneStart?.();

    // Create master timeline
    masterTimelineRef.current = gsap.timeline({
      duration: sceneContent.duration,
      onUpdate: () => {
        const currentTime = masterTimelineRef.current?.time() || 0;
        const progress = currentTime / sceneContent.duration;
        
        setSceneState(prev => ({
          ...prev,
          currentTime,
          progress,
        }));

        // Update emotional arc
        updateEmotionalArc(progress);
      },
      onComplete: () => {
        setSceneState(prev => ({
          ...prev,
          isComplete: true,
          isPlaying: false,
          progress: 1,
        }));
        onSceneComplete?.();
      },
    });

    // Schedule animation queue items
    animationQueue.forEach(item => {
      scheduleAnimationItem(item);
    });

    // Play entrance animation first
    if (!reducedMotion) {
      playSceneEntrance().then(() => {
        masterTimelineRef.current?.play();
      });
    } else {
      masterTimelineRef.current?.play();
    }
  };

  const playSceneEntrance = async (): Promise<void> => {
    if (!containerRef.current) return;

    const entranceType = sceneContent.animationSequence.sceneTransitions.entryAnimation.type;
    const duration = sceneContent.animationSequence.sceneTransitions.entryAnimation.duration;

    switch (entranceType) {
      case 'fade':
        await gsap.fromTo(containerRef.current, 
          { opacity: 0 },
          { opacity: 1, duration, ease: 'power2.out' }
        );
        break;
      
      case 'slide':
        await gsap.fromTo(containerRef.current, 
          { x: -100, opacity: 0 },
          { x: 0, opacity: 1, duration, ease: 'power2.out' }
        );
        break;

      case 'scale':
        await gsap.fromTo(containerRef.current, 
          { scale: 0.8, opacity: 0 },
          { scale: 1, opacity: 1, duration, ease: 'back.out(1.7)' }
        );
        break;

      case 'spiral':
        await gsap.fromTo(containerRef.current, 
          { rotation: -180, scale: 0.5, opacity: 0 },
          { rotation: 0, scale: 1, opacity: 1, duration, ease: 'power2.out' }
        );
        break;

      default:
        // Default fade
        await gsap.fromTo(containerRef.current, 
          { opacity: 0 },
          { opacity: 1, duration: duration || 1, ease: 'power2.out' }
        );
    }
  };

  const scheduleAnimationItem = (item: AnimationQueueItem) => {
    masterTimelineRef.current?.call(() => {
      executeAnimationItem(item);
    }, undefined, item.startTime);
  };

  const executeAnimationItem = (item: AnimationQueueItem) => {
    switch (item.type) {
      case 'background':
        executeBackgroundAnimation(item);
        break;

      case 'character':
        executeCharacterAnimation(item);
        break;

      case 'dialogue':
        executeDialogueAnimation(item);
        break;

      case 'interaction':
        enableInteraction(item);
        break;
    }
  };

  const executeBackgroundAnimation = (item: AnimationQueueItem) => {
    const target = containerRef.current?.querySelector(item.target!);
    if (!target) return;

    animationManager.playCharacterAnimation(
      'sentence', // Use sentence type for background elements
      item.animation!,
      target as HTMLElement,
      item.options
    );
  };

  const executeCharacterAnimation = (item: AnimationQueueItem) => {
    if (!item.characterId) return;

    const character = CHARACTER_REGISTRY[item.characterId];
    if (!character) {
      console.warn(`Character not found: ${item.characterId}`);
      return;
    }

    // Make character visible if not already
    setSceneState(prev => ({
      ...prev,
      activeCharacters: new Set([...prev.activeCharacters, item.characterId!]),
    }));

    onCharacterAppear?.(item.characterId);

    // Get character state
    const characterState = sceneState.characterStates.get(item.characterId);
    if (characterState?.ref.current) {
      // Play animation on character
      if (item.animation === 'awakening' || item.animation === 'interaction') {
        characterState.ref.current.playAnimation?.(item.animation, item.options);
      }
    }
  };

  const executeDialogueAnimation = (item: AnimationQueueItem) => {
    if (!item.characterId || !item.options?.text) return;

    const dialogueRef = characterDialogueRefs.current.get(item.characterId);
    if (dialogueRef) {
      dialogueRef.play();
    }
  };

  const enableInteraction = (item: AnimationQueueItem) => {
    if (!item.options?.id) return;

    setSceneState(prev => ({
      ...prev,
      activeInteractions: new Set([...prev.activeInteractions, item.options.id]),
    }));

    // Visual indication of available interaction
    if (showDebugTimeline) {
      console.log(`💫 Interaction enabled: ${item.options.id}`);
    }
  };

  const updateEmotionalArc = (progress: number) => {
    const emotionCount = currentEmotionalArc.length;
    const newEmotionIndex = Math.floor(progress * (emotionCount - 1));
    
    if (newEmotionIndex !== currentEmotionIndex && newEmotionIndex < emotionCount) {
      const newEmotion = currentEmotionalArc[newEmotionIndex];
      setCurrentEmotionIndex(newEmotionIndex);
      
      // Update all active characters to new emotional state
      sceneState.activeCharacters.forEach(characterId => {
        updateCharacterEmotion(characterId, newEmotion);
      });
    }
  };

  const updateCharacterEmotion = (characterId: string, emotion: EmotionalState) => {
    const characterState = sceneState.characterStates.get(characterId);
    if (characterState) {
      characterState.emotion = emotion;
      
      // Update character ref if available
      if (characterState.ref.current?.setEmotionalState) {
        characterState.ref.current.setEmotionalState(emotion);
      }

      onEmotionalStateChange?.(characterId, emotion);
    }
  };

  const handleInteraction = (interactionId: string) => {
    if (!sceneState.activeInteractions.has(interactionId)) {
      return false; // Interaction not available
    }

    const interaction = sceneContent.interactions.find(i => i.id === interactionId);
    if (!interaction) return false;

    // Mark as completed
    setSceneState(prev => ({
      ...prev,
      completedInteractions: new Set([...prev.completedInteractions, interactionId]),
      activeInteractions: new Set([...prev.activeInteractions].filter(id => id !== interactionId)),
    }));

    // Execute interaction response
    if (interaction.response.characterReactions) {
      interaction.response.characterReactions.forEach(reaction => {
        const characterState = sceneState.characterStates.get(reaction.characterId);
        if (characterState?.ref.current) {
          setTimeout(() => {
            characterState.ref.current.playAnimation?.(reaction.reaction);
          }, reaction.delay || 0);
        }
      });
    }

    // Update progress
    const progressIncrement = interaction.response.progressIncrement;
    setSceneState(prev => ({
      ...prev,
      progress: Math.min(1, prev.progress + progressIncrement),
    }));

    onInteractionTriggered?.(interactionId, interaction.response.characterReactions?.[0]?.characterId);
    
    return true;
  };

  const pause = () => {
    if (masterTimelineRef.current) {
      masterTimelineRef.current.pause();
    }
    setSceneState(prev => ({ ...prev, isPaused: true, isPlaying: false }));
  };

  const resume = () => {
    if (masterTimelineRef.current) {
      masterTimelineRef.current.resume();
    }
    setSceneState(prev => ({ ...prev, isPaused: false, isPlaying: true }));
  };

  const skip = () => {
    if (!allowSkip) return;

    if (masterTimelineRef.current) {
      masterTimelineRef.current.progress(1);
    }
  };

  const reset = () => {
    if (masterTimelineRef.current) {
      masterTimelineRef.current.progress(0);
    }
    
    setSceneState(prev => ({
      ...prev,
      isPlaying: false,
      isPaused: false,
      isComplete: false,
      currentTime: 0,
      progress: 0,
      activeCharacters: new Set(),
      activeInteractions: new Set(),
      completedInteractions: new Set(),
    }));
  };

  const cleanup = () => {
    if (masterTimelineRef.current) {
      masterTimelineRef.current.kill();
    }

    // Cleanup character refs
    characterDialogueRefs.current.forEach(ref => {
      ref.cleanup();
    });
    characterDialogueRefs.current.clear();

    interactiveTextRefs.current.forEach(ref => {
      ref.cleanup();
    });
    interactiveTextRefs.current.clear();
  };

  // Imperative API
  useImperativeHandle(ref, () => ({
    play,
    pause,
    resume,
    skip,
    reset,
    seekTo: (timeInSeconds: number) => {
      if (masterTimelineRef.current) {
        masterTimelineRef.current.time(timeInSeconds);
      }
    },
    getCurrentTime: () => sceneState.currentTime,
    getDuration: () => sceneContent.duration,
    getProgress: () => sceneState.progress,
    isPlaying: () => sceneState.isPlaying,
    isPaused: () => sceneState.isPaused,
    isComplete: () => sceneState.isComplete,
    triggerInteraction: handleInteraction,
    setEmotionalState: updateCharacterEmotion,
    getActiveCharacters: () => Array.from(sceneState.activeCharacters),
    cleanup,
  }));

  // Render scene elements
  const renderNarration = () => {
    if (!sceneContent.content.mainNarration) return null;

    return (
      <div className="scene-orchestrator__narration">
        <InteractiveText
          text={sceneContent.content.mainNarration}
          emotionalState={currentEmotionalArc[currentEmotionIndex]}
          reducedMotion={reducedMotion}
          ariaLabel={`Scene narration: ${sceneContent.title}`}
        />
      </div>
    );
  };

  const renderCharacterDialogues = () => {
    return sceneContent.content.characterDialogues.map((dialogue, index) => (
      <CharacterDialogue
        key={`dialogue-${dialogue.characterId}-${index}`}
        ref={(ref) => {
          if (ref) {
            characterDialogueRefs.current.set(`${dialogue.characterId}-${index}`, ref);
          }
        }}
        characterId={dialogue.characterId}
        text={dialogue.text}
        animationCues={dialogue.animationCues}
        emotionalState={sceneState.characterStates.get(dialogue.characterId)?.emotion || 'neutral'}
        autoPlay={false} // Controlled by orchestrator
        reducedMotion={reducedMotion}
        onDialogueComplete={() => {
          // Handle dialogue completion
        }}
      />
    ));
  };

  const renderAvailableInteractions = () => {
    if (!showDebugTimeline) return null;

    return (
      <div className="scene-orchestrator__interactions">
        {Array.from(sceneState.activeInteractions).map(interactionId => (
          <button
            key={interactionId}
            onClick={() => handleInteraction(interactionId)}
            className="scene-orchestrator__interaction-button"
          >
            {interactionId}
          </button>
        ))}
      </div>
    );
  };

  const renderDebugTimeline = () => {
    if (!showDebugTimeline) return null;

    return (
      <div className="scene-orchestrator__debug-timeline">
        <div className="timeline-progress" style={{ width: `${sceneState.progress * 100}%` }} />
        <div className="timeline-markers">
          {animationQueue.map(item => (
            <div
              key={item.id}
              className={`timeline-marker timeline-marker--${item.type}`}
              style={{ left: `${(item.startTime / sceneContent.duration) * 100}%` }}
              title={`${item.id} at ${item.startTime}s`}
            />
          ))}
        </div>
      </div>
    );
  };

  const renderCharacterStates = () => {
    if (!showCharacterStates) return null;

    return (
      <div className="scene-orchestrator__character-states">
        {Array.from(sceneState.characterStates.entries()).map(([characterId, state]) => (
          <div
            key={characterId}
            className={`character-state ${state.isVisible ? 'visible' : 'hidden'}`}
          >
            <span className="character-id">{characterId}</span>
            <span className="character-emotion">{state.emotion}</span>
          </div>
        ))}
      </div>
    );
  };

  // CSS classes
  const cssClasses = [
    'scene-orchestrator',
    `scene-orchestrator--${sceneContent.id}`,
    sceneState.isPlaying ? 'scene-orchestrator--playing' : '',
    sceneState.isPaused ? 'scene-orchestrator--paused' : '',
    sceneState.isComplete ? 'scene-orchestrator--complete' : '',
    reducedMotion ? 'scene-orchestrator--reduced-motion' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div
      ref={containerRef}
      className={cssClasses}
      style={style}
      data-scene-id={sceneContent.id}
      data-chapter={sceneContent.chapterId}
      data-progress={Math.round(sceneState.progress * 100)}
      aria-label={`Scene: ${sceneContent.title}`}
      role="region"
    >
      <div ref={backgroundRef} className="scene-orchestrator__background" />
      
      {renderNarration()}
      {renderCharacterDialogues()}
      {renderAvailableInteractions()}
      
      {showDebugTimeline && renderDebugTimeline()}
      {showCharacterStates && renderCharacterStates()}
    </div>
  );
});

SceneOrchestrator.displayName = 'SceneOrchestrator';

export default SceneOrchestrator;