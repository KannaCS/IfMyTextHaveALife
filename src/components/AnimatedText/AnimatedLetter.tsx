'use client';

import React, { useEffect, useRef, useState, forwardRef, useImperativeHandle } from 'react';
import { gsap } from 'gsap';
import type { 
  LetterPersonality, 
  PunctuationPersonality,
  EmotionalState,
  InteractionType,
  AnimationType 
} from '@/types/animation';
import { LetterAnimation, PunctuationAnimation, SpaceAnimation, CharacterAnimationFactory } from '@/lib/animations/CharacterAnimations';
import { GSAPUtils } from '@/lib/animations/gsap-config';

export interface AnimatedLetterProps {
  children: string;
  characterId?: string;
  personality?: LetterPersonality | PunctuationPersonality;
  type?: 'letter' | 'punctuation' | 'space';
  className?: string;
  style?: React.CSSProperties;
  
  // Animation control
  autoPlay?: boolean;
  initialAnimation?: AnimationType;
  emotionalState?: EmotionalState;
  
  // Interaction handlers
  onHover?: (element: HTMLElement) => void;
  onClick?: (element: HTMLElement) => void;
  onDragStart?: (element: HTMLElement) => void;
  onDragEnd?: (element: HTMLElement) => void;
  onFocus?: (element: HTMLElement) => void;
  onBlur?: (element: HTMLElement) => void;
  
  // Animation lifecycle
  onAnimationStart?: () => void;
  onAnimationComplete?: () => void;
  onAnimationUpdate?: (progress: number) => void;
  
  // Accessibility
  ariaLabel?: string;
  reducedMotion?: boolean;
  
  // Performance
  shouldCull?: boolean;
  cullDistance?: number;
  
  // Debug
  debug?: boolean;
}

export interface AnimatedLetterRef {
  playAnimation: (type: AnimationType, options?: any) => void;
  playInteraction: (type: InteractionType) => void;
  setEmotionalState: (emotion: EmotionalState) => void;
  pauseAnimations: () => void;
  resumeAnimations: () => void;
  cleanup: () => void;
  getElement: () => HTMLElement | null;
  getCurrentTimeline: () => GSAPTimeline | null;
}

