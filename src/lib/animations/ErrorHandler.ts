// Error Handling and Fallback Animation System for "If My Text Have A Life"
// Ensures graceful degradation and recovery from animation failures

import { gsap } from 'gsap';
import type { 
  EmotionalState,
  AnimationType,
  InteractionType,
  PerformanceLevel 
} from '@/types/animation';
import type { StoryCharacter } from '@/types/storyContent';
import { performanceOptimizer } from './PerformanceOptimizer';
import { debugger } from './DebugTools';

export interface AnimationError {
  id: string;
  type: 'timeline_failure' | 'element_missing' | 'preset_not_found' | 'performance_critical' | 'network_error' | 'unknown';
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  context: {
    characterId?: string;
    sceneId?: string;
    animationType?: AnimationType;
    element?: HTMLElement | null;
    timeline?: GSAPTimeline | null;
    stack?: string;
    timestamp: number;
  };
  recoveryAction?: 'retry' | 'fallback' | 'skip' | 'degrade';
  fallbackData?: any;
}

export interface FallbackAnimation {
  id: string;
  name: string;
  description: string;
  complexity: 'minimal' | 'simple' | 'basic';
  targetType: 'letter' | 'word' | 'scene' | 'any';
  config: {
    duration: number;
    properties: Record<string, any>;
    ease: string;
  };
  compatibleWith: AnimationType[];
}

export interface ErrorRecoveryStrategy {
  errorType: AnimationError['type'];
  severity: AnimationError['severity'];
  maxRetries: number;
  retryDelay: number;
  fallbackChain: string[]; // fallback animation IDs in order of preference
  onFailure: 'continue' | 'pause' | 'restart' | 'notify';
  preserveStoryFlow: boolean;
}

export interface ErrorMetrics {
  totalErrors: number;
  errorsByType: Record<string, number>;
  errorsBySeverity: Record<string, number>;
  recoverySuccessRate: number;
  fallbacksUsed: number;
  userImpactScore: number; // 0-1 scale
  lastErrorTime: number;
}

// Minimal fallback animations that always work
export const FALLBACK_ANIMATIONS: Record<string, FallbackAnimation> = {
  'fallback-fade': {
    id: 'fallback-fade',
    name: 'Simple Fade',
    description: 'Basic fade in/out animation',
    complexity: 'minimal',
    targetType: 'any',
    config: {
      duration: 0.5,
      properties: { opacity: 1 },
      ease: 'power2.out',
    },
    compatibleWith: ['awakening', 'transition', 'morphing'],
  },

  'fallback-scale': {
    id: 'fallback-scale',
    name: 'Simple Scale',
    description: 'Basic scale animation',
    complexity: 'minimal',
    targetType: 'any',
    config: {
      duration: 0.3,
      properties: { scale: 1.05 },
      ease: 'power2.out',
    },
    compatibleWith: ['interaction', 'breathing'],
  },

  'fallback-move': {
    id: 'fallback-move',
    name: 'Simple Move',
    description: 'Basic position animation',
    complexity: 'simple',
    targetType: 'any',
    config: {
      duration: 0.4,
      properties: { y: -2 },
      ease: 'power2.out',
    },
    compatibleWith: ['interaction', 'breathing'],
  },

  'fallback-rotate': {
    id: 'fallback-rotate',
    name: 'Simple Rotation',
    description: 'Basic rotation animation',
    complexity: 'simple',
    targetType: 'any',
    config: {
      duration: 0.6,
      properties: { rotation: 5 },
      ease: 'power2.out',
    },
    compatibleWith: ['interaction', 'morphing'],
  },

  'fallback-static': {
    id: 'fallback-static',
    name: 'Static Display',
    description: 'No animation, just ensure element is visible',
    complexity: 'minimal',
    targetType: 'any',
    config: {
      duration: 0.1,
      properties: { opacity: 1, scale: 1 },
      ease: 'none',
    },
    compatibleWith: ['awakening', 'breathing', 'transition', 'morphing', 'interaction'],
  },
};

