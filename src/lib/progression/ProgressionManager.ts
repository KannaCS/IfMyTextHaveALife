// Progression and State Management System for "If My Text Have A Life"
// Handles user progress, chapter transitions, save states, and story continuity

import type { 
  StoryProgress, 
  EmotionalResponse, 
  UserChoice, 
  Bookmark 
} from '@/types/story';
import type { EmotionalState } from '@/types/animation';
import type { ContentRuntimeState } from '@/types/storyContent';
import { contentManager } from '@/lib/content/ContentManager';
import { animationManager } from '@/lib/animations';

export interface ProgressionState {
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
  sessionStartTime: Date;
  personalizations: Record<string, any>;
}

export interface ChapterTransition {
  fromChapter: number;
  toChapter: number;
  trigger: 'completion' | 'choice' | 'manual';
  requirements: {
    requiredInteractions: string[];
    minimumTimeSpent: number;
    emotionalCheckpoints: Array<{
      sceneId: string;
      requiredEmotion: EmotionalState;
      achieved: boolean;
    }>;
  };
}

export interface SaveState {
  id: string;
  userId: string;
  timestamp: Date;
  progressionState: ProgressionState;
  contentState: ContentRuntimeState;
  metadata: {
    chapterTitle: string;
    sceneTitle: string;
    screenshot?: string;
    userNote?: string;
  };
}

export class ProgressionManager {
  private static instance: ProgressionManager;
  private currentState: ProgressionState | null = null;
  private saveStates: Map<string, SaveState> = new Map();
  private progressListeners: Array<(state: ProgressionState) => void> = [];
  private transitionListeners: Array<(transition: ChapterTransition) => void> = [];
  private autoSaveInterval: NodeJS.Timeout | null = null;
  private analyticsQueue: Array<{
    event: string;
    data: any;
    timestamp: Date;
  }> = [];

  private constructor() {
    this.setupAutoSave();
    this.setupEventListeners();
  }

  public static getInstance(): ProgressionManager {
    if (!ProgressionManager.instance) {
      ProgressionManager.instance = new ProgressionManager();
    }
    return ProgressionManager.instance;
  }

  // Initialize or load user progression
  public async initializeUser(userId: string): Promise<ProgressionState> {
    try {
      // Try to load existing progress
      const savedProgress = await this.loadProgressFromStorage(userId);
      
      if (savedProgress) {
        this.currentState = savedProgress;
        console.log(`📈 Loaded existing progress for user ${userId}`);
      } else {
        // Create new progression state
        this.currentState = this.createNewProgressionState(userId);
        console.log(`🆕 Created new progression state for user ${userId}`);
      }

      // Sync with content manager
      contentManager.setCurrentPosition(
        this.currentState.currentChapter,
        this.currentState.currentScene
      );

      // Notify listeners
      this.notifyProgressListeners();
      
      return this.currentState;
      
    } catch (error) {
      console.error(`❌ Failed to initialize user ${userId}:`, error);
      throw error;
    }
  }

  private createNewProgressionState(userId: string): ProgressionState {
    return {
      userId,
      currentChapter: 1,
      currentScene: 'the-stillness',
      completedChapters: [],
      completedScenes: [],
      totalInteractions: 0,
      timeSpent: 0,
      emotionalResponses: [],
      choices: [],
      bookmarks: [],
      lastAccessedAt: new Date(),
      sessionStartTime: new Date(),
      personalizations: {
        reducedMotion: false,
        highContrast: false,
        audioEnabled: true,
        pacing: 'auto',
        interactionLevel: 'moderate',
      },
    };
  }

  // Progress tracking methods
  public async advanceToScene(sceneId: string): Promise<boolean> {
    if (!this.currentState) throw new Error('No active progression state');

    try {
      const currentChapter = await contentManager.loadChapter(this.currentState.currentChapter);
      const targetScene = currentChapter.scenes.find(scene => scene.id === sceneId);
      
      if (!targetScene) {
        console.warn(`⚠️ Scene ${sceneId} not found in chapter ${this.currentState.currentChapter}`);
        return false;
      }

      // Mark current scene as completed if not already
      if (!this.currentState.completedScenes.includes(this.currentState.currentScene)) {
        this.currentState.completedScenes.push(this.currentState.currentScene);
      }

      // Update current position
      this.currentState.currentScene = sceneId;
      this.currentState.lastAccessedAt = new Date();

      // Sync with content manager
      contentManager.setCurrentPosition(this.currentState.currentChapter, sceneId);

      // Track analytics
      this.trackEvent('scene-advance', {
        fromScene: this.currentState.currentScene,
        toScene: sceneId,
        chapter: this.currentState.currentChapter,
      });

      // Check if chapter is completed
      const allScenesCompleted = currentChapter.scenes.every(scene => 
        this.currentState!.completedScenes.includes(scene.id) || scene.id === sceneId
      );

      if (allScenesCompleted && this.canCompleteChapter(currentChapter)) {
        await this.completeChapter(this.currentState.currentChapter);
      }

      this.notifyProgressListeners();
      await this.saveProgress();
      
      console.log(`📍 Advanced to scene: ${sceneId}`);
      return true;
      
    } catch (error) {
      console.error(`❌ Failed to advance to scene ${sceneId}:`, error);
      return false;
    }
  }

