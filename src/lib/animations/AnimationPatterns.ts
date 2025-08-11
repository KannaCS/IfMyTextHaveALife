// Reusable animation patterns for "If My Text Have A Life"

import { gsap } from 'gsap';
import type { 
  EmotionalState, 
  AnimationType,
  InteractionType,
  CharacterType 
} from '@/types';
import { ANIMATION_PRESETS } from './gsap-config';
import { ResponsiveAnimationUtils } from './ResponsiveAnimations';

// Base pattern interface
export interface AnimationPattern {
  name: string;
  description: string;
  duration: number;
  create: (elements: HTMLElement[], options?: any) => GSAPTimeline;
}

// Text entrance animations
export class EntrancePatterns {
  // Letters appearing one by one with personality
  public static letterAwakening: AnimationPattern = {
    name: 'Letter Awakening',
    description: 'Individual letters come to life with unique personalities',
    duration: 2,
    create: (elements: HTMLElement[], options: any = {}) => {
      const timeline = gsap.timeline();
      const stagger = ResponsiveAnimationUtils.getResponsiveStagger(options.stagger || 0.1);
      
      timeline.fromTo(elements, 
        { 
          opacity: 0, 
          scale: 0.3, 
          rotation: () => gsap.utils.random(-20, 20),
          y: () => gsap.utils.random(-30, 30)
        },
        { 
          opacity: 1, 
          scale: 1, 
          rotation: 0,
          y: 0,
          duration: ResponsiveAnimationUtils.getResponsiveDuration(0.8),
          ease: 'back.out(1.7)',
          stagger: {
            amount: stagger * elements.length,
            from: options.from || 'start',
            ease: 'power2.out'
          },
          ...options
        }
      );

      return timeline;
    }
  };

  // Typewriter effect with character personalities
  public static typewriterEffect: AnimationPattern = {
    name: 'Typewriter Effect',
    description: 'Text appears as if being typed, with each character having personality',
    duration: 3,
    create: (elements: HTMLElement[], options: any = {}) => {
      const timeline = gsap.timeline();
      const typingSpeed = options.typingSpeed || 0.05;

      elements.forEach((element, index) => {
        timeline.fromTo(element,
          { opacity: 0, scaleY: 0 },
          { 
            opacity: 1, 
            scaleY: 1,
            duration: 0.1,
            ease: 'power2.out',
            onComplete: () => {
              // Add a subtle bounce after typing
              gsap.to(element, {
                scale: 1.05,
                duration: 0.1,
                yoyo: true,
                repeat: 1,
                ease: 'power2.inOut'
              });
            }
          },
          index * typingSpeed
        );
      });

      return timeline;
    }
  };

  // Wave-like text entrance
  public static textWave: AnimationPattern = {
    name: 'Text Wave',
    description: 'Text flows in like a wave with smooth transitions',
    duration: 1.5,
    create: (elements: HTMLElement[], options: any = {}) => {
      const timeline = gsap.timeline();
      const amplitude = options.amplitude || 20;
      
      timeline.fromTo(elements,
        { 
          opacity: 0,
          y: amplitude,
          rotationX: 90
        },
        { 
          opacity: 1,
          y: 0,
          rotationX: 0,
          duration: ResponsiveAnimationUtils.getResponsiveDuration(1),
          ease: 'power3.out',
          stagger: {
            amount: 0.8,
            ease: 'sine.out',
            from: 'center'
          },
          ...options
        }
      );

      return timeline;
    }
  };
}

// Character interaction patterns
export class InteractionPatterns {
  // Hover effects for different character types
  public static characterHover: AnimationPattern = {
    name: 'Character Hover',
    description: 'Personality-based hover animations',
    duration: 0.3,
    create: (elements: HTMLElement[], options: any = {}) => {
      const timeline = gsap.timeline({ paused: true });
      const characterType = options.characterType || 'letter';
      
      elements.forEach(element => {
        let animation: any = {};
        
        switch (characterType) {
          case 'letter':
            animation = {
              scale: 1.1,
              y: -3,
              rotation: () => gsap.utils.random(-5, 5),
              filter: 'brightness(1.2)',
            };
            break;
          case 'punctuation':
            animation = {
              scale: 1.15,
              rotation: 15,
              transformOrigin: 'center bottom',
            };
            break;
          case 'space':
            animation = {
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              scaleX: 1.2,
            };
            break;
        }

        timeline.to(element, {
          ...animation,
          duration: 0.2,
          ease: 'power2.out'
        }, 0);
      });

      return timeline;
    }
  };