// Error recovery strategies
export const ERROR_RECOVERY_STRATEGIES: Record<string, ErrorRecoveryStrategy> = {
  'timeline_failure': {
    errorType: 'timeline_failure',
    severity: 'high',
    maxRetries: 2,
    retryDelay: 100,
    fallbackChain: ['fallback-fade', 'fallback-static'],
    onFailure: 'continue',
    preserveStoryFlow: true,
  },

  'element_missing': {
    errorType: 'element_missing',
    severity: 'medium',
    maxRetries: 1,
    retryDelay: 50,
    fallbackChain: ['fallback-static'],
    onFailure: 'continue',
    preserveStoryFlow: true,
  },

  'preset_not_found': {
    errorType: 'preset_not_found',
    severity: 'medium',
    maxRetries: 0,
    retryDelay: 0,
    fallbackChain: ['fallback-fade', 'fallback-scale', 'fallback-static'],
    onFailure: 'continue',
    preserveStoryFlow: true,
  },

  'performance_critical': {
    errorType: 'performance_critical',
    severity: 'critical',
    maxRetries: 0,
    retryDelay: 0,
    fallbackChain: ['fallback-static'],
    onFailure: 'continue',
    preserveStoryFlow: true,
  },

  'network_error': {
    errorType: 'network_error',
    severity: 'low',
    maxRetries: 3,
    retryDelay: 1000,
    fallbackChain: ['fallback-fade', 'fallback-static'],
    onFailure: 'notify',
    preserveStoryFlow: true,
  },
};

export class AnimationErrorHandler {
  private static instance: AnimationErrorHandler;
  private errorLog: AnimationError[] = [];
  private metrics: ErrorMetrics = {
    totalErrors: 0,
    errorsByType: {},
    errorsBySeverity: {},
    recoverySuccessRate: 0,
    fallbacksUsed: 0,
    userImpactScore: 0,
    lastErrorTime: 0,
  };
  private retryAttempts: Map<string, number> = new Map();
  private isGracefullyDegraded: boolean = false;
  private criticalErrorThreshold: number = 5; // errors per minute
  private errorRecoveryCallbacks: Array<(error: AnimationError) => void> = [];

  private constructor() {
    this.setupGlobalErrorHandlers();
    this.startMetricsTracking();
  }

  public static getInstance(): AnimationErrorHandler {
    if (!AnimationErrorHandler.instance) {
      AnimationErrorHandler.instance = new AnimationErrorHandler();
    }
    return AnimationErrorHandler.instance;
  }

  private setupGlobalErrorHandlers(): void {
    // Handle uncaught GSAP errors
    if (typeof window !== 'undefined') {
      const originalGSAPError = gsap.utils.toArray;
      
      // Wrap GSAP operations to catch errors
      const wrapGSAPMethod = (methodName: string, originalMethod: Function) => {
        return (...args: any[]) => {
          try {
            return originalMethod.apply(gsap, args);
          } catch (error) {
            this.handleError({
              id: `gsap-${methodName}-${Date.now()}`,
              type: 'timeline_failure',
              severity: 'high',
              message: `GSAP ${methodName} failed: ${(error as Error).message}`,
              context: {
                stack: (error as Error).stack,
                timestamp: Date.now(),
              },
              recoveryAction: 'fallback',
            });
            throw error;
          }
        };
      };

      // Handle window errors that might affect animations
      window.addEventListener('error', (event) => {
        if (event.message.toLowerCase().includes('gsap') || 
            event.message.toLowerCase().includes('animation')) {
          this.handleError({
            id: `window-error-${Date.now()}`,
            type: 'unknown',
            severity: 'medium',
            message: event.message,
            context: {
              stack: event.error?.stack,
              timestamp: Date.now(),
            },
          });
        }
      });

      // Handle unhandled promise rejections
      window.addEventListener('unhandledrejection', (event) => {
        if (event.reason && 
            (String(event.reason).includes('animation') || 
             String(event.reason).includes('timeline'))) {
          this.handleError({
            id: `promise-rejection-${Date.now()}`,
            type: 'unknown',
            severity: 'medium',
            message: `Unhandled promise rejection: ${event.reason}`,
            context: {
              timestamp: Date.now(),
            },
          });
        }
      });
    }
  }

  private startMetricsTracking(): void {
    // Reset metrics every minute
    setInterval(() => {
      const now = Date.now();
      const oneMinuteAgo = now - 60000;
      
      // Count recent errors
      const recentErrors = this.errorLog.filter(error => 
        error.context.timestamp > oneMinuteAgo
      );
      
      // Check if we need to degrade gracefully
      if (recentErrors.length >= this.criticalErrorThreshold && !this.isGracefullyDegraded) {
        this.enterGracefulDegradation();
      } else if (recentErrors.length < this.criticalErrorThreshold / 2 && this.isGracefullyDegraded) {
        this.exitGracefulDegradation();
      }

      // Update metrics
      this.updateMetrics();
    }, 60000);
  }

