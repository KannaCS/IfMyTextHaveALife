// Story and content type definitions for "If My Text Have A Life"

import type { EmotionalState, CharacterPersonality } from './animation';

// Core story structure
export interface Story {
  id: string;
  title: string;
  description: string;
  totalChapters: number;
  estimatedDuration: number; // in minutes
  chapters: Chapter[];
}

// Chapter definition
export interface Chapter {
  id: number;
  title: string;
  duration: number; // estimated duration in seconds
  emotionalTone: EmotionalState;
  contentJson: ChapterContent;
  scenes: Scene[];
  completionRequirements: CompletionRequirement[];
}

// Scene within a chapter
export interface Scene {
  id: string;
  chapterId: number;
  sceneOrder: number;
  title: string;
  content: string;
  staticText?: string; // Fallback for accessibility
  animationDescription?: string; // For screen readers
  animationConfig: SceneAnimationConfig;
  interactionPoints: InteractionPoint[];
  characters: SceneCharacter[];
  duration: number;
  requiredInteractions?: string[];
}

// Rich content structure for chapters
export interface ChapterContent {
  introduction: string;
  mainContent: ContentBlock[];
  conclusion?: string;
  metadata: ContentMetadata;
}

// Individual content blocks
export interface ContentBlock {
  id: string;
  type: 'paragraph' | 'dialogue' | 'narration' | 'interaction';
  content: string;
  characters: string[]; // Character IDs involved
  emotionalState: EmotionalState;
  animationTriggers: AnimationTrigger[];
  interactionRequired: boolean;
}

// Animation triggers within content
export interface AnimationTrigger {
  trigger: 'onLoad' | 'onScroll' | 'onInteraction' | 'onTimer';
  delay: number;
  target: string; // CSS selector or character ID
  animation: string; // Animation type
  duration: number;
}

// Interaction points for user engagement
export interface InteractionPoint {
  id: string;
  type: 'click' | 'hover' | 'drag' | 'gesture' | 'voice';
  target: string; // Element selector
  description: string;
  accessibilityLabel: string;
  response: InteractionResponse;
  required: boolean;
  unlocks?: string[]; // Unlock other interactions or content
}

// Response to user interactions
export interface InteractionResponse {
  animationType: string;
  duration: number;
  feedback: {
    visual?: string;
    audio?: string;
    haptic?: boolean;
  };
  progressIncrement: number; // How much this advances the story
  nextSceneId?: string; // Conditional scene progression
}

// Characters appearing in scenes
export interface SceneCharacter {
  id: string;
  name: string;
  type: 'letter' | 'punctuation' | 'space' | 'word' | 'special';
  personality: CharacterPersonality;
  role: CharacterRole;
  firstAppearance: boolean;
  emotionalArc: EmotionalState[];
  keyQuotes?: string[];
}

// Character roles in the story
export type CharacterRole = 
  | 'protagonist' // Main letters like 'H'
  | 'supporting' // Other letters
  | 'wisdom' // Punctuation parliament members
  | 'connector' // Spaces and commas
  | 'antagonist' // Delete key
  | 'guide' // Librarian space
  | 'cosmic'; // Chapter 6 entities

// Scene animation configuration
export interface SceneAnimationConfig {
  theme: string;
  primaryAnimations: string[];
  ambientAnimations?: string[];
  transitionIn: TransitionConfig;
  transitionOut: TransitionConfig;
  performanceOptimization: {
    cullOffscreen: boolean;
    reduceComplexityOn: 'mobile' | 'tablet' | 'low-end';
    maxSimultaneousAnimations: number;
  };
}

// Transition configurations
export interface TransitionConfig {
  type: 'fade' | 'slide' | 'morph' | 'particle' | 'custom';
  duration: number;
  easing: string;
  direction?: 'in' | 'out' | 'left' | 'right' | 'up' | 'down';
  customProperties?: Record<string, any>;
}

// Content metadata
export interface ContentMetadata {
  wordCount: number;
  readingLevel: 'elementary' | 'middle' | 'high' | 'adult';
  themes: string[];
  emotionalJourney: EmotionalState[];
  keyCharacters: string[];
  interactionDensity: 'low' | 'medium' | 'high';
}

// Completion requirements for chapters/scenes
export interface CompletionRequirement {
  type: 'interaction' | 'time' | 'emotion' | 'understanding';
  description: string;
  value: number | string;
  optional: boolean;
}

// Story progression tracking
export interface StoryProgress {
  userId: string;
  currentChapter: number;
  currentScene: string;
  completedChapters: number[];
  completedScenes: string[];
  totalInteractions: number;
  timeSpent: number; // in seconds
  emotionalResponses: EmotionalResponse[];
  choices: UserChoice[];
  bookmarks: Bookmark[];
  lastAccessedAt: Date;
}

// User emotional responses to story elements
export interface EmotionalResponse {
  sceneId: string;
  characterId: string;
  emotion: EmotionalState;
  intensity: number; // 0-1 scale
  timestamp: Date;
  context: string;
}

// User choices that affect story progression
export interface UserChoice {
  sceneId: string;
  choiceId: string;
  description: string;
  impact: ChoiceImpact;
  timestamp: Date;
}

// Impact of user choices
export interface ChoiceImpact {
  immediate: {
    sceneChange?: string;
    characterReaction?: string;
    animationTrigger?: string;
  };
  longTerm: {
    chapterUnlock?: number[];
    characterDevelopment?: Record<string, any>;
    storyBranch?: string;
  };
}

// Bookmarks for saving progress
export interface Bookmark {
  id: string;
  name: string;
  chapterId: number;
  sceneId: string;
  timestamp: Date;
  screenshot?: string; // Base64 image data
  note?: string;
}

// Chapter-specific configurations
export interface ChapterConfig {
  1: { theme: 'awakening'; primaryCharacters: ['H']; newConcepts: ['consciousness'] };
  2: { theme: 'parliament'; primaryCharacters: ['period', 'comma', 'exclamation']; newConcepts: ['wisdom', 'connection'] };
  3: { theme: 'families'; primaryCharacters: ['serif', 'sans-serif']; newConcepts: ['identity', 'belonging'] };
  4: { theme: 'empathy'; primaryCharacters: ['reader', 'text']; newConcepts: ['emotion-sharing'] };
  5: { theme: 'crisis'; primaryCharacters: ['delete-key']; newConcepts: ['transformation', 'sacrifice'] };
  6: { theme: 'transcendence'; primaryCharacters: ['cosmic-library']; newConcepts: ['infinity', 'purpose'] };
}

// Reader interaction patterns
export interface ReaderProfile {
  userId: string;
  readingStyle: 'fast' | 'medium' | 'slow' | 'contemplative';
  interactionPreference: 'minimal' | 'moderate' | 'maximal';
  emotionalSensitivity: 'low' | 'medium' | 'high';
  preferredPacing: 'auto' | 'self-paced';
  accessibilityNeeds: string[];
  completionRate: number; // Percentage of stories completed
  averageSessionTime: number; // in minutes
}

// Story analytics and insights
export interface StoryAnalytics {
  chapterId: number;
  sceneId: string;
  metrics: {
    averageCompletionTime: number;
    interactionHotspots: string[];
    emotionalPeaks: EmotionalState[];
    dropoffPoints: string[];
    accessibilityUsage: Record<string, number>;
  };
  userFeedback: {
    ratings: number[];
    comments: string[];
    reportedIssues: string[];
  };
}