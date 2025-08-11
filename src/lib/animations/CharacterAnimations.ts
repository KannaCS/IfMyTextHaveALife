// Character-specific animation systems for "If My Text Have A Life"

import { gsap } from 'gsap';
import type { 
  CharacterPersonality,
  LetterPersonality,
  PunctuationPersonality,
  EmotionalState,
  InteractionType,
  AnimationType
} from '@/types';
import { ANIMATION_PRESETS, GSAPUtils } from './gsap-config';

// Base class for all character animations
export abstract class BaseCharacterAnimation {
  protected element: HTMLElement;
  protected timeline: GSAPTimeline;
  protected personality: CharacterPersonality;
  protected currentState: EmotionalState = 'neutral';
  protected isAnimating = false;

  constructor(element: HTMLElement, personality: CharacterPersonality) {
    this.element = element;
    this.personality = personality;
    this.timeline = gsap.timeline({ paused: true });
    
    // Prepare element for animations
    GSAPUtils.prepareElement(element);
    
    // Set initial properties based on personality
    this.applyPersonalityTraits();
  }

  // Abstract methods that must be implemented by subclasses
  abstract playIdle(): void;
  abstract playInteraction(type: InteractionType): void;
  abstract playTransition(to: EmotionalState): void;

  // Common methods available to all character types
  public playAnimation(type: AnimationType, options: any = {}): void {
    if (this.isAnimating && !options.interrupt) return;
    
    this.isAnimating = true;
    
    switch (type) {
      case 'breathing':
        this.playIdle();
        break;
      case 'awakening':
        this.playAwakening(options);
        break;
      case 'interaction':
        this.playInteraction(options.interactionType || 'hover');
        break;
      case 'transition':
        this.playTransition(options.toState || 'excited');
        break;
      case 'morphing':
        this.playMorphing(options);
        break;
    }
  }

  protected playAwakening(options: any = {}): void {
    this.timeline.clear();
    this.timeline
      .fromTo(this.element, 
        { 
          opacity: 0, 
          scale: 0.8, 
          rotation: -5 
        },
        { 
          opacity: 1, 
          scale: 1, 
          rotation: 0,
          duration: options.duration || 0.8,
          ease: 'back.out(1.7)',
          onComplete: () => {
            this.isAnimating = false;
            this.playIdle(); // Start idle animation after awakening
          }
        }
      );
    
    this.timeline.play();
  }

  protected playMorphing(options: any = {}): void {
    if (!options.targetElement) return;
    
    this.timeline.clear();
    this.timeline
      .to(this.element, {
        scale: 0.8,
        rotation: 10,
        duration: 0.3,
        ease: 'power2.in'
      })
      .set(this.element, { innerHTML: options.targetContent || this.element.innerHTML })
      .to(this.element, {
        scale: 1,
        rotation: 0,
        duration: 0.5,
        ease: 'back.out(1.7)',
        onComplete: () => {
          this.isAnimating = false;
        }
      });
    
    this.timeline.play();
  }

  protected applyPersonalityTraits(): void {
    // Base implementation - adjust animation speeds based on personality
    const energyMultiplier = 0.5 + (this.personality.energy * 0.5);
    this.timeline.timeScale(energyMultiplier);
    
    // Apply visual traits based on personality
    gsap.set(this.element, {
      filter: `brightness(${0.8 + this.personality.energy * 0.4})`,
    });
  }

  public cleanup(): void {
    this.timeline.kill();
    this.isAnimating = false;
  }

  public pause(): void {
    this.timeline.pause();
  }

  public resume(): void {
    this.timeline.resume();
  }
}

// Letter-specific animations
export class LetterAnimation extends BaseCharacterAnimation {
  protected letterPersonality: LetterPersonality;

  constructor(element: HTMLElement, personality: LetterPersonality) {
    super(element, personality);
    this.letterPersonality = personality;
  }

  public playIdle(): void {
    this.timeline.clear();
    
    // Breathing animation with personality variations
    const breathingIntensity = 0.98 + (this.letterPersonality.animationIntensity * 0.04);
    const breathingSpeed = 1.5 + (this.personality.energy * 1);
    
    this.timeline
      .to(this.element, {
        scale: breathingIntensity,
        duration: breathingSpeed,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      });
    
    this.timeline.play();
  }