  public handleError(error: AnimationError): boolean {
    // Log the error
    this.errorLog.push(error);
    this.metrics.totalErrors++;
    this.metrics.errorsByType[error.type] = (this.metrics.errorsByType[error.type] || 0) + 1;
    this.metrics.errorsBySeverity[error.severity] = (this.metrics.errorsBySeverity[error.severity] || 0) + 1;
    this.metrics.lastErrorTime = Date.now();

    // Log to debug system
    debugger.log('detailed', 'error', `Animation error: ${error.message}`, error);

    // Notify callbacks
    this.errorRecoveryCallbacks.forEach(callback => {
      try {
        callback(error);
      } catch (callbackError) {
        console.error('Error in error recovery callback:', callbackError);
      }
    });

    // Attempt recovery
    return this.attemptRecovery(error);
  }

  private attemptRecovery(error: AnimationError): boolean {
    const strategy = ERROR_RECOVERY_STRATEGIES[error.type] || ERROR_RECOVERY_STRATEGIES['unknown'];
    const retryKey = error.id.split('-')[0]; // Use base ID for retry tracking
    const currentRetries = this.retryAttempts.get(retryKey) || 0;

    // Check if we should retry
    if (currentRetries < strategy.maxRetries && error.recoveryAction === 'retry') {
      this.retryAttempts.set(retryKey, currentRetries + 1);
      
      setTimeout(() => {
        this.retryAnimation(error);
      }, strategy.retryDelay);
      
      return false; // Recovery in progress
    }

    // Clear retry count
    this.retryAttempts.delete(retryKey);

    // Attempt fallback
    if (strategy.fallbackChain.length > 0) {
      return this.executeFallback(error, strategy);
    }

    // Handle failure based on strategy
    switch (strategy.onFailure) {
      case 'continue':
        this.logRecoveryFailure(error, 'continued with degraded experience');
        return true;
      
      case 'pause':
        this.pauseAnimations();
        return false;
      
      case 'restart':
        this.restartAnimations();
        return false;
      
      case 'notify':
        this.notifyUser(error);
        return true;
      
      default:
        return false;
    }
  }

  private retryAnimation(error: AnimationError): void {
    try {
      // Attempt to recreate the failed animation
      if (error.context.timeline) {
        error.context.timeline.restart();
      }
      
      this.logRecoverySuccess(error, 'retry');
    } catch (retryError) {
      // Retry failed, proceed to fallback
      this.handleError({
        ...error,
        id: `${error.id}-retry-failed`,
        message: `Retry failed: ${(retryError as Error).message}`,
        recoveryAction: 'fallback',
      });
    }
  }

  private executeFallback(error: AnimationError, strategy: ErrorRecoveryStrategy): boolean {
    const element = error.context.element;
    if (!element) {
      this.logRecoveryFailure(error, 'no element available for fallback');
      return strategy.preserveStoryFlow;
    }

    // Try each fallback in the chain
    for (const fallbackId of strategy.fallbackChain) {
      const fallback = FALLBACK_ANIMATIONS[fallbackId];
      if (!fallback) continue;

      try {
        // Create simple fallback animation
        const timeline = gsap.timeline();
        timeline.to(element, {
          duration: fallback.config.duration,
          ease: fallback.config.ease,
          ...fallback.config.properties,
          onComplete: () => {
            this.logRecoverySuccess(error, `fallback: ${fallbackId}`);
          },
          onError: () => {
            // This fallback failed, try the next one
            continue;
          },
        });

        this.metrics.fallbacksUsed++;
        return true;

      } catch (fallbackError) {
        debugger.log('detailed', 'error', `Fallback ${fallbackId} failed`, fallbackError);
        continue;
      }
    }

    // All fallbacks failed
    this.logRecoveryFailure(error, 'all fallbacks failed');
    return strategy.preserveStoryFlow;
  }

  private logRecoverySuccess(error: AnimationError, method: string): void {
    debugger.log('basic', 'recovery', `Error recovered via ${method}: ${error.id}`);
    
    // Update success rate
    const totalRecoveryAttempts = this.metrics.fallbacksUsed + this.retryAttempts.size;
    this.metrics.recoverySuccessRate = totalRecoveryAttempts > 0 ? 
      (this.metrics.fallbacksUsed / totalRecoveryAttempts) * 100 : 0;
  }

  private logRecoveryFailure(error: AnimationError, reason: string): void {
    debugger.log('basic', 'recovery', `Error recovery failed for ${error.id}: ${reason}`);
    
    // Increase user impact score
    const impactWeight = error.severity === 'critical' ? 0.8 : 
                        error.severity === 'high' ? 0.6 :
                        error.severity === 'medium' ? 0.3 : 0.1;
    this.metrics.userImpactScore = Math.min(1, this.metrics.userImpactScore + impactWeight);
  }

