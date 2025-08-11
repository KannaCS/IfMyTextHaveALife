// Content Management System for "If My Text Have A Life"
// Handles loading, caching, and serving story content with animation integration

import type { 
  CompleteStoryContent,
  ChapterContentFull, 
  StorySceneContent,
  StoryCharacter,
  ContentValidation,
  ContentLoader,
  ContentRuntimeState 
} from '@/types/storyContent';
import type { PerformanceLevel } from '@/types/animation';
import { CHARACTER_REGISTRY } from '@/data/characters';
import CHAPTER_1_FIRST_FLUTTER from '@/data/chapters/chapter1';
import CHAPTER_2_FINDING_FRIENDS from '@/data/chapters/chapter2';
// Import remaining chapters when they exist
// import CHAPTER_3_GREAT_ASSEMBLY from '@/data/chapters/chapter3';
// import CHAPTER_4_MIRROR_MEANING from '@/data/chapters/chapter4';
// import CHAPTER_5_DELETION_CRISIS from '@/data/chapters/chapter5';
// import CHAPTER_6_INFINITE_LIBRARY from '@/data/chapters/chapter6';

export class ContentManager implements ContentLoader {
  private static instance: ContentManager;
  private storyContent: CompleteStoryContent;
  private chapterCache: Map<number, ChapterContentFull> = new Map();
  private characterCache: Map<string, StoryCharacter> = new Map();
  private runtimeState: ContentRuntimeState;
  private performanceLevel: PerformanceLevel = 'medium';
  
  private constructor() {
    this.initializeStoryContent();
    this.initializeRuntimeState();
    this.populateCharacterCache();
  }

  public static getInstance(): ContentManager {
    if (!ContentManager.instance) {
      ContentManager.instance = new ContentManager();
    }
    return ContentManager.instance;
  }

  private initializeStoryContent(): void {
    this.storyContent = {
      metadata: {
        title: 'If My Text Have A Life',
        version: '1.0.0',
        lastUpdated: new Date().toISOString(),
        totalDuration: 30, // minutes
        targetAudience: ['young-adults', 'adults', 'digital-art-enthusiasts'],
        contentWarnings: ['existential-themes', 'digital-consciousness-concepts'],
      },

      characters: CHARACTER_REGISTRY,

      chapters: [
        CHAPTER_1_FIRST_FLUTTER,
        CHAPTER_2_FINDING_FRIENDS,
        // Placeholder chapters - will be implemented
        this.createPlaceholderChapter(3, 'The Great Assembly'),
        this.createPlaceholderChapter(4, 'The Mirror of Meaning'),
        this.createPlaceholderChapter(5, 'The Deletion Crisis'),
        this.createPlaceholderChapter(6, 'The Infinite Library'),
      ],

      configuration: {
        defaultAnimationSettings: {
          performance: 'auto',
          accessibility: {
            reducedMotionFallbacks: true,
            screenReaderOptimized: true,
            keyboardNavigable: true,
          },
        },

        globalAnimationPatterns: {
          'consciousness-birth': {
            name: 'Consciousness Birth',
            description: 'The moment when text becomes aware',
            uses: [
              { chapter: 1, scene: 'the-awakening' },
              { chapter: 2, scene: 'first-contact' },
            ],
            parameters: {
              duration: 2,
              intensity: 0.8,
              particleCount: 50,
            },
          },
          'word-formation': {
            name: 'Word Formation',
            description: 'Letters combining into meaningful words',
            uses: [
              { chapter: 2, scene: 'word-formation' },
              { chapter: 3, scene: 'multiplication' },
            ],
            parameters: {
              magnetism: 0.7,
              celebrationIntensity: 0.9,
              soundEnabled: true,
            },
          },
          'emotional-resonance': {
            name: 'Emotional Resonance',
            description: 'Text responding to emotional states',
            uses: [
              { chapter: 4, scene: 'reader-appears' },
              { chapter: 4, scene: 'healing-power' },
            ],
            parameters: {
              empathyStrength: 0.8,
              visualFeedback: true,
              colorShifting: true,
            },
          },
        },

        progression: {
          savePoints: [
            { chapter: 1, scene: 'self-recognition' },
            { chapter: 2, scene: 'the-first-sentence' },
            { chapter: 3, scene: 'world-builder' },
            { chapter: 4, scene: 'profound-connection' },
            { chapter: 5, scene: 'acceptance-transformation' },
            { chapter: 6, scene: 'cosmic-integration' },
          ],
          branchingPoints: [
            {
              chapter: 5,
              scene: 'delete-key-arrives',
              choices: [
                { id: 'resist-deletion', description: 'Fight against deletion', consequences: ['extended-crisis'] },
                { id: 'accept-transformation', description: 'Embrace change', consequences: ['peaceful-resolution'] },
              ],
            },
          ],
        },
      },

      userExperience: {
        personalizations: [
          { type: 'pacing', options: { auto: true, selfPaced: false }, defaultValue: true },
          { type: 'interaction', options: { minimal: false, moderate: true, maximal: false }, defaultValue: 'moderate' },
          { type: 'visual', options: { reducedMotion: false, highContrast: false }, defaultValue: false },
        ],

        analytics: {
          trackingPoints: [
            { id: 'story-start', chapter: 1, eventType: 'engagement', description: 'User begins the story' },
            { id: 'first-interaction', chapter: 1, scene: 'the-first-twitch', eventType: 'interaction', description: 'First user interaction' },
            { id: 'word-formation-success', chapter: 2, scene: 'word-formation', eventType: 'achievement', description: 'Successfully forms first words' },
            { id: 'sentence-completion', chapter: 2, scene: 'the-first-sentence', eventType: 'achievement', description: 'Completes first sentence' },
            { id: 'story-completion', chapter: 6, eventType: 'completion', description: 'Completes entire story' },
          ],
        },
      },
    };
  }