  public async advanceToChapter(chapterId: number): Promise<boolean> {
    if (!this.currentState) throw new Error('No active progression state');

    try {
      // Check if user can advance to this chapter
      if (!this.canAdvanceToChapter(chapterId)) {
        console.warn(`⚠️ User cannot advance to chapter ${chapterId} yet`);
        return false;
      }

      const newChapter = await contentManager.loadChapter(chapterId);
      const firstScene = newChapter.scenes[0];

      if (!firstScene) {
        throw new Error(`Chapter ${chapterId} has no scenes`);
      }

      // Create transition object
      const transition: ChapterTransition = {
        fromChapter: this.currentState.currentChapter,
        toChapter: chapterId,
        trigger: 'completion',
        requirements: {
          requiredInteractions: [],
          minimumTimeSpent: 0,
          emotionalCheckpoints: [],
        },
      };

      // Notify transition listeners
      this.notifyTransitionListeners(transition);

      // Update state
      this.currentState.currentChapter = chapterId;
      this.currentState.currentScene = firstScene.id;
      this.currentState.lastAccessedAt = new Date();

      // Sync with content manager
      contentManager.setCurrentPosition(chapterId, firstScene.id);

      // Track analytics
      this.trackEvent('chapter-advance', {
        fromChapter: transition.fromChapter,
        toChapter: chapterId,
        trigger: transition.trigger,
      });

      // Preload next chapter
      if (chapterId < 6) {
        contentManager.preloadChapter(chapterId + 1);
      }

      this.notifyProgressListeners();
      await this.saveProgress();
      
      console.log(`📈 Advanced to chapter ${chapterId}: ${newChapter.title}`);
      return true;
      
    } catch (error) {
      console.error(`❌ Failed to advance to chapter ${chapterId}:`, error);
      return false;
    }
  }

  private canAdvanceToChapter(chapterId: number): boolean {
    if (!this.currentState) return false;
    
    // Can always go back to completed chapters
    if (this.currentState.completedChapters.includes(chapterId)) {
      return true;
    }
    
    // Can advance to next chapter if current is completed
    if (chapterId === this.currentState.currentChapter + 1) {
      return this.currentState.completedChapters.includes(this.currentState.currentChapter);
    }
    
    // Can access current chapter
    return chapterId === this.currentState.currentChapter;
  }

  private async canCompleteChapter(chapter: any): Promise<boolean> {
    if (!this.currentState) return false;

    // Check required interactions
    const requiredInteractions = chapter.completion.requiredInteractions;
    const completedRequiredInteractions = requiredInteractions.filter((interactionId: string) =>
      contentManager.isInteractionCompleted(interactionId)
    );

    if (completedRequiredInteractions.length < requiredInteractions.length) {
      return false;
    }

    // Check minimum time spent
    if (this.currentState.timeSpent < chapter.completion.minimumTimeSpent) {
      return false;
    }

    // Check emotional checkpoints
    const emotionalCheckpoints = chapter.completion.emotionalCheckpoints;
    for (const checkpoint of emotionalCheckpoints) {
      const hasRequiredEmotion = this.currentState.emotionalResponses.some(
        response => 
          response.sceneId === checkpoint.sceneId && 
          response.emotion === checkpoint.requiredEmotion
      );
      
      if (!hasRequiredEmotion) {
        return false;
      }
    }

    return true;
  }

  private async completeChapter(chapterId: number): Promise<void> {
    if (!this.currentState) return;

    if (!this.currentState.completedChapters.includes(chapterId)) {
      this.currentState.completedChapters.push(chapterId);
      
      // Track analytics
      this.trackEvent('chapter-complete', {
        chapterId,
        timeSpent: this.currentState.timeSpent,
        totalInteractions: this.currentState.totalInteractions,
      });

      console.log(`🎉 Completed chapter ${chapterId}`);
    }
  }

