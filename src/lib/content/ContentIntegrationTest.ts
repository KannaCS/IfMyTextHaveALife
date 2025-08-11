// Integration test for "If My Text Have A Life" content system
// Tests the complete integration between story content, animations, and progression

import type { CompleteStoryContent, StorySceneContent } from '@/types/storyContent';
import type { AnimationType, EmotionalState } from '@/types/animation';
import { contentManager } from './ContentManager';
import { progressionManager } from '@/lib/progression/ProgressionManager';
import { contentValidator } from './ContentValidator';
import { animationManager } from '@/lib/animations';
import { CHARACTER_REGISTRY } from '@/data/characters';

export interface IntegrationTestResult {
  success: boolean;
  testsRun: number;
  testsPassed: number;
  testsFailed: number;
  errors: Array<{
    test: string;
    error: string;
    details?: any;
  }>;
  performance: {
    totalTime: number;
    contentLoadTime: number;
    validationTime: number;
    animationInitTime: number;
  };
  summary: string;
}

export class ContentIntegrationTest {
  private testResults: IntegrationTestResult = {
    success: false,
    testsRun: 0,
    testsPassed: 0,
    testsFailed: 0,
    errors: [],
    performance: {
      totalTime: 0,
      contentLoadTime: 0,
      validationTime: 0,
      animationInitTime: 0,
    },
    summary: '',
  };

  public async runFullIntegrationTest(): Promise<IntegrationTestResult> {
    const startTime = performance.now();
    console.log('🧪 Starting content integration test...');

    try {
      // Reset test results
      this.testResults = {
        success: false,
        testsRun: 0,
        testsPassed: 0,
        testsFailed: 0,
        errors: [],
        performance: {
          totalTime: 0,
          contentLoadTime: 0,
          validationTime: 0,
          animationInitTime: 0,
        },
        summary: '',
      };

      // Test 1: Content Manager Initialization
      await this.testContentManagerInitialization();

      // Test 2: Character System Integration  
      await this.testCharacterSystemIntegration();

      // Test 3: Chapter Loading and Caching
      await this.testChapterLoadingSystem();

      // Test 4: Content Validation System
      await this.testContentValidationSystem();

      // Test 5: Animation System Integration
      await this.testAnimationSystemIntegration();

      // Test 6: Progression Manager Integration
      await this.testProgressionManagerIntegration();

      // Test 7: User State Management
      await this.testUserStateManagement();

      // Test 8: Accessibility Features
      await this.testAccessibilityFeatures();

      // Test 9: Performance Optimization
      await this.testPerformanceOptimization();

      // Test 10: Error Handling
      await this.testErrorHandling();

      // Calculate final results
      this.testResults.success = this.testResults.testsFailed === 0;
      this.testResults.performance.totalTime = performance.now() - startTime;
      
      this.generateSummary();
      
      console.log(this.testResults.success ? 
        '✅ All integration tests passed!' : 
        `❌ ${this.testResults.testsFailed} integration tests failed`
      );

      return this.testResults;

    } catch (error) {
      this.testResults.errors.push({
        test: 'integration-test-runner',
        error: `Test runner failed: ${error}`,
        details: error,
      });
      this.testResults.success = false;
      this.testResults.performance.totalTime = performance.now() - startTime;
      this.generateSummary();
      return this.testResults;
    }
  }

  private async testContentManagerInitialization(): Promise<void> {
    await this.runTest('content-manager-init', async () => {
      const manager = contentManager;
      
      // Test singleton pattern
      const manager2 = contentManager;
      if (manager !== manager2) {
        throw new Error('Content manager is not a singleton');
      }

      // Test initial state
      const metadata = manager.getStoryMetadata();
      if (!metadata || !metadata.title) {
        throw new Error('Story metadata not properly initialized');
      }

      if (metadata.title !== 'If My Text Have A Life') {
        throw new Error(`Incorrect story title: ${metadata.title}`);
      }

      // Test chapter availability
      const allChapters = manager.getAllChapters();
      if (allChapters.length !== 6) {
        throw new Error(`Expected 6 chapters, got ${allChapters.length}`);
      }

      console.log('✓ Content manager initialized correctly');
    });
  }