  public playInteraction(type: InteractionType): void {
    const currentTimeline = gsap.timeline();
    
    switch (type) {
      case 'hover':
        currentTimeline.to(this.element, {
          scale: 1.1,
          y: -2,
          duration: 0.3,
          ease: 'power2.out',
          onComplete: () => {
            this.isAnimating = false;
          }
        });
        break;
        
      case 'click':
        currentTimeline
          .to(this.element, {
            scale: 0.95,
            duration: 0.1,
            ease: 'power2.out'
          })
          .to(this.element, {
            scale: 1.15,
            rotation: this.personality.energy * 10,
            duration: 0.4,
            ease: 'back.out(1.7)'
          })
          .to(this.element, {
            scale: 1,
            rotation: 0,
            duration: 0.3,
            ease: 'power2.out',
            onComplete: () => {
              this.isAnimating = false;
              this.playIdle();
            }
          });
        break;
        
      case 'drag':
        currentTimeline.to(this.element, {
          scale: 1.2,
          rotation: 5,
          filter: 'brightness(1.2)',
          duration: 0.2,
          ease: 'power2.out',
          onComplete: () => {
            this.isAnimating = false;
          }
        });
        break;
    }
    
    currentTimeline.play();
  }

  public playTransition(to: EmotionalState): void {
    this.currentState = to;
    const currentTimeline = gsap.timeline();
    
    switch (to) {
      case 'excited':
        currentTimeline
          .to(this.element, {
            scale: 1.3,
            y: -10,
            rotation: 15,
            duration: 0.4,
            ease: 'back.out(2)'
          })
          .to(this.element, {
            scale: 1,
            y: 0,
            rotation: 0,
            duration: 0.6,
            ease: 'bounce.out',
            onComplete: () => {
              this.isAnimating = false;
              this.playIdle();
            }
          });
        break;
        
      case 'contemplative':
        currentTimeline.to(this.element, {
          scale: 0.95,
          filter: 'brightness(0.8) saturate(0.7)',
          duration: 1,
          ease: 'power2.out',
          onComplete: () => {
            this.isAnimating = false;
            this.playIdle();
          }
        });
        break;
        
      case 'anxious':
        currentTimeline.to(this.element, {
          x: '+=2',
          duration: 0.1,
          ease: 'power2.inOut',
          repeat: 5,
          yoyo: true,
          onComplete: () => {
            this.isAnimating = false;
            this.playIdle();
          }
        });
        break;
        
      case 'joyful':
        currentTimeline
          .to(this.element, {
            scale: 1.2,
            y: -5,
            rotation: 10,
            duration: 0.3,
            ease: 'power2.out'
          })
          .to(this.element, {
            scale: 1,
            y: 0,
            rotation: 0,
            duration: 0.5,
            ease: 'bounce.out',
            onComplete: () => {
              this.isAnimating = false;
              this.playIdle();
            }
          });
        break;
    }
    
    currentTimeline.play();
  }

  // Letter-specific methods
  public playBreathing(): void {
    this.playIdle();
  }

  public playAwakeningSequence(): void {
    this.playAwakening({ duration: 0.8 });
  }

  public playMorphingSequence(targetLetter: string): void {
    this.playMorphing({ 
      targetContent: targetLetter,
      duration: 1.2 
    });
  }
}

// Punctuation-specific animations
export class PunctuationAnimation extends BaseCharacterAnimation {
  protected punctuationPersonality: PunctuationPersonality;
  
  constructor(element: HTMLElement, personality: PunctuationPersonality) {
    super(element, personality);
    this.punctuationPersonality = personality;
  }

  public playIdle(): void {
    this.timeline.clear();
    
    // Different idle animations based on punctuation type
    switch (this.punctuationPersonality.role) {
      case 'period':
        // Wise, measured breathing
        this.timeline.to(this.element, {
          scale: 1.01,
          duration: 3,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        });
        break;
        
      case 'comma':
        // Quick, connecting movements
        this.timeline.to(this.element, {
          x: '+=1',
          duration: 1,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        });
        break;
        
      case 'exclamation':
        // Bouncy, enthusiastic
        this.timeline.to(this.element, {
          y: -2,
          scale: 1.02,
          duration: 0.8,
          ease: 'bounce.inOut',
          repeat: -1,
          yoyo: true,
        });
        break;
        
      case 'question':
        // Tilting, curious movements
        this.timeline.to(this.element, {
          rotation: 3,
          duration: 2,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        });
        break;
    }
    
    this.timeline.play();
  }

  public playInteraction(type: InteractionType): void {
    const currentTimeline = gsap.timeline();
    
    switch (this.punctuationPersonality.role) {
      case 'period':
        currentTimeline.to(this.element, {
          scale: 1.3,
          duration: 0.6,
          ease: 'power2.out',
          yoyo: true,
          repeat: 1,
          onComplete: () => {
            this.isAnimating = false;
          }
        });
        break;
        
      case 'exclamation':
        currentTimeline.to(this.element, {
          ...ANIMATION_PRESETS.punctuationBounce,
          onComplete: () => {
            this.isAnimating = false;
            this.playIdle();
          }
        });
        break;
        
      case 'question':
        currentTimeline
          .to(this.element, {
            rotation: 20,
            scale: 1.1,
            duration: 0.3,
            ease: 'power2.out'
          })
          .to(this.element, {
            rotation: 0,
            scale: 1,
            duration: 0.4,
            ease: 'back.out(1.7)',
            onComplete: () => {
              this.isAnimating = false;
              this.playIdle();
            }
          });
        break;
    }
    
    currentTimeline.play();
  }

