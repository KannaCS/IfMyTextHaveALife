// User and preference type definitions for "If My Text Have A Life"

import type { AccessibilityPreferences, PerformanceLevel } from './animation';
import type { StoryProgress, ReaderProfile } from './story';

// Core user interface
export interface User {
  id: string;
  email: string;
  username?: string;
  displayName?: string;
  createdAt: Date;
  lastLoginAt?: Date;
  preferences: UserPreferences;
  profile: ReaderProfile;
  progress: UserProgress[];
  interactions: UserInteraction[];
  subscription?: UserSubscription;
}

// User preferences extending accessibility
export interface UserPreferences extends AccessibilityPreferences {
  theme: 'light' | 'dark' | 'auto' | 'high-contrast';
  language: 'en' | 'es' | 'fr' | 'de' | 'jp' | 'zh';
  autoSaveProgress: boolean;
  notificationsEnabled: boolean;
  analyticsOptIn: boolean;
  performanceLevel: PerformanceLevel;
  
  // Reading preferences
  readingSpeed: 'slow' | 'normal' | 'fast';
  pauseBetweenScenes: boolean;
  showHints: boolean;
  enableAmbientSounds: boolean;
  
  // Privacy settings
  shareProgress: boolean;
  allowDataCollection: boolean;
  showInLeaderboards: boolean;
}

// User progress tracking
export interface UserProgress {
  userId: string;
  chapterId: number;
  sceneId?: string;
  completionPercentage: number;
  timeSpent: number; // in seconds
  interactionsCount: number;
  lastAccessedAt: Date;
  isCompleted: boolean;
  bookmarkedAt?: Date;
  
  // Detailed progress data
  sceneProgress: SceneProgress[];
  achievementsUnlocked: string[];
  emotionalJourney: EmotionalMoment[];
}

// Individual scene progress
export interface SceneProgress {
  sceneId: string;
  visitCount: number;
  timeSpent: number;
  interactionsCompleted: string[];
  isCompleted: boolean;
  firstVisitAt: Date;
  lastVisitAt: Date;
  personalNotes?: string;
}

// Emotional moments captured during reading
export interface EmotionalMoment {
  sceneId: string;
  characterId?: string;
  emotion: 'joy' | 'sadness' | 'surprise' | 'curiosity' | 'empathy' | 'wonder';
  intensity: number; // 0-1 scale
  timestamp: Date;
  context?: string;
}

// User interactions with the story
export interface UserInteraction {
  id: string;
  userId: string;
  chapterId: number;
  sceneId?: string;
  interactionType: InteractionType;
  targetElement: string;
  timestamp: Date;
  duration?: number; // for drag interactions
  data: InteractionData;
  successful: boolean;
  
  // Context information
  deviceType: 'mobile' | 'tablet' | 'desktop';
  browserInfo: string;
  screenSize: { width: number; height: number };
}

// Different types of interactions
export type InteractionType = 
  | 'click'
  | 'hover' 
  | 'drag_start'
  | 'drag_end'
  | 'gesture_tap'
  | 'gesture_swipe'
  | 'keyboard_navigation'
  | 'focus'
  | 'voice_command'
  | 'accessibility_action';

// Data payload for interactions
export interface InteractionData {
  // Position data for clicks/touches
  position?: { x: number; y: number };
  
  // Drag interaction data
  dragData?: {
    startPosition: { x: number; y: number };
    endPosition: { x: number; y: number };
    distance: number;
    direction: 'up' | 'down' | 'left' | 'right';
  };
  
  // Gesture data
  gestureData?: {
    type: 'tap' | 'double_tap' | 'swipe' | 'pinch' | 'rotate';
    force?: number;
    velocity?: number;
  };
  
  // Keyboard interaction data
  keyboardData?: {
    key: string;
    modifiers: string[];
    navigationIntent?: 'next' | 'previous' | 'select' | 'escape';
  };
  
  // Voice command data
  voiceData?: {
    command: string;
    confidence: number;
    language: string;
  };
  
  // Custom data for specific interactions
  custom?: Record<string, any>;
}

// User subscription and premium features
export interface UserSubscription {
  id: string;
  userId: string;
  tier: 'free' | 'premium' | 'creator';
  status: 'active' | 'cancelled' | 'expired' | 'trial';
  startDate: Date;
  endDate?: Date;
  features: SubscriptionFeatures;
  billing?: BillingInfo;
}