  // Click/tap interactions
  public static characterClick: AnimationPattern = {
    name: 'Character Click',
    description: 'Energetic click responses with character personality',
    duration: 0.6,
    create: (elements: HTMLElement[], options: any = {}) => {
      const timeline = gsap.timeline();
      const energy = options.energy || 0.5; // 0-1 scale
      
      elements.forEach(element => {
        timeline
          .to(element, {
            scale: 0.9,
            duration: 0.1,
            ease: 'power2.out'
          }, 0)
          .to(element, {
            scale: 1 + (energy * 0.3),
            rotation: energy * 20,
            y: -(energy * 10),
            duration: 0.3,
            ease: 'back.out(1.7)'
          }, 0.1)
          .to(element, {
            scale: 1,
            rotation: 0,
            y: 0,
            duration: 0.2,
            ease: 'power2.out'
          }, 0.4);
      });

      return timeline;
    }
  };
}

// Emotional transition patterns
export class EmotionalPatterns {
  // Excitement wave
  public static excitementWave: AnimationPattern = {
    name: 'Excitement Wave',
    description: 'Characters become excited in a wave pattern',
    duration: 2,
    create: (elements: HTMLElement[], options: any = {}) => {
      const timeline = gsap.timeline();
      
      timeline.to(elements, {
        scale: 1.2,
        y: -10,
        rotation: () => gsap.utils.random(-10, 10),
        color: options.excitedColor || '#ffdd00',
        duration: 0.4,
        ease: 'back.out(1.7)',
        stagger: {
          amount: 0.8,
          from: 'random',
          yoyo: true,
          repeat: 1
        }
      });

      return timeline;
    }
  };

  // Contemplation mode
  public static contemplation: AnimationPattern = {
    name: 'Contemplation',
    description: 'Characters enter a thoughtful, slower state',
    duration: 1.5,
    create: (elements: HTMLElement[], options: any = {}) => {
      const timeline = gsap.timeline();
      
      timeline.to(elements, {
        scale: 0.95,
        opacity: 0.8,
        filter: 'brightness(0.7) saturate(0.8)',
        duration: ResponsiveAnimationUtils.getResponsiveDuration(1.2),
        ease: 'power2.out',
        stagger: 0.05
      });

      return timeline;
    }
  };

  // Anxiety/nervousness
  public static anxiety: AnimationPattern = {
    name: 'Anxiety',
    description: 'Characters show nervous, jittery movements',
    duration: 3,
    create: (elements: HTMLElement[], options: any = {}) => {
      const timeline = gsap.timeline();
      
      elements.forEach(element => {
        timeline.to(element, {
          x: '+=2',
          duration: 0.1,
          repeat: -1,
          yoyo: true,
          ease: 'power2.inOut',
          delay: Math.random() * 0.5
        }, 0);
      });

      return timeline;
    }
  };
}

// Morphing and transformation patterns
export class TransformationPatterns {
  // Word morphing sequence
  public static wordMorph: AnimationPattern = {
    name: 'Word Morphing',
    description: 'Smooth transformation between different words',
    duration: 1.8,
    create: (elements: HTMLElement[], options: any = {}) => {
      const timeline = gsap.timeline();
      const targetWord = options.targetWord || 'TRANSFORMED';
      
      // Phase 1: Scramble
      timeline.to(elements, {
        rotation: () => gsap.utils.random(-45, 45),
        scale: () => gsap.utils.random(0.7, 1.3),
        opacity: 0.3,
        duration: 0.4,
        ease: 'power2.in',
        stagger: 0.02
      });
      
      // Phase 2: Transform
      timeline.call(() => {
        elements.forEach((element, index) => {
          if (targetWord[index]) {
            element.textContent = targetWord[index];
          }
        });
      });
      
      // Phase 3: Reveal
      timeline.to(elements, {
        rotation: 0,
        scale: 1,
        opacity: 1,
        duration: 0.6,
        ease: 'back.out(1.7)',
        stagger: 0.03
      });

      return timeline;
    }
  };

