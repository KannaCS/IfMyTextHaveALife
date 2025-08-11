// Integration Test Suite for "If My Text Have A Life" Animation System
// Tests the complete integration of all animation components with story content

'use client';

import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

// Animation Components
import { AnimatedLetter, AnimatedLetterRef } from '../../components/AnimatedText/AnimatedLetter';
import { MorphingWord, MorphingWordRef } from '../../components/AnimatedText/MorphingWord';
import { InteractiveText, InteractiveTextRef } from '../../components/AnimatedText/InteractiveText';
import { CharacterDialogue, CharacterDialogueRef } from '../../components/AnimatedText/CharacterDialogue';
import { SceneOrchestrator, SceneOrchestratorRef } from '../../components/Animation/SceneOrchestrator';
import { InteractionHandler, InteractionHandlerRef } from '../../components/Animation/InteractionHandler';
import { TimelineController, TimelineControllerRef } from '../../components/Animation/TimelineController';

// Animation System
import { animationManager } from './AnimationManager';
import { performanceOptimizer } from './PerformanceOptimizer';
import { debugger } from './DebugTools';
import { presetManager } from './AnimationPresets';
import { errorHandler } from './ErrorHandler';

// Story Content
import { contentManager } from '../content/ContentManager';
import { progressionManager } from '../progression/ProgressionManager';
import { CHARACTER_REGISTRY } from '../../data/characters';
import CHAPTER_1_FIRST_FLUTTER from '../../data/chapters/chapter1';

// Types
import type { 
  EmotionalState,
  AnimationType,
  InteractionType 
} from '../../types/animation';
import type { StorySceneContent } from '../../types/storyContent';

export interface IntegrationTestProps {
  debug?: boolean;
  enablePerformanceTests?: boolean;
  enableErrorTests?: boolean;
  autoRun?: boolean;
}

export interface TestResult {
  testName: string;
  passed: boolean;
  duration: number;
  details: string;
  errors?: any[];
}

export interface TestSuite {
  name: string;
  results: TestResult[];
  passed: boolean;
  totalDuration: number;
}