export const AnimatedLetter = forwardRef<AnimatedLetterRef, AnimatedLetterProps>(({
  children,
  characterId,
  personality,
  type = 'letter',
  className = '',
  style = {},
  autoPlay = true,
  initialAnimation = 'breathing',
  emotionalState = 'neutral',
  onHover,
  onClick,
  onDragStart,
  onDragEnd,
  onFocus,
  onBlur,
  onAnimationStart,
  onAnimationComplete,
  onAnimationUpdate,
  ariaLabel,
  reducedMotion = false,
  shouldCull = true,
  cullDistance = 200,
  debug = false,
}, ref) => {
  const elementRef = useRef<HTMLSpanElement>(null);
  const animationInstanceRef = useRef<LetterAnimation | PunctuationAnimation | SpaceAnimation | null>(null);
  const intersectionObserverRef = useRef<IntersectionObserver | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [currentEmotion, setCurrentEmotion] = useState<EmotionalState>(emotionalState);

  // Initialize animation instance
  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    try {
      // Create personality if not provided
      const defaultPersonality = getDefaultPersonality(type, children);
      const finalPersonality = personality || defaultPersonality;

      // Create animation instance
      animationInstanceRef.current = CharacterAnimationFactory.createAnimation(
        element,
        type,
        finalPersonality
      );

      if (debug) {
        console.log(`🎭 AnimatedLetter initialized:`, {
          character: children,
          type,
          personality: finalPersonality,
          characterId,
        });
      }

      // Set up intersection observer for culling if enabled
      if (shouldCull && 'IntersectionObserver' in window) {
        setupIntersectionObserver();
      }

      // Start initial animation if autoPlay is enabled
      if (autoPlay && !reducedMotion && GSAPUtils.shouldAnimate()) {
        setTimeout(() => {
          playInitialAnimation();
        }, Math.random() * 200); // Random delay for organic feel
      }

    } catch (error) {
      console.error('Failed to initialize AnimatedLetter:', error);
    }

    return () => {
      cleanup();
    };
  }, []);

  // Handle emotion changes
  useEffect(() => {
    if (animationInstanceRef.current && currentEmotion !== emotionalState) {
      setCurrentEmotion(emotionalState);
      animationInstanceRef.current.playTransition(emotionalState);
    }
  }, [emotionalState]);

  // Handle reduced motion preference changes
  useEffect(() => {
    if (reducedMotion && animationInstanceRef.current) {
      animationInstanceRef.current.pause();
    } else if (!reducedMotion && animationInstanceRef.current && autoPlay) {
      animationInstanceRef.current.resume();
    }
  }, [reducedMotion]);

  const setupIntersectionObserver = () => {
    if (!elementRef.current) return;

    const options = {
      root: null,
      rootMargin: `${cullDistance}px`,
      threshold: 0,
    };

    intersectionObserverRef.current = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const wasVisible = isVisible;
        const nowVisible = entry.isIntersecting;
        
        if (wasVisible !== nowVisible) {
          setIsVisible(nowVisible);
          
          if (animationInstanceRef.current) {
            if (nowVisible) {
              animationInstanceRef.current.resume();
              if (debug) console.log('🔍 Letter came into view, resumed animations');
            } else {
              animationInstanceRef.current.pause();
              if (debug) console.log('🔍 Letter out of view, paused animations');
            }
          }
        }
      });
    }, options);

    intersectionObserverRef.current.observe(elementRef.current);
  };

  const playInitialAnimation = () => {
    if (!animationInstanceRef.current) return;

    animationInstanceRef.current.playAnimation(initialAnimation, {
      onStart: () => {
        onAnimationStart?.();
        if (debug) console.log(`🎬 Started ${initialAnimation} animation`);
      },
      onComplete: () => {
        onAnimationComplete?.();
        if (debug) console.log(`🏁 Completed ${initialAnimation} animation`);
      },
      onUpdate: onAnimationUpdate,
    });
  };

  const getDefaultPersonality = (letterType: string, char: string): any => {
    switch (letterType) {
      case 'letter':
        return {
          energy: 0.5 + Math.random() * 0.3,
          curiosity: 0.4 + Math.random() * 0.4,
          sociability: 0.3 + Math.random() * 0.5,
          stability: 0.4 + Math.random() * 0.4,
          fontSize: 1.0,
          fontWeight: 400,
          animationIntensity: 0.3 + Math.random() * 0.4,
        };
      
      case 'punctuation':
        const punctuationDefaults: Record<string, any> = {
          '.': { role: 'period', wisdom: 0.9, connectivity: 0.7, enthusiasm: 0.2, inquisitiveness: 0.3 },
          ',': { role: 'comma', wisdom: 0.5, connectivity: 0.9, enthusiasm: 0.6, inquisitiveness: 0.5 },
          '!': { role: 'exclamation', wisdom: 0.3, connectivity: 0.5, enthusiasm: 0.9, inquisitiveness: 0.4 },
          '?': { role: 'question', wisdom: 0.6, connectivity: 0.7, enthusiasm: 0.6, inquisitiveness: 0.9 },
        };
        
        return {
          energy: 0.5,
          curiosity: 0.6,
          sociability: 0.7,
          stability: 0.8,
          ...punctuationDefaults[char] || punctuationDefaults['.'],
        };
      
      case 'space':
        return {
          energy: 0.1,
          curiosity: 0.9,
          sociability: 0.8,
          stability: 0.95,
        };
      
      default:
        return {
          energy: 0.5,
          curiosity: 0.5,
          sociability: 0.5,
          stability: 0.5,
        };
    }
  };

  // Event handlers
  const handleMouseEnter = () => {
    if (reducedMotion || !isVisible) return;
    
    setIsHovered(true);
    animationInstanceRef.current?.playInteraction('hover');
    onHover?.(elementRef.current!);
    
    if (debug) console.log('🖱️ Mouse enter');
  };

  const handleMouseLeave = () => {
    if (reducedMotion || !isVisible) return;
    
    setIsHovered(false);
    // Return to idle animation
    if (animationInstanceRef.current && !isDragging) {
      animationInstanceRef.current.playIdle();
    }
    
    if (debug) console.log('🖱️ Mouse leave');
  };

  const handleClick = (event: React.MouseEvent) => {
    event.stopPropagation();
    
    if (reducedMotion || !isVisible) return;
    
    animationInstanceRef.current?.playInteraction('click');
    onClick?.(elementRef.current!);
    
    if (debug) console.log('🖱️ Click');
  };

  const handleDragStart = (event: React.DragEvent) => {
    setIsDragging(true);
    animationInstanceRef.current?.playInteraction('drag');
    onDragStart?.(elementRef.current!);
    
    if (debug) console.log('🔄 Drag start');
  };

  const handleDragEnd = (event: React.DragEvent) => {
    setIsDragging(false);
    // Return to idle if not hovered
    if (!isHovered && animationInstanceRef.current) {
      animationInstanceRef.current.playIdle();
    }
    onDragEnd?.(elementRef.current!);
    
    if (debug) console.log('🔄 Drag end');
  };

  const handleFocus = () => {
    animationInstanceRef.current?.playInteraction('hover'); // Use hover animation for focus
    onFocus?.(elementRef.current!);
  };

  const handleBlur = () => {
    if (!isHovered && animationInstanceRef.current) {
      animationInstanceRef.current.playIdle();
    }
    onBlur?.(elementRef.current!);
  };

  const cleanup = () => {
    if (intersectionObserverRef.current) {
      intersectionObserverRef.current.disconnect();
    }
    
    if (animationInstanceRef.current) {
      animationInstanceRef.current.cleanup();
    }
  };

  // Imperative API
  useImperativeHandle(ref, () => ({
    playAnimation: (animationType: AnimationType, options?: any) => {
      animationInstanceRef.current?.playAnimation(animationType, options);
    },
    
    playInteraction: (interactionType: InteractionType) => {
      animationInstanceRef.current?.playInteraction(interactionType);
    },
    
    setEmotionalState: (emotion: EmotionalState) => {
      setCurrentEmotion(emotion);
      animationInstanceRef.current?.playTransition(emotion);
    },
    
    pauseAnimations: () => {
      animationInstanceRef.current?.pause();
    },
    
    resumeAnimations: () => {
      animationInstanceRef.current?.resume();
    },
    
    cleanup,
    
    getElement: () => elementRef.current,
    
    getCurrentTimeline: () => {
      return animationInstanceRef.current?.timeline || null;
    },
  }), []);

  // Generate CSS classes
  const cssClasses = [
    'animated-letter',
    `animated-letter--${type}`,
    `animated-letter--${currentEmotion}`,
    isVisible ? 'animated-letter--visible' : 'animated-letter--hidden',
    isHovered ? 'animated-letter--hovered' : '',
    isDragging ? 'animated-letter--dragging' : '',
    reducedMotion ? 'animated-letter--reduced-motion' : '',
    debug ? 'animated-letter--debug' : '',
    className,
  ].filter(Boolean).join(' ');

  // Combine styles
  const combinedStyles: React.CSSProperties = {
    display: 'inline-block',
    cursor: reducedMotion ? 'default' : 'pointer',
    transformOrigin: 'center center',
    backfaceVisibility: 'hidden',
    userSelect: 'none',
    position: 'relative',
    ...style,
  };

  // Debug styles
  if (debug) {
    combinedStyles.border = '1px dashed rgba(255, 0, 0, 0.3)';
    combinedStyles.backgroundColor = isVisible ? 'rgba(0, 255, 0, 0.1)' : 'rgba(255, 0, 0, 0.1)';
  }

  return (
    <span
      ref={elementRef}
      className={cssClasses}
      style={combinedStyles}
      draggable={!reducedMotion}
      tabIndex={0}
      role="button"
      aria-label={ariaLabel || `Animated letter ${children}`}
      aria-pressed={isHovered}
      data-character-id={characterId}
      data-character-type={type}
      data-emotional-state={currentEmotion}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick(e as any);
        }
      }}
    >
      {children}
      {debug && (
        <div
          style={{
            position: 'absolute',
            top: '-20px',
            left: '0',
            fontSize: '8px',
            color: 'red',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
          }}
        >
          {currentEmotion}-{isVisible ? 'vis' : 'hid'}
        </div>
      )}
    </span>
  );
});

AnimatedLetter.displayName = 'AnimatedLetter';

export default AnimatedLetter;