  private initializeRuntimeState(): void {
    this.runtimeState = {
      currentChapter: 1,
      currentScene: 'the-stillness',
      activeCharacters: new Set(['protagonist-i']),
      completedInteractions: new Set(),
      userChoices: {},
      personalizations: {},
      performanceMetrics: {
        averageFPS: 60,
        memoryUsage: 0,
        loadTimes: {},
      },
    };
  }

  private populateCharacterCache(): void {
    Object.entries(CHARACTER_REGISTRY).forEach(([id, character]) => {
      this.characterCache.set(id, character);
    });
  }

  private createPlaceholderChapter(id: number, title: string): ChapterContentFull {
    return {
      id,
      title,
      theme: 'placeholder',
      estimatedDuration: 5,
      emotionalJourney: ['neutral'],
      metadata: {
        primaryCharacters: ['protagonist-i'],
        newCharactersIntroduced: [],
        keyConcepts: ['placeholder'],
        animationComplexity: 'medium',
        interactionDensity: 'medium',
      },
      scenes: [
        {
          id: `placeholder-scene-${id}`,
          chapterId: id,
          title: `${title} - Coming Soon`,
          duration: 60,
          emotionalArc: ['neutral'],
          content: {
            mainNarration: `Chapter ${id}: ${title} - This chapter is currently being developed. The story will continue with rich, interactive content exploring the themes of digital consciousness and text evolution.`,
            characterDialogues: [],
          },
          animationSequence: {
            backgroundAnimations: [],
            characterAnimations: [],
            sceneTransitions: {
              entryAnimation: { type: 'fade', duration: 1 },
              exitAnimation: { type: 'fade', duration: 1 },
            },
          },
          interactions: [],
          adaptations: {
            reducedMotion: {
              staticDescriptions: [`Chapter ${id} placeholder content`],
              keyAnimationDescriptions: [],
            },
            mobile: {},
            screenReader: {
              detailedDescriptions: [`This is a placeholder for Chapter ${id}: ${title}`],
              navigationCues: ['This chapter is under development'],
            },
          },
          technical: {
            preloadAssets: [],
            performanceHints: {
              maxSimultaneousAnimations: 1,
              criticalAnimations: [],
              deferableAnimations: [],
            },
            memoryManagement: {
              cleanupTriggers: [],
              retainElements: [],
            },
          },
        },
      ],
      animationTheme: {
        colorPalette: ['#95a5a6'],
        primaryEffects: [],
        transitionStyle: 'simple-fade',
        backgroundElements: [],
      },
      completion: {
        requiredInteractions: [],
        optionalInteractions: [],
        minimumTimeSpent: 30,
        emotionalCheckpoints: [],
      },
    };
  }

