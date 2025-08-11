// Core GSAP and animation type definitions for "If My Text Have A Life"

import type { GSAPTimeline } from 'gsap';

// Base animation types
export type PerformanceLevel = 'low' | 'medium' | 'high';
export type EmotionalState = 'neutral' | 'excited' | 'contemplative' | 'anxious' | 'joyful' | 'melancholic';
export type InteractionType = 'hover' | 'click' | 'drag' | 'gesture' | 'scroll';
export type AnimationType = 'breathing' | 'morphing' | 'awakening' | 'interaction' | 'transition';
export type CharacterType = 'letter' | 'punctuation' | 'space' | 'word' | 'sentence';

// Character personality traits
export interface CharacterPersonality {
  energy: number; // 0-1 scale
  curiosity: number; // 0-1 scale
  sociability: number; // 0-1 scale
  stability: number; // 0-1 scale
}

// Specific personality types for different characters
export interface LetterPersonality extends CharacterPersonality {
  fontSize: number;
  fontWeight: number;
  animationIntensity: number;
}

export interface PunctuationPersonality extends CharacterPersonality {
  role: 'period' | 'comma' | 'exclamation' | 'question' | 'semicolon' | 'colon';
  wisdom: number; // For periods
  connectivity: number; // For commas
  enthusiasm: number; // For exclamations
  inquisitiveness: number; // For questions
}

// Timeline configuration
export interface TimelineConfig {
  chapter: number;
  scene: string;
  duration: number;
  performanceLevel: PerformanceLevel;
  accessibilityMode: boolean;
  deviceType: 'mobile' | 'tablet' | 'desktop';
}

// Animation manager interface
export interface AnimationManager {
  createTimeline(config: TimelineConfig): GSAPTimeline;
  playCharacterAnimation(character: CharacterType, animation: AnimationType): void;
  pauseAll(): void;
  resumeAll(): void;
  cleanup(): void;
  getActiveTimelines(): Map<string, GSAPTimeline>;
}

// Interaction handlers
export interface InteractionHandlers {
  onHover?: (element: HTMLElement) => void;
  onClick?: (element: HTMLElement) => void;
  onDragStart?: (element: HTMLElement) => void;
  onDragEnd?: (element: HTMLElement) => void;
  onFocus?: (element: HTMLElement) => void;
  onBlur?: (element: HTMLElement) => void;
}

// Response animations for interactions
export interface ResponseAnimation {
  trigger: InteractionType;
  animation: AnimationType;
  duration: number;
  easing: string;
  delay?: number;
}

// Animation pool for performance optimization
export interface AnimationPool {
  getTimeline(type: string): GSAPTimeline;
  returnTimeline(type: string, timeline: GSAPTimeline): void;
  cleanup(): void;
}

// Device capabilities detection
export interface DeviceCapabilities {
  supportsWebGL: boolean;
  maxAnimations: number;
  performanceLevel: PerformanceLevel;
  reducedMotion: boolean;
  touchEnabled: boolean;
}

// Accessibility preferences
export interface AccessibilityPreferences {
  reducedMotion: boolean;
  highContrast: boolean;
  fontSize: 'small' | 'medium' | 'large';
  audioEnabled: boolean;
  screenReaderEnabled: boolean;
}

// Animation state for store
export interface AnimationState {
  activeTimelines: Map<string, GSAPTimeline>;
  isPaused: boolean;
  performanceLevel: PerformanceLevel;
  deviceCapabilities: DeviceCapabilities;
}

// Chapter-specific animation configurations
export interface ChapterAnimationConfig {
  chapterId: number;
  defaultDuration: number;
  performanceOptimizations: boolean;
  specialEffects: string[];
  emotionalTone: EmotionalState;
}

// Timeline management
export interface TimelineManager {
  register(id: string, timeline: GSAPTimeline): void;
  unregister(id: string): void;
  pauseAll(): void;
  resumeAll(): void;
  killAll(): void;
  getTimeline(id: string): GSAPTimeline | undefined;
}

// Morphing animation specific types
export interface MorphingConfig {
  initialWord: string;
  targetWords: string[];
  morphingTrigger: 'hover' | 'click' | 'scroll' | 'timeline';
  transitionDuration: number;
  intermediateSteps?: number;
}

// Text animation utilities
export interface TextAnimationUtils {
  splitText(text: string): HTMLElement[];
  animateLetter(element: HTMLElement, animation: AnimationType): GSAPTimeline;
  animateWord(elements: HTMLElement[], animation: AnimationType): GSAPTimeline;
  createBreathingAnimation(element: HTMLElement): GSAPTimeline;
  createMorphAnimation(config: MorphingConfig): GSAPTimeline;
}

// Performance monitoring
export interface PerformanceMonitor {
  startTracking(): void;
  stopTracking(): void;
  getMetrics(): {
    fps: number;
    memoryUsage: number;
    animationCount: number;
    droppedFrames: number;
  };
}

// Animation event callbacks
export interface AnimationEventCallbacks {
  onStart?: () => void;
  onUpdate?: (progress: number) => void;
  onComplete?: () => void;
  onRepeat?: () => void;
  onReverseComplete?: () => void;
}

// Scene transition configurations
export interface SceneTransition {
  from: string;
  to: string;
  duration: number;
  animation: AnimationType;
  easing: string;
  stagger?: number;
}

// Export utility type for GSAP target elements
export type GSAPTarget = string | Element | Element[] | NodeList;