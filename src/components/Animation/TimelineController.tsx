'use client';

import React, { useEffect, useRef, useState, forwardRef, useImperativeHandle } from 'react';
import { gsap } from 'gsap';
import type { 
  EmotionalState,
  AnimationType,
  ChapterAnimationConfig 
} from '@/types/animation';
import type { 
  ChapterContentFull,
  StorySceneContent 
} from '@/types/storyContent';
import { SceneOrchestrator, SceneOrchestratorRef } from './SceneOrchestrator';
import { InteractionHandler, InteractionHandlerRef } from './InteractionHandler';
import { animationManager } from '@/lib/animations';
import { contentManager } from '@/lib/content/ContentManager';
import { progressionManager } from '@/lib/progression/ProgressionManager';

export interface TimelineControllerProps {
  chapter: ChapterContentFull;
  onChapterStart?: () => void;
  onChapterComplete?: () => void;
  onSceneChange?: (sceneId: string, sceneIndex: number) => void;
  onProgressChange?: (progress: number, timeElapsed: number) => void;
  onEmotionalShift?: (emotion: EmotionalState, intensity: number) => void;
  
  // Playback control
  autoPlay?: boolean;
  autoAdvance?: boolean;
  playbackSpeed?: number;
  allowScrubbing?: boolean;
  allowSkipping?: boolean;
  
  // Visual options
  showTimeline?: boolean;
  showSceneMarkers?: boolean;
  showEmotionalArc?: boolean;
  showInteractionMarkers?: boolean;
  
  // Performance options
  reducedMotion?: boolean;
  performanceLevel?: 'low' | 'medium' | 'high';
  preloadScenes?: number; // How many scenes ahead to preload
  
  // Debug options
  debug?: boolean;
  showPerformanceMetrics?: boolean;
  
  className?: string;
  style?: React.CSSProperties;
}

export interface TimelineControllerRef {
  play: () => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
  seekTo: (timeInSeconds: number) => void;
  seekToScene: (sceneIndex: number) => void;
  setPlaybackSpeed: (speed: number) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  getProgress: () => number;
  getCurrentScene: () => StorySceneContent | null;
  getCurrentSceneIndex: () => number;
  getSceneCount: () => number;
  skipToNextScene: () => void;
  skipToPreviousScene: () => void;
  restartCurrentScene: () => void;
  getEmotionalState: () => EmotionalState;
  getActiveInteractions: () => string[];
  createBookmark: (name?: string) => string;
  jumpToBookmark: (bookmarkId: string) => void;
  exportTimeline: () => TimelineExport;
  importTimeline: (timeline: TimelineExport) => void;
  cleanup: () => void;
}

interface TimelineState {
  isPlaying: boolean;
  isPaused: boolean;
  currentTime: number;
  duration: number;
  progress: number;
  currentSceneIndex: number;
  playbackSpeed: number;
  emotionalState: EmotionalState;
  emotionalIntensity: number;
  activeInteractions: Set<string>;
  sceneStates: Map<number, SceneState>;
}

interface SceneState {
  isLoaded: boolean;
  isActive: boolean;
  progress: number;
  startTime: number;
  duration: number;
  interactions: Set<string>;
  emotionalMarkers: EmotionalMarker[];
}

interface EmotionalMarker {
  time: number;
  emotion: EmotionalState;
  intensity: number;
  duration: number;
  characters: string[];
}

interface TimelineBookmark {
  id: string;
  name: string;
  time: number;
  sceneIndex: number;
  timestamp: Date;
  context?: any;
}

interface TimelineExport {
  chapterId: number;
  version: string;
  duration: number;
  sceneData: Array<{
    sceneId: string;
    startTime: number;
    duration: number;
    interactions: string[];
  }>;
  bookmarks: TimelineBookmark[];
  emotionalArc: EmotionalMarker[];
}

interface PerformanceMetrics {
  fps: number;
  frameTime: number;
  memoryUsage: number;
  activeAnimations: number;
  droppedFrames: number;
  averageRenderTime: number;
}