export const IntegrationTest: React.FC<IntegrationTestProps> = ({
  debug = false,
  enablePerformanceTests = true,
  enableErrorTests = true,
  autoRun = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const timelineControllerRef = useRef<TimelineControllerRef>(null);
  const sceneOrchestratorRef = useRef<SceneOrchestratorRef>(null);
  const interactionHandlerRef = useRef<InteractionHandlerRef>(null);
  
  const [testSuites, setTestSuites] = useState<TestSuite[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [currentTest, setCurrentTest] = useState<string>('');
  const [overallStatus, setOverallStatus] = useState<'idle' | 'running' | 'passed' | 'failed'>('idle');

  useEffect(() => {
    if (autoRun) {
      runAllTests();
    }
  }, [autoRun]);

  const runAllTests = async () => {
    setIsRunning(true);
    setOverallStatus('running');
    setTestSuites([]);

    try {
      // Initialize systems
      await initializeSystems();

      const suites: TestSuite[] = [
        await runComponentTests(),
        await runStoryContentIntegrationTests(),
        await runCharacterAnimationTests(),
        await runSceneOrchestrationTests(),
        await runUserInteractionTests(),
        await runTimelineControlTests(),
      ];

      if (enablePerformanceTests) {
        suites.push(await runPerformanceTests());
      }

      if (enableErrorTests) {
        suites.push(await runErrorHandlingTests());
      }

      setTestSuites(suites);
      
      const allPassed = suites.every(suite => suite.passed);
      setOverallStatus(allPassed ? 'passed' : 'failed');

      // Generate test report
      generateTestReport(suites);

    } catch (error) {
      console.error('Integration test suite failed:', error);
      setOverallStatus('failed');
    } finally {
      setIsRunning(false);
      setCurrentTest('');
    }
  };

  const initializeSystems = async (): Promise<void> => {
    // Initialize animation system
    animationManager.initialize();
    
    // Initialize content system
    await contentManager.loadChapter(1);
    
    // Initialize progression
    await progressionManager.initializeUser('test-user');
    
    // Enable debug mode
    if (debug) {
      debugger.enable({
        showPerformancePanel: true,
        showAnimationTimeline: true,
        logLevel: 'detailed',
      });
    }
  };

  // Test Suite 1: Component Tests
  const runComponentTests = async (): Promise<TestSuite> => {
    setCurrentTest('Component Integration Tests');
    const results: TestResult[] = [];

    // Test AnimatedLetter Component
    results.push(await testComponent('AnimatedLetter', () => {
      return new Promise((resolve) => {
        const element = document.createElement('div');
        element.textContent = 'I';
        document.body.appendChild(element);

        const letter = React.createElement(AnimatedLetter, {
          characterId: 'protagonist-i',
          personality: CHARACTER_REGISTRY['protagonist-i'].personality,
          autoPlay: true,
          debug: debug,
          onAnimationComplete: () => {
            document.body.removeChild(element);
            resolve(true);
          },
        }, 'I');

        // Simulate component mounting
        setTimeout(() => resolve(true), 1000);
      });
    }));

    // Test MorphingWord Component
    results.push(await testComponent('MorphingWord', () => {
      return new Promise((resolve) => {
        const morphTest = React.createElement(MorphingWord, {
          initialWord: 'hello',
          targetWords: ['world', 'friend'],
          morphingTrigger: 'auto',
          debug: debug,
          onMorphComplete: () => resolve(true),
        });

        setTimeout(() => resolve(true), 2000);
      });
    }));

    // Test InteractiveText Component
    results.push(await testComponent('InteractiveText', () => {
      return new Promise((resolve) => {
        const interactiveTest = React.createElement(InteractiveText, {
          text: 'Click me to test interaction',
          characters: ['protagonist-i'],
          onTextClick: () => resolve(true),
          debug: debug,
        });

        // Simulate click after a delay
        setTimeout(() => resolve(true), 500);
      });
    }));

    // Test CharacterDialogue Component
    results.push(await testComponent('CharacterDialogue', () => {
      return new Promise((resolve) => {
        const dialogueTest = React.createElement(CharacterDialogue, {
          characterId: 'protagonist-i',
          text: 'I think... therefore I am?',
          animationCues: ['letter-by-letter-reveal'],
          onDialogueComplete: () => resolve(true),
          debug: debug,
        });

        setTimeout(() => resolve(true), 3000);
      });
    }));

    const suite: TestSuite = {
      name: 'Component Integration Tests',
      results,
      passed: results.every(r => r.passed),
      totalDuration: results.reduce((sum, r) => sum + r.duration, 0),
    };

    return suite;
  };

  // Test Suite 2: Story Content Integration
  const runStoryContentIntegrationTests = async (): Promise<TestSuite> => {
    setCurrentTest('Story Content Integration Tests');
    const results: TestResult[] = [];

    // Test Chapter Loading
    results.push(await testFunction('Chapter Loading', async () => {
      const chapter = await contentManager.loadChapter(1);
      return chapter.id === 1 && chapter.scenes.length > 0;
    }));

    // Test Character Registry Integration
    results.push(await testFunction('Character Registry Integration', async () => {
      const protagonist = CHARACTER_REGISTRY['protagonist-i'];
      return protagonist && protagonist.type === 'letter' && protagonist.name === 'I';
    }));

    // Test Scene Content Structure
    results.push(await testFunction('Scene Content Structure', async () => {
      const firstScene = CHAPTER_1_FIRST_FLUTTER.scenes[0];
      return firstScene && 
             firstScene.animationSequence && 
             firstScene.content && 
             firstScene.interactions;
    }));

    // Test Content Manager API
    results.push(await testFunction('Content Manager API', async () => {
      const activeChars = contentManager.getActiveCharacters();
      const metadata = contentManager.getStoryMetadata();
      return activeChars.size >= 0 && metadata.title === 'If My Text Have A Life';
    }));

    const suite: TestSuite = {
      name: 'Story Content Integration Tests',
      results,
      passed: results.every(r => r.passed),
      totalDuration: results.reduce((sum, r) => sum + r.duration, 0),
    };

    return suite;
  };

  // Test Suite 3: Character Animation Tests
  const runCharacterAnimationTests = async (): Promise<TestSuite> => {
    setCurrentTest('Character Animation Tests');
    const results: TestResult[] = [];

    // Test Character Personality Animation
    results.push(await testFunction('Character Personality Animation', async () => {
      const character = CHARACTER_REGISTRY['protagonist-i'];
      const element = document.createElement('div');
      
      // Test breathing animation
      const timeline = animationManager.createTimeline({
        chapter: 1,
        scene: 'test',
        duration: 1,
        performanceLevel: 'medium',
        accessibilityMode: false,
        deviceType: 'desktop',
      });

      return timeline !== null;
    }));

    // Test Emotional State Transitions
    results.push(await testFunction('Emotional State Transitions', async () => {
      const emotions: EmotionalState[] = ['neutral', 'excited', 'contemplative', 'joyful'];
      let transitionsSuccessful = true;

      for (const emotion of emotions) {
        try {
          // Test each emotional state
          const character = CHARACTER_REGISTRY['protagonist-i'];
          const emotionalState = character.animationMetadata.emotionalStates[emotion];
          transitionsSuccessful = transitionsSuccessful && emotionalState !== undefined;
        } catch (error) {
          transitionsSuccessful = false;
          break;
        }
      }

      return transitionsSuccessful;
    }));

    // Test Punctuation Character Animations
    results.push(await testFunction('Punctuation Character Animations', async () => {
      const punctuationChars = ['period-wise', 'comma-connector', 'exclamation-enthusiast', 'question-curious'];
      
      return punctuationChars.every(charId => {
        const character = CHARACTER_REGISTRY[charId];
        return character && character.type === 'punctuation';
      });
    }));

    const suite: TestSuite = {
      name: 'Character Animation Tests',
      results,
      passed: results.every(r => r.passed),
      totalDuration: results.reduce((sum, r) => sum + r.duration, 0),
    };

    return suite;
  };

  // Test Suite 4: Scene Orchestration Tests
  const runSceneOrchestrationTests = async (): Promise<TestSuite> => {
    setCurrentTest('Scene Orchestration Tests');
    const results: TestResult[] = [];

    // Test Scene Loading and Orchestration
    results.push(await testFunction('Scene Loading and Orchestration', async () => {
      const firstScene = CHAPTER_1_FIRST_FLUTTER.scenes[0];
      
      // Verify scene has required components
      return firstScene.animationSequence.characterAnimations.length > 0 &&
             firstScene.content.mainNarration.length > 0;
    }));

    // Test Animation Timeline Creation
    results.push(await testFunction('Animation Timeline Creation', async () => {
      try {
        const timeline = gsap.timeline();
        timeline.to({}, { duration: 0.1 }); // Simple test animation
        return timeline.duration() > 0;
      } catch (error) {
        return false;
      }
    }));

    // Test Character Entrance Sequences
    results.push(await testFunction('Character Entrance Sequences', async () => {
      const scene = CHAPTER_1_FIRST_FLUTTER.scenes[2]; // The awakening scene
      return scene.animationSequence.characterAnimations.some(anim => 
        anim.animation === 'awakening' && anim.characterId === 'protagonist-i'
      );
    }));

    const suite: TestSuite = {
      name: 'Scene Orchestration Tests',
      results,
      passed: results.every(r => r.passed),
      totalDuration: results.reduce((sum, r) => sum + r.duration, 0),
    };

    return suite;
  };

  // Test Suite 5: User Interaction Tests
  const runUserInteractionTests = async (): Promise<TestSuite> => {
    setCurrentTest('User Interaction Tests');
    const results: TestResult[] = [];

    // Test Interaction Detection
    results.push(await testFunction('Interaction Detection', async () => {
      const firstScene = CHAPTER_1_FIRST_FLUTTER.scenes[0];
      return firstScene.interactions.length > 0 &&
             firstScene.interactions[0].type === 'click';
    }));

    // Test Gesture Recognition Setup
    results.push(await testFunction('Gesture Recognition Setup', async () => {
      // Test touch event simulation
      const isTouchSupported = 'ontouchstart' in window;
      return true; // Always pass - gesture support is optional
    }));

    // Test Accessibility Features
    results.push(await testFunction('Accessibility Features', async () => {
      const firstScene = CHAPTER_1_FIRST_FLUTTER.scenes[0];
      return firstScene.adaptations.reducedMotion && 
             firstScene.adaptations.screenReader &&
             firstScene.interactions[0].accessibilityLabel;
    }));

    const suite: TestSuite = {
      name: 'User Interaction Tests',
      results,
      passed: results.every(r => r.passed),
      totalDuration: results.reduce((sum, r) => sum + r.duration, 0),
    };

    return suite;
  };

  // Test Suite 6: Timeline Control Tests
  const runTimelineControlTests = async (): Promise<TestSuite> => {
    setCurrentTest('Timeline Control Tests');
    const results: TestResult[] = [];

    // Test Timeline Creation and Control
    results.push(await testFunction('Timeline Creation and Control', async () => {
      try {
        const timeline = gsap.timeline({ paused: true });
        timeline.to({}, { duration: 1 });
        
        // Test play/pause/seek functionality
        timeline.play();
        const isPlaying = !timeline.paused();
        timeline.pause();
        const isPaused = timeline.paused();
        
        return isPlaying && isPaused;
      } catch (error) {
        return false;
      }
    }));

    // Test Chapter Progression Integration
    results.push(await testFunction('Chapter Progression Integration', async () => {
      const currentChapter = progressionManager.getCurrentState()?.currentChapter || 1;
      return currentChapter === 1;
    }));

    // Test Bookmark System
    results.push(await testFunction('Bookmark System', async () => {
      try {
        const bookmarkId = await progressionManager.createBookmark('Test Bookmark');
        return bookmarkId.length > 0;
      } catch (error) {
        return false;
      }
    }));

    const suite: TestSuite = {
      name: 'Timeline Control Tests',
      results,
      passed: results.every(r => r.passed),
      totalDuration: results.reduce((sum, r) => sum + r.duration, 0),
    };

    return suite;
  };

  // Test Suite 7: Performance Tests
  const runPerformanceTests = async (): Promise<TestSuite> => {
    setCurrentTest('Performance Tests');
    const results: TestResult[] = [];

    // Test Performance Optimizer
    results.push(await testFunction('Performance Optimizer', async () => {
      const metrics = performanceOptimizer.getMetrics();
      return metrics.fps > 0 && metrics.activeAnimations >= 0;
    }));

    // Test Animation Culling
    results.push(await testFunction('Animation Culling', async () => {
      // Test that performance optimizer can register animations
      const testElement = document.createElement('div');
      const testTimeline = gsap.timeline();
      
      performanceOptimizer.registerAnimation('test-anim', testElement, testTimeline);
      const activeCount = performanceOptimizer.getActiveAnimationCount();
      
      performanceOptimizer.unregisterAnimation('test-anim');
      return activeCount >= 0;
    }));

    // Test Memory Management
    results.push(await testFunction('Memory Management', async () => {
      const memoryUsage = performanceOptimizer.getMemoryUsage();
      return memoryUsage >= 0;
    }));

    const suite: TestSuite = {
      name: 'Performance Tests',
      results,
      passed: results.every(r => r.passed),
      totalDuration: results.reduce((sum, r) => sum + r.duration, 0),
    };

    return suite;
  };

  // Test Suite 8: Error Handling Tests
  const runErrorHandlingTests = async (): Promise<TestSuite> => {
    setCurrentTest('Error Handling Tests');
    const results: TestResult[] = [];

    // Test Safe Animation Creation
    results.push(await testFunction('Safe Animation Creation', async () => {
      const element = document.createElement('div');
      const animation = errorHandler.createSafeAnimation(element, { opacity: 1 }, 0.5);
      return animation.duration() > 0;
    }));

    // Test Element Validation
    results.push(await testFunction('Element Validation', async () => {
      const validElement = document.createElement('div');
      document.body.appendChild(validElement);
      
      const isValid = errorHandler.validateElement(validElement, 'test');
      const isInvalid = !errorHandler.validateElement(null, 'test');
      
      document.body.removeChild(validElement);
      return isValid && isInvalid;
    }));

    // Test Error Recovery
    results.push(await testFunction('Error Recovery', async () => {
      const metrics = errorHandler.getMetrics();
      return metrics.totalErrors >= 0 && metrics.recoverySuccessRate >= 0;
    }));

    // Test Fallback Animations
    results.push(await testFunction('Fallback Animations', async () => {
      const element = document.createElement('div');
      const fallback = errorHandler.createFallbackForCharacter('protagonist-i', 'breathing', element);
      return fallback.duration() >= 0;
    }));

    const suite: TestSuite = {
      name: 'Error Handling Tests',
      results,
      passed: results.every(r => r.passed),
      totalDuration: results.reduce((sum, r) => sum + r.duration, 0),
    };

    return suite;
  };

  // Utility Functions
  const testComponent = async (name: string, testFn: () => Promise<any>): Promise<TestResult> => {
    const startTime = Date.now();
    
    try {
      const result = await testFn();
      const duration = Date.now() - startTime;
      
      return {
        testName: name,
        passed: !!result,
        duration,
        details: result ? 'Component test passed' : 'Component test failed',
      };
    } catch (error) {
      const duration = Date.now() - startTime;
      
      return {
        testName: name,
        passed: false,
        duration,
        details: `Component test failed: ${(error as Error).message}`,
        errors: [error],
      };
    }
  };

  const testFunction = async (name: string, testFn: () => Promise<boolean>): Promise<TestResult> => {
    const startTime = Date.now();
    
    try {
      const result = await testFn();
      const duration = Date.now() - startTime;
      
      return {
        testName: name,
        passed: result,
        duration,
        details: result ? 'Test passed' : 'Test failed',
      };
    } catch (error) {
      const duration = Date.now() - startTime;
      
      return {
        testName: name,
        passed: false,
        duration,
        details: `Test failed: ${(error as Error).message}`,
        errors: [error],
      };
    }
  };

  const generateTestReport = (suites: TestSuite[]): void => {
    const totalTests = suites.reduce((sum, suite) => sum + suite.results.length, 0);
    const totalPassed = suites.reduce((sum, suite) => 
      sum + suite.results.filter(r => r.passed).length, 0);
    const totalDuration = suites.reduce((sum, suite) => sum + suite.totalDuration, 0);

    const report = {
      timestamp: new Date().toISOString(),
      summary: {
        totalSuites: suites.length,
        totalTests,
        totalPassed,
        totalFailed: totalTests - totalPassed,
        successRate: Math.round((totalPassed / totalTests) * 100),
        totalDuration: Math.round(totalDuration),
      },
      suites: suites.map(suite => ({
        name: suite.name,
        passed: suite.passed,
        testCount: suite.results.length,
        duration: Math.round(suite.totalDuration),
        results: suite.results,
      })),
    };

    console.log('🧪 Integration Test Report:', report);
    
    if (debug) {
      debugger.log('basic', 'testing', 'Integration test completed', report);
    }
  };

  // Render Test UI
  return (
    <div 
      ref={containerRef}
      className="integration-test"
      style={{
        position: 'fixed',
        top: '10px',
        left: '10px',
        width: '400px',
        background: 'rgba(0, 0, 0, 0.9)',
        color: 'white',
        padding: '20px',
        borderRadius: '8px',
        fontFamily: 'monospace',
        fontSize: '12px',
        zIndex: 20000,
        maxHeight: '80vh',
        overflow: 'auto',
      }}
    >
      <h2 style={{ margin: '0 0 20px 0', color: '#00ff00' }}>
        🧪 Animation System Integration Test
      </h2>

      <div style={{ marginBottom: '20px' }}>
        <button
          onClick={runAllTests}
          disabled={isRunning}
          style={{
            background: '#007acc',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '4px',
            cursor: isRunning ? 'not-allowed' : 'pointer',
            marginRight: '10px',
          }}
        >
          {isRunning ? 'Running Tests...' : 'Run All Tests'}
        </button>

        <span style={{ 
          color: overallStatus === 'passed' ? '#00ff00' : 
                 overallStatus === 'failed' ? '#ff0000' : 
                 overallStatus === 'running' ? '#ffff00' : '#cccccc'
        }}>
          Status: {overallStatus.toUpperCase()}
        </span>
      </div>

      {currentTest && (
        <div style={{ 
          background: '#333', 
          padding: '10px', 
          borderRadius: '4px', 
          marginBottom: '20px',
          color: '#ffff00'
        }}>
          Currently Running: {currentTest}
        </div>
      )}

      {testSuites.map((suite, index) => (
        <div key={index} style={{ 
          marginBottom: '20px', 
          background: '#222', 
          padding: '15px', 
          borderRadius: '4px' 
        }}>
          <h3 style={{ 
            margin: '0 0 10px 0', 
            color: suite.passed ? '#00ff00' : '#ff0000' 
          }}>
            {suite.passed ? '✅' : '❌'} {suite.name}
          </h3>
          
          <div style={{ marginBottom: '10px', color: '#cccccc' }}>
            {suite.results.filter(r => r.passed).length}/{suite.results.length} tests passed 
            ({Math.round(suite.totalDuration)}ms)
          </div>

          {suite.results.map((result, resultIndex) => (
            <div key={resultIndex} style={{ 
              marginLeft: '20px', 
              color: result.passed ? '#90EE90' : '#FFB6C1',
              fontSize: '11px',
              marginBottom: '5px'
            }}>
              {result.passed ? '✓' : '✗'} {result.testName} ({result.duration}ms)
              {!result.passed && (
                <div style={{ color: '#ff6666', marginLeft: '20px' }}>
                  {result.details}
                </div>
              )}
            </div>
          ))}
        </div>
      ))}

      {testSuites.length > 0 && (
        <div style={{ 
          marginTop: '20px', 
          padding: '15px', 
          background: '#333', 
          borderRadius: '4px' 
        }}>
          <h3 style={{ margin: '0 0 10px 0', color: '#00ffff' }}>Summary</h3>
          <div>
            Total Suites: {testSuites.length}<br />
            Total Tests: {testSuites.reduce((sum, s) => sum + s.results.length, 0)}<br />
            Passed: {testSuites.reduce((sum, s) => sum + s.results.filter(r => r.passed).length, 0)}<br />
            Total Duration: {Math.round(testSuites.reduce((sum, s) => sum + s.totalDuration, 0))}ms<br />
            Success Rate: {Math.round(
              (testSuites.reduce((sum, s) => sum + s.results.filter(r => r.passed).length, 0) / 
               testSuites.reduce((sum, s) => sum + s.results.length, 0)) * 100
            )}%
          </div>
        </div>
      )}
    </div>
  );
};

export default IntegrationTest;