  private async testCharacterSystemIntegration(): Promise<void> {
    await this.runTest('character-system', async () => {
      // Test character registry
      const protagonistI = await contentManager.loadCharacter('protagonist-i');
      if (!protagonistI) {
        throw new Error('Failed to load protagonist-i character');
      }

      if (protagonistI.name !== 'I') {
        throw new Error(`Incorrect character name: ${protagonistI.name}`);
      }

      // Test character animation metadata
      if (!protagonistI.animationMetadata.idleAnimation) {
        throw new Error('Character missing idle animation metadata');
      }

      if (protagonistI.animationMetadata.idleAnimation !== 'breathing') {
        throw new Error(`Incorrect idle animation: ${protagonistI.animationMetadata.idleAnimation}`);
      }

      // Test character relationships
      const relationships = protagonistI.storyRole.relationships;
      if (relationships.length === 0) {
        throw new Error('Protagonist has no relationships defined');
      }

      // Test punctuation parliament
      const period = await contentManager.loadCharacter('period-wise');
      if (!period || period.type !== 'punctuation') {
        throw new Error('Failed to load punctuation character');
      }

      console.log('✓ Character system integration working');
    });
  }

  private async testChapterLoadingSystem(): Promise<void> {
    await this.runTest('chapter-loading', async () => {
      const loadStart = performance.now();

      // Test chapter 1 loading
      const chapter1 = await contentManager.loadChapter(1);
      if (!chapter1 || chapter1.title !== 'First Flutter') {
        throw new Error('Failed to load chapter 1 correctly');
      }

      if (chapter1.scenes.length !== 4) {
        throw new Error(`Chapter 1 should have 4 scenes, got ${chapter1.scenes.length}`);
      }

      // Test scene structure
      const firstScene = chapter1.scenes[0];
      if (!firstScene.content.mainNarration || firstScene.content.mainNarration.length < 50) {
        throw new Error('Scene content insufficient');
      }

      // Test caching
      const chapter1Cached = await contentManager.loadChapter(1);
      if (chapter1 !== chapter1Cached) {
        console.warn('Chapter caching may not be working optimally');
      }

      // Test chapter 2 loading
      const chapter2 = await contentManager.loadChapter(2);
      if (!chapter2 || chapter2.title !== 'Finding Friends') {
        throw new Error('Failed to load chapter 2 correctly');
      }

      this.testResults.performance.contentLoadTime = performance.now() - loadStart;
      console.log('✓ Chapter loading system working');
    });
  }

