// Responsive animation configuration system for "If My Text Have A Life"

import { gsap } from 'gsap';
import type { 
  PerformanceLevel, 
  DeviceCapabilities,
  TimelineConfig 
} from '@/types';
import { DeviceDetection, GSAP_CONFIG } from './gsap-config';

// Breakpoint definitions
export const BREAKPOINTS = {
  mobile: { min: 0, max: 767 },
  tablet: { min: 768, max: 1023 },
  desktop: { min: 1024, max: 1439 },
  wide: { min: 1440, max: Infinity },
} as const;

export type DeviceType = keyof typeof BREAKPOINTS;

// Responsive configuration interface
export interface ResponsiveAnimationConfig {
  mobile: AnimationSettings;
  tablet: AnimationSettings;
  desktop: AnimationSettings;
  wide: AnimationSettings;
}

interface AnimationSettings {
  scale: number;
  duration: number;
  complexity: 'minimal' | 'reduced' | 'normal' | 'enhanced';
  maxAnimations: number;
  particleCount: number;
  enableEffects: boolean;
  staggerDelay: number;
}

// Default responsive configurations
export const DEFAULT_RESPONSIVE_CONFIG: ResponsiveAnimationConfig = {
  mobile: {
    scale: 0.7,
    duration: 0.8,
    complexity: 'minimal',
    maxAnimations: 8,
    particleCount: 20,
    enableEffects: false,
    staggerDelay: 0.15,
  },
  tablet: {
    scale: 0.85,
    duration: 0.9,
    complexity: 'reduced',
    maxAnimations: 15,
    particleCount: 50,
    enableEffects: true,
    staggerDelay: 0.12,
  },
  desktop: {
    scale: 1.0,
    duration: 1.0,
    complexity: 'normal',
    maxAnimations: 30,
    particleCount: 100,
    enableEffects: true,
    staggerDelay: 0.1,
  },
  wide: {
    scale: 1.1,
    duration: 1.1,
    complexity: 'enhanced',
    maxAnimations: 50,
    particleCount: 150,
    enableEffects: true,
    staggerDelay: 0.08,
  },
};

// Responsive animation manager
export class ResponsiveAnimationManager {
  private static instance: ResponsiveAnimationManager;
  private currentDeviceType: DeviceType = 'desktop';
  private currentSettings: AnimationSettings = DEFAULT_RESPONSIVE_CONFIG.desktop;
  private resizeObserver: ResizeObserver | null = null;
  private mediaQueries: Map<DeviceType, MediaQueryList> = new Map();
  private listeners: Array<(deviceType: DeviceType, settings: AnimationSettings) => void> = [];

  public static getInstance(): ResponsiveAnimationManager {
    if (!ResponsiveAnimationManager.instance) {
      ResponsiveAnimationManager.instance = new ResponsiveAnimationManager();
    }
    return ResponsiveAnimationManager.instance;
  }

  constructor() {
    this.setupMediaQueries();
    this.setupResizeObserver();
    this.detectInitialDeviceType();
  }

  private setupMediaQueries(): void {
    if (typeof window === 'undefined') return;

    // Create media queries for each breakpoint
    Object.entries(BREAKPOINTS).forEach(([device, { min, max }]) => {
      const query = max === Infinity 
        ? `(min-width: ${min}px)`
        : `(min-width: ${min}px) and (max-width: ${max}px)`;
      
      const mediaQuery = window.matchMedia(query);
      this.mediaQueries.set(device as DeviceType, mediaQuery);
      
      mediaQuery.addEventListener('change', (e) => {
        if (e.matches) {
          this.updateDeviceType(device as DeviceType);
        }
      });
    });
  }

  private setupResizeObserver(): void {
    if (typeof ResizeObserver === 'undefined') return;

    this.resizeObserver = new ResizeObserver((entries) => {
      // Debounce resize events
      clearTimeout((this as any).resizeTimeout);
      (this as any).resizeTimeout = setTimeout(() => {
        this.handleResize(entries);
      }, 150);
    });

    if (document.body) {
      this.resizeObserver.observe(document.body);
    }
  }

  private handleResize(entries: ResizeObserverEntry[]): void {
    const { width } = entries[0].contentRect;
    const newDeviceType = this.getDeviceTypeFromWidth(width);
    
    if (newDeviceType !== this.currentDeviceType) {
      this.updateDeviceType(newDeviceType);
    }
  }

