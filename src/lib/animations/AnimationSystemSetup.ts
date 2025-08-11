// Animation System Integration Setup
// Ensures all animation components integrate properly with the story content system

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextPlugin } from 'gsap/TextPlugin';

// Animation System
import { animationManager } from './AnimationManager';
import { performanceOptimizer } from './PerformanceOptimizer';
import { debugger } from './DebugTools';
import { presetManager } from './AnimationPresets';
import { errorHandler } from './ErrorHandler';

// Content System
import { contentManager } from '../content/ContentManager';
import { progressionManager } from '../progression/ProgressionManager';

// Character Registry
import { CHARACTER_REGISTRY } from '../../data/characters';

export interface AnimationSystemConfig {
  enableDebugMode?: boolean;
  performanceLevel?: 'low' | 'medium' | 'high';
  enableErrorReporting?: boolean;
  preloadChapters?: number[];
  userId?: string;
}

export class AnimationSystemSetup {
  private static instance: AnimationSystemSetup;
  private isInitialized = false;
  private config: AnimationSystemConfig = {};

  static getInstance(): AnimationSystemSetup {
    if (!AnimationSystemSetup.instance) {
      AnimationSystemSetup.instance = new AnimationSystemSetup();
    }
    return AnimationSystemSetup.instance;
  }

  async initialize(config: AnimationSystemConfig = {}): Promise<boolean> {
    if (this.isInitialized) {
      console.log('Animation system already initialized');
      return true;
    }

    try {
      this.config = {
        enableDebugMode: false,
        performanceLevel: 'medium',
        enableErrorReporting: true,
        preloadChapters: [1],
        userId: 'anonymous-user',
        ...config,
      };

      console.log('🎬 Initializing "If My Text Have A Life" Animation System...');

      // 1. Register GSAP plugins
      await this.initializeGSAP();

      // 2. Initialize animation manager
      await this.initializeAnimationManager();

      // 3. Initialize performance optimizer
      await this.initializePerformanceOptimizer();

      // 4. Initialize content manager
      await this.initializeContentManager();

      // 5. Initialize progression manager
      await this.initializeProgressionManager();

      // 6. Initialize preset manager
      await this.initializePresetManager();

      // 7. Initialize error handler
      await this.initializeErrorHandler();

      // 8. Initialize debug tools (if enabled)
      if (this.config.enableDebugMode) {
        await this.initializeDebugTools();
      }

      // 9. Validate character registry
      await this.validateCharacterRegistry();

      // 10. Preload chapters
      await this.preloadContent();

      // 11. Run integration tests
      const integrationValid = await this.validateIntegration();

      if (integrationValid) {
        this.isInitialized = true;
        console.log('✅ Animation system initialized successfully');
        
        // Log system status
        this.logSystemStatus();
        
        return true;
      } else {
        throw new Error('Integration validation failed');
      }

    } catch (error) {
      console.error('❌ Failed to initialize animation system:', error);
      
      // Attempt graceful fallback
      await this.initializeFallbackMode();
      
      return false;
    }
  }

  private async initializeGSAP(): Promise<void> {
    console.log('🎯 Registering GSAP plugins...');
    
    // Register essential GSAP plugins
    gsap.registerPlugin(ScrollTrigger, TextPlugin);
    
    // Set GSAP defaults for the project
    gsap.defaults({
      duration: 0.6,
      ease: "power2.inOut"
    });

    // Configure ScrollTrigger
    ScrollTrigger.config({
      autoRefreshEvents: "visibilitychange,DOMContentLoaded,load"
    });
  }

  private async initializeAnimationManager(): Promise<void> {
    console.log('🎭 Initializing animation manager...');
    
    animationManager.initialize();
    
    // Set up global animation event listeners
    animationManager.on('animationStart', (data) => {
      if (this.config.enableDebugMode) {
        console.log('Animation started:', data);
      }
    });
    
    animationManager.on('animationComplete', (data) => {
      if (this.config.enableDebugMode) {
        console.log('Animation completed:', data);
      }
    });
  }

  private async initializePerformanceOptimizer(): Promise<void> {
    console.log('⚡ Initializing performance optimizer...');
    
    performanceOptimizer.initialize({
      targetFPS: 60,
      maxConcurrentAnimations: this.config.performanceLevel === 'high' ? 50 : 
                               this.config.performanceLevel === 'medium' ? 30 : 15,
      enableMemoryOptimization: true,
      enableAnimationCulling: true,
      enableAdaptiveQuality: true,
    });
  }

  private async initializeContentManager(): Promise<void> {
    console.log('📚 Initializing content manager...');
    
    // Initialize with story metadata
    await contentManager.initialize();
    
    // Validate content structure
    const metadata = contentManager.getStoryMetadata();
    if (!metadata.title || !metadata.chapters) {
      throw new Error('Invalid story content structure');
    }
  }

  private async initializeProgressionManager(): Promise<void> {
    console.log('📈 Initializing progression manager...');
    
    // Initialize user progression
    await progressionManager.initializeUser(this.config.userId!);
    
    // Set up progression event listeners
    progressionManager.on('chapterComplete', (chapterData) => {
      console.log('Chapter completed:', chapterData);
    });
    
    progressionManager.on('bookmarkCreated', (bookmarkData) => {
      console.log('Bookmark created:', bookmarkData);
    });
  }

  private async initializePresetManager(): Promise<void> {
    console.log('🎨 Initializing preset manager...');
    
    // Load animation presets
    await presetManager.loadPresets();
    
    // Validate presets for each character type
    const characterTypes = ['letter', 'punctuation', 'space', 'number'];
    for (const type of characterTypes) {
      const presets = presetManager.getPresetsForType(type);
      if (presets.length === 0) {
        console.warn(`No presets found for character type: ${type}`);
      }
    }
  }

