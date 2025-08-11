// Enhanced Performance Optimizer for "If My Text Have A Life"
// Handles animation culling, memory management, and device-specific optimizations

import { gsap } from 'gsap';
import type { 
  PerformanceLevel,
  DeviceCapabilities,
  AnimationType 
} from '@/types/animation';
import { GSAPConfigurator, GSAP_CONFIG } from './gsap-config';

export interface PerformanceMetrics {
  fps: number;
  frameTime: number;
  memoryUsage: number;
  activeAnimations: number;
  droppedFrames: number;
  averageRenderTime: number;
  lastUpdateTime: number;
  cpuUsage?: number;
}

export interface AnimationBudget {
  maxConcurrentAnimations: number;
  maxParticleCount: number;
  cullDistance: number;
  updateInterval: number;
  priorityThresholds: {
    critical: number;    // Always run
    important: number;   // Run when budget allows
    optional: number;    // Run only when performance is good
  };
}

export interface OptimizationSettings {
  enableCulling: boolean;
  enableBatching: boolean;
  enablePreloading: boolean;
  enableMemoryManagement: boolean;
  adaptiveQuality: boolean;
  performanceBudget: AnimationBudget;
  targetFPS: number;
  memoryLimit: number; // MB
}

export interface AnimationPriority {
  id: string;
  element: HTMLElement;
  timeline: GSAPTimeline;
  priority: 'critical' | 'important' | 'optional';
  lastVisible: number;
  memoryFootprint: number;
  isVisible: boolean;
  boundingRect?: DOMRect;
}

export class PerformanceOptimizer {
  private static instance: PerformanceOptimizer;
  private metrics: PerformanceMetrics;
  private settings: OptimizationSettings;
  private deviceCapabilities: DeviceCapabilities;
  private animationRegistry: Map<string, AnimationPriority> = new Map();
  private intersectionObserver?: IntersectionObserver;
  private performanceObserver?: PerformanceObserver;
  private frameTracker: {
    frameCount: number;
    lastTime: number;
    fpsHistory: number[];
    droppedFrames: number;
  };
  private memoryTracker: {
    lastCleanup: number;
    cleanupInterval: number;
    memoryHistory: number[];
  };
  private adaptiveThrottler: {
    lastAdaptation: number;
    adaptationInterval: number;
    currentLevel: PerformanceLevel;
  };

  private constructor() {
    this.deviceCapabilities = GSAPConfigurator.getCapabilities();
    this.settings = this.createOptimizationSettings();
    this.metrics = this.initializeMetrics();
    this.frameTracker = {
      frameCount: 0,
      lastTime: performance.now(),
      fpsHistory: [],
      droppedFrames: 0,
    };
    this.memoryTracker = {
      lastCleanup: Date.now(),
      cleanupInterval: 30000, // 30 seconds
      memoryHistory: [],
    };
    this.adaptiveThrottler = {
      lastAdaptation: Date.now(),
      adaptationInterval: 5000, // 5 seconds
      currentLevel: this.deviceCapabilities.performanceLevel,
    };

    this.setupPerformanceMonitoring();
    this.setupIntersectionObserver();
    this.startOptimizationLoop();
  }

  public static getInstance(): PerformanceOptimizer {
    if (!PerformanceOptimizer.instance) {
      PerformanceOptimizer.instance = new PerformanceOptimizer();
    }
    return PerformanceOptimizer.instance;
  }

  private createOptimizationSettings(): OptimizationSettings {
    const performanceConfig = GSAP_CONFIG.performance[this.deviceCapabilities.performanceLevel];
    
    return {
      enableCulling: true,
      enableBatching: true,
      enablePreloading: this.deviceCapabilities.performanceLevel !== 'low',
      enableMemoryManagement: true,
      adaptiveQuality: true,
      performanceBudget: {
        maxConcurrentAnimations: performanceConfig.maxAnimations,
        maxParticleCount: performanceConfig.particleCount,
        cullDistance: GSAP_CONFIG.limits.cullDistance,
        updateInterval: this.deviceCapabilities.performanceLevel === 'high' ? 16 : 33,
        priorityThresholds: {
          critical: 0.9,  // Always run
          important: 0.6, // Run when FPS > 36
          optional: 0.8,  // Run when FPS > 48
        },
      },
      targetFPS: performanceConfig.fps,
      memoryLimit: this.deviceCapabilities.performanceLevel === 'high' ? 100 : 
                   this.deviceCapabilities.performanceLevel === 'medium' ? 50 : 25,
    };
  }