  private detectInitialDeviceType(): void {
    if (typeof window === 'undefined') {
      this.currentDeviceType = 'desktop';
      return;
    }

    const width = window.innerWidth;
    this.currentDeviceType = this.getDeviceTypeFromWidth(width);
    this.currentSettings = DEFAULT_RESPONSIVE_CONFIG[this.currentDeviceType];
  }

  private getDeviceTypeFromWidth(width: number): DeviceType {
    if (width <= BREAKPOINTS.mobile.max) return 'mobile';
    if (width <= BREAKPOINTS.tablet.max) return 'tablet';
    if (width <= BREAKPOINTS.desktop.max) return 'desktop';
    return 'wide';
  }

  private updateDeviceType(deviceType: DeviceType): void {
    const previousType = this.currentDeviceType;
    this.currentDeviceType = deviceType;
    this.currentSettings = DEFAULT_RESPONSIVE_CONFIG[deviceType];

    console.log(`📱 Device type changed: ${previousType} → ${deviceType}`, this.currentSettings);

    // Notify listeners
    this.listeners.forEach(listener => {
      listener(deviceType, this.currentSettings);
    });

    // Update GSAP global settings
    this.updateGSAPSettings();
  }

  private updateGSAPSettings(): void {
    // Update global timeline settings based on device
    gsap.defaults({
      duration: this.currentSettings.duration,
      ease: this.currentSettings.complexity === 'minimal' ? 'none' : 'power2.out',
    });

    // Adjust global timeline scale
    gsap.globalTimeline.timeScale(this.currentSettings.scale);
  }

  public getCurrentDeviceType(): DeviceType {
    return this.currentDeviceType;
  }

  public getCurrentSettings(): AnimationSettings {
    return { ...this.currentSettings };
  }

  public getSettingsForDevice(deviceType: DeviceType): AnimationSettings {
    return { ...DEFAULT_RESPONSIVE_CONFIG[deviceType] };
  }

  public onDeviceChange(callback: (deviceType: DeviceType, settings: AnimationSettings) => void): () => void {
    this.listeners.push(callback);
    
    // Return unsubscribe function
    return () => {
      const index = this.listeners.indexOf(callback);
      if (index > -1) {
        this.listeners.splice(index, 1);
      }
    };
  }

  public createResponsiveTimeline(baseConfig: Partial<TimelineConfig>): GSAPTimeline {
    const settings = this.getCurrentSettings();
    
    const timeline = gsap.timeline({
      ...baseConfig,
      duration: (baseConfig.duration || 1) * settings.duration,
      paused: true,
    });

    // Apply device-specific optimizations
    this.applyResponsiveOptimizations(timeline, settings);

    return timeline;
  }

  private applyResponsiveOptimizations(timeline: GSAPTimeline, settings: AnimationSettings): void {
    // Scale animations based on device
    timeline.timeScale(settings.scale);

    // Disable complex effects on lower-end devices
    if (settings.complexity === 'minimal') {
      timeline.set(timeline.getChildren(), {
        filter: 'none',
        backdropFilter: 'none',
      });
    }

    // Reduce particle counts
    if (settings.complexity === 'minimal' || settings.complexity === 'reduced') {
      timeline.vars.particleCount = Math.min(settings.particleCount, 30);
    }
  }

  public getResponsiveValue<T>(values: Partial<Record<DeviceType, T>>, fallback: T): T {
    return values[this.currentDeviceType] ?? fallback;
  }

  public cleanup(): void {
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }

    this.mediaQueries.forEach((mediaQuery) => {
      mediaQuery.removeEventListener('change', () => {});
    });
    this.mediaQueries.clear();
    
    this.listeners.length = 0;
  }
}

// Responsive animation utilities
export class ResponsiveAnimationUtils {
  private static manager = ResponsiveAnimationManager.getInstance();

  // Create responsive font sizes
  public static getResponsiveFontSize(baseSizes: Partial<Record<DeviceType, number>>): number {
    const deviceType = this.manager.getCurrentDeviceType();
    const defaultSizes: Record<DeviceType, number> = {
      mobile: 14,
      tablet: 16,
      desktop: 18,
      wide: 20,
    };
    
    return baseSizes[deviceType] ?? defaultSizes[deviceType];
  }

  // Create responsive spacing
  public static getResponsiveSpacing(baseSizes: Partial<Record<DeviceType, number>>): number {
    const deviceType = this.manager.getCurrentDeviceType();
    const defaultSizes: Record<DeviceType, number> = {
      mobile: 8,
      tablet: 12,
      desktop: 16,
      wide: 20,
    };
    
    return baseSizes[deviceType] ?? defaultSizes[deviceType];
  }