  private enterGracefulDegradation(): void {
    this.isGracefullyDegraded = true;
    
    // Switch to low performance mode
    performanceOptimizer.setPerformanceLevel('low');
    
    // Pause all non-critical animations
    performanceOptimizer.pauseAllNonCriticalAnimations();
    
    // Log the degradation
    debugger.log('basic', 'degradation', 'Entered graceful degradation mode due to high error rate');
    
    // Optionally notify user
    this.notifyUser({
      id: 'graceful-degradation',
      type: 'performance_critical',
      severity: 'high',
      message: 'Story is running in simplified mode to ensure smooth experience',
      context: { timestamp: Date.now() },
    });
  }

  private exitGracefulDegradation(): void {
    this.isGracefullyDegraded = false;
    
    // Restore normal performance mode
    performanceOptimizer.setPerformanceLevel('medium');
    
    // Resume animations
    performanceOptimizer.resumeAllAnimations();
    
    debugger.log('basic', 'degradation', 'Exited graceful degradation mode');
  }

  private pauseAnimations(): void {
    gsap.globalTimeline.pause();
    debugger.log('basic', 'control', 'Animations paused due to critical error');
  }

  private restartAnimations(): void {
    gsap.globalTimeline.restart();
    debugger.log('basic', 'control', 'Animations restarted after error recovery');
  }

