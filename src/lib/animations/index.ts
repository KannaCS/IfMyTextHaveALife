// Main exports for the animation system in "If My Text Have A Life"

// Core GSAP configuration and initialization
export {
  initializeGSAP,
  GSAP_CONFIG,
  ANIMATION_PRESETS,
  GSAPConfigurator,
  DeviceDetection,
  GSAPUtils
} from './gsap-config';

// Animation Manager - main orchestration system
export {
  AnimationManager,
  animationManager
} from './AnimationManager';

// Character-specific animation systems
export {
  BaseCharacterAnimation,
  LetterAnimation,
  PunctuationAnimation,
  SpaceAnimation,
  CharacterAnimationFactory,
  CHARACTER_ANIMATION_PRESETS
} from './CharacterAnimations';

// Performance optimization and monitoring
export {
  PerformanceOptimizer,
  AnimationPool,
  PerformanceMonitor,
  ViewportCuller,
  MemoryManager,
  performanceOptimizer,
  performanceMonitor,
  viewportCuller,
  memoryManager
} from './PerformanceOptimizer';

// Responsive animation system
export {
  ResponsiveAnimationManager,
  ResponsiveAnimationUtils,
  ContainerResponsiveManager,
  ResponsiveCSSManager,
  responsiveAnimationManager,
  containerResponsiveManager,
  BREAKPOINTS,
  DEFAULT_RESPONSIVE_CONFIG
} from './ResponsiveAnimations';

// Reusable animation patterns
export {
  EntrancePatterns,
  InteractionPatterns,
  EmotionalPatterns,
  TransformationPatterns,
  SceneTransitionPatterns,
  EffectPatterns,
  AnimationPatternRegistry
} from './AnimationPatterns';

// Development tools and debugging (only in development)
export {
  TimelineDebugger,
  ConsoleDebugger,
  AnimationTester,
  GSAPDebugger,
  gsapDebugger,
  consoleDebugger
} from './DebugTools';

// Re-export common GSAP types
export type { GSAPTimeline, GSAPTween } from 'gsap';
export type { AnimationPattern } from './AnimationPatterns';
export type { DeviceType, ResponsiveAnimationConfig } from './ResponsiveAnimations';
export type { DebugConfig } from './DebugTools';

// Animation system initialization function
export const initializeAnimationSystem = async () => {
  try {
    console.log('🎬 Initializing animation system...');
    
    // Initialize GSAP configuration
    initializeGSAP();
    
    // Initialize Animation Manager
    AnimationManager.initialize();
    
    // Start performance monitoring in development
    if (process.env.NODE_ENV === 'development') {
      performanceMonitor.startTracking();
      memoryManager.startAutoCleanup();
    }
    
    console.log('✅ Animation system initialized successfully');
    
    return {
      manager: animationManager,
      optimizer: performanceOptimizer,
      monitor: performanceMonitor,
    };
    
  } catch (error) {
    console.error('❌ Failed to initialize animation system:', error);
    throw error;
  }
};

// Cleanup function for proper teardown
export const cleanupAnimationSystem = () => {
  try {
    console.log('🧹 Cleaning up animation system...');
    
    // Stop performance monitoring
    performanceMonitor.stopTracking();
    memoryManager.stopAutoCleanup();
    
    // Cleanup animation manager
    animationManager.cleanup();
    
    // Cleanup performance optimizer
    performanceOptimizer.cleanup();
    
    // Cleanup viewport culler
    viewportCuller.cleanup();
    
    console.log('✅ Animation system cleaned up successfully');
    
  } catch (error) {
    console.error('❌ Error during animation system cleanup:', error);
  }
};

// Utility functions for common animation tasks
export const AnimationUtils = {
  // Create a character animation
  createCharacterAnimation: (
    element: HTMLElement,
    type: 'letter' | 'punctuation' | 'space',
    personality: any
  ) => {
    return CharacterAnimationFactory.createAnimation(element, type, personality);
  },

  // Get optimal performance level for current device
  getOptimalPerformanceLevel: () => {
    return PerformanceOptimizer.getAnimationLevel();
  },

  // Check if animations should be enabled
  shouldEnableAnimations: () => {
    const capabilities = performanceOptimizer.detectDeviceCapabilities();
    return !capabilities.reducedMotion;
  },

  // Create a timeline with device optimization
  createOptimizedTimeline: (config: any) => {
    const timeline = animationManager.createTimeline(config);
    return PerformanceOptimizer.optimizeForDevice(timeline);
  },

  // Batch animate multiple elements
  batchAnimate: (elements: HTMLElement[], animation: string, options: any = {}) => {
    const stagger = options.stagger || 0.1;
    const timeline = animationManager.createTimeline({
      chapter: options.chapter || 1,
      scene: options.scene || 'batch',
      duration: options.duration || 1,
      performanceLevel: performanceOptimizer.detectDeviceCapabilities().performanceLevel,
      accessibilityMode: performanceOptimizer.detectDeviceCapabilities().reducedMotion,
      deviceType: DeviceDetection.getInstance().getDeviceType(),
    });

    elements.forEach((element, index) => {
      timeline.add(() => {
        animationManager.playCharacterAnimation('letter', 'interaction', element, options);
      }, index * stagger);
    });

    return timeline;
  },
};

// Export configuration constants
export const ANIMATION_CONSTANTS = {
  // Common durations
  DURATIONS: {
    INSTANT: 0.1,
    QUICK: 0.3,
    NORMAL: 0.6,
    SLOW: 1.2,
    VERY_SLOW: 2.0,
  },
  
  // Common easing functions
  EASING: {
    SMOOTH: 'power2.out',
    BOUNCE: 'back.out(1.7)',
    ELASTIC: 'elastic.out(1, 0.3)',
    SNAP: 'power4.out',
    GENTLE: 'sine.inOut',
  },
  
  // Performance thresholds
  PERFORMANCE: {
    MAX_ANIMATIONS_LOW: 10,
    MAX_ANIMATIONS_MEDIUM: 25,
    MAX_ANIMATIONS_HIGH: 50,
    CULL_DISTANCE: 200,
    CLEANUP_INTERVAL: 30000,
  },
  
  // Animation scales for different devices
  SCALES: {
    MOBILE: 0.8,
    TABLET: 0.9,
    DESKTOP: 1.0,
  },
} as const;

// Default export
export default {
  initializeAnimationSystem,
  cleanupAnimationSystem,
  AnimationUtils,
  ANIMATION_CONSTANTS,
  animationManager,
  performanceOptimizer,
  performanceMonitor,
};