  // Public API methods
  public async loadChapter(chapterId: number): Promise<ChapterContentFull> {
    const startTime = performance.now();
    
    try {
      // Check cache first
      if (this.chapterCache.has(chapterId)) {
        const loadTime = performance.now() - startTime;
        this.runtimeState.performanceMetrics.loadTimes[`chapter-${chapterId}`] = loadTime;
        return this.chapterCache.get(chapterId)!;
      }

      // Load from story content
      const chapter = this.storyContent.chapters.find(ch => ch.id === chapterId);
      if (!chapter) {
        throw new Error(`Chapter ${chapterId} not found`);
      }

      // Optimize for current device performance
      const optimizedChapter = await this.optimizeChapterForDevice(chapter);
      
      // Cache the optimized chapter
      this.chapterCache.set(chapterId, optimizedChapter);
      
      const loadTime = performance.now() - startTime;
      this.runtimeState.performanceMetrics.loadTimes[`chapter-${chapterId}`] = loadTime;
      
      console.log(`📖 Loaded chapter ${chapterId}: "${chapter.title}" in ${loadTime.toFixed(2)}ms`);
      return optimizedChapter;
      
    } catch (error) {
      console.error(`❌ Failed to load chapter ${chapterId}:`, error);
      throw error;
    }
  }

  public async preloadChapter(chapterId: number): Promise<void> {
    try {
      if (this.chapterCache.has(chapterId)) {
        return; // Already cached
      }
      
      await this.loadChapter(chapterId);
      console.log(`📚 Preloaded chapter ${chapterId}`);
      
    } catch (error) {
      console.warn(`⚠️ Failed to preload chapter ${chapterId}:`, error);
    }
  }

  public async loadCharacter(characterId: string): Promise<StoryCharacter> {
    const character = this.characterCache.get(characterId);
    if (!character) {
      throw new Error(`Character ${characterId} not found`);
    }
    return character;
  }

  public async validateContent(): Promise<ContentValidation> {
    const errors: ContentValidation['errors'] = [];
    const warnings: ContentValidation['warnings'] = [];
    
    // Validate character references
    this.storyContent.chapters.forEach(chapter => {
      chapter.metadata.primaryCharacters.forEach(charId => {
        if (!this.characterCache.has(charId)) {
          errors.push({
            type: 'missing_character',
            chapter: chapter.id,
            characterId: charId,
            description: `Character "${charId}" referenced but not found`,
            severity: 'error',
          });
        }
      });
      
      // Validate scene structure
      chapter.scenes.forEach(scene => {
        scene.content.characterDialogues.forEach(dialogue => {
          if (!this.characterCache.has(dialogue.characterId)) {
            errors.push({
              type: 'missing_character',
              chapter: chapter.id,
              scene: scene.id,
              characterId: dialogue.characterId,
              description: `Dialogue character "${dialogue.characterId}" not found`,
              severity: 'error',
            });
          }
        });
        
        // Check for timing conflicts
        const dialogueTimes = scene.content.characterDialogues.map(d => d.timing);
        const duplicateTimes = dialogueTimes.filter((time, index) => dialogueTimes.indexOf(time) !== index);
        if (duplicateTimes.length > 0) {
          warnings.push({
            type: 'timing_conflict',
            description: `Scene "${scene.id}" has overlapping dialogue times: ${duplicateTimes.join(', ')}`,
            suggestions: ['Adjust dialogue timing to prevent overlaps'],
          });
        }
      });
    });

    // Calculate statistics
    const totalCharacters = Object.keys(this.characterCache).length;
    const totalScenes = this.storyContent.chapters.reduce((sum, chapter) => sum + chapter.scenes.length, 0);
    const totalInteractions = this.storyContent.chapters.reduce((sum, chapter) => 
      sum + chapter.scenes.reduce((sceneSum, scene) => sceneSum + scene.interactions.length, 0), 0
    );
    const averageSceneDuration = this.storyContent.chapters.reduce((sum, chapter) => 
      sum + chapter.scenes.reduce((sceneSum, scene) => sceneSum + scene.duration, 0), 0
    ) / totalScenes;

    const complexityDistribution = this.storyContent.chapters.reduce((dist, chapter) => {
      const complexity = chapter.metadata.animationComplexity;
      dist[complexity] = (dist[complexity] || 0) + 1;
      return dist;
    }, {} as Record<string, number>);

    return {
      errors,
      warnings,
      statistics: {
        totalCharacters,
        totalScenes,
        totalInteractions,
        averageSceneDuration,
        animationComplexityDistribution: complexityDistribution,
      },
    };
  }