export const TimelineController = forwardRef<TimelineControllerRef, TimelineControllerProps>(({
  chapter,
  onChapterStart,
  onChapterComplete,
  onSceneChange,
  onProgressChange,
  onEmotionalShift,
  autoPlay = false,
  autoAdvance = true,
  playbackSpeed = 1,
  allowScrubbing = true,
  allowSkipping = true,
  showTimeline = false,
  showSceneMarkers = false,
  showEmotionalArc = false,
  showInteractionMarkers = false,
  reducedMotion = false,
  performanceLevel = 'medium',
  preloadScenes = 1,
  debug = false,
  showPerformanceMetrics = false,
  className = '',
  style = {},
}, ref) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const masterTimelineRef = useRef<GSAPTimeline | null>(null);
  const sceneOrchestratorRefs = useRef<Map<number, SceneOrchestratorRef>>(new Map());
  const interactionHandlerRef = useRef<InteractionHandlerRef>(null);
  const timelineCanvasRef = useRef<HTMLCanvasElement>(null);
  const performanceMonitorRef = useRef<any>(null);

  const [timelineState, setTimelineState] = useState<TimelineState>({
    isPlaying: false,
    isPaused: false,
    currentTime: 0,
    duration: 0,
    progress: 0,
    currentSceneIndex: 0,
    playbackSpeed,
    emotionalState: 'neutral',
    emotionalIntensity: 0.5,
    activeInteractions: new Set(),
    sceneStates: new Map(),
  });

  const [bookmarks, setBookmarks] = useState<Map<string, TimelineBookmark>>(new Map());
  const [performanceMetrics, setPerformanceMetrics] = useState<PerformanceMetrics>({
    fps: 60,
    frameTime: 16.67,
    memoryUsage: 0,
    activeAnimations: 0,
    droppedFrames: 0,
    averageRenderTime: 0,
  });

  const [preloadedScenes, setPreloadedScenes] = useState<Set<number>>(new Set());
  const [emotionalMarkers, setEmotionalMarkers] = useState<EmotionalMarker[]>([]);

  // Initialize timeline
  useEffect(() => {
    initializeTimeline();
    setupPerformanceMonitoring();
    
    if (autoPlay && !reducedMotion) {
      setTimeout(() => play(), 1000);
    }

    return () => {
      cleanup();
    };
  }, [chapter]);

  // Handle playback speed changes
  useEffect(() => {
    if (masterTimelineRef.current) {
      masterTimelineRef.current.timeScale(timelineState.playbackSpeed);
    }
  }, [timelineState.playbackSpeed]);

  // Preload scenes
  useEffect(() => {
    preloadUpcomingScenes();
  }, [timelineState.currentSceneIndex, preloadScenes]);

  const initializeTimeline = () => {
    // Calculate total duration
    const totalDuration = chapter.scenes.reduce((sum, scene) => sum + scene.duration, 0);
    
    // Initialize scene states
    const sceneStates = new Map<number, SceneState>();
    let currentTime = 0;
    
    chapter.scenes.forEach((scene, index) => {
      sceneStates.set(index, {
        isLoaded: index === 0, // Load first scene immediately
        isActive: false,
        progress: 0,
        startTime: currentTime,
        duration: scene.duration,
        interactions: new Set(scene.interactions.map(i => i.id)),
        emotionalMarkers: [],
      });
      currentTime += scene.duration;
    });

    // Build emotional arc markers
    const markers = buildEmotionalMarkers();
    setEmotionalMarkers(markers);

    setTimelineState(prev => ({
      ...prev,
      duration: totalDuration,
      sceneStates,
      currentSceneIndex: 0,
    }));

    // Create master timeline
    createMasterTimeline(totalDuration);

    console.log(`⏱️ Timeline initialized: ${chapter.title} (${totalDuration}s, ${chapter.scenes.length} scenes)`);
  };

  const buildEmotionalMarkers = (): EmotionalMarker[] => {
    const markers: EmotionalMarker[] = [];
    let currentTime = 0;

    chapter.scenes.forEach((scene, sceneIndex) => {
      // Add emotional arc markers for each scene
      scene.emotionalArc.forEach((emotion, emotionIndex) => {
        const markerTime = currentTime + (scene.duration * emotionIndex / scene.emotionalArc.length);
        const intensity = 0.5 + (Math.random() * 0.3); // Base intensity with variation
        
        markers.push({
          time: markerTime,
          emotion,
          intensity,
          duration: scene.duration / scene.emotionalArc.length,
          characters: scene.animationSequence.characterAnimations.map(anim => anim.characterId),
        });
      });

      currentTime += scene.duration;
    });

    return markers;
  };

  const createMasterTimeline = (duration: number) => {
    masterTimelineRef.current = gsap.timeline({
      paused: true,
      duration,
      onUpdate: handleTimelineUpdate,
      onComplete: handleTimelineComplete,
    });

    // Schedule scene transitions
    let currentTime = 0;
    chapter.scenes.forEach((scene, index) => {
      masterTimelineRef.current?.call(() => {
        transitionToScene(index);
      }, undefined, currentTime);

      currentTime += scene.duration;
    });

    // Schedule emotional state changes
    emotionalMarkers.forEach(marker => {
      masterTimelineRef.current?.call(() => {
        updateEmotionalState(marker.emotion, marker.intensity);
      }, undefined, marker.time);
    });
  };

  const handleTimelineUpdate = () => {
    const currentTime = masterTimelineRef.current?.time() || 0;
    const duration = timelineState.duration;
    const progress = duration > 0 ? currentTime / duration : 0;

    // Find current scene
    const currentSceneIndex = findCurrentSceneIndex(currentTime);

    setTimelineState(prev => ({
      ...prev,
      currentTime,
      progress,
      currentSceneIndex,
    }));

    // Update scene states
    updateSceneStates(currentTime);

    // Trigger progress callback
    onProgressChange?.(progress, currentTime);

    // Update timeline visualization
    if (showTimeline) {
      updateTimelineVisualization();
    }
  };

  const handleTimelineComplete = () => {
    setTimelineState(prev => ({
      ...prev,
      isPlaying: false,
      progress: 1,
    }));

    onChapterComplete?.();
    
    // Record chapter completion
    progressionManager.recordUserChoice(
      chapter.scenes[chapter.scenes.length - 1].id,
      'chapter-complete',
      `Completed chapter ${chapter.id}: ${chapter.title}`
    );
  };

  const findCurrentSceneIndex = (currentTime: number): number => {
    let sceneIndex = 0;
    let accumulatedTime = 0;

    for (let i = 0; i < chapter.scenes.length; i++) {
      if (currentTime >= accumulatedTime && currentTime < accumulatedTime + chapter.scenes[i].duration) {
        sceneIndex = i;
        break;
      }
      accumulatedTime += chapter.scenes[i].duration;
    }

    return sceneIndex;
  };

  const updateSceneStates = (currentTime: number) => {
    const newSceneStates = new Map(timelineState.sceneStates);
    let accumulatedTime = 0;

    chapter.scenes.forEach((scene, index) => {
      const sceneState = newSceneStates.get(index);
      if (!sceneState) return;

      const sceneStartTime = accumulatedTime;
      const sceneEndTime = accumulatedTime + scene.duration;
      
      if (currentTime >= sceneStartTime && currentTime < sceneEndTime) {
        // Scene is currently active
        const sceneProgress = (currentTime - sceneStartTime) / scene.duration;
        sceneState.isActive = true;
        sceneState.progress = sceneProgress;
      } else {
        sceneState.isActive = false;
      }

      accumulatedTime += scene.duration;
    });

    setTimelineState(prev => ({
      ...prev,
      sceneStates: newSceneStates,
    }));
  };

  const transitionToScene = async (sceneIndex: number) => {
    if (sceneIndex >= chapter.scenes.length) return;

    const scene = chapter.scenes[sceneIndex];
    const previousSceneIndex = timelineState.currentSceneIndex;

    // Ensure scene is loaded
    await loadScene(sceneIndex);

    // Transition out previous scene
    if (previousSceneIndex !== sceneIndex) {
      const previousSceneRef = sceneOrchestratorRefs.current.get(previousSceneIndex);
      if (previousSceneRef) {
        await new Promise<void>(resolve => {
          // Exit animation for previous scene
          setTimeout(resolve, 500); // Placeholder transition time
        });
      }
    }

    // Activate new scene
    const sceneRef = sceneOrchestratorRefs.current.get(sceneIndex);
    if (sceneRef) {
      sceneRef.play();
    }

    // Update active interactions
    const sceneState = timelineState.sceneStates.get(sceneIndex);
    if (sceneState) {
      setTimelineState(prev => ({
        ...prev,
        activeInteractions: new Set(sceneState.interactions),
      }));
    }

    onSceneChange?.(scene.id, sceneIndex);
    
    // Record scene progression
    progressionManager.advanceToScene(scene.id);

    if (debug) {
      console.log(`🎬 Transitioned to scene ${sceneIndex}: ${scene.title}`);
    }
  };

  const loadScene = async (sceneIndex: number): Promise<void> => {
    if (preloadedScenes.has(sceneIndex)) return;

    const scene = chapter.scenes[sceneIndex];
    if (!scene) return;

    try {
      // Preload scene assets
      if (scene.technical.preloadAssets.length > 0) {
        await Promise.all(
          scene.technical.preloadAssets.map(asset => 
            // Preload asset logic here
            Promise.resolve()
          )
        );
      }

      setPreloadedScenes(prev => new Set(prev.add(sceneIndex)));
      
      // Update scene state
      const newSceneStates = new Map(timelineState.sceneStates);
      const sceneState = newSceneStates.get(sceneIndex);
      if (sceneState) {
        sceneState.isLoaded = true;
        newSceneStates.set(sceneIndex, sceneState);
        
        setTimelineState(prev => ({
          ...prev,
          sceneStates: newSceneStates,
        }));
      }

      if (debug) {
        console.log(`📦 Scene ${sceneIndex} preloaded`);
      }

    } catch (error) {
      console.error(`Failed to preload scene ${sceneIndex}:`, error);
    }
  };

  const preloadUpcomingScenes = async () => {
    const currentIndex = timelineState.currentSceneIndex;
    
    for (let i = 1; i <= preloadScenes; i++) {
      const sceneIndex = currentIndex + i;
      if (sceneIndex < chapter.scenes.length) {
        await loadScene(sceneIndex);
      }
    }
  };

  const updateEmotionalState = (emotion: EmotionalState, intensity: number) => {
    const previousEmotion = timelineState.emotionalState;
    
    setTimelineState(prev => ({
      ...prev,
      emotionalState: emotion,
      emotionalIntensity: intensity,
    }));

    // Propagate emotional state to active scenes
    sceneOrchestratorRefs.current.forEach((sceneRef, index) => {
      const sceneState = timelineState.sceneStates.get(index);
      if (sceneState?.isActive) {
        // Update scene emotional state
        sceneRef.getActiveCharacters().forEach(characterId => {
          sceneRef.setEmotionalState(characterId, emotion);
        });
      }
    });

    onEmotionalShift?.(emotion, intensity);

    if (debug && emotion !== previousEmotion) {
      console.log(`💭 Emotional state: ${previousEmotion} → ${emotion} (${intensity})`);
    }
  };

  const setupPerformanceMonitoring = () => {
    if (!showPerformanceMetrics) return;

    let frameCount = 0;
    let lastTime = performance.now();
    let fpsHistory: number[] = [];

    const monitorPerformance = () => {
      const now = performance.now();
      const deltaTime = now - lastTime;
      lastTime = now;
      frameCount++;

      if (frameCount % 60 === 0) { // Update every second
        const fps = 1000 / (deltaTime || 1);
        fpsHistory.push(fps);
        if (fpsHistory.length > 10) fpsHistory.shift();

        const averageFps = fpsHistory.reduce((sum, val) => sum + val, 0) / fpsHistory.length;
        
        setPerformanceMetrics(prev => ({
          ...prev,
          fps: Math.round(averageFps),
          frameTime: deltaTime,
          activeAnimations: animationManager.getActiveAnimationCount(),
        }));
      }

      performanceMonitorRef.current = requestAnimationFrame(monitorPerformance);
    };

    performanceMonitorRef.current = requestAnimationFrame(monitorPerformance);
  };

  const updateTimelineVisualization = () => {
    const canvas = timelineCanvasRef.current;
    if (!canvas || !showTimeline) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const progress = timelineState.progress;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Draw timeline background
    ctx.fillStyle = '#333';
    ctx.fillRect(0, 0, width, height);

    // Draw progress bar
    ctx.fillStyle = '#4CAF50';
    ctx.fillRect(0, 0, width * progress, height * 0.3);

    // Draw scene markers
    if (showSceneMarkers) {
      let accumulatedTime = 0;
      chapter.scenes.forEach((scene, index) => {
        const x = (accumulatedTime / timelineState.duration) * width;
        
        ctx.strokeStyle = timelineState.currentSceneIndex === index ? '#FFF' : '#888';
        ctx.lineWidth = timelineState.currentSceneIndex === index ? 3 : 1;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();

        accumulatedTime += scene.duration;
      });
    }

    // Draw emotional arc
    if (showEmotionalArc) {
      ctx.strokeStyle = '#E91E63';
      ctx.lineWidth = 2;
      ctx.beginPath();

      emotionalMarkers.forEach((marker, index) => {
        const x = (marker.time / timelineState.duration) * width;
        const y = height - (marker.intensity * height * 0.4);
        
        if (index === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      });
      
      ctx.stroke();
    }

    // Draw interaction markers
    if (showInteractionMarkers) {
      chapter.scenes.forEach((scene, sceneIndex) => {
        scene.interactions.forEach(interaction => {
          if (interaction.triggerTime !== undefined) {
            const sceneState = timelineState.sceneStates.get(sceneIndex);
            if (sceneState) {
              const interactionTime = sceneState.startTime + interaction.triggerTime;
              const x = (interactionTime / timelineState.duration) * width;
              
              ctx.fillStyle = timelineState.activeInteractions.has(interaction.id) ? '#FF9800' : '#666';
              ctx.beginPath();
              ctx.arc(x, height * 0.7, 3, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        });
      });
    }

    // Draw current time indicator
    const currentX = width * progress;
    ctx.strokeStyle = '#F44336';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(currentX, 0);
    ctx.lineTo(currentX, height);
    ctx.stroke();
  };

  // Control methods
  const play = () => {
    if (timelineState.isPlaying) return;

    setTimelineState(prev => ({ ...prev, isPlaying: true, isPaused: false }));
    
    if (masterTimelineRef.current) {
      masterTimelineRef.current.play();
    }

    onChapterStart?.();
  };

  const pause = () => {
    if (!timelineState.isPlaying) return;

    setTimelineState(prev => ({ ...prev, isPlaying: false, isPaused: true }));
    
    if (masterTimelineRef.current) {
      masterTimelineRef.current.pause();
    }

    // Pause all active scenes
    sceneOrchestratorRefs.current.forEach(sceneRef => {
      sceneRef.pause();
    });
  };

  const resume = () => {
    if (!timelineState.isPaused) return;

    setTimelineState(prev => ({ ...prev, isPlaying: true, isPaused: false }));
    
    if (masterTimelineRef.current) {
      masterTimelineRef.current.resume();
    }

    // Resume active scenes
    sceneOrchestratorRefs.current.forEach((sceneRef, index) => {
      const sceneState = timelineState.sceneStates.get(index);
      if (sceneState?.isActive) {
        sceneRef.resume();
      }
    });
  };

  const stop = () => {
    setTimelineState(prev => ({
      ...prev,
      isPlaying: false,
      isPaused: false,
      currentTime: 0,
      progress: 0,
      currentSceneIndex: 0,
    }));

    if (masterTimelineRef.current) {
      masterTimelineRef.current.restart().pause();
    }

    // Stop all scenes
    sceneOrchestratorRefs.current.forEach(sceneRef => {
      sceneRef.reset();
    });
  };

  const seekTo = (timeInSeconds: number) => {
    const clampedTime = Math.max(0, Math.min(timeInSeconds, timelineState.duration));
    
    if (masterTimelineRef.current) {
      masterTimelineRef.current.time(clampedTime);
    }
  };

  const seekToScene = (sceneIndex: number) => {
    if (sceneIndex < 0 || sceneIndex >= chapter.scenes.length) return;

    let sceneStartTime = 0;
    for (let i = 0; i < sceneIndex; i++) {
      sceneStartTime += chapter.scenes[i].duration;
    }

    seekTo(sceneStartTime);
  };

  const setPlaybackSpeedValue = (speed: number) => {
    const clampedSpeed = Math.max(0.1, Math.min(3, speed));
    setTimelineState(prev => ({ ...prev, playbackSpeed: clampedSpeed }));
  };

  const skipToNextScene = () => {
    const nextSceneIndex = timelineState.currentSceneIndex + 1;
    if (nextSceneIndex < chapter.scenes.length) {
      seekToScene(nextSceneIndex);
    }
  };

  const skipToPreviousScene = () => {
    const prevSceneIndex = timelineState.currentSceneIndex - 1;
    if (prevSceneIndex >= 0) {
      seekToScene(prevSceneIndex);
    }
  };

  const restartCurrentScene = () => {
    seekToScene(timelineState.currentSceneIndex);
  };

  const createBookmark = (name?: string): string => {
    const id = `bookmark-${Date.now()}`;
    const currentScene = chapter.scenes[timelineState.currentSceneIndex];
    
    const bookmark: TimelineBookmark = {
      id,
      name: name || `Scene: ${currentScene.title}`,
      time: timelineState.currentTime,
      sceneIndex: timelineState.currentSceneIndex,
      timestamp: new Date(),
      context: {
        emotionalState: timelineState.emotionalState,
        progress: timelineState.progress,
      },
    };

    setBookmarks(prev => new Map(prev.set(id, bookmark)));
    
    if (debug) {
      console.log(`🔖 Bookmark created: ${bookmark.name} at ${bookmark.time}s`);
    }

    return id;
  };

  const jumpToBookmark = (bookmarkId: string) => {
    const bookmark = bookmarks.get(bookmarkId);
    if (bookmark) {
      seekTo(bookmark.time);
      
      if (debug) {
        console.log(`📖 Jumped to bookmark: ${bookmark.name}`);
      }
    }
  };

  const exportTimeline = (): TimelineExport => {
    const sceneData = chapter.scenes.map((scene, index) => ({
      sceneId: scene.id,
      startTime: timelineState.sceneStates.get(index)?.startTime || 0,
      duration: scene.duration,
      interactions: Array.from(timelineState.sceneStates.get(index)?.interactions || []),
    }));

    return {
      chapterId: chapter.id,
      version: '1.0.0',
      duration: timelineState.duration,
      sceneData,
      bookmarks: Array.from(bookmarks.values()),
      emotionalArc: emotionalMarkers,
    };
  };

  const importTimeline = (timeline: TimelineExport) => {
    // Import bookmarks
    const importedBookmarks = new Map<string, TimelineBookmark>();
    timeline.bookmarks.forEach(bookmark => {
      importedBookmarks.set(bookmark.id, bookmark);
    });
    setBookmarks(importedBookmarks);

    // Import emotional markers
    setEmotionalMarkers(timeline.emotionalArc);

    if (debug) {
      console.log(`📥 Imported timeline: ${timeline.bookmarks.length} bookmarks, ${timeline.emotionalArc.length} emotional markers`);
    }
  };

  const cleanup = () => {
    if (masterTimelineRef.current) {
      masterTimelineRef.current.kill();
    }

    if (performanceMonitorRef.current) {
      cancelAnimationFrame(performanceMonitorRef.current);
    }

    sceneOrchestratorRefs.current.forEach(sceneRef => {
      sceneRef.cleanup();
    });
    sceneOrchestratorRefs.current.clear();

    if (interactionHandlerRef.current) {
      interactionHandlerRef.current.cleanup();
    }
  };

  // Imperative API
  useImperativeHandle(ref, () => ({
    play,
    pause,
    resume,
    stop,
    seekTo,
    seekToScene,
    setPlaybackSpeed: setPlaybackSpeedValue,
    getCurrentTime: () => timelineState.currentTime,
    getDuration: () => timelineState.duration,
    getProgress: () => timelineState.progress,
    getCurrentScene: () => chapter.scenes[timelineState.currentSceneIndex] || null,
    getCurrentSceneIndex: () => timelineState.currentSceneIndex,
    getSceneCount: () => chapter.scenes.length,
    skipToNextScene,
    skipToPreviousScene,
    restartCurrentScene,
    getEmotionalState: () => timelineState.emotionalState,
    getActiveInteractions: () => Array.from(timelineState.activeInteractions),
    createBookmark,
    jumpToBookmark,
    exportTimeline,
    importTimeline,
    cleanup,
  }));

  // Render scenes
  const renderScenes = () => {
    return chapter.scenes.map((scene, index) => {
      const sceneState = timelineState.sceneStates.get(index);
      const isActive = sceneState?.isActive || false;

      return (
        <div
          key={scene.id}
          className={`timeline-controller__scene ${isActive ? 'active' : ''}`}
          style={{ display: isActive ? 'block' : 'none' }}
        >
          <SceneOrchestrator
            ref={(ref) => {
              if (ref) {
                sceneOrchestratorRefs.current.set(index, ref);
              }
            }}
            sceneContent={scene}
            autoPlay={false} // Controlled by timeline
            reducedMotion={reducedMotion}
            showDebugTimeline={debug}
            onSceneProgress={(progress) => {
              // Update scene-specific progress
            }}
            onInteractionTriggered={(interactionId) => {
              // Handle scene interaction
              if (interactionHandlerRef.current) {
                interactionHandlerRef.current.triggerInteraction(interactionId, false);
              }
            }}
          />
        </div>
      );
    });
  };

  const renderTimelineVisualization = () => {
    if (!showTimeline) return null;

    return (
      <div className="timeline-controller__visualization">
        <canvas
          ref={timelineCanvasRef}
          width={800}
          height={100}
          style={{ width: '100%', height: '60px' }}
        />
        
        <div className="timeline-controls">
          <button onClick={() => timelineState.isPlaying ? pause() : play()}>
            {timelineState.isPlaying ? '⏸️' : '▶️'}
          </button>
          
          <button onClick={stop}>⏹️</button>
          
          <button onClick={skipToPreviousScene} disabled={timelineState.currentSceneIndex === 0}>
            ⏮️
          </button>
          
          <button onClick={skipToNextScene} disabled={timelineState.currentSceneIndex >= chapter.scenes.length - 1}>
            ⏭️
          </button>

          <input
            type="range"
            min={0}
            max={timelineState.duration}
            step={0.1}
            value={timelineState.currentTime}
            onChange={(e) => allowScrubbing && seekTo(parseFloat(e.target.value))}
            style={{ flex: 1, margin: '0 10px' }}
          />

          <select
            value={timelineState.playbackSpeed}
            onChange={(e) => setPlaybackSpeedValue(parseFloat(e.target.value))}
          >
            <option value={0.5}>0.5x</option>
            <option value={1}>1x</option>
            <option value={1.5}>1.5x</option>
            <option value={2}>2x</option>
          </select>
        </div>
      </div>
    );
  };

  const renderPerformanceMetrics = () => {
    if (!showPerformanceMetrics) return null;

    return (
      <div className="timeline-controller__performance">
        <div>FPS: {performanceMetrics.fps}</div>
        <div>Frame Time: {performanceMetrics.frameTime.toFixed(2)}ms</div>
        <div>Active Animations: {performanceMetrics.activeAnimations}</div>
        <div>Memory: {performanceMetrics.memoryUsage}MB</div>
      </div>
    );
  };

  const cssClasses = [
    'timeline-controller',
    `timeline-controller--chapter-${chapter.id}`,
    timelineState.isPlaying ? 'timeline-controller--playing' : '',
    timelineState.isPaused ? 'timeline-controller--paused' : '',
    reducedMotion ? 'timeline-controller--reduced-motion' : '',
    debug ? 'timeline-controller--debug' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div
      ref={containerRef}
      className={cssClasses}
      style={style}
      data-chapter-id={chapter.id}
      data-current-scene={timelineState.currentSceneIndex}
      data-progress={Math.round(timelineState.progress * 100)}
    >
      <InteractionHandler
        ref={interactionHandlerRef}
        sceneContent={chapter.scenes[timelineState.currentSceneIndex]}
        activeInteractions={timelineState.activeInteractions}
        reducedMotion={reducedMotion}
        debug={debug}
        onInteractionTriggered={(interactionId, type) => {
          if (debug) {
            console.log(`🎯 Timeline interaction: ${interactionId} (${type})`);
          }
        }}
      >
        {renderScenes()}
      </InteractionHandler>

      {renderTimelineVisualization()}
      {renderPerformanceMetrics()}

      {debug && (
        <div className="timeline-controller__debug">
          <div>Chapter: {chapter.title}</div>
          <div>Scene: {timelineState.currentSceneIndex + 1}/{chapter.scenes.length}</div>
          <div>Time: {timelineState.currentTime.toFixed(1)}s / {timelineState.duration}s</div>
          <div>Progress: {Math.round(timelineState.progress * 100)}%</div>
          <div>Emotion: {timelineState.emotionalState} ({timelineState.emotionalIntensity.toFixed(2)})</div>
          <div>Interactions: {timelineState.activeInteractions.size}</div>
          <div>Speed: {timelineState.playbackSpeed}x</div>
        </div>
      )}
    </div>
  );
});

TimelineController.displayName = 'TimelineController';

export default TimelineController;