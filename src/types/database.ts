// Database schema and query type definitions for "If My Text Have A Life"

import type { User, UserProgress, UserPreferences, UserInteraction, UserSubscription } from './user';
import type { Chapter, Scene, StoryProgress } from './story';

// Prisma-style database models
export interface DatabaseUser {
  id: string;
  email: string;
  username?: string | null;
  displayName?: string | null;
  createdAt: Date;
  updatedAt: Date;
  lastLoginAt?: Date | null;
  
  // Relations
  progress: DatabaseUserProgress[];
  preferences?: DatabaseUserPreferences | null;
  interactions: DatabaseUserInteraction[];
  subscription?: DatabaseUserSubscription | null;
  sessions: DatabaseUserSession[];
  achievements: DatabaseUserAchievement[];
  feedback: DatabaseUserFeedback[];
  notifications: DatabaseUserNotification[];
}

// Database chapter model
export interface DatabaseChapter {
  id: number;
  title: string;
  description?: string | null;
  duration: number;
  emotionalTone: string;
  contentJson: Record<string, any>; // JSON type
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
  
  // Relations
  scenes: DatabaseScene[];
  userProgress: DatabaseUserProgress[];
  interactions: DatabaseUserInteraction[];
}

// Database scene model
export interface DatabaseScene {
  id: string;
  chapterId: number;
  sceneOrder: number;
  title: string;
  content: string;
  staticText?: string | null;
  animationDescription?: string | null;
  animationConfig: Record<string, any>; // JSON type
  interactionPoints: Record<string, any>; // JSON type
  duration: number;
  isRequired: boolean;
  createdAt: Date;
  updatedAt: Date;
  
  // Relations
  chapter: DatabaseChapter;
  interactions: DatabaseUserInteraction[];
}

// Database character model
export interface DatabaseCharacter {
  id: string;
  name: string;
  type: 'letter' | 'punctuation' | 'space' | 'word' | 'special';
  personalityTraits: Record<string, any>; // JSON type
  animationPresets: Record<string, any>; // JSON type
  firstAppearanceChapter: number;
  description?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

// Database user progress model
export interface DatabaseUserProgress {
  userId: string;
  chapterId: number;
  sceneId?: string | null;
  completionPercentage: number;
  timeSpent: number;
  interactionsCount: number;
  interactionData: Record<string, any>; // JSON type
  isCompleted: boolean;
  firstAccessedAt: Date;
  lastAccessedAt: Date;
  updatedAt: Date;
  
  // Relations
  user: DatabaseUser;
  chapter: DatabaseChapter;
}

// Database user preferences model
export interface DatabaseUserPreferences {
  userId: string;
  // Accessibility
  reducedMotion: boolean;
  highContrast: boolean;
  fontSize: string;
  audioEnabled: boolean;
  screenReaderEnabled: boolean;
  
  // General preferences
  theme: string;
  language: string;
  autoSaveProgress: boolean;
  notificationsEnabled: boolean;
  analyticsOptIn: boolean;
  performanceLevel: string;
  
  // Reading preferences
  readingSpeed: string;
  pauseBetweenScenes: boolean;
  showHints: boolean;
  enableAmbientSounds: boolean;
  
  // Privacy
  shareProgress: boolean;
  allowDataCollection: boolean;
  showInLeaderboards: boolean;
  
  createdAt: Date;
  updatedAt: Date;
  
  // Relations
  user: DatabaseUser;
}

// Database user interaction model
export interface DatabaseUserInteraction {
  id: string;
  userId: string;
  chapterId: number;
  sceneId?: string | null;
  interactionType: string;
  targetElement: string;
  timestamp: Date;
  duration?: number | null;
  data: Record<string, any>; // JSON type
  successful: boolean;
  deviceType: string;
  browserInfo: string;
  screenSize: Record<string, any>; // JSON type
  
  // Relations
  user: DatabaseUser;
  chapter: DatabaseChapter;
  scene?: DatabaseScene | null;
}

// Database user subscription model
export interface DatabaseUserSubscription {
  id: string;
  userId: string;
  tier: 'free' | 'premium' | 'creator';
  status: 'active' | 'cancelled' | 'expired' | 'trial';
  startDate: Date;
  endDate?: Date | null;
  features: Record<string, any>; // JSON type
  customerId?: string | null;
  subscriptionId?: string | null;
  createdAt: Date;
  updatedAt: Date;
  
  // Relations
  user: DatabaseUser;
}

// Database user session model
export interface DatabaseUserSession {
  id: string;
  userId: string;
  startTime: Date;
  endTime?: Date | null;
  duration?: number | null;
  chaptersVisited: number[];
  scenesVisited: string[];
  totalInteractions: number;
  engagementScore: number;
  completionRate: number;
  averageTimePerScene: number;
  accessibilityFeaturesUsed: string[];
  deviceInfo: Record<string, any>; // JSON type
  performanceMetrics: Record<string, any>; // JSON type
  createdAt: Date;
  