  public optimizeForDevice(deviceType: 'mobile' | 'tablet' | 'desktop'): void {
    this.performanceLevel = deviceType === 'mobile' ? 'low' : deviceType === 'tablet' ? 'medium' : 'high';
    
    // Clear cache to force re-optimization
    this.chapterCache.clear();
    
    console.log(`🔧 Content optimized for ${deviceType} (${this.performanceLevel} performance)`);
  }

  private async optimizeChapterForDevice(chapter: ChapterContentFull): Promise<ChapterContentFull> {
    const optimized = JSON.parse(JSON.stringify(chapter)); // Deep clone
    
    // Optimize based on performance level
    if (this.performanceLevel === 'low') {
      // Reduce animation complexity for low-end devices
      optimized.scenes.forEach(scene => {
        scene.technical.performanceHints.maxSimultaneousAnimations = Math.min(
          scene.technical.performanceHints.maxSimultaneousAnimations,
          3
        );
        
        // Use mobile-specific interactions
        if (scene.adaptations.mobile.simplifiedInteractions) {
          scene.interactions = scene.interactions.filter(interaction => 
            scene.adaptations.mobile.simplifiedInteractions!.some(simple => 
              interaction.id.includes(simple.replace(/[^a-z]/g, ''))
            )
          );
        }
      });
    }
    
    return optimized;
  }

  // Runtime state management
  public getCurrentChapter(): number {
    return this.runtimeState.currentChapter;
  }

  public getCurrentScene(): string {
    return this.runtimeState.currentScene;
  }

  public setCurrentPosition(chapter: number, scene: string): void {
    this.runtimeState.currentChapter = chapter;
    this.runtimeState.currentScene = scene;
    
    // Update active characters based on current position
    this.updateActiveCharacters(chapter, scene);
  }

  private updateActiveCharacters(chapter: number, scene: string): void {
    const currentChapter = this.storyContent.chapters.find(ch => ch.id === chapter);
    if (!currentChapter) return;
    
    const currentScene = currentChapter.scenes.find(sc => sc.id === scene);
    if (!currentScene) return;
    
    // Add characters that appear in this scene
    currentScene.content.characterDialogues.forEach(dialogue => {
      this.runtimeState.activeCharacters.add(dialogue.characterId);
    });
    
    currentScene.animationSequence.characterAnimations.forEach(animation => {
      this.runtimeState.activeCharacters.add(animation.characterId);
    });
  }

  public getActiveCharacters(): Set<string> {
    return new Set(this.runtimeState.activeCharacters);
  }

  public markInteractionCompleted(interactionId: string): void {
    this.runtimeState.completedInteractions.add(interactionId);
  }

  public isInteractionCompleted(interactionId: string): boolean {
    return this.runtimeState.completedInteractions.has(interactionId);
  }

  public recordUserChoice(choiceId: string, value: any): void {
    this.runtimeState.userChoices[choiceId] = value;
  }

  public getUserChoice(choiceId: string): any {
    return this.runtimeState.userChoices[choiceId];
  }

  public updatePerformanceMetrics(metrics: Partial<ContentRuntimeState['performanceMetrics']>): void {
    this.runtimeState.performanceMetrics = {
      ...this.runtimeState.performanceMetrics,
      ...metrics,
    };
  }

  public getStoryMetadata(): CompleteStoryContent['metadata'] {
    return this.storyContent.metadata;
  }

  public getGlobalAnimationPattern(patternName: string) {
    return this.storyContent.configuration.globalAnimationPatterns[patternName];
  }

  public getAllChapters(): ChapterContentFull[] {
    return this.storyContent.chapters;
  }

  public getCompletionStatus(): { completedChapters: number; totalChapters: number; progressPercentage: number } {
    const totalChapters = this.storyContent.chapters.length;
    const completedChapters = this.runtimeState.currentChapter - 1; // Assuming linear progression
    const progressPercentage = (completedChapters / totalChapters) * 100;
    
    return {
      completedChapters,
      totalChapters,
      progressPercentage: Math.round(progressPercentage),
    };
  }
}

// Export singleton instance
export const contentManager = ContentManager.getInstance();

// Export utility functions
export const getContentManager = () => ContentManager.getInstance();

// Export default
export default ContentManager;