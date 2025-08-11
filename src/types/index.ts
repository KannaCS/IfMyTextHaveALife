// Central export file for all type definitions in "If My Text Have A Life"

// Animation types
export type {
  // Core animation types
  PerformanceLevel,
  EmotionalState,
  InteractionType,
  AnimationType,
  CharacterType,
  
  // Character personalities
  CharacterPersonality,
  LetterPersonality,
  PunctuationPersonality,
  
  // Animation system interfaces
  TimelineConfig,
  AnimationManager,
  InteractionHandlers,
  ResponseAnimation,
  AnimationPool,
  
  // Device and accessibility
  DeviceCapabilities,
  AccessibilityPreferences,
  AnimationState,
  
  // Animation configuration
  ChapterAnimationConfig,
  TimelineManager,
  MorphingConfig,
  TextAnimationUtils,
  PerformanceMonitor,
  AnimationEventCallbacks,
  SceneTransition,
  
  // GSAP utilities
  GSAPTarget
} from './animation';

// Story types
export type {
  // Core story structure
  Story,
  Chapter,
  Scene,
  ChapterContent,
  ContentBlock,
  
  // Animation and interaction
  AnimationTrigger,
  InteractionPoint,
  InteractionResponse,
  SceneCharacter,
  CharacterRole,
  
  // Scene configuration
  SceneAnimationConfig,
  TransitionConfig,
  ContentMetadata,
  CompletionRequirement,
  
  // Progress tracking
  StoryProgress,
  EmotionalResponse,
  UserChoice,
  ChoiceImpact,
  Bookmark,
  
  // Chapter configurations
  ChapterConfig,
  ReaderProfile,
  StoryAnalytics
} from './story';

// User types
export type {
  // Core user interface
  User,
  UserPreferences,
  UserProgress,
  SceneProgress,
  EmotionalMoment,
  
  // User interactions
  UserInteraction,
  InteractionType as UserInteractionType,
  InteractionData,
  
  // Subscription and billing
  UserSubscription,
  SubscriptionFeatures,
  BillingInfo,
  
  // User settings
  UserSettings,
  KeyboardShortcuts,
  
  // Achievements and sessions
  UserAchievement,
  UserSession,
  UserFeedback,
  UserNotification,
  UserContext
} from './user';

// Database types
export type {
  // Database models
  DatabaseUser,
  DatabaseChapter,
  DatabaseScene,
  DatabaseCharacter,
  DatabaseUserProgress,
  DatabaseUserPreferences,
  DatabaseUserInteraction,
  DatabaseUserSubscription,
  DatabaseUserSession,
  DatabaseUserAchievement,
  DatabaseUserFeedback,
  DatabaseUserNotification,
  
  // Query result types
  UserWithRelations,
  ChapterWithProgress,
  ProgressSummary,
  ChapterAnalytics,
  UserEngagementMetrics,
  
  // Filters and operations
  UserProgressFilter,
  InteractionFilter,
  ChapterFilter,
  CreateUserData,
  UpdateUserProgressData,
  CreateInteractionData,
  
  // Pagination and errors
  PaginationOptions,
  PaginatedResult,
  DatabaseError,
  UserDataExport,
  DatabaseConfig
} from './database';

// Re-export commonly used external types with proper naming
export type { GSAPTimeline, GSAPTween } from 'gsap';

// Utility types for the application
export type ID = string;
export type Timestamp = Date;
export type JSONValue = string | number | boolean | null | JSONValue[] | { [key: string]: JSONValue };
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
export type RequireOnly<T, K extends keyof T> = Pick<T, K> & Partial<Omit<T, K>>;

// Common response types for API endpoints
export interface APIResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: Record<string, any>;
  };
  timestamp: Timestamp;
}

// Environment and configuration types
export interface AppConfig {
  environment: 'development' | 'production' | 'test';
  version: string;
  apiBaseUrl: string;
  databaseUrl: string;
  enableAnalytics: boolean;
  enableDebugMode: boolean;
  maxUploadSize: number;
  supportedLanguages: string[];
  defaultLanguage: string;
}

// Feature flags for conditional functionality
export interface FeatureFlags {
  enableWebGL: boolean;
  enableVoiceCommands: boolean;
  enableAdvancedAnimations: boolean;
  enableRealTimeSync: boolean;
  enableBetaFeatures: boolean;
  enableAccessibilityExtensions: boolean;
}

// Performance monitoring types
export interface PerformanceMetrics {
  fps: number;
  memoryUsage: number;
  loadTime: number;
  renderTime: number;
  interactionLatency: number;
  animationCount: number;
  errorCount: number;
}

// Error handling types
export interface ApplicationError extends Error {
  code: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  context?: Record<string, any>;
  timestamp: Timestamp;
  userId?: string;
  sessionId?: string;
}

// Component prop types for common patterns
export interface BaseComponentProps {
  className?: string;
  id?: string;
  'data-testid'?: string;
  'aria-label'?: string;
  'aria-describedby'?: string;
}

export interface AnimatedComponentProps extends BaseComponentProps {
  animationEnabled?: boolean;
  performanceLevel?: PerformanceLevel;
  reducedMotion?: boolean;
  onAnimationStart?: () => void;
  onAnimationComplete?: () => void;
}

// Event handler types
export interface EventHandlers {
  onClick?: (event: React.MouseEvent) => void;
  onFocus?: (event: React.FocusEvent) => void;
  onBlur?: (event: React.FocusEvent) => void;
  onKeyDown?: (event: React.KeyboardEvent) => void;
  onMouseEnter?: (event: React.MouseEvent) => void;
  onMouseLeave?: (event: React.MouseEvent) => void;
}

// Form and input types
export interface FormState<T = Record<string, any>> {
  values: T;
  errors: Partial<Record<keyof T, string>>;
  isSubmitting: boolean;
  isValid: boolean;
  isDirty: boolean;
}

export interface ValidationRule<T = any> {
  required?: boolean;
  min?: number;
  max?: number;
  pattern?: RegExp;
  custom?: (value: T) => boolean | string;
}

// Theme and styling types
export interface ThemeConfig {
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    error: string;
    warning: string;
    success: string;
    info: string;
  };
  fonts: {
    primary: string;
    secondary: string;
    monospace: string;
  };
  spacing: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
  breakpoints: {
    mobile: string;
    tablet: string;
    desktop: string;
    wide: string;
  };
}