  // Relations
  user: DatabaseUser;
}

// Database user achievement model
export interface DatabaseUserAchievement {
  id: string;
  userId: string;
  achievementId: string;
  name: string;
  description: string;
  category: string;
  iconUrl?: string | null;
  unlockedAt: Date;
  progress?: number | null;
  maxProgress?: number | null;
  rarity: string;
  
  // Relations
  user: DatabaseUser;
}

// Database user feedback model
export interface DatabaseUserFeedback {
  id: string;
  userId: string;
  chapterId?: number | null;
  sceneId?: string | null;
  type: string;
  title: string;
  description: string;
  rating?: number | null;
  tags: string[];
  submittedAt: Date;
  status: string;
  browserInfo: string;
  deviceInfo: string;
  reproducible: boolean;
  severity: string;
  updatedAt: Date;
  
  // Relations
  user: DatabaseUser;
}

// Database user notification model
export interface DatabaseUserNotification {
  id: string;
  userId: string;
  type: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: Date;
  readAt?: Date | null;
  expiresAt?: Date | null;
  actionUrl?: string | null;
  iconUrl?: string | null;
  
  // Relations
  user: DatabaseUser;
}

// Query result types for common database operations

// User with related data
export interface UserWithRelations extends DatabaseUser {
  preferences: DatabaseUserPreferences | null;
  subscription: DatabaseUserSubscription | null;
  progress: DatabaseUserProgress[];
  recentInteractions: DatabaseUserInteraction[];
}

// Chapter with scenes and progress
export interface ChapterWithProgress extends DatabaseChapter {
  scenes: DatabaseScene[];
  userProgress?: DatabaseUserProgress;
  totalScenes: number;
  completedScenes: number;
}

// Progress summary for dashboard
export interface ProgressSummary {
  userId: string;
  totalChapters: number;
  completedChapters: number;
  currentChapter: number | null;
  totalTimeSpent: number;
  totalInteractions: number;
  lastActiveAt: Date;
  overallProgress: number; // percentage
}

// Analytics query results
export interface ChapterAnalytics {
  chapterId: number;
  totalUsers: number;
  completionRate: number;
  averageTimeSpent: number;
  averageInteractions: number;
  popularScenes: Array<{
    sceneId: string;
    visitCount: number;
    averageTimeSpent: number;
  }>;
  dropoffPoints: Array<{
    sceneId: string;
    dropoffRate: number;
  }>;
}

// User engagement metrics
export interface UserEngagementMetrics {
  userId: string;
  sessionsCount: number;
  totalTimeSpent: number;
  averageSessionDuration: number;
  chaptersStarted: number;
  chaptersCompleted: number;
  totalInteractions: number;
  engagementTrend: 'increasing' | 'stable' | 'decreasing';
  lastActiveAt: Date;
}

// Database query filters
export interface UserProgressFilter {
  userId?: string;
  chapterId?: number;
  completionPercentage?: {
    gte?: number;
    lte?: number;
  };
  isCompleted?: boolean;
  lastAccessedAt?: {
    gte?: Date;
    lte?: Date;
  };
}

export interface InteractionFilter {
  userId?: string;
  chapterId?: number;
  sceneId?: string;
  interactionType?: string;
  successful?: boolean;
  timestamp?: {
    gte?: Date;
    lte?: Date;
  };
  deviceType?: string;
}

export interface ChapterFilter {
  isPublished?: boolean;
  emotionalTone?: string;
  createdAt?: {
    gte?: Date;
    lte?: Date;
  };
}

// Database operation types
export interface CreateUserData {
  email: string;
  username?: string;
  displayName?: string;
  preferences?: Partial<DatabaseUserPreferences>;
}

export interface UpdateUserProgressData {
  completionPercentage: number;
  timeSpent: number;
  interactionsCount: number;
  interactionData: Record<string, any>;
  isCompleted: boolean;
}

export interface CreateInteractionData {
  userId: string;
  chapterId: number;
  sceneId?: string;
  interactionType: string;
  targetElement: string;
  duration?: number;
  data: Record<string, any>;
  successful: boolean;
  deviceType: string;
  browserInfo: string;
  screenSize: Record<string, any>;
}

// Pagination types
export interface PaginationOptions {
  page: number;
  limit: number;
  orderBy?: string;
  orderDirection?: 'asc' | 'desc';
}

export interface PaginatedResult<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}

// Database error types
export interface DatabaseError {
  code: string;
  message: string;
  details?: Record<string, any>;
  timestamp: Date;
}

// Backup and export types
export interface UserDataExport {
  user: DatabaseUser;
  preferences: DatabaseUserPreferences | null;
  progress: DatabaseUserProgress[];
  interactions: DatabaseUserInteraction[];
  achievements: DatabaseUserAchievement[];
  sessions: DatabaseUserSession[];
  feedback: DatabaseUserFeedback[];
  exportedAt: Date;
  version: string;
}

// Database connection configuration
export interface DatabaseConfig {
  url: string;
  directUrl?: string;
  maxConnections: number;
  connectionTimeout: number;
  queryTimeout: number;
  retryAttempts: number;
  ssl: boolean;
  logging: boolean;
}