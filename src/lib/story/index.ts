// Main export index for "If My Text Have A Life" story content system
// Provides unified access to all story content, characters, progression, and management systems

// Core content management
export {
  ContentManager,
  contentManager,
  getContentManager
} from '@/lib/content/ContentManager';

// Progression and state management
export {
  ProgressionManager,
  progressionManager,
  type ProgressionState,
  type ChapterTransition,
  type SaveState
} from '@/lib/progression/ProgressionManager';

// Content validation and error handling
export {
  ContentValidator,
  contentValidator,
  validateContent,
  type ValidationRule,
  type ValidationIssue,
  type ValidationReport
} from '@/lib/content/ContentValidator';

// Integration testing
export {
  ContentIntegrationTest,
  contentIntegrationTest,
  runContentIntegrationTests,
  type IntegrationTestResult
} from '@/lib/content/ContentIntegrationTest';

// Character definitions and registry
export {
  CHARACTER_REGISTRY,
  CHARACTER_GROUPS,
  PROTAGONIST_I,
  PERIOD_WISE,
  COMMA_CONNECTOR,
  EXCLAMATION_ENTHUSIAST,
  QUESTION_CURIOUS,
  SPACE_LIBRARIAN,
  DELETE_KEY,
  SERIF_ELDER,
  SANS_SERIF_MODERN,
  getCharacter,
  getCharactersByGroup,
  getCharactersByChapter,
  getCharacterRelationships
} from '@/data/characters';

// Chapter content exports
export {
  CHAPTER_1_FIRST_FLUTTER,
  default as Chapter1
} from '@/data/chapters/chapter1';

export {
  CHAPTER_2_FINDING_FRIENDS,
  default as Chapter2
} from '@/data/chapters/chapter2';

// Re-export all story content types
export type {
  CompleteStoryContent,
  ChapterContentFull,
  StorySceneContent,
  StoryCharacter,
  ContentValidation,
  ContentLoader,
  ContentRuntimeState,
  CharacterCreationHelper,
  SceneCreationHelper
} from '@/types/storyContent';

// Animation system integration
export {
  initializeAnimationSystem,
  cleanupAnimationSystem,
  AnimationUtils,
  ANIMATION_CONSTANTS,
  animationManager,
  performanceOptimizer,
  performanceMonitor
} from '@/lib/animations';

// Story management utilities and high-level API
export class StoryManager {
  private static instance: StoryManager;
  private initialized = false;

  private constructor() {}

  public static getInstance(): StoryManager {
    if (!StoryManager.instance) {
      StoryManager.instance = new StoryManager();
    }
    return StoryManager.instance;
  }

  /**
   * Initialize the complete story system
   * This should be called once when the application starts
   */
  public async initialize(userId?: string): Promise<{
    contentManager: ContentManager;
    progressionManager: ProgressionManager;
    animationSystem: any;
    validationReport: ValidationReport;
  }> {
    if (this.initialized) {
      console.warn('Story system already initialized');
      return this.getSystemReferences();
    }

    try {
      console.log('🚀 Initializing "If My Text Have A Life" story system...');

      // Initialize animation system
      const animationSystem = await initializeAnimationSystem();

      // Initialize content management
      const contentMgr = contentManager;

      // Initialize progression management
      const progressionMgr = progressionManager;
      if (userId) {
        await progressionMgr.initializeUser(userId);
      }

      // Validate story content
      const storyContent = {
        metadata: contentMgr.getStoryMetadata(),
        characters: CHARACTER_REGISTRY,
        chapters: contentMgr.getAllChapters(),
        configuration: {
          defaultAnimationSettings: {
            performance: 'auto' as const,
            accessibility: {
              reducedMotionFallbacks: true,
              screenReaderOptimized: true,
              keyboardNavigable: true,
            },
          },
          globalAnimationPatterns: {},
          progression: { savePoints: [], branchingPoints: [] },
        },
        userExperience: {
          personalizations: [],
          analytics: { trackingPoints: [] },
        },
      } as any;

      const validationReport = await contentValidator.validateStoryContent(storyContent);

      // Log validation results
      if (validationReport.summary.errorCount > 0) {
        console.warn(`⚠️ Story validation found ${validationReport.summary.errorCount} errors`);
        validationReport.errors.forEach(error => {
          console.error(`- ${error.message} (${error.location.chapter || 'story'})`);
        });
      }

      if (validationReport.summary.warningCount > 0) {
        console.info(`ℹ️ Story validation found ${validationReport.summary.warningCount} warnings`);
      }

      this.initialized = true;
      
      console.log(`✅ Story system initialized successfully!`);
      console.log(`📊 Story Stats:`, {
        chapters: validationReport.summary.validatedItems.chapters,
        scenes: validationReport.summary.validatedItems.scenes,
        characters: validationReport.summary.validatedItems.characters,
        interactions: validationReport.summary.validatedItems.interactions,
      });

      return {
        contentManager: contentMgr,
        progressionManager: progressionMgr,
        animationSystem,
        validationReport,
      };

    } catch (error) {
      console.error('❌ Failed to initialize story system:', error);
      throw error;
    }
  }