  // Create responsive animation duration
  public static getResponsiveDuration(baseDuration: number): number {
    const settings = this.manager.getCurrentSettings();
    return baseDuration * settings.duration;
  }

  // Create responsive stagger delay
  public static getResponsiveStagger(baseStagger: number): number {
    const settings = this.manager.getCurrentSettings();
    return Math.max(baseStagger * settings.scale, 0.05); // Minimum 50ms stagger
  }

  // Check if complex effects should be enabled
  public static shouldEnableComplexEffects(): boolean {
    const settings = this.manager.getCurrentSettings();
    return settings.enableEffects && settings.complexity !== 'minimal';
  }

  // Get maximum allowed animations for current device
  public static getMaxAnimations(): number {
    const settings = this.manager.getCurrentSettings();
    return settings.maxAnimations;
  }

  // Create device-aware timeline
  public static createDeviceTimeline(config: Partial<TimelineConfig> = {}): GSAPTimeline {
    return this.manager.createResponsiveTimeline(config);
  }

  // Responsive text scaling
  public static getResponsiveTextScale(): number {
    const deviceType = this.manager.getCurrentDeviceType();
    const scales: Record<DeviceType, number> = {
      mobile: 0.85,
      tablet: 0.95,
      desktop: 1.0,
      wide: 1.1,
    };
    
    return scales[deviceType];
  }
}

// Container query utilities for component-level responsiveness
export class ContainerResponsiveManager {
  private resizeObservers: Map<Element, ResizeObserver> = new Map();
  private containerSizes: Map<Element, { width: number; height: number }> = new Map();

  public observeContainer(
    element: Element, 
    callback: (width: number, height: number, element: Element) => void
  ): () => void {
    if (this.resizeObservers.has(element)) {
      return () => {}; // Already observing
    }

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      const { width, height } = entry.contentRect;
      
      this.containerSizes.set(element, { width, height });
      callback(width, height, element);
    });

    observer.observe(element);
    this.resizeObservers.set(element, observer);

    // Return cleanup function
    return () => {
      observer.unobserve(element);
      this.resizeObservers.delete(element);
      this.containerSizes.delete(element);
    };
  }

  public getContainerSize(element: Element): { width: number; height: number } | null {
    return this.containerSizes.get(element) || null;
  }

  public cleanup(): void {
    this.resizeObservers.forEach((observer, element) => {
      observer.unobserve(element);
    });
    this.resizeObservers.clear();
    this.containerSizes.clear();
  }
}

// CSS custom properties manager for responsive values
export class ResponsiveCSSManager {
  private static updateCSSVariables(): void {
    if (typeof document === 'undefined') return;

    const manager = ResponsiveAnimationManager.getInstance();
    const settings = manager.getCurrentSettings();
    const deviceType = manager.getCurrentDeviceType();

    const root = document.documentElement;
    
    // Update CSS custom properties
    root.style.setProperty('--animation-scale', settings.scale.toString());
    root.style.setProperty('--animation-duration-multiplier', settings.duration.toString());
    root.style.setProperty('--max-animations', settings.maxAnimations.toString());
    root.style.setProperty('--particle-count', settings.particleCount.toString());
    root.style.setProperty('--stagger-delay', `${settings.staggerDelay}s`);
    root.style.setProperty('--device-type', deviceType);
    
    // Font size scaling
    const textScale = ResponsiveAnimationUtils.getResponsiveTextScale();
    root.style.setProperty('--text-scale', textScale.toString());
    
    // Complex effects flag
    root.style.setProperty('--enable-effects', settings.enableEffects ? '1' : '0');
  }

  public static initialize(): void {
    const manager = ResponsiveAnimationManager.getInstance();
    
    // Initial CSS update
    this.updateCSSVariables();
    
    // Listen for device changes
    manager.onDeviceChange(() => {
      this.updateCSSVariables();
    });
  }
}

// Export singleton instances
export const responsiveAnimationManager = ResponsiveAnimationManager.getInstance();
export const containerResponsiveManager = new ContainerResponsiveManager();

// Initialize responsive CSS manager
if (typeof window !== 'undefined') {
  ResponsiveCSSManager.initialize();
}

// Export main classes and utilities
export {
  ResponsiveAnimationManager,
  ResponsiveAnimationUtils,
  ContainerResponsiveManager,
  ResponsiveCSSManager,
};