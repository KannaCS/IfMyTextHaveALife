// GSAP configuration and initialization for "If My Text Have A Life"

import { gsap } from 'gsap';
import type { PerformanceLevel, DeviceCapabilities } from '@/types';

// GSAP Configuration Constants
export const GSAP_CONFIG = {
  // Global animation settings
  defaults: {
    duration: 1,
    ease: 'power2.out',
    force3D: true,
    autoAlpha: 1,
  },
  
  // Performance levels configuration
  performance: {
    low: {
      maxAnimations: 10,
      particleCount: 20,
      complexEffects: false,
      hardware3D: false,
      fps: 30,
    },
    medium: {
      maxAnimations: 25,
      particleCount: 50,
      complexEffects: true,
      hardware3D: true,
      fps: 45,
    },
    high: {
      maxAnimations: 50,
      particleCount: 100,
      complexEffects: true,
      hardware3D: true,
      fps: 60,
    },
  },
  
  // Device-specific settings
  devices: {
    mobile: {
      maxAnimations: 8,
      reducedMotion: true,
      simplifiedEffects: true,
      preloadLimit: 3,
    },
    tablet: {
      maxAnimations: 15,
      reducedMotion: false,
      simplifiedEffects: false,
      preloadLimit: 5,
    },
    desktop: {
      maxAnimations: 30,
      reducedMotion: false,
      simplifiedEffects: false,
      preloadLimit: 10,
    },
  },
  
  // Animation timing configurations
  timing: {
    letterAwakening: { duration: 0.8, stagger: 0.1 },
    wordMorphing: { duration: 1.2, ease: 'power3.inOut' },
    sceneTransition: { duration: 1.5, ease: 'power2.inOut' },
    interactionResponse: { duration: 0.4, ease: 'back.out(1.7)' },
    breathingAnimation: { duration: 2, ease: 'sine.inOut' },
    punctuationMovement: { duration: 0.6, ease: 'elastic.out(1, 0.3)' },
  },
  
  // Accessibility configurations
  accessibility: {
    reducedMotion: {
      duration: 0.1,
      scale: 0,
      opacity: 1,
      ease: 'none',
    },
    highContrast: {
      colorMultiplier: 1.5,
      borderWidth: 2,
      focusIndicator: true,
    },
  },
  
  // Memory and performance limits
  limits: {
    maxTimelineInstances: 100,
    maxTweenInstances: 500,
    memoryCleanupInterval: 30000, // 30 seconds
    cullDistance: 200, // pixels outside viewport
  },
} as const;

// Device capability detection
export class DeviceDetection {
  private static instance: DeviceDetection;
  private capabilities: DeviceCapabilities | null = null;

  public static getInstance(): DeviceDetection {
    if (!DeviceDetection.instance) {
      DeviceDetection.instance = new DeviceDetection();
    }
    return DeviceDetection.instance;
  }

  public detectCapabilities(): DeviceCapabilities {
    if (this.capabilities) {
      return this.capabilities;
    }

    // Check if we're in a browser environment
    if (typeof window === 'undefined') {
      return this.getServerSideCapabilities();
    }

    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    const supportsWebGL = !!gl;

    // Memory detection (rough estimation)
    const memory = (navigator as any).deviceMemory || 4; // Default to 4GB if unknown
    
    // Performance level based on various factors
    const performanceLevel = this.calculatePerformanceLevel(memory, supportsWebGL);
    
    // Check for reduced motion preference
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    // Touch capability detection
    const touchEnabled = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    this.capabilities = {
      supportsWebGL,
      maxAnimations: GSAP_CONFIG.performance[performanceLevel].maxAnimations,
      performanceLevel,
      reducedMotion,
      touchEnabled,
    };

    return this.capabilities;
  }

  private calculatePerformanceLevel(memory: number, supportsWebGL: boolean): PerformanceLevel {
    // High-end devices
    if (memory >= 8 && supportsWebGL) return 'high';
    
    // Mid-range devices
    if (memory >= 4 && supportsWebGL) return 'medium';
    
    // Low-end devices
    return 'low';
  }

  private getServerSideCapabilities(): DeviceCapabilities {
    // Conservative defaults for server-side rendering
    return {
      supportsWebGL: false,
      maxAnimations: GSAP_CONFIG.performance.low.maxAnimations,
      performanceLevel: 'low',
      reducedMotion: false,
      touchEnabled: false,
    };
  }

  public getDeviceType(): 'mobile' | 'tablet' | 'desktop' {
    if (typeof window === 'undefined') return 'desktop';
    
    const width = window.innerWidth;
    
    if (width < 768) return 'mobile';
    if (width < 1024) return 'tablet';
    return 'desktop';
  }
}

// GSAP Global Configuration
export class GSAPConfigurator {
  private static initialized = false;
  private static deviceCapabilities: DeviceCapabilities;

  public static initialize(): void {
    if (this.initialized) return;

    // Detect device capabilities
    this.deviceCapabilities = DeviceDetection.getInstance().detectCapabilities();
    
    // Set global GSAP defaults
    gsap.defaults(GSAP_CONFIG.defaults);
    
    // Configure GSAP for performance
    this.configurePerformance();
    
    // Set up global ticker settings
    this.configureTicker();
    
    // Handle reduced motion preferences
    this.configureAccessibility();
    
    // Set up memory management
    this.setupMemoryManagement();

    this.initialized = true;
    
    console.log('🎬 GSAP initialized with configuration:', {
      performanceLevel: this.deviceCapabilities.performanceLevel,
      supportsWebGL: this.deviceCapabilities.supportsWebGL,
      reducedMotion: this.deviceCapabilities.reducedMotion,
      deviceType: DeviceDetection.getInstance().getDeviceType(),
    });
  }