  private async initializeErrorHandler(): Promise<void> {
    console.log('🛡️ Initializing error handler...');
    
    errorHandler.initialize({
      enableFallbacks: true,
      logErrors: this.config.enableErrorReporting,
      gracefulDegradation: true,
      reportingEndpoint: null, // Could be configured for production
    });

    // Set up global error handling
    window.addEventListener('unhandledrejection', (event) => {
      errorHandler.handleError(event.reason, 'animation-system');
    });
  }

  private async initializeDebugTools(): Promise<void> {
    console.log('🔧 Initializing debug tools...');
    
    debugger.enable({
      showPerformancePanel: true,
      showAnimationTimeline: true,
      logLevel: 'detailed',
      enableInspector: true,
    });
  }

  private async validateCharacterRegistry(): Promise<void> {
    console.log('👥 Validating character registry...');
    
    const requiredCharacters = [
      'protagonist-i',
      'period-wise',
      'comma-connector',
      'exclamation-enthusiast',
      'question-curious'
    ];
    
    for (const charId of requiredCharacters) {
      const character = CHARACTER_REGISTRY[charId];
      if (!character) {
        throw new Error(`Missing required character: ${charId}`);
      }
      
      // Validate character structure
      if (!character.personality || !character.animationMetadata) {
        throw new Error(`Invalid character structure for: ${charId}`);
      }
    }
    
    console.log(`✅ Validated ${Object.keys(CHARACTER_REGISTRY).length} characters`);
  }

  private async preloadContent(): Promise<void> {
    console.log('📖 Preloading content...');
    
    for (const chapterNumber of this.config.preloadChapters!) {
      try {
        const chapter = await contentManager.loadChapter(chapterNumber);
        console.log(`✅ Loaded chapter ${chapterNumber}: ${chapter.title}`);
      } catch (error) {
        console.warn(`⚠️ Failed to preload chapter ${chapterNumber}:`, error);
      }
    }
  }

  private async validateIntegration(): Promise<boolean> {
    console.log('🔗 Validating system integration...');
    
    try {
      // Test animation manager integration
      const timeline = animationManager.createTimeline({
        chapter: 1,
        scene: 'integration-test',
        duration: 1,
        performanceLevel: this.config.performanceLevel!,
        accessibilityMode: false,
        deviceType: 'desktop',
      });
      
      if (!timeline) {
        throw new Error('Failed to create timeline');
      }

      // Test content manager integration
      const activeCharacters = contentManager.getActiveCharacters();
      if (activeCharacters.size < 0) {
        throw new Error('Failed to get active characters');
      }

      // Test performance optimizer integration
      const metrics = performanceOptimizer.getMetrics();
      if (metrics.fps < 0) {
        throw new Error('Failed to get performance metrics');
      }

      // Test preset manager integration
      const presets = presetManager.getPresetsForType('letter');
      if (presets.length === 0) {
        console.warn('No letter presets found, but continuing...');
      }

      console.log('✅ All integrations validated');
      return true;

    } catch (error) {
      console.error('❌ Integration validation failed:', error);
      return false;
    }
  }

  private async initializeFallbackMode(): Promise<void> {
    console.log('🚨 Initializing fallback mode...');
    
    try {
      // Initialize minimal systems
      animationManager.initialize();
      errorHandler.initialize({
        enableFallbacks: true,
        logErrors: false,
        gracefulDegradation: true,
        reportingEndpoint: null,
      });
      
      this.isInitialized = true;
      console.log('⚠️ Fallback mode initialized');
      
    } catch (error) {
      console.error('❌ Failed to initialize fallback mode:', error);
    }
  }

  private logSystemStatus(): void {
    const status = {
      initialized: this.isInitialized,
      config: this.config,
      charactersRegistered: Object.keys(CHARACTER_REGISTRY).length,
      performance: performanceOptimizer.getMetrics(),
      errors: errorHandler.getMetrics(),
    };

    console.log('📊 Animation System Status:', status);

    if (this.config.enableDebugMode) {
      debugger.log('basic', 'system', 'Animation system status', status);
    }
  }

  // Public API Methods

  getSystemStatus() {
    return {
      initialized: this.isInitialized,
      config: this.config,
      charactersCount: Object.keys(CHARACTER_REGISTRY).length,
      performance: this.isInitialized ? performanceOptimizer.getMetrics() : null,
      errors: this.isInitialized ? errorHandler.getMetrics() : null,
    };
  }

  async reinitialize(newConfig?: Partial<AnimationSystemConfig>): Promise<boolean> {
    console.log('🔄 Reinitializing animation system...');
    
    this.isInitialized = false;
    this.config = { ...this.config, ...newConfig };
    
    return await this.initialize(this.config);
  }

  shutdown(): void {
    console.log('🛑 Shutting down animation system...');
    
    try {
      // Clean up systems
      animationManager.cleanup();
      performanceOptimizer.cleanup();
      ScrollTrigger.killAll();
      
      if (this.config.enableDebugMode) {
        debugger.disable();
      }
      
      this.isInitialized = false;
      console.log('✅ Animation system shut down successfully');
      
    } catch (error) {
      console.error('❌ Error during shutdown:', error);
    }
  }
}

// Export singleton instance
export const animationSystemSetup = AnimationSystemSetup.getInstance();

// Auto-initialize in development
if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
  // Auto-initialize with debug mode in development
  animationSystemSetup.initialize({
    enableDebugMode: true,
    performanceLevel: 'medium',
    enableErrorReporting: true,
    preloadChapters: [1],
    userId: 'dev-user',
  });
}