  // Interaction tracking
  public recordInteraction(interactionId: string, sceneId: string, data?: any): void {
    if (!this.currentState) return;

    this.currentState.totalInteractions++;
    contentManager.markInteractionCompleted(interactionId);

    // Track analytics
    this.trackEvent('interaction', {
      interactionId,
      sceneId,
      chapter: this.currentState.currentChapter,
      data,
    });

    this.notifyProgressListeners();
  }

  public recordEmotionalResponse(
    sceneId: string,
    characterId: string,
    emotion: EmotionalState,
    intensity: number = 0.5,
    context?: string
  ): void {
    if (!this.currentState) return;

    const response: EmotionalResponse = {
      sceneId,
      characterId,
      emotion,
      intensity,
      timestamp: new Date(),
      context: context || '',
    };

    this.currentState.emotionalResponses.push(response);

    // Track analytics
    this.trackEvent('emotional-response', response);

    this.notifyProgressListeners();
  }

  public recordUserChoice(
    sceneId: string,
    choiceId: string,
    description: string,
    impact?: any
  ): void {
    if (!this.currentState) return;

    const choice: UserChoice = {
      sceneId,
      choiceId,
      description,
      impact: impact || { immediate: {}, longTerm: {} },
      timestamp: new Date(),
    };

    this.currentState.choices.push(choice);
    contentManager.recordUserChoice(choiceId, choice);

    // Track analytics
    this.trackEvent('user-choice', choice);

    this.notifyProgressListeners();
  }

  // Bookmarking system
  public async createBookmark(name: string, note?: string): Promise<string> {
    if (!this.currentState) throw new Error('No active progression state');

    const currentChapter = await contentManager.loadChapter(this.currentState.currentChapter);
    const currentScene = currentChapter.scenes.find(scene => scene.id === this.currentState!.currentScene);

    const bookmark: Bookmark = {
      id: `bookmark-${Date.now()}`,
      name,
      chapterId: this.currentState.currentChapter,
      sceneId: this.currentState.currentScene,
      timestamp: new Date(),
      note,
    };

    this.currentState.bookmarks.push(bookmark);
    await this.saveProgress();

    console.log(`🔖 Created bookmark: ${name}`);
    return bookmark.id;
  }

  public async loadBookmark(bookmarkId: string): Promise<boolean> {
    if (!this.currentState) return false;

    const bookmark = this.currentState.bookmarks.find(b => b.id === bookmarkId);
    if (!bookmark) return false;

    const success = await this.advanceToChapter(bookmark.chapterId);
    if (success) {
      await this.advanceToScene(bookmark.sceneId);
    }

    return success;
  }

  // Save/Load system
  public async saveProgress(): Promise<string> {
    if (!this.currentState) throw new Error('No active progression state');

    try {
      const currentChapter = await contentManager.loadChapter(this.currentState.currentChapter);
      const currentScene = currentChapter.scenes.find(scene => scene.id === this.currentState!.currentScene);

      const saveState: SaveState = {
        id: `save-${Date.now()}`,
        userId: this.currentState.userId,
        timestamp: new Date(),
        progressionState: { ...this.currentState },
        contentState: {
          currentChapter: this.currentState.currentChapter,
          currentScene: this.currentState.currentScene,
          activeCharacters: contentManager.getActiveCharacters(),
          completedInteractions: new Set(this.currentState.completedScenes), // Simplified
          userChoices: this.currentState.choices.reduce((acc, choice) => {
            acc[choice.choiceId] = choice;
            return acc;
          }, {} as Record<string, any>),
          personalizations: this.currentState.personalizations,
          performanceMetrics: {
            averageFPS: 60,
            memoryUsage: 0,
            loadTimes: {},
          },
        },
        metadata: {
          chapterTitle: currentChapter.title,
          sceneTitle: currentScene?.title || 'Unknown Scene',
        },
      };

      // Save to storage
      await this.saveToStorage(saveState);
      this.saveStates.set(saveState.id, saveState);

      console.log(`💾 Saved progress: ${saveState.id}`);
      return saveState.id;
      
    } catch (error) {
      console.error('❌ Failed to save progress:', error);
      throw error;
    }
  }

  public async loadSaveState(saveId: string): Promise<boolean> {
    try {
      const saveState = this.saveStates.get(saveId) || await this.loadFromStorage(saveId);
      
      if (!saveState) {
        console.warn(`⚠️ Save state ${saveId} not found`);
        return false;
      }

      this.currentState = { ...saveState.progressionState };
      
      // Sync with content manager
      contentManager.setCurrentPosition(
        this.currentState.currentChapter,
        this.currentState.currentScene
      );

      this.notifyProgressListeners();
      
      console.log(`📂 Loaded save state: ${saveId}`);
      return true;
      
    } catch (error) {
      console.error(`❌ Failed to load save state ${saveId}:`, error);
      return false;
    }
  }