  // Letter-to-letter morphing
  public static letterMorph: AnimationPattern = {
    name: 'Letter Morphing',
    description: 'Individual letters transform into other letters',
    duration: 1.2,
    create: (elements: HTMLElement[], options: any = {}) => {
      const timeline = gsap.timeline();
      const morphTargets = options.morphTargets || [];
      
      elements.forEach((element, index) => {
        if (morphTargets[index]) {
          timeline
            .to(element, {
              scaleY: 0,
              rotation: 180,
              duration: 0.3,
              ease: 'power2.in'
            }, index * 0.1)
            .call(() => {
              element.textContent = morphTargets[index];
            })
            .to(element, {
              scaleY: 1,
              rotation: 0,
              duration: 0.4,
              ease: 'back.out(1.7)'
            });
        }
      });

      return timeline;
    }
  };
}

// Scene transition patterns
export class SceneTransitionPatterns {
  // Fade transition with stagger
  public static fadeTransition: AnimationPattern = {
    name: 'Fade Transition',
    description: 'Smooth fade out/in between scenes',
    duration: 2,
    create: (elements: HTMLElement[], options: any = {}) => {
      const timeline = gsap.timeline();
      const direction = options.direction || 'out'; // 'out' or 'in'
      
      if (direction === 'out') {
        timeline.to(elements, {
          opacity: 0,
          y: -20,
          duration: ResponsiveAnimationUtils.getResponsiveDuration(0.8),
          ease: 'power2.in',
          stagger: 0.05
        });
      } else {
        timeline.fromTo(elements, 
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: ResponsiveAnimationUtils.getResponsiveDuration(0.8),
            ease: 'power2.out',
            stagger: 0.05
          }
        );
      }

      return timeline;
    }
  };

  // Spiral exit/entrance
  public static spiralTransition: AnimationPattern = {
    name: 'Spiral Transition',
    description: 'Characters spiral out/in during scene transitions',
    duration: 1.5,
    create: (elements: HTMLElement[], options: any = {}) => {
      const timeline = gsap.timeline();
      const direction = options.direction || 'out';
      
      elements.forEach((element, index) => {
        const angle = (index * 30) % 360;
        const radius = 100 + (index * 10);
        
        if (direction === 'out') {
          timeline.to(element, {
            x: Math.cos(angle * Math.PI / 180) * radius,
            y: Math.sin(angle * Math.PI / 180) * radius,
            rotation: angle,
            scale: 0,
            opacity: 0,
            duration: 1,
            ease: 'power2.in'
          }, index * 0.02);
        } else {
          timeline.fromTo(element,
            {
              x: Math.cos(angle * Math.PI / 180) * radius,
              y: Math.sin(angle * Math.PI / 180) * radius,
              rotation: angle,
              scale: 0,
              opacity: 0
            },
            {
              x: 0,
              y: 0,
              rotation: 0,
              scale: 1,
              opacity: 1,
              duration: 1,
              ease: 'back.out(1.7)'
            },
            index * 0.02
          );
        }
      });

      return timeline;
    }
  };
}

// Special effect patterns
export class EffectPatterns {
  // Glitch effect for digital themes
  public static glitchEffect: AnimationPattern = {
    name: 'Glitch Effect',
    description: 'Digital glitch distortion effect',
    duration: 1,
    create: (elements: HTMLElement[], options: any = {}) => {
      const timeline = gsap.timeline();
      const intensity = options.intensity || 0.5;
      
      elements.forEach((element, index) => {
        timeline.to(element, {
          x: () => gsap.utils.random(-5 * intensity, 5 * intensity),
          skewX: () => gsap.utils.random(-10 * intensity, 10 * intensity),
          filter: `hue-rotate(${gsap.utils.random(-180, 180)}deg) saturate(${1 + intensity})`,
          duration: 0.1,
          repeat: 9,
          yoyo: true,
          ease: 'power2.inOut'
        }, index * 0.02);
      });

      return timeline;
    }
  };