  public playTransition(to: EmotionalState): void {
    this.currentState = to;
    // Punctuation has more subtle emotional transitions
    const currentTimeline = gsap.timeline();
    
    currentTimeline.to(this.element, {
      filter: this.getEmotionalFilter(to),
      duration: 1,
      ease: 'power2.out',
      onComplete: () => {
        this.isAnimating = false;
        this.playIdle();
      }
    });
    
    currentTimeline.play();
  }

  private getEmotionalFilter(emotion: EmotionalState): string {
    switch (emotion) {
      case 'excited': return 'brightness(1.2) saturate(1.3)';
      case 'contemplative': return 'brightness(0.8) saturate(0.7)';
      case 'anxious': return 'brightness(0.9) contrast(1.2)';
      case 'joyful': return 'brightness(1.1) saturate(1.2) hue-rotate(10deg)';
      case 'melancholic': return 'brightness(0.7) saturate(0.5)';
      default: return 'none';
    }
  }
}

// Space character animations (for the Librarian)
export class SpaceAnimation extends BaseCharacterAnimation {
  
  public playIdle(): void {
    this.timeline.clear();
    
    // Subtle width pulsing for spaces
    this.timeline.to(this.element, {
      scaleX: 1.02,
      duration: 4,
      ease: 'sine.inOut',
      repeat: -1,
      yoyo: true,
    });
    
    this.timeline.play();
  }

  public playInteraction(type: InteractionType): void {
    const currentTimeline = gsap.timeline();
    
    currentTimeline.to(this.element, {
      backgroundColor: 'rgba(255, 255, 255, 0.1)',
      scaleX: 1.1,
      duration: 0.3,
      ease: 'power2.out',
      yoyo: true,
      repeat: 1,
      onComplete: () => {
        this.isAnimating = false;
      }
    });
    
    currentTimeline.play();
  }

  public playTransition(to: EmotionalState): void {
    this.currentState = to;
    // Spaces have very subtle transitions
    const currentTimeline = gsap.timeline();
    
    currentTimeline.to(this.element, {
      opacity: to === 'contemplative' ? 0.7 : 1,
      duration: 2,
      ease: 'power2.out',
      onComplete: () => {
        this.isAnimating = false;
        this.playIdle();
      }
    });
    
    currentTimeline.play();
  }
}

// Factory for creating character animations
export class CharacterAnimationFactory {
  public static createAnimation(
    element: HTMLElement,
    type: 'letter' | 'punctuation' | 'space',
    personality: CharacterPersonality
  ): BaseCharacterAnimation {
    
    switch (type) {
      case 'letter':
        return new LetterAnimation(element, personality as LetterPersonality);
      case 'punctuation':
        return new PunctuationAnimation(element, personality as PunctuationPersonality);
      case 'space':
        return new SpaceAnimation(element, personality);
      default:
        throw new Error(`Unknown character animation type: ${type}`);
    }
  }
}

// Animation presets for different character personalities
export const CHARACTER_ANIMATION_PRESETS = {
  // Letter personality presets
  energeticLetter: {
    energy: 0.9,
    curiosity: 0.8,
    sociability: 0.7,
    stability: 0.6,
    fontSize: 1.1,
    fontWeight: 600,
    animationIntensity: 0.8,
  } as LetterPersonality,
  
  calmLetter: {
    energy: 0.3,
    curiosity: 0.5,
    sociability: 0.4,
    stability: 0.9,
    fontSize: 1.0,
    fontWeight: 400,
    animationIntensity: 0.3,
  } as LetterPersonality,
  
  // Punctuation personality presets
  wisePeriod: {
    energy: 0.2,
    curiosity: 0.8,
    sociability: 0.6,
    stability: 0.9,
    role: 'period',
    wisdom: 0.9,
    connectivity: 0.7,
    enthusiasm: 0.2,
    inquisitiveness: 0.3,
  } as PunctuationPersonality,
  
  excitedExclamation: {
    energy: 0.9,
    curiosity: 0.6,
    sociability: 0.9,
    stability: 0.4,
    role: 'exclamation',
    wisdom: 0.3,
    connectivity: 0.5,
    enthusiasm: 0.9,
    inquisitiveness: 0.4,
  } as PunctuationPersonality,
  
  curiousQuestion: {
    energy: 0.7,
    curiosity: 0.9,
    sociability: 0.8,
    stability: 0.5,
    role: 'question',
    wisdom: 0.6,
    connectivity: 0.7,
    enthusiasm: 0.6,
    inquisitiveness: 0.9,
  } as PunctuationPersonality,
};

// Export main classes and factory
export {
  BaseCharacterAnimation,
  LetterAnimation,
  PunctuationAnimation,
  SpaceAnimation,
  CharacterAnimationFactory,
};