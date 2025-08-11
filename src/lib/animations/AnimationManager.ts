// Core Animation Manager for "If My Text Have A Life"

import { gsap } from 'gsap';
import type { 
  AnimationManager as IAnimationManager,
  TimelineConfig,
  CharacterType,
  AnimationType,
  PerformanceLevel,
  DeviceCapabilities
} from '@/types';
import { GSAPConfigurator, GSAP_CONFIG, ANIMATION_PRESETS } from './gsap-config';

export class AnimationManager implements IAnimationManager {
  private static instance: AnimationManager;
  private timelines: Map<string, GSAPTimeline> = new Map();
  private activeAnimations: Set<GSAPTimeline> = new Set();
  private isInitialized = false;
  private deviceCapabilities: DeviceCapabilities;
  private performanceLevel: PerformanceLevel;

  private constructor() {
    // Initialize GSAP configuration
    GSAPConfigurator.initialize();
    this.deviceCapabilities = GSAPConfigurator.getCapabilities();
    this.performanceLevel = this.deviceCapabilities.performanceLevel;
    
    this.setupEventListeners();
    this.isInitialized = true;
  }

  public static getInstance(): AnimationManager {
    if (!AnimationManager.instance) {
      AnimationManager.instance = new AnimationManager();
    }
    return AnimationManager.instance;
  }

  // Create a new timeline with the given configuration
  public createTimeline(config: TimelineConfig): GSAPTimeline {
    const timelineId = `timeline-${config.chapter}-${config.scene}-${Date.now()}`;
    
    // Get device-specific performance settings
    const perfConfig = GSAP_CONFIG.performance[this.performanceLevel];
    const deviceConfig = GSAP_CONFIG.devices[this.getDeviceType()];
    
    // Create timeline with appropriate settings
    const timeline = gsap.timeline({
      paused: true,
      id: timelineId,
      
      // Callbacks for monitoring
      onStart: () => this.onTimelineStart(timelineId),
      onComplete: () => this.onTimelineComplete(timelineId),
      onUpdate: () => this.onTimelineUpdate(timelineId),
    });

    // Apply accessibility settings if needed
    if (config.accessibilityMode || this.deviceCapabilities.reducedMotion) {
      timeline.timeScale(0.01); // Nearly instant animations
    }

    // Store timeline reference
    this.timelines.set(timelineId, timeline);
    this.activeAnimations.add(timeline);

    console.log(`📽️ Created timeline: ${timelineId}`, {
      chapter: config.chapter,
      scene: config.scene,
      performanceLevel: config.performanceLevel,
      deviceType: config.deviceType,
    });

    return timeline;
  }

  // Play a specific character animation
  public playCharacterAnimation(
    character: CharacterType, 
    animation: AnimationType,
    element?: HTMLElement,
    options: any = {}
  ): void {
    if (!element) {
      console.warn('No element provided for character animation');
      return;
    }

    const animationKey = `${character}-${animation}-${Date.now()}`;
    let timeline: GSAPTimeline;

    switch (character) {
      case 'letter':
        timeline = this.createLetterAnimation(element, animation, options);
        break;
      case 'punctuation':
        timeline = this.createPunctuationAnimation(element, animation, options);
        break;
      case 'space':
        timeline = this.createSpaceAnimation(element, animation, options);
        break;
      case 'word':
        timeline = this.createWordAnimation(element, animation, options);
        break;
      case 'sentence':
        timeline = this.createSentenceAnimation(element, animation, options);
        break;
      default:
        console.warn(`Unknown character type: ${character}`);
        return;
    }

    this.timelines.set(animationKey, timeline);
    this.activeAnimations.add(timeline);
    timeline.play();
  }

  // Pause all active animations
  public pauseAll(): void {
    this.activeAnimations.forEach(timeline => {
      timeline.pause();
    });
    console.log('⏸️ All animations paused');
  }

  // Resume all paused animations
  public resumeAll(): void {
    this.activeAnimations.forEach(timeline => {
      timeline.resume();
    });
    console.log('▶️ All animations resumed');
  }

  // Clean up all animations and timelines
  public cleanup(): void {
    this.timelines.forEach((timeline, key) => {
      timeline.kill();
      this.timelines.delete(key);
    });
    
    this.activeAnimations.clear();
    console.log('🧹 Animation manager cleaned up');
  }

  // Get all active timelines
  public getActiveTimelines(): Map<string, GSAPTimeline> {
    return new Map(this.timelines);
  }

  // Character-specific animation creators
  private createLetterAnimation(element: HTMLElement, animation: AnimationType, options: any): GSAPTimeline {
    const timeline = gsap.timeline();

    switch (animation) {
      case 'breathing':
        timeline.to(element, {
          ...ANIMATION_PRESETS.letterBreathing,
          ...options,
        });
        break;

      case 'awakening':
        timeline
          .fromTo(element, 
            ANIMATION_PRESETS.letterAwakening.from,
            {
              ...ANIMATION_PRESETS.letterAwakening.to,
              duration: ANIMATION_PRESETS.letterAwakening.duration,
              ease: ANIMATION_PRESETS.letterAwakening.ease,
              ...options,
            }
          );
        break;

      case 'morphing':
        timeline.to(element, {
          morphSVG: options.targetShape || 'M0,0L10,0L10,10L0,10Z',
          duration: options.duration || 1.2,
          ease: 'power3.inOut',
          ...options,
        });
        break;

      case 'interaction':
        timeline.to(element, {
          scale: options.scale || 1.1,
          rotation: options.rotation || 5,
          duration: 0.4,
          ease: 'back.out(1.7)',
          yoyo: true,
          repeat: 1,
          ...options,
        });
        break;

      default:
        console.warn(`Unknown letter animation: ${animation}`);
    }

    return timeline;
  }