  // Particle burst effect
  public static particleBurst: AnimationPattern = {
    name: 'Particle Burst',
    description: 'Characters explode into particles and reform',
    duration: 2.5,
    create: (elements: HTMLElement[], options: any = {}) => {
      const timeline = gsap.timeline();
      const particleCount = ResponsiveAnimationUtils.shouldEnableComplexEffects() ? 
        (options.particleCount || 20) : 5;
      
      elements.forEach(element => {
        // Create temporary particles
        const particles: HTMLElement[] = [];
        
        for (let i = 0; i < particleCount; i++) {
          const particle = element.cloneNode(true) as HTMLElement;
          particle.style.position = 'absolute';
          particle.style.pointerEvents = 'none';
          element.parentNode?.appendChild(particle);
          particles.push(particle);
          
          const angle = (i / particleCount) * 360;
          const distance = gsap.utils.random(50, 150);
          
          timeline.to(particle, {
            x: Math.cos(angle * Math.PI / 180) * distance,
            y: Math.sin(angle * Math.PI / 180) * distance,
            rotation: gsap.utils.random(-180, 180),
            scale: gsap.utils.random(0.2, 0.8),
            opacity: 0,
            duration: 1,
            ease: 'power2.out',
            onComplete: () => particle.remove()
          }, 0);
        }
        
        // Hide original, then bring back
        timeline.to(element, { opacity: 0, duration: 0.1 }, 0)
               .to(element, { opacity: 1, duration: 0.3, ease: 'power2.out' }, 1.5);
      });

      return timeline;
    }
  };
}

// Pattern registry for easy access
export class AnimationPatternRegistry {
  private static patterns: Map<string, AnimationPattern> = new Map();

  public static registerPattern(pattern: AnimationPattern): void {
    this.patterns.set(pattern.name, pattern);
  }

  public static getPattern(name: string): AnimationPattern | undefined {
    return this.patterns.get(name);
  }

  public static getAllPatterns(): AnimationPattern[] {
    return Array.from(this.patterns.values());
  }

  public static createAnimation(
    patternName: string, 
    elements: HTMLElement[], 
    options?: any
  ): GSAPTimeline | null {
    const pattern = this.getPattern(patternName);
    if (!pattern) {
      console.warn(`Animation pattern "${patternName}" not found`);
      return null;
    }
    
    return pattern.create(elements, options);
  }

  // Initialize with default patterns
  public static initialize(): void {
    // Register all entrance patterns
    Object.values(EntrancePatterns).forEach(pattern => {
      this.registerPattern(pattern);
    });

    // Register all interaction patterns
    Object.values(InteractionPatterns).forEach(pattern => {
      this.registerPattern(pattern);
    });

    // Register all emotional patterns
    Object.values(EmotionalPatterns).forEach(pattern => {
      this.registerPattern(pattern);
    });

    // Register all transformation patterns
    Object.values(TransformationPatterns).forEach(pattern => {
      this.registerPattern(pattern);
    });

    // Register all scene transition patterns
    Object.values(SceneTransitionPatterns).forEach(pattern => {
      this.registerPattern(pattern);
    });

    // Register all effect patterns
    Object.values(EffectPatterns).forEach(pattern => {
      this.registerPattern(pattern);
    });

    console.log(`🎨 Registered ${this.patterns.size} animation patterns`);
  }
}

// Initialize the registry
AnimationPatternRegistry.initialize();

// Export all pattern classes and registry
export {
  EntrancePatterns,
  InteractionPatterns,
  EmotionalPatterns,
  TransformationPatterns,
  SceneTransitionPatterns,
  EffectPatterns,
  AnimationPatternRegistry,
};

// Export pattern type
export type { AnimationPattern };