  private initializeMetrics(): PerformanceMetrics {
    return {
      fps: this.settings.targetFPS,
      frameTime: 1000 / this.settings.targetFPS,
      memoryUsage: 0,
      activeAnimations: 0,
      droppedFrames: 0,
      averageRenderTime: 0,
      lastUpdateTime: performance.now(),
    };
  }

  private setupPerformanceMonitoring(): void {
    // Frame rate monitoring
    const monitorFrameRate = () => {
      const now = performance.now();
      const deltaTime = now - this.frameTracker.lastTime;
      this.frameTracker.lastTime = now;
      this.frameTracker.frameCount++;

      // Calculate FPS
      if (this.frameTracker.frameCount % 60 === 0) {
        const fps = 1000 / (deltaTime || 1);
        this.frameTracker.fpsHistory.push(fps);
        
        // Keep only last 10 measurements
        if (this.frameTracker.fpsHistory.length > 10) {
          this.frameTracker.fpsHistory.shift();
        }

        // Update metrics
        this.metrics.fps = this.frameTracker.fpsHistory.reduce((sum, val) => sum + val, 0) / this.frameTracker.fpsHistory.length;
        this.metrics.frameTime = deltaTime;
        this.metrics.lastUpdateTime = now;

        // Detect dropped frames
        if (deltaTime > (1000 / this.settings.targetFPS) * 1.5) {
          this.frameTracker.droppedFrames++;
          this.metrics.droppedFrames = this.frameTracker.droppedFrames;
        }
      }

      requestAnimationFrame(monitorFrameRate);
    };

    requestAnimationFrame(monitorFrameRate);

    // Memory monitoring
    if ('memory' in (performance as any)) {
      setInterval(() => {
        const memory = (performance as any).memory;
        if (memory) {
          const memoryUsageMB = memory.usedJSHeapSize / (1024 * 1024);
          this.metrics.memoryUsage = memoryUsageMB;
          this.memoryTracker.memoryHistory.push(memoryUsageMB);
          
          if (this.memoryTracker.memoryHistory.length > 20) {
            this.memoryTracker.memoryHistory.shift();
          }
        }
      }, 1000);
    }

    // Performance observer for long tasks
    if ('PerformanceObserver' in window) {
      try {
        this.performanceObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          entries.forEach((entry) => {
            if (entry.entryType === 'measure' || entry.entryType === 'longtask') {
              this.metrics.averageRenderTime = entry.duration;
            }
          });
        });

        this.performanceObserver.observe({ entryTypes: ['measure', 'longtask'] });
      } catch (error) {
        console.warn('PerformanceObserver not fully supported');
      }
    }
  }

  private setupIntersectionObserver(): void {
    if (!this.settings.enableCulling || !('IntersectionObserver' in window)) return;

    const options = {
      root: null,
      rootMargin: `${this.settings.performanceBudget.cullDistance}px`,
      threshold: [0, 0.1, 0.5, 1.0],
    };

    this.intersectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const element = entry.target as HTMLElement;
        const animationId = this.getAnimationId(element);
        
        if (animationId) {
          const animationPriority = this.animationRegistry.get(animationId);
          if (animationPriority) {
            const wasVisible = animationPriority.isVisible;
            const isVisible = entry.isIntersecting;
            
            animationPriority.isVisible = isVisible;
            animationPriority.boundingRect = entry.boundingClientRect;
            
            if (wasVisible !== isVisible) {
              this.handleVisibilityChange(animationPriority, isVisible);
            }
          }
        }
      });
    }, options);
  }

  private startOptimizationLoop(): void {
    const optimize = () => {
      const now = Date.now();
      
      // Update active animation count
      this.metrics.activeAnimations = gsap.globalTimeline.getChildren().length;
      
      // Perform periodic optimizations
      if (now - this.memoryTracker.lastCleanup > this.memoryTracker.cleanupInterval) {
        this.performMemoryCleanup();
        this.memoryTracker.lastCleanup = now;
      }

      // Adaptive performance adjustments
      if (now - this.adaptiveThrottler.lastAdaptation > this.adaptiveThrottler.adaptationInterval) {
        this.performAdaptiveOptimization();
        this.adaptiveThrottler.lastAdaptation = now;
      }

      // Budget enforcement
      this.enforcePerformanceBudget();
      
      // Schedule next optimization cycle
      setTimeout(optimize, this.settings.performanceBudget.updateInterval);
    };

    optimize();
  }

  public registerAnimation(
    id: string,
    element: HTMLElement,
    timeline: GSAPTimeline,
    priority: AnimationPriority['priority'] = 'important'
  ): void {
    const animationPriority: AnimationPriority = {
      id,
      element,
      timeline,
      priority,
      lastVisible: Date.now(),
      memoryFootprint: this.estimateMemoryFootprint(timeline),
      isVisible: true,
    };

    this.animationRegistry.set(id, animationPriority);
    
    // Start observing for culling
    if (this.intersectionObserver && this.settings.enableCulling) {
      this.intersectionObserver.observe(element);
    }

    // Set animation ID for tracking
    element.setAttribute('data-animation-id', id);
  }

  public unregisterAnimation(id: string): void {
    const animationPriority = this.animationRegistry.get(id);
    if (animationPriority) {
      // Stop observing
      if (this.intersectionObserver) {
        this.intersectionObserver.unobserve(animationPriority.element);
      }
      
      // Clean up timeline
      animationPriority.timeline.kill();
      
      // Remove from registry
      this.animationRegistry.delete(id);
    }
  }

  private handleVisibilityChange(animationPriority: AnimationPriority, isVisible: boolean): void {
    if (isVisible) {
      // Animation came into view
      animationPriority.lastVisible = Date.now();
      
      if (animationPriority.timeline.paused()) {
        // Resume only if within budget
        if (this.canResumeAnimation(animationPriority)) {
          animationPriority.timeline.resume();
        }
      }
    } else {
      // Animation went out of view
      if (animationPriority.priority !== 'critical') {
        // Pause non-critical animations when out of view
        animationPriority.timeline.pause();
      }
    }
  }

  private canResumeAnimation(animationPriority: AnimationPriority): boolean {
    const currentFPSRatio = this.metrics.fps / this.settings.targetFPS;
    const priorityThreshold = this.settings.performanceBudget.priorityThresholds[animationPriority.priority];
    
    return currentFPSRatio >= priorityThreshold;
  }

  private enforcePerformanceBudget(): void {
    const activeAnimations = Array.from(this.animationRegistry.values())
      .filter(anim => !anim.timeline.paused());

    if (activeAnimations.length <= this.settings.performanceBudget.maxConcurrentAnimations) {
      return; // Within budget
    }

    // Sort by priority and visibility
    const sortedAnimations = activeAnimations.sort((a, b) => {
      const priorityValues = { critical: 3, important: 2, optional: 1 };
      const aPriority = priorityValues[a.priority];
      const bPriority = priorityValues[b.priority];
      
      if (aPriority !== bPriority) {
        return bPriority - aPriority; // Higher priority first
      }
      
      // If same priority, prefer visible animations
      if (a.isVisible !== b.isVisible) {
        return a.isVisible ? -1 : 1;
      }
      
      // If same visibility, prefer more recently visible
      return b.lastVisible - a.lastVisible;
    });

    // Pause lowest priority animations
    const animationsToPause = sortedAnimations.slice(this.settings.performanceBudget.maxConcurrentAnimations);
    animationsToPause.forEach(animationPriority => {
      if (animationPriority.priority !== 'critical') {
        animationPriority.timeline.pause();
      }
    });
  }

  private performMemoryCleanup(): void {
    if (!this.settings.enableMemoryManagement) return;

    // Clean up completed timelines
    gsap.globalTimeline.getChildren().forEach((timeline) => {
      if (timeline.progress() === 1 && !timeline.repeat()) {
        timeline.kill();
      }
    });

    // Remove stale animation registrations
    const staleThreshold = Date.now() - 300000; // 5 minutes
    this.animationRegistry.forEach((animationPriority, id) => {
      if (!animationPriority.isVisible && animationPriority.lastVisible < staleThreshold) {
        this.unregisterAnimation(id);
      }
    });

    // Force garbage collection if available and memory usage is high
    if (this.metrics.memoryUsage > this.settings.memoryLimit * 0.8) {
      if ('gc' in window && typeof (window as any).gc === 'function') {
        (window as any).gc();
      }
    }
  }

  private performAdaptiveOptimization(): void {
    if (!this.settings.adaptiveQuality) return;

    const avgFPS = this.frameTracker.fpsHistory.reduce((sum, val) => sum + val, 0) / this.frameTracker.fpsHistory.length;
    const targetFPS = this.settings.targetFPS;
    const fpsRatio = avgFPS / targetFPS;

    // Adapt performance level based on actual performance
    if (fpsRatio < 0.7) {
      // Performance is poor, reduce quality
      this.adaptToPerformanceLevel('low');
    } else if (fpsRatio > 0.9 && this.adaptiveThrottler.currentLevel !== 'high') {
      // Performance is good, try to increase quality
      if (this.adaptiveThrottler.currentLevel === 'low') {
        this.adaptToPerformanceLevel('medium');
      } else {
        this.adaptToPerformanceLevel('high');
      }
    }
  }

  private adaptToPerformanceLevel(level: PerformanceLevel): void {
    if (level === this.adaptiveThrottler.currentLevel) return;

    const oldLevel = this.adaptiveThrottler.currentLevel;
    this.adaptiveThrottler.currentLevel = level;

    // Update performance settings
    const performanceConfig = GSAP_CONFIG.performance[level];
    this.settings.performanceBudget.maxConcurrentAnimations = performanceConfig.maxAnimations;
    this.settings.performanceBudget.maxParticleCount = performanceConfig.particleCount;
    this.settings.targetFPS = performanceConfig.fps;

    // Update GSAP configuration
    GSAPConfigurator.updatePerformanceLevel(level);

    // Adjust existing animations
    this.animationRegistry.forEach((animationPriority) => {
      if (level === 'low' && animationPriority.priority === 'optional') {
        animationPriority.timeline.pause();
      } else if (level !== 'low' && animationPriority.isVisible) {
        animationPriority.timeline.resume();
      }
    });

    console.log(`⚡ Performance adapted: ${oldLevel} → ${level} (FPS: ${this.metrics.fps.toFixed(1)})`);
  }

  private estimateMemoryFootprint(timeline: GSAPTimeline): number {
    // Rough estimation based on number of targets and properties
    const targets = timeline.getChildren().length;
    const estimatedFootprint = targets * 0.5; // KB per target
    return estimatedFootprint;
  }

  private getAnimationId(element: HTMLElement): string | null {
    return element.getAttribute('data-animation-id') ||
           element.getAttribute('data-character-id') ||
           element.closest('[data-animation-id]')?.getAttribute('data-animation-id') ||
           null;
  }

  // Public API methods
  public getMetrics(): PerformanceMetrics {
    return { ...this.metrics };
  }

  public getSettings(): OptimizationSettings {
    return { ...this.settings };
  }

  public updateSettings(newSettings: Partial<OptimizationSettings>): void {
    this.settings = { ...this.settings, ...newSettings };
  }

  public forceOptimization(): void {
    this.performMemoryCleanup();
    this.enforcePerformanceBudget();
    this.performAdaptiveOptimization();
  }

  public pauseAllNonCriticalAnimations(): void {
    this.animationRegistry.forEach((animationPriority) => {
      if (animationPriority.priority !== 'critical') {
        animationPriority.timeline.pause();
      }
    });
  }

  public resumeAllAnimations(): void {
    this.animationRegistry.forEach((animationPriority) => {
      if (animationPriority.isVisible || animationPriority.priority === 'critical') {
        animationPriority.timeline.resume();
      }
    });
  }

  public getActiveAnimationCount(): number {
    return Array.from(this.animationRegistry.values())
      .filter(anim => !anim.timeline.paused()).length;
  }

  public getMemoryUsage(): number {
    return this.metrics.memoryUsage;
  }

  public isPerformanceCritical(): boolean {
    return this.metrics.fps < (this.settings.targetFPS * 0.7) ||
           this.metrics.memoryUsage > (this.settings.memoryLimit * 0.9);
  }

  public setPerformanceLevel(level: PerformanceLevel): void {
    this.adaptToPerformanceLevel(level);
  }

  // Batch animation operations
  public batchAnimationUpdates(operations: Array<() => void>): void {
    if (!this.settings.enableBatching) {
      operations.forEach(op => op());
      return;
    }

    // Batch updates to minimize layout thrashing
    gsap.set({}, {}); // Start batch
    
    operations.forEach(operation => {
      try {
        operation();
      } catch (error) {
        console.error('Batched operation failed:', error);
      }
    });

    // Trigger batch processing
    gsap.ticker.tick();
  }

  // Create optimized timeline
  public createOptimizedTimeline(config: any): GSAPTimeline {
    const timeline = gsap.timeline({
      ...config,
      onStart: () => {
        config.onStart?.();
      },
      onUpdate: () => {
        config.onUpdate?.();
        
        // Monitor performance during animation
        if (this.isPerformanceCritical()) {
          this.forceOptimization();
        }
      },
      onComplete: () => {
        config.onComplete?.();
        
        // Clean up when animation completes
        setTimeout(() => {
          if (timeline.progress() === 1) {
            timeline.kill();
          }
        }, 100);
      },
    });

    return timeline;
  }

  public cleanup(): void {
    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
    }

    if (this.performanceObserver) {
      this.performanceObserver.disconnect();
    }

    this.animationRegistry.forEach((animationPriority) => {
      animationPriority.timeline.kill();
    });
    
    this.animationRegistry.clear();
  }
}

// Export singleton instance
export const performanceOptimizer = PerformanceOptimizer.getInstance();

export default PerformanceOptimizer;