  private notifyUser(error: AnimationError): void {
    // Create a non-intrusive notification
    if (typeof document !== 'undefined') {
      const notification = document.createElement('div');
      notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(255, 165, 0, 0.9);
        color: white;
        padding: 10px 15px;
        border-radius: 5px;
        font-family: Arial, sans-serif;
        font-size: 14px;
        z-index: 10000;
        max-width: 300px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.3);
      `;
      
      const severity = error.severity === 'critical' ? '⚠️' : 
                      error.severity === 'high' ? '⚡' : 'ℹ️';
      
      notification.innerHTML = `
        <div style="font-weight: bold;">${severity} Story Notice</div>
        <div style="font-size: 12px; margin-top: 5px;">${error.message}</div>
      `;
      
      document.body.appendChild(notification);
      
      // Remove after 5 seconds
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 5000);
    }
  }

  private updateMetrics(): void {
    // Calculate user impact score based on recent errors
    const recentErrors = this.errorLog.filter(error => 
      Date.now() - error.context.timestamp < 300000 // 5 minutes
    );
    
    let impactScore = 0;
    recentErrors.forEach(error => {
      const weight = error.severity === 'critical' ? 0.8 : 
                    error.severity === 'high' ? 0.6 :
                    error.severity === 'medium' ? 0.3 : 0.1;
      impactScore += weight;
    });
    
    this.metrics.userImpactScore = Math.min(1, impactScore / 10); // Normalize to 0-1
  }

  // Public API methods
  public addErrorRecoveryCallback(callback: (error: AnimationError) => void): void {
    this.errorRecoveryCallbacks.push(callback);
  }

  public removeErrorRecoveryCallback(callback: (error: AnimationError) => void): void {
    const index = this.errorRecoveryCallbacks.indexOf(callback);
    if (index > -1) {
      this.errorRecoveryCallbacks.splice(index, 1);
    }
  }

  public createSafeTimeline(config: any = {}): GSAPTimeline {
    const timeline = gsap.timeline(config);
    
    // Wrap timeline methods with error handling
    const originalTo = timeline.to.bind(timeline);
    timeline.to = (target: any, vars: any, position?: any) => {
      try {
        return originalTo(target, vars, position);
      } catch (error) {
        this.handleError({
          id: `safe-timeline-to-${Date.now()}`,
          type: 'timeline_failure',
          severity: 'medium',
          message: `Timeline.to() failed: ${(error as Error).message}`,
          context: {
            timeline,
            timestamp: Date.now(),
          },
          recoveryAction: 'fallback',
        });
        
        // Return a dummy timeline to prevent further errors
        return gsap.timeline();
      }
    };

    return timeline;
  }

  public createSafeAnimation(
    element: HTMLElement,
    properties: any,
    duration: number = 0.5
  ): GSAPTimeline {
    if (!element || !element.parentNode) {
      this.handleError({
        id: `safe-animation-missing-element-${Date.now()}`,
        type: 'element_missing',
        severity: 'medium',
        message: 'Element is missing or not attached to DOM',
        context: {
          element,
          timestamp: Date.now(),
        },
        recoveryAction: 'skip',
      });
      
      return gsap.timeline(); // Return empty timeline
    }

    try {
      return gsap.to(element, {
        duration,
        ...properties,
        onError: () => {
          this.handleError({
            id: `safe-animation-gsap-error-${Date.now()}`,
            type: 'timeline_failure',
            severity: 'medium',
            message: 'GSAP animation failed during execution',
            context: {
              element,
              timestamp: Date.now(),
            },
            recoveryAction: 'fallback',
          });
        },
      });
    } catch (error) {
      this.handleError({
        id: `safe-animation-creation-error-${Date.now()}`,
        type: 'timeline_failure',
        severity: 'high',
        message: `Failed to create animation: ${(error as Error).message}`,
        context: {
          element,
          stack: (error as Error).stack,
          timestamp: Date.now(),
        },
        recoveryAction: 'fallback',
      });
      
      return gsap.timeline(); // Return empty timeline
    }
  }

  public validateElement(element: HTMLElement | null, context: string = ''): element is HTMLElement {
    if (!element) {
      this.handleError({
        id: `validate-element-null-${Date.now()}`,
        type: 'element_missing',
        severity: 'low',
        message: `Element is null${context ? ` (${context})` : ''}`,
        context: {
          timestamp: Date.now(),
        },
        recoveryAction: 'skip',
      });
      return false;
    }

    if (!element.parentNode) {
      this.handleError({
        id: `validate-element-detached-${Date.now()}`,
        type: 'element_missing',
        severity: 'medium',
        message: `Element is detached from DOM${context ? ` (${context})` : ''}`,
        context: {
          element,
          timestamp: Date.now(),
        },
        recoveryAction: 'skip',
      });
      return false;
    }

    return true;
  }

  public getMetrics(): ErrorMetrics {
    return { ...this.metrics };
  }

  public getErrorLog(): AnimationError[] {
    return [...this.errorLog];
  }

  public clearErrorLog(): void {
    this.errorLog = [];
    this.metrics = {
      totalErrors: 0,
      errorsByType: {},
      errorsBySeverity: {},
      recoverySuccessRate: 0,
      fallbacksUsed: 0,
      userImpactScore: 0,
      lastErrorTime: 0,
    };
  }

  public isInGracefulDegradation(): boolean {
    return this.isGracefullyDegraded;
  }

  public setErrorThreshold(threshold: number): void {
    this.criticalErrorThreshold = threshold;
  }

  // Utility methods for components
  public wrapAsyncOperation<T>(
    operation: () => Promise<T>,
    context: string
  ): Promise<T> {
    return operation().catch((error) => {
      this.handleError({
        id: `async-operation-${Date.now()}`,
        type: 'unknown',
        severity: 'medium',
        message: `Async operation failed in ${context}: ${error.message}`,
        context: {
          stack: error.stack,
          timestamp: Date.now(),
        },
        recoveryAction: 'retry',
      });
      throw error;
    });
  }

  public createFallbackForCharacter(
    characterId: string,
    animationType: AnimationType,
    element: HTMLElement
  ): GSAPTimeline {
    // Find appropriate fallback based on animation type
    const fallbackId = animationType === 'breathing' ? 'fallback-scale' :
                      animationType === 'interaction' ? 'fallback-move' :
                      animationType === 'morphing' ? 'fallback-rotate' :
                      'fallback-fade';

    const fallback = FALLBACK_ANIMATIONS[fallbackId];
    
    try {
      return gsap.to(element, {
        duration: fallback.config.duration,
        ease: fallback.config.ease,
        ...fallback.config.properties,
      });
    } catch (error) {
      // Last resort: static display
      return gsap.set(element, { opacity: 1, scale: 1 });
    }
  }

  public cleanup(): void {
    this.errorLog = [];
    this.retryAttempts.clear();
    this.errorRecoveryCallbacks = [];
  }
}

// Export singleton instance
export const errorHandler = AnimationErrorHandler.getInstance();

// Export utility functions
export const createSafeAnimation = (element: HTMLElement, properties: any, duration?: number) =>
  errorHandler.createSafeAnimation(element, properties, duration);

export const createSafeTimeline = (config?: any) =>
  errorHandler.createSafeTimeline(config);

export const validateElement = (element: HTMLElement | null, context?: string) =>
  errorHandler.validateElement(element, context);

export default AnimationErrorHandler;