  private createPunctuationAnimation(element: HTMLElement, animation: AnimationType, options: any): GSAPTimeline {
    const timeline = gsap.timeline();

    switch (animation) {
      case 'breathing':
        // Punctuation has more subtle breathing
        timeline.to(element, {
          scale: 1.01,
          duration: 3,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
          ...options,
        });
        break;

      case 'interaction':
        timeline.to(element, {
          ...ANIMATION_PRESETS.punctuationBounce,
          ...options,
        });
        break;

      default:
        // Fallback to generic animation
        this.createGenericAnimation(element, animation, options, timeline);
    }

    return timeline;
  }

  private createSpaceAnimation(element: HTMLElement, animation: AnimationType, options: any): GSAPTimeline {
    const timeline = gsap.timeline();

    switch (animation) {
      case 'breathing':
        // Spaces might have a subtle width animation
        timeline.to(element, {
          scaleX: 1.05,
          duration: 4,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
          ...options,
        });
        break;

      case 'interaction':
        // Space character interaction
        timeline.to(element, {
          backgroundColor: options.highlightColor || 'rgba(255, 255, 255, 0.1)',
          duration: 0.3,
          yoyo: true,
          repeat: 1,
          ...options,
        });
        break;

      default:
        this.createGenericAnimation(element, animation, options, timeline);
    }

    return timeline;
  }

  private createWordAnimation(element: HTMLElement, animation: AnimationType, options: any): GSAPTimeline {
    const timeline = gsap.timeline();

    switch (animation) {
      case 'morphing':
        timeline.to(element, {
          ...ANIMATION_PRESETS.wordMorphing,
          ...options,
        });
        break;

      case 'interaction':
        timeline.to(element, {
          y: -5,
          scale: 1.05,
          duration: 0.3,
          ease: 'power2.out',
          yoyo: true,
          repeat: 1,
          ...options,
        });
        break;

      default:
        this.createGenericAnimation(element, animation, options, timeline);
    }

    return timeline;
  }

  private createSentenceAnimation(element: HTMLElement, animation: AnimationType, options: any): GSAPTimeline {
    const timeline = gsap.timeline();

    switch (animation) {
      case 'transition':
        timeline.fromTo(element, 
          { opacity: 0, y: 20 },
          { 
            opacity: 1, 
            y: 0,
            duration: 1,
            ease: 'power2.out',
            ...options,
          }
        );
        break;

      default:
        this.createGenericAnimation(element, animation, options, timeline);
    }

    return timeline;
  }

  private createGenericAnimation(element: HTMLElement, animation: AnimationType, options: any, timeline: GSAPTimeline): void {
    switch (animation) {
      case 'transition':
        timeline.fromTo(element,
          { opacity: 0 },
          { opacity: 1, duration: 0.5, ...options }
        );
        break;
      
      default:
        console.warn(`Unhandled animation type: ${animation}`);
    }
  }

  // Event listeners and utility methods
  private setupEventListeners(): void {
    // Handle visibility change
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          this.pauseAll();
        } else {
          this.resumeAll();
        }
      });
    }

    // Handle reduced motion preference changes
    if (typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      mediaQuery.addEventListener('change', (e) => {
        if (e.matches) {
          this.enableReducedMotion();
        } else {
          this.disableReducedMotion();
        }
      });
    }
  }

  private enableReducedMotion(): void {
    this.activeAnimations.forEach(timeline => {
      timeline.timeScale(0.01);
    });
    console.log('♿ Reduced motion enabled');
  }

  private disableReducedMotion(): void {
    this.activeAnimations.forEach(timeline => {
      timeline.timeScale(1);
    });
    console.log('♿ Reduced motion disabled');
  }

  private getDeviceType(): 'mobile' | 'tablet' | 'desktop' {
    if (typeof window === 'undefined') return 'desktop';
    
    const width = window.innerWidth;
    if (width < 768) return 'mobile';
    if (width < 1024) return 'tablet';
    return 'desktop';
  }

  // Timeline event handlers
  private onTimelineStart(timelineId: string): void {
    console.log(`🎬 Timeline started: ${timelineId}`);
  }

  private onTimelineComplete(timelineId: string): void {
    const timeline = this.timelines.get(timelineId);
    if (timeline) {
      this.activeAnimations.delete(timeline);
    }
    console.log(`🏁 Timeline completed: ${timelineId}`);
  }

  private onTimelineUpdate(timelineId: string): void {
    // Monitor performance here if needed
    // Could implement frame rate monitoring, memory usage, etc.
  }

  // Public utility methods
  public updatePerformanceLevel(level: PerformanceLevel): void {
    this.performanceLevel = level;
    GSAPConfigurator.updatePerformanceLevel(level);
    console.log(`⚡ Performance level updated to: ${level}`);
  }

  public getPerformanceLevel(): PerformanceLevel {
    return this.performanceLevel;
  }

  public getActiveAnimationCount(): number {
    return this.activeAnimations.size;
  }

  public isReady(): boolean {
    return this.isInitialized && GSAPConfigurator.isInitialized();
  }

  // Static methods for easy access
  public static createInstance(): AnimationManager {
    return AnimationManager.getInstance();
  }

  public static initialize(): void {
    AnimationManager.getInstance();
  }
}

// Export singleton instance
export const animationManager = AnimationManager.getInstance();

// Export default
export default AnimationManager;