  // Event listeners
  public addProgressListener(callback: (state: ProgressionState) => void): void {
    this.progressListeners.push(callback);
  }

  public removeProgressListener(callback: (state: ProgressionState) => void): void {
    const index = this.progressListeners.indexOf(callback);
    if (index > -1) {
      this.progressListeners.splice(index, 1);
    }
  }

  public addTransitionListener(callback: (transition: ChapterTransition) => void): void {
    this.transitionListeners.push(callback);
  }

  private notifyProgressListeners(): void {
    if (!this.currentState) return;
    this.progressListeners.forEach(callback => {
      try {
        callback(this.currentState!);
      } catch (error) {
        console.error('Error in progress listener:', error);
      }
    });
  }

  private notifyTransitionListeners(transition: ChapterTransition): void {
    this.transitionListeners.forEach(callback => {
      try {
        callback(transition);
      } catch (error) {
        console.error('Error in transition listener:', error);
      }
    });
  }

  // Analytics and tracking
  private trackEvent(event: string, data: any): void {
    this.analyticsQueue.push({
      event,
      data,
      timestamp: new Date(),
    });

    // Flush analytics periodically
    if (this.analyticsQueue.length > 10) {
      this.flushAnalytics();
    }
  }

  private async flushAnalytics(): Promise<void> {
    if (this.analyticsQueue.length === 0) return;

    try {
      // Send analytics to server
      // This would integrate with your analytics service
      console.log('📊 Flushing analytics:', this.analyticsQueue.length, 'events');
      this.analyticsQueue = [];
    } catch (error) {
      console.error('Failed to flush analytics:', error);
    }
  }

  // Utility methods
  public getCurrentState(): ProgressionState | null {
    return this.currentState;
  }

  public getCompletionPercentage(): number {
    if (!this.currentState) return 0;
    
    const totalChapters = 6;
    const completedChapters = this.currentState.completedChapters.length;
    const currentChapterProgress = this.currentState.completedScenes.length > 0 ? 0.5 : 0;
    
    return ((completedChapters + currentChapterProgress) / totalChapters) * 100;
  }

  public updateTimeSpent(): void {
    if (!this.currentState) return;
    
    const now = new Date();
    const sessionDuration = (now.getTime() - this.currentState.sessionStartTime.getTime()) / 1000;
    this.currentState.timeSpent += sessionDuration;
    this.currentState.sessionStartTime = now;
  }

  // Private helper methods
  private setupAutoSave(): void {
    this.autoSaveInterval = setInterval(() => {
      if (this.currentState) {
        this.updateTimeSpent();
        this.saveProgress().catch(error => 
          console.error('Auto-save failed:', error)
        );
      }
    }, 30000); // Auto-save every 30 seconds
  }

  private setupEventListeners(): void {
    // Handle page visibility changes
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          this.updateTimeSpent();
          this.saveProgress().catch(console.error);
        } else if (this.currentState) {
          this.currentState.sessionStartTime = new Date();
        }
      });
    }

    // Handle page unload
    if (typeof window !== 'undefined') {
      window.addEventListener('beforeunload', () => {
        this.updateTimeSpent();
        this.flushAnalytics();
      });
    }
  }

  private async saveToStorage(saveState: SaveState): Promise<void> {
    // This would integrate with your storage solution (localStorage, IndexedDB, server)
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(`ifmytexthavealife-save-${saveState.id}`, JSON.stringify(saveState));
      localStorage.setItem(`ifmytexthavealife-current-${saveState.userId}`, JSON.stringify(saveState));
    }
  }

  private async loadProgressFromStorage(userId: string): Promise<ProgressionState | null> {
    // This would integrate with your storage solution
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem(`ifmytexthavealife-current-${userId}`);
      if (saved) {
        const saveState: SaveState = JSON.parse(saved);
        return saveState.progressionState;
      }
    }
    return null;
  }

  private async loadFromStorage(saveId: string): Promise<SaveState | null> {
    if (typeof localStorage !== 'undefined') {
      const saved = localStorage.getItem(`ifmytexthavealife-save-${saveId}`);
      if (saved) {
        return JSON.parse(saved);
      }
    }
    return null;
  }

  public cleanup(): void {
    if (this.autoSaveInterval) {
      clearInterval(this.autoSaveInterval);
    }
    this.flushAnalytics();
    this.progressListeners = [];
    this.transitionListeners = [];
  }
}

// Export singleton instance
export const progressionManager = ProgressionManager.getInstance();

export default ProgressionManager;