  private static configurePerformance(): void {
    const perfConfig = GSAP_CONFIG.performance[this.deviceCapabilities.performanceLevel];
    
    // Set appropriate performance settings
    gsap.config({
      force3D: perfConfig.hardware3D,
      nullTargetWarn: false, // Reduce console warnings in production
    });

    // Configure timeline limits based on device capabilities
    gsap.globalTimeline.eventCallback('onUpdate', this.performanceMonitor);
  }

  private static configureTicker(): void {
    const perfConfig = GSAP_CONFIG.performance[this.deviceCapabilities.performanceLevel];
    
    // Set target FPS based on device capabilities
    gsap.ticker.fps(perfConfig.fps);
    
    // Enable lag smoothing for better performance
    gsap.ticker.lagSmoothing(500, 33);
  }

  private static configureAccessibility(): void {
    if (this.deviceCapabilities.reducedMotion) {
      // Override all animations with reduced motion settings
      gsap.defaults(GSAP_CONFIG.accessibility.reducedMotion);
      
      // Disable complex animations
      gsap.set('.gsap-animation', { 
        duration: 0.01,
        ease: 'none'
      });
    }
  }

  private static setupMemoryManagement(): void {
    // Set up periodic cleanup
    setInterval(() => {
      this.cleanupInactiveTimelines();
    }, GSAP_CONFIG.limits.memoryCleanupInterval);

    // Handle page visibility changes
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          gsap.globalTimeline.pause();
        } else {
          gsap.globalTimeline.resume();
        }
      });
    }
  }

  private static performanceMonitor(): void {
    // Monitor performance and adjust if needed
    const activeAnimations = gsap.globalTimeline.getChildren().length;
    
    if (activeAnimations > GSAP_CONFIG.limits.maxTweenInstances) {
      console.warn('⚠️ Too many active animations, consider optimizing');
      // Could implement automatic animation culling here
    }
  }

  private static cleanupInactiveTimelines(): void {
    // Clean up completed and inactive timelines
    gsap.globalTimeline.getChildren().forEach((timeline) => {
      if (timeline.progress() === 1 && !timeline.repeat()) {
        timeline.kill();
      }
    });
  }

  // Public methods for runtime configuration
  public static updatePerformanceLevel(level: PerformanceLevel): void {
    this.deviceCapabilities.performanceLevel = level;
    this.configurePerformance();
  }

  public static getCapabilities(): DeviceCapabilities {
    return this.deviceCapabilities;
  }

  public static isInitialized(): boolean {
    return this.initialized;
  }
}

// Animation-specific configurations
export const ANIMATION_PRESETS = {
  // Letter animations
  letterBreathing: {
    scale: 1.02,
    duration: 2,
    ease: 'sine.inOut',
    repeat: -1,
    yoyo: true,
  },
  
  letterAwakening: {
    from: { opacity: 0, scale: 0.8, rotation: -5 },
    to: { opacity: 1, scale: 1, rotation: 0 },
    duration: 0.8,
    ease: 'back.out(1.7)',
  },
  
  // Word morphing
  wordMorphing: {
    duration: 1.2,
    ease: 'power3.inOut',
    stagger: 0.05,
  },
  
  // Punctuation movements
  punctuationBounce: {
    y: -10,
    duration: 0.6,
    ease: 'bounce.out',
    repeat: 1,
    yoyo: true,
  },
  
  // Scene transitions
  sceneTransitionIn: {
    from: { opacity: 0, y: 50 },
    to: { opacity: 1, y: 0 },
    duration: 1.5,
    ease: 'power2.out',
    stagger: 0.1,
  },
  
  sceneTransitionOut: {
    to: { opacity: 0, y: -50 },
    duration: 1,
    ease: 'power2.in',
    stagger: 0.05,
  },
} as const;

// Utility functions for common GSAP operations
export const GSAPUtils = {
  // Set up element for animation
  prepareElement(element: HTMLElement): void {
    gsap.set(element, {
      transformOrigin: 'center center',
      backfaceVisibility: 'hidden',
      perspective: 1000,
    });
  },

  // Create responsive timeline
  createResponsiveTimeline(config: any): GSAPTimeline {
    const deviceType = DeviceDetection.getInstance().getDeviceType();
    const deviceConfig = GSAP_CONFIG.devices[deviceType];
    
    const timeline = gsap.timeline({
      ...config,
      paused: deviceConfig.reducedMotion && !config.forcePlay,
    });

    return timeline;
  },

  // Cleanup timeline properly
  cleanupTimeline(timeline: GSAPTimeline): void {
    timeline.pause();
    timeline.kill();
  },

  // Check if animation should be enabled
  shouldAnimate(): boolean {
    const capabilities = GSAPConfigurator.getCapabilities();
    return !capabilities.reducedMotion;
  },
};

// Export main initialization function
export const initializeGSAP = () => {
  GSAPConfigurator.initialize();
};

// Export default configuration
export default GSAP_CONFIG;