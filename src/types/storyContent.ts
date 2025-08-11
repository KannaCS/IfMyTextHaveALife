// Enhanced story content types that integrate with the animation system
// for "If My Text Have A Life"

import type { 
  EmotionalState, 
  CharacterPersonality,
  AnimationType,
  InteractionType 
} from './animation';
import type { Scene, InteractionPoint } from './story';

// Enhanced character definition with animation integration
export interface StoryCharacter {
  id: string;
  name: string;
  type: 'letter' | 'punctuation' | 'space' | 'word' | 'sentence' | 'special';
  personality: CharacterPersonality;
  visualProperties: {
    defaultContent: string; // The actual character/text
    fontFamily?: string;
    fontSize?: number;
    fontWeight?: number;
    color?: string;
    customCSS?: Record<string, string>;
  };
  animationMetadata: {
    idleAnimation: AnimationType;
    interactionAnimations: Record<InteractionType, AnimationType>;
    emotionalStates: Record<EmotionalState, {
      animation: AnimationType;
      visualChanges: Record<string, any>;
      duration: number;
    }>;
    specialAbilities?: string[]; // Custom animation patterns
  };
  storyRole: {
    firstAppearance: { chapter: number; scene: string };
    keyMoments: Array<{
      chapter: number;
      scene: string;
      significance: string;
      animationTrigger?: string;
    }>;
    relationships: Array<{
      characterId: string;
      relationshipType: 'friend' | 'mentor' | 'antagonist' | 'neutral';
      bondStrength: number; // 0-1
    }>;
  };
  dialogue?: Array<{
    sceneId: string;
    text: string;
    emotionalState: EmotionalState;
    animationCues: string[];
  }>;
}

// Enhanced scene content with detailed animation integration
export interface StorySceneContent {
  id: string;
  chapterId: number;
  title: string;
  duration: number; // in seconds
  emotionalArc: EmotionalState[];
  
  // Narrative content
  content: {
    introduction?: string;
    mainNarration: string;
    conclusion?: string;
    characterDialogues: Array<{
      characterId: string;
      text: string;
      timing: number; // when in the scene
      animationCues: string[];
    }>;
  };

  // Animation orchestration
  animationSequence: {
    backgroundAnimations: Array<{
      target: string;
      animation: AnimationType;
      startTime: number;
      duration: number;
      loop?: boolean;
    }>;
    characterAnimations: Array<{
      characterId: string;
      animation: AnimationType;
      startTime: number;
      duration: number;
      options?: Record<string, any>;
    }>;
    sceneTransitions: {
      entryAnimation: {
        type: string;
        duration: number;
        stagger?: number;
      };
      exitAnimation: {
        type: string;
        duration: number;
        stagger?: number;
      };
    };
  };

  // User interactions
  interactions: Array<{
    id: string;
    type: InteractionType;
    target: string; // CSS selector or character ID
    triggerTime?: number; // when available, or always available if undefined
    required: boolean;
    description: string;
    accessibilityLabel: string;
    response: {
      animationType: AnimationType;
      characterReactions?: Array<{
        characterId: string;
        reaction: AnimationType;
        delay?: number;
      }>;
      progressIncrement: number;
      unlocks?: string[]; // other interaction IDs
    };
  }>;

  // Accessibility and responsive adaptations
  adaptations: {
    reducedMotion: {
      alternativeNarration?: string;
      staticDescriptions: string[];
      keyAnimationDescriptions: string[];
    };
    mobile: {
      simplifiedInteractions?: string[];
      touchOptimizations?: Record<string, any>;
    };
    screenReader: {
      detailedDescriptions: string[];
      navigationCues: string[];
    };
  };

  // Performance and technical metadata
  technical: {
    preloadAssets: string[];
    performanceHints: {
      maxSimultaneousAnimations: number;
      criticalAnimations: string[];
      deferableAnimations: string[];
    };
    memoryManagement: {
      cleanupTriggers: string[];
      retainElements: string[];
    };
  };
}

// Complete chapter content structure
export interface ChapterContentFull {
  id: number;
  title: string;
  theme: string;
  estimatedDuration: number; // in minutes
  emotionalJourney: EmotionalState[];
  