// Available features by subscription tier
export interface SubscriptionFeatures {
  maxChapters: number;
  advancedAnimations: boolean;
  customThemes: boolean;
  progressAnalytics: boolean;
  exportProgress: boolean;
  prioritySupport: boolean;
  earlyAccess: boolean;
  adFree: boolean;
}

// Billing information
export interface BillingInfo {
  customerId: string;
  subscriptionId: string;
  paymentMethod: string;
  currency: string;
  amount: number;
  interval: 'monthly' | 'yearly';
  nextBillingDate?: Date;
}

// User settings that persist across sessions
export interface UserSettings {
  userId: string;
  
  // Display settings
  fontSize: number; // Multiplier (0.8 - 2.0)
  fontFamily: 'system' | 'serif' | 'sans-serif' | 'monospace';
  lineHeight: number; // Multiplier (1.2 - 2.0)
  letterSpacing: number; // Multiplier (0.8 - 1.5)
  
  // Animation settings
  animationSpeed: number; // Multiplier (0.5 - 2.0)
  particleEffects: boolean;
  backgroundAnimations: boolean;
  transitionAnimations: boolean;
  
  // Audio settings
  masterVolume: number; // 0-1
  effectsVolume: number; // 0-1
  ambientVolume: number; // 0-1
  muteOnFocusLoss: boolean;
  
  // Control settings
  keyboardShortcuts: KeyboardShortcuts;
  mouseSensitivity: number; // 0.5 - 2.0
  touchGesturesSensitivity: number; // 0.5 - 2.0
  
  // Advanced settings
  debugMode: boolean;
  showPerformanceStats: boolean;
  preloadNextChapter: boolean;
  backgroundProcessing: boolean;
}

// Customizable keyboard shortcuts
export interface KeyboardShortcuts {
  nextScene: string[];
  previousScene: string[];
  pauseResume: string[];
  showMenu: string[];
  toggleFullscreen: string[];
  increaseSpeed: string[];
  decreaseSpeed: string[];
  saveBookmark: string[];
  showAccessibility: string[];
  showHelp: string[];
}

// User achievements and rewards
export interface UserAchievement {
  id: string;
  userId: string;
  achievementId: string;
  name: string;
  description: string;
  category: 'progress' | 'interaction' | 'time' | 'special';
  iconUrl?: string;
  unlockedAt: Date;
  progress?: number; // for progressive achievements
  maxProgress?: number;
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
}

// User session tracking
export interface UserSession {
  id: string;
  userId: string;
  startTime: Date;
  endTime?: Date;
  duration?: number; // in seconds
  chaptersVisited: number[];
  scenesVisited: string[];
  totalInteractions: number;
  
  // Session quality metrics
  engagementScore: number; // 0-100
  completionRate: number; // 0-1
  averageTimePerScene: number;
  accessibilityFeaturesUsed: string[];
  
  // Technical session info
  deviceInfo: {
    userAgent: string;
    screenResolution: string;
    colorDepth: number;
    language: string;
    timezone: string;
  };
  
  // Performance metrics
  performanceMetrics: {
    averageFPS: number;
    memoryUsage: number;
    loadTimes: Record<string, number>;
    errorCount: number;
  };
}

// User feedback and reviews
export interface UserFeedback {
  id: string;
  userId: string;
  chapterId?: number;
  sceneId?: string;
  type: 'bug_report' | 'feature_request' | 'general_feedback' | 'accessibility_issue';
  title: string;
  description: string;
  rating?: number; // 1-5 stars
  tags: string[];
  submittedAt: Date;
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  
  // Technical context
  browserInfo: string;
  deviceInfo: string;
  reproducible: boolean;
  severity: 'low' | 'medium' | 'high' | 'critical';
}

// User notification preferences and history
export interface UserNotification {
  id: string;
  userId: string;
  type: 'system' | 'story_update' | 'achievement' | 'reminder' | 'marketing';
  title: string;
  message: string;
  isRead: boolean;
  createdAt: Date;
  readAt?: Date;
  expiresAt?: Date;
  actionUrl?: string;
  iconUrl?: string;
}

// Export helper type for user context
export interface UserContext {
  user: User;
  session: UserSession;
  currentChapter?: number;
  currentScene?: string;
  isAuthenticated: boolean;
  permissions: string[];
}