  /**
   * Get references to all system components
   */
  public getSystemReferences() {
    return {
      contentManager,
      progressionManager,
      animationSystem: {
        animationManager,
        performanceOptimizer,
        performanceMonitor,
      },
      validationReport: null as ValidationReport | null,
    };
  }

  /**
   * Run comprehensive system tests
   */
  public async runSystemTests(): Promise<IntegrationTestResult> {
    console.log('🧪 Running story system integration tests...');
    const results = await runContentIntegrationTests();
    
    if (results.success) {
      console.log('✅ All story system tests passed!');
    } else {
      console.error(`❌ ${results.testsFailed} story system tests failed`);
    }

    return results;
  }

  /**
   * Create a new user session
   */
  public async createUserSession(userId: string): Promise<ProgressionState> {
    if (!this.initialized) {
      throw new Error('Story system not initialized. Call initialize() first.');
    }

    return await progressionManager.initializeUser(userId);
  }

  /**
   * Load a specific chapter for the user
   */
  public async loadChapter(chapterId: number): Promise<ChapterContentFull> {
    if (!this.initialized) {
      throw new Error('Story system not initialized. Call initialize() first.');
    }

    return await contentManager.loadChapter(chapterId);
  }

  /**
   * Advance user to a specific scene
   */
  public async advanceToScene(sceneId: string): Promise<boolean> {
    if (!this.initialized) {
      throw new Error('Story system not initialized. Call initialize() first.');
    }

    return await progressionManager.advanceToScene(sceneId);
  }

  /**
   * Get current user progress
   */
  public getUserProgress(): ProgressionState | null {
    return progressionManager.getCurrentState();
  }

  /**
   * Save user progress
   */
  public async saveProgress(): Promise<string> {
    return await progressionManager.saveProgress();
  }

  /**
   * Get story metadata and statistics
   */
  public getStoryInfo() {
    const metadata = contentManager.getStoryMetadata();
    const completion = contentManager.getCompletionStatus();
    const userProgress = this.getUserProgress();
    
    return {
      title: metadata.title,
      totalChapters: completion.totalChapters,
      estimatedDuration: metadata.totalDuration,
      userProgress: userProgress ? {
        currentChapter: userProgress.currentChapter,
        currentScene: userProgress.currentScene,
        progressPercentage: completion.progressPercentage,
        timeSpent: Math.round(userProgress.timeSpent / 60), // minutes
        totalInteractions: userProgress.totalInteractions,
      } : null,
    };
  }

  /**
   * Cleanup and shutdown the story system
   */
  public async cleanup(): void {
    try {
      console.log('🧹 Cleaning up story system...');
      
      // Cleanup progression manager
      progressionManager.cleanup();
      
      // Cleanup animation system
      cleanupAnimationSystem();
      
      // Clear content caches
      contentValidator.clearCache();
      
      this.initialized = false;
      console.log('✅ Story system cleaned up');
      
    } catch (error) {
      console.error('❌ Error during story system cleanup:', error);
    }
  }

  public isInitialized(): boolean {
    return this.initialized;
  }
}

// Export singleton instance
export const storyManager = StoryManager.getInstance();

// Export convenience functions
export const initializeStorySystem = async (userId?: string) => {
  return await storyManager.initialize(userId);
};

export const createUserSession = async (userId: string) => {
  return await storyManager.createUserSession(userId);
};

export const loadChapter = async (chapterId: number) => {
  return await storyManager.loadChapter(chapterId);
};

export const advanceToScene = async (sceneId: string) => {
  return await storyManager.advanceToScene(sceneId);
};

export const getUserProgress = () => {
  return storyManager.getUserProgress();
};

export const saveProgress = async () => {
  return await storyManager.saveProgress();
};

export const getStoryInfo = () => {
  return storyManager.getStoryInfo();
};

export const runStorySystemTests = async () => {
  return await storyManager.runSystemTests();
};

// Default export
export default {
  StoryManager,
  storyManager,
  initializeStorySystem,
  createUserSession,
  loadChapter,
  advanceToScene,
  getUserProgress,
  saveProgress,
  getStoryInfo,
  runStorySystemTests,
  // System components
  contentManager,
  progressionManager,
  contentValidator,
  // Character registry
  CHARACTER_REGISTRY,
  // Content
  CHAPTER_1_FIRST_FLUTTER,
  CHAPTER_2_FINDING_FRIENDS,
};