  private async testContentValidationSystem(): Promise<void> {
    await this.runTest('content-validation', async () => {
      const validationStart = performance.now();

      // Load story content for validation
      const storyContent = {
        metadata: contentManager.getStoryMetadata(),
        characters: CHARACTER_REGISTRY,
        chapters: contentManager.getAllChapters(),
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
          progression: {
            savePoints: [],
            branchingPoints: [],
          },
        },
        userExperience: {
          personalizations: [],
          analytics: {
            trackingPoints: [],
          },
        },
      } as any; // Simplified for testing

      const validationReport = await contentValidator.validateStoryContent(storyContent);
      
      if (validationReport.summary.errorCount > 2) {
        throw new Error(`Too many validation errors: ${validationReport.summary.errorCount}`);
      }

      // Test specific validations
      const characterErrors = validationReport.errors.filter(e => e.ruleId === 'character-existence');
      if (characterErrors.length > 0) {
        throw new Error(`Character existence errors: ${characterErrors.length}`);
      }

      this.testResults.performance.validationTime = performance.now() - validationStart;
      console.log(`✓ Content validation completed (${validationReport.summary.errorCount} errors, ${validationReport.summary.warningCount} warnings)`);
    });
  }

  private async testAnimationSystemIntegration(): Promise<void> {
    await this.runTest('animation-integration', async () => {
      const animStart = performance.now();

      // Test animation manager availability
      if (!animationManager.isReady()) {
        throw new Error('Animation manager not ready');
      }

      // Test character animation creation
      const protagonistI = await contentManager.loadCharacter('protagonist-i');
      
      // Create a mock HTML element for testing
      const mockElement = {
        style: {},
        addEventListener: () => {},
        removeEventListener: () => {},
        getBoundingClientRect: () => ({ top: 0, left: 0, width: 100, height: 100 }),
      } as any;

      // Test animation creation
      animationManager.playCharacterAnimation(
        'letter',
        'breathing',
        mockElement,
        { testMode: true }
      );

      // Test timeline creation
      const timeline = animationManager.createTimeline({
        chapter: 1,
        scene: 'test-scene',
        duration: 2,
        performanceLevel: 'medium',
        accessibilityMode: false,
        deviceType: 'desktop',
      });

      if (!timeline) {
        throw new Error('Failed to create animation timeline');
      }

      this.testResults.performance.animationInitTime = performance.now() - animStart;
      console.log('✓ Animation system integration working');
    });
  }

  private async testProgressionManagerIntegration(): Promise<void> {
    await this.runTest('progression-manager', async () => {
      const testUserId = `test-user-${Date.now()}`;
      
      // Initialize user
      const progressState = await progressionManager.initializeUser(testUserId);
      if (!progressState || progressState.userId !== testUserId) {
        throw new Error('Failed to initialize user progression');
      }

      // Test initial state
      if (progressState.currentChapter !== 1) {
        throw new Error(`Incorrect initial chapter: ${progressState.currentChapter}`);
      }

      if (progressState.currentScene !== 'the-stillness') {
        throw new Error(`Incorrect initial scene: ${progressState.currentScene}`);
      }

      // Test scene advancement
      const advanceSuccess = await progressionManager.advanceToScene('the-first-twitch');
      if (!advanceSuccess) {
        throw new Error('Failed to advance to next scene');
      }

      // Test interaction recording
      progressionManager.recordInteraction('test-interaction', 'the-first-twitch', { test: true });
      
      const currentState = progressionManager.getCurrentState();
      if (!currentState || currentState.totalInteractions === 0) {
        throw new Error('Failed to record interaction');
      }

      // Test emotional response recording
      progressionManager.recordEmotionalResponse(
        'the-first-twitch',
        'protagonist-i',
        'excited',
        0.8,
        'test context'
      );

      if (currentState.emotionalResponses.length === 0) {
        throw new Error('Failed to record emotional response');
      }

      console.log('✓ Progression manager integration working');
    });
  }

  private async testUserStateManagement(): Promise<void> {
    await this.runTest('user-state-management', async () => {
      const currentState = progressionManager.getCurrentState();
      if (!currentState) {
        throw new Error('No current progression state');
      }

      // Test active characters tracking
      const activeCharacters = contentManager.getActiveCharacters();
      if (activeCharacters.size === 0) {
        throw new Error('No active characters tracked');
      }

      if (!activeCharacters.has('protagonist-i')) {
        throw new Error('Protagonist not in active characters');
      }

      // Test completion tracking
      const completion = contentManager.getCompletionStatus();
      if (typeof completion.progressPercentage !== 'number') {
        throw new Error('Progress percentage not calculated');
      }

      // Test user choices
      progressionManager.recordUserChoice(
        'test-scene',
        'test-choice',
        'Test choice description'
      );

      const choice = contentManager.getUserChoice('test-choice');
      if (!choice) {
        throw new Error('Failed to retrieve user choice');
      }

      console.log('✓ User state management working');
    });
  }

  private async testAccessibilityFeatures(): Promise<void> {
    await this.runTest('accessibility-features', async () => {
      const chapter1 = await contentManager.loadChapter(1);
      const firstScene = chapter1.scenes[0];

      // Test reduced motion adaptations
      if (!firstScene.adaptations.reducedMotion) {
        throw new Error('Scene missing reduced motion adaptations');
      }

      if (!firstScene.adaptations.reducedMotion.staticDescriptions.length) {
        throw new Error('Scene missing static descriptions');
      }

      // Test screen reader support
      if (!firstScene.adaptations.screenReader.detailedDescriptions.length) {
        throw new Error('Scene missing screen reader descriptions');
      }

      // Test interaction accessibility
      const interactions = firstScene.interactions;
      for (const interaction of interactions) {
        if (!interaction.accessibilityLabel) {
          throw new Error(`Interaction ${interaction.id} missing accessibility label`);
        }
        if (interaction.accessibilityLabel.length < 5) {
          throw new Error(`Interaction ${interaction.id} has insufficient accessibility label`);
        }
      }

      console.log('✓ Accessibility features implemented');
    });
  }

  private async testPerformanceOptimization(): Promise<void> {
    await this.runTest('performance-optimization', async () => {
      const chapter1 = await contentManager.loadChapter(1);
      
      // Test performance hints
      for (const scene of chapter1.scenes) {
        if (!scene.technical.performanceHints) {
          throw new Error(`Scene ${scene.id} missing performance hints`);
        }

        if (scene.technical.performanceHints.maxSimultaneousAnimations <= 0) {
          throw new Error(`Scene ${scene.id} has invalid animation limit`);
        }

        // Test preload assets
        if (!scene.technical.preloadAssets) {
          throw new Error(`Scene ${scene.id} missing preload assets array`);
        }
      }

      // Test device optimization
      contentManager.optimizeForDevice('mobile');
      const optimizedChapter = await contentManager.loadChapter(1);
      // Should be the same chapter but optimized
      
      console.log('✓ Performance optimization working');
    });
  }

  private async testErrorHandling(): Promise<void> {
    await this.runTest('error-handling', async () => {
      // Test invalid character loading
      try {
        await contentManager.loadCharacter('nonexistent-character');
        throw new Error('Should have thrown error for nonexistent character');
      } catch (error) {
        if (!error.message.includes('not found')) {
          throw new Error('Wrong error type for nonexistent character');
        }
      }

      // Test invalid chapter loading
      try {
        await contentManager.loadChapter(999);
        throw new Error('Should have thrown error for nonexistent chapter');
      } catch (error) {
        if (!error.message.includes('not found')) {
          throw new Error('Wrong error type for nonexistent chapter');
        }
      }

      // Test invalid scene advancement
      const invalidAdvance = await progressionManager.advanceToScene('nonexistent-scene');
      if (invalidAdvance) {
        throw new Error('Should not advance to nonexistent scene');
      }

      console.log('✓ Error handling working correctly');
    });
  }

  private async runTest(testName: string, testFn: () => Promise<void>): Promise<void> {
    this.testResults.testsRun++;
    
    try {
      await testFn();
      this.testResults.testsPassed++;
    } catch (error) {
      this.testResults.testsFailed++;
      this.testResults.errors.push({
        test: testName,
        error: error.message,
        details: error,
      });
      console.error(`❌ Test failed: ${testName}`, error.message);
    }
  }

  private generateSummary(): void {
    const { testsRun, testsPassed, testsFailed, performance } = this.testResults;
    
    this.testResults.summary = `
Integration Test Results:
- Tests Run: ${testsRun}
- Tests Passed: ${testsPassed}
- Tests Failed: ${testsFailed}
- Success Rate: ${((testsPassed / testsRun) * 100).toFixed(1)}%

Performance:
- Total Time: ${performance.totalTime.toFixed(2)}ms
- Content Load Time: ${performance.contentLoadTime.toFixed(2)}ms
- Validation Time: ${performance.validationTime.toFixed(2)}ms
- Animation Init Time: ${performance.animationInitTime.toFixed(2)}ms

${testsFailed > 0 ? 
  `\nFailed Tests:\n${this.testResults.errors.map(e => `- ${e.test}: ${e.error}`).join('\n')}` : 
  '\n✅ All systems functioning correctly!'
}
    `.trim();
  }

  public getTestResults(): IntegrationTestResult {
    return this.testResults;
  }

  public printSummary(): void {
    console.log('\n' + '='.repeat(60));
    console.log('🧪 CONTENT INTEGRATION TEST SUMMARY');
    console.log('='.repeat(60));
    console.log(this.testResults.summary);
    console.log('='.repeat(60) + '\n');
  }
}

// Export test runner instance
export const contentIntegrationTest = new ContentIntegrationTest();

// Utility function to run all integration tests
export const runContentIntegrationTests = async (): Promise<IntegrationTestResult> => {
  const results = await contentIntegrationTest.runFullIntegrationTest();
  contentIntegrationTest.printSummary();
  return results;
};

export default ContentIntegrationTest;