  // Chapter metadata
  metadata: {
    primaryCharacters: string[];
    newCharactersIntroduced: string[];
    keyConcepts: string[];
    animationComplexity: 'low' | 'medium' | 'high';
    interactionDensity: 'low' | 'medium' | 'high';
  };

  // Scene breakdown
  scenes: StorySceneContent[];

  // Chapter-level animation themes
  animationTheme: {
    colorPalette: string[];
    primaryEffects: string[];
    transitionStyle: string;
    backgroundElements: Array<{
      type: string;
      animation: string;
      persistence: 'scene' | 'chapter';
    }>;
  };

  // Completion requirements
  completion: {
    requiredInteractions: string[];
    optionalInteractions: string[];
    minimumTimeSpent: number;
    emotionalCheckpoints: Array<{
      sceneId: string;
      requiredEmotion: EmotionalState;
      validationMethod: 'interaction' | 'time' | 'progression';
    }>;
  };
}

// Story-wide content structure
export interface CompleteStoryContent {
  metadata: {
    title: string;
    version: string;
    lastUpdated: string;
    totalDuration: number; // in minutes
    targetAudience: string[];
    contentWarnings: string[];
  };

  // All characters in the story
  characters: Record<string, StoryCharacter>;

  // All chapters
  chapters: ChapterContentFull[];

  // Story-wide configuration
  configuration: {
    defaultAnimationSettings: {
      performance: 'auto' | 'low' | 'medium' | 'high';
      accessibility: {
        reducedMotionFallbacks: boolean;
        screenReaderOptimized: boolean;
        keyboardNavigable: boolean;
      };
    };
    
    // Global animation patterns used across chapters
    globalAnimationPatterns: Record<string, {
      name: string;
      description: string;
      uses: Array<{ chapter: number; scene: string }>;
      parameters: Record<string, any>;
    }>;

    // Progression and state management
    progression: {
      savePoints: Array<{ chapter: number; scene: string }>;
      branchingPoints: Array<{
        chapter: number;
        scene: string;
        choices: Array<{
          id: string;
          description: string;
          consequences: string[];
        }>;
      }>;
    };
  };

  // User experience customization
  userExperience: {
    personalizations: Array<{
      type: 'pacing' | 'interaction' | 'visual';
      options: Record<string, any>;
      defaultValue: any;
    }>;
    
    analytics: {
      trackingPoints: Array<{
        id: string;
        chapter: number;
        scene?: string;
        eventType: string;
        description: string;
      }>;
    };
  };
}

// Content validation types
export interface ContentValidation {
  errors: Array<{
    type: 'missing_character' | 'invalid_animation' | 'broken_reference' | 'timing_conflict';
    chapter?: number;
    scene?: string;
    characterId?: string;
    description: string;
    severity: 'error' | 'warning' | 'info';
  }>;
  
  warnings: Array<{
    type: string;
    description: string;
    suggestions: string[];
  }>;
  
  statistics: {
    totalCharacters: number;
    totalScenes: number;
    totalInteractions: number;
    averageSceneDuration: number;
    animationComplexityDistribution: Record<string, number>;
  };
}

// Runtime content state
export interface ContentRuntimeState {
  currentChapter: number;
  currentScene: string;
  activeCharacters: Set<string>;
  completedInteractions: Set<string>;
  userChoices: Record<string, any>;
  personalizations: Record<string, any>;
  performanceMetrics: {
    averageFPS: number;
    memoryUsage: number;
    loadTimes: Record<string, number>;
  };
}

// Content loading and management types
export interface ContentLoader {
  loadChapter: (chapterId: number) => Promise<ChapterContentFull>;
  preloadChapter: (chapterId: number) => Promise<void>;
  loadCharacter: (characterId: string) => Promise<StoryCharacter>;
  validateContent: () => Promise<ContentValidation>;
  optimizeForDevice: (deviceType: 'mobile' | 'tablet' | 'desktop') => void;
}

// Export utility types for content creation
export type CharacterCreationHelper = Omit<StoryCharacter, 'storyRole'> & {
  storyRole: Partial<StoryCharacter['storyRole']>;
};

export type SceneCreationHelper = Omit<StorySceneContent, 'animationSequence' | 'technical'> & {
  animationSequence?: Partial<StorySceneContent['animationSequence']>;
  technical?: Partial<StorySceneContent['technical']>;
};