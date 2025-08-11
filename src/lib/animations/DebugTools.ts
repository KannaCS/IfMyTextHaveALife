// Enhanced Debug Tools for "If My Text Have A Life" Animation System
// Provides comprehensive debugging, visualization, and development utilities

import { gsap } from 'gsap';
import type { 
  EmotionalState,
  AnimationType,
  InteractionType,
  PerformanceLevel 
} from '@/types/animation';
import type { StoryCharacter, StorySceneContent } from '@/types/storyContent';
import { performanceOptimizer, PerformanceMetrics } from './PerformanceOptimizer';
import { animationManager } from './AnimationManager';
import { CHARACTER_REGISTRY } from '@/data/characters';

export interface DebugConfig {
  enabled: boolean;
  showPerformancePanel: boolean;
  showAnimationTimeline: boolean;
  showCharacterStates: boolean;
  showInteractionZones: boolean;
  showEmotionalArc: boolean;
  showMemoryUsage: boolean;
  enableInteractiveControls: boolean;
  enableParameterTweaking: boolean;
  enableRecording: boolean;
  logLevel: 'none' | 'basic' | 'detailed' | 'verbose';
  exportData: boolean;
}

export interface AnimationDebugData {
  id: string;
  type: AnimationType;
  element: HTMLElement;
  timeline: GSAPTimeline;
  character?: StoryCharacter;
  startTime: number;
  duration: number;
  progress: number;
  isPlaying: boolean;
  isPaused: boolean;
  emotionalState: EmotionalState;
  interactionCount: number;
  memoryFootprint: number;
  performanceImpact: 'low' | 'medium' | 'high';
  debugNotes: string[];
}

export interface InteractionDebugData {
  id: string;
  type: InteractionType;
  element: HTMLElement;
  triggerCount: number;
  lastTriggered: number;
  averageResponseTime: number;
  isActive: boolean;
  boundingRect: DOMRect;
  debugNotes: string[];
}

export interface SceneDebugData {
  sceneId: string;
  chapterNumber: number;
  duration: number;
  progress: number;
  activeAnimations: AnimationDebugData[];
  activeInteractions: InteractionDebugData[];
  emotionalMarkers: Array<{
    time: number;
    emotion: EmotionalState;
    intensity: number;
  }>;
  performanceMetrics: PerformanceMetrics;
  memoryUsage: number;
}

export interface DebugRecording {
  id: string;
  startTime: number;
  endTime: number;
  scenes: SceneDebugData[];
  userInteractions: Array<{
    time: number;
    type: InteractionType;
    target: string;
    result: 'success' | 'failed';
  }>;
  performanceProfile: {
    averageFPS: number;
    memoryPeakUsage: number;
    animationCount: number;
    optimizationEvents: number;
  };
}

class AnimationDebugger {
  private static instance: AnimationDebugger;
  private config: DebugConfig;
  private debugOverlay: HTMLDivElement | null = null;
  private performancePanel: HTMLDivElement | null = null;
  private timelinePanel: HTMLDivElement | null = null;
  private controlPanel: HTMLDivElement | null = null;
  private currentRecording: DebugRecording | null = null;
  private animationRegistry: Map<string, AnimationDebugData> = new Map();
  private interactionRegistry: Map<string, InteractionDebugData> = new Map();
  private debugLogs: Array<{
    timestamp: number;
    level: string;
    category: string;
    message: string;
    data?: any;
  }> = [];
  private updateInterval: number | null = null;

  private constructor() {
    this.config = {
      enabled: false,
      showPerformancePanel: true,
      showAnimationTimeline: true,
      showCharacterStates: true,
      showInteractionZones: true,
      showEmotionalArc: true,
      showMemoryUsage: true,
      enableInteractiveControls: true,
      enableParameterTweaking: true,
      enableRecording: true,
      logLevel: 'detailed',
      exportData: true,
    };

    this.setupKeyboardShortcuts();
  }

  public static getInstance(): AnimationDebugger {
    if (!AnimationDebugger.instance) {
      AnimationDebugger.instance = new AnimationDebugger();
    }
    return AnimationDebugger.instance;
  }

  public enable(config?: Partial<DebugConfig>): void {
    this.config = { ...this.config, enabled: true, ...config };
    this.createDebugOverlay();
    this.startUpdateLoop();
    this.log('basic', 'debugger', 'Animation debugger enabled', this.config);
  }

  public disable(): void {
    this.config.enabled = false;
    this.removeDebugOverlay();
    this.stopUpdateLoop();
    this.log('basic', 'debugger', 'Animation debugger disabled');
  }

  public toggle(): void {
    if (this.config.enabled) {
      this.disable();
    } else {
      this.enable();
    }
  }

  private setupKeyboardShortcuts(): void {
    if (typeof window === 'undefined') return;

    document.addEventListener('keydown', (event) => {
      // Ctrl/Cmd + Shift + D to toggle debugger
      if (event.ctrlKey && event.shiftKey && event.key === 'D') {
        event.preventDefault();
        this.toggle();
      }
      
      // Ctrl/Cmd + Shift + R to start/stop recording
      if (event.ctrlKey && event.shiftKey && event.key === 'R') {
        event.preventDefault();
        if (this.currentRecording) {
          this.stopRecording();
        } else {
          this.startRecording();
        }
      }
      
      // Ctrl/Cmd + Shift + P to pause all animations
      if (event.ctrlKey && event.shiftKey && event.key === 'P') {
        event.preventDefault();
        this.pauseAllAnimations();
      }
      
      // Ctrl/Cmd + Shift + E to export debug data
      if (event.ctrlKey && event.shiftKey && event.key === 'E') {
        event.preventDefault();
        this.exportDebugData();
      }
    });
  }

  private createDebugOverlay(): void {
    if (this.debugOverlay) return;

    this.debugOverlay = document.createElement('div');
    this.debugOverlay.id = 'animation-debugger';
    this.debugOverlay.style.cssText = `
      position: fixed;
      top: 0;
      right: 0;
      width: 400px;
      height: 100vh;
      background: rgba(0, 0, 0, 0.9);
      color: white;
      font-family: 'Courier New', monospace;
      font-size: 12px;
      z-index: 10000;
      overflow-y: auto;
      border-left: 2px solid #00ff00;
      padding: 10px;
      box-sizing: border-box;
    `;

    this.createPerformancePanel();
    this.createTimelinePanel();
    this.createControlPanel();
    this.createCharacterStatePanel();
    this.createInteractionPanel();

    document.body.appendChild(this.debugOverlay);

    // Make draggable
    this.makeDebugOverlayDraggable();
  }

  private removeDebugOverlay(): void {
    if (this.debugOverlay) {
      document.body.removeChild(this.debugOverlay);
      this.debugOverlay = null;
      this.performancePanel = null;
      this.timelinePanel = null;
      this.controlPanel = null;
    }
  }

  private createPerformancePanel(): void {
    if (!this.config.showPerformancePanel || !this.debugOverlay) return;

    this.performancePanel = document.createElement('div');
    this.performancePanel.innerHTML = `
      <div style="background: #333; padding: 8px; margin-bottom: 10px; border-radius: 4px;">
        <h3 style="margin: 0 0 8px 0; color: #00ff00;">⚡ Performance</h3>
        <div id="fps-display">FPS: --</div>
        <div id="memory-display">Memory: -- MB</div>
        <div id="animations-display">Active Animations: --</div>
        <div id="optimization-display">Optimizations: --</div>
        <canvas id="performance-graph" width="360" height="60" style="margin-top: 8px; background: #222;"></canvas>
      </div>
    `;

    this.debugOverlay.appendChild(this.performancePanel);
  }

  private createTimelinePanel(): void {
    if (!this.config.showAnimationTimeline || !this.debugOverlay) return;

    this.timelinePanel = document.createElement('div');
    this.timelinePanel.innerHTML = `
      <div style="background: #333; padding: 8px; margin-bottom: 10px; border-radius: 4px;">
        <h3 style="margin: 0 0 8px 0; color: #ffff00;">🎬 Timeline</h3>
        <div id="timeline-scrubber" style="position: relative; height: 20px; background: #222; margin: 8px 0;">
          <div id="timeline-progress" style="height: 100%; background: #00ff00; width: 0%;"></div>
          <div id="timeline-markers"></div>
        </div>
        <div id="timeline-controls">
          <button id="play-pause-btn">⏸️</button>
          <button id="stop-btn">⏹️</button>
          <button id="restart-btn">🔄</button>
          <select id="speed-select">
            <option value="0.25">0.25x</option>
            <option value="0.5">0.5x</option>
            <option value="1" selected>1x</option>
            <option value="2">2x</option>
            <option value="4">4x</option>
          </select>
        </div>
        <div id="timeline-info">
          <div id="current-time">Time: 0.0s</div>
          <div id="current-scene">Scene: --</div>
          <div id="emotional-state">Emotion: neutral</div>
        </div>
      </div>
    `;

    this.debugOverlay.appendChild(this.timelinePanel);
    this.setupTimelineControls();
  }

  private createControlPanel(): void {
    if (!this.config.enableInteractiveControls || !this.debugOverlay) return;

    this.controlPanel = document.createElement('div');
    this.controlPanel.innerHTML = `
      <div style="background: #333; padding: 8px; margin-bottom: 10px; border-radius: 4px;">
        <h3 style="margin: 0 0 8px 0; color: #ff00ff;">🎮 Controls</h3>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 4px; margin-bottom: 8px;">
          <button id="pause-all-btn">Pause All</button>
          <button id="resume-all-btn">Resume All</button>
          <button id="reset-all-btn">Reset All</button>
          <button id="force-optimize-btn">Optimize</button>
        </div>
        <div style="margin-bottom: 8px;">
          <label>Performance Level:</label>
          <select id="performance-level-select">
            <option value="low">Low</option>
            <option value="medium" selected>Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        <div style="margin-bottom: 8px;">
          <button id="record-btn">🔴 Record</button>
          <button id="export-btn">📤 Export</button>
          <button id="clear-logs-btn">🗑️ Clear</button>
        </div>
      </div>
    `;

    this.debugOverlay.appendChild(this.controlPanel);
    this.setupControlPanelHandlers();
  }

  private createCharacterStatePanel(): void {
    if (!this.config.showCharacterStates || !this.debugOverlay) return;

    const characterPanel = document.createElement('div');
    characterPanel.innerHTML = `
      <div style="background: #333; padding: 8px; margin-bottom: 10px; border-radius: 4px;">
        <h3 style="margin: 0 0 8px 0; color: #00ffff;">👥 Characters</h3>
        <div id="character-list" style="max-height: 200px; overflow-y: auto;"></div>
      </div>
    `;

    this.debugOverlay.appendChild(characterPanel);
  }

  private createInteractionPanel(): void {
    if (!this.config.showInteractionZones || !this.debugOverlay) return;

    const interactionPanel = document.createElement('div');
    interactionPanel.innerHTML = `
      <div style="background: #333; padding: 8px; margin-bottom: 10px; border-radius: 4px;">
        <h3 style="margin: 0 0 8px 0; color: #ffa500;">👆 Interactions</h3>
        <div style="margin-bottom: 8px;">
          <label>
            <input type="checkbox" id="show-zones-checkbox" checked>
            Show Interaction Zones
          </label>
        </div>
        <div id="interaction-list" style="max-height: 150px; overflow-y: auto;"></div>
      </div>
    `;

    this.debugOverlay.appendChild(interactionPanel);
  }

  private setupTimelineControls(): void {
    if (!this.timelinePanel) return;

    const playPauseBtn = this.timelinePanel.querySelector('#play-pause-btn') as HTMLButtonElement;
    const stopBtn = this.timelinePanel.querySelector('#stop-btn') as HTMLButtonElement;
    const restartBtn = this.timelinePanel.querySelector('#restart-btn') as HTMLButtonElement;
    const speedSelect = this.timelinePanel.querySelector('#speed-select') as HTMLSelectElement;

    if (playPauseBtn) {
      playPauseBtn.onclick = () => {
        // Toggle play/pause for all animations
        const isPlaying = gsap.globalTimeline.paused();
        if (isPlaying) {
          gsap.globalTimeline.resume();
          playPauseBtn.textContent = '⏸️';
        } else {
          gsap.globalTimeline.pause();
          playPauseBtn.textContent = '▶️';
        }
      };
    }

    if (stopBtn) {
      stopBtn.onclick = () => {
        gsap.globalTimeline.pause();
        gsap.globalTimeline.progress(0);
        if (playPauseBtn) playPauseBtn.textContent = '▶️';
      };
    }

    if (restartBtn) {
      restartBtn.onclick = () => {
        gsap.globalTimeline.restart();
        if (playPauseBtn) playPauseBtn.textContent = '⏸️';
      };
    }

    if (speedSelect) {
      speedSelect.onchange = () => {
        const speed = parseFloat(speedSelect.value);
        gsap.globalTimeline.timeScale(speed);
      };
    }

    // Make timeline scrubber interactive
    const timelineScrubber = this.timelinePanel.querySelector('#timeline-scrubber') as HTMLDivElement;
    if (timelineScrubber) {
      timelineScrubber.onclick = (event) => {
        const rect = timelineScrubber.getBoundingClientRect();
        const progress = (event.clientX - rect.left) / rect.width;
        gsap.globalTimeline.progress(progress);
      };
    }
  }

  private setupControlPanelHandlers(): void {
    if (!this.controlPanel) return;

    const pauseAllBtn = this.controlPanel.querySelector('#pause-all-btn') as HTMLButtonElement;
    const resumeAllBtn = this.controlPanel.querySelector('#resume-all-btn') as HTMLButtonElement;
    const resetAllBtn = this.controlPanel.querySelector('#reset-all-btn') as HTMLButtonElement;
    const forceOptimizeBtn = this.controlPanel.querySelector('#force-optimize-btn') as HTMLButtonElement;
    const performanceLevelSelect = this.controlPanel.querySelector('#performance-level-select') as HTMLSelectElement;
    const recordBtn = this.controlPanel.querySelector('#record-btn') as HTMLButtonElement;
    const exportBtn = this.controlPanel.querySelector('#export-btn') as HTMLButtonElement;
    const clearLogsBtn = this.controlPanel.querySelector('#clear-logs-btn') as HTMLButtonElement;

    if (pauseAllBtn) {
      pauseAllBtn.onclick = () => this.pauseAllAnimations();
    }

    if (resumeAllBtn) {
      resumeAllBtn.onclick = () => this.resumeAllAnimations();
    }

    if (resetAllBtn) {
      resetAllBtn.onclick = () => this.resetAllAnimations();
    }

    if (forceOptimizeBtn) {
      forceOptimizeBtn.onclick = () => {
        performanceOptimizer.forceOptimization();
        this.log('basic', 'debugger', 'Forced performance optimization');
      };
    }

    if (performanceLevelSelect) {
      performanceLevelSelect.onchange = () => {
        const level = performanceLevelSelect.value as PerformanceLevel;
        performanceOptimizer.setPerformanceLevel(level);
        this.log('basic', 'debugger', `Performance level set to: ${level}`);
      };
    }

    if (recordBtn) {
      recordBtn.onclick = () => {
        if (this.currentRecording) {
          this.stopRecording();
          recordBtn.textContent = '🔴 Record';
        } else {
          this.startRecording();
          recordBtn.textContent = '⏹️ Stop';
        }
      };
    }

    if (exportBtn) {
      exportBtn.onclick = () => this.exportDebugData();
    }

    if (clearLogsBtn) {
      clearLogsBtn.onclick = () => {
        this.debugLogs = [];
        this.log('basic', 'debugger', 'Debug logs cleared');
      };
    }
  }

  private makeDebugOverlayDraggable(): void {
    if (!this.debugOverlay) return;

    let isDragging = false;
    let startX: number, startY: number;

    const header = document.createElement('div');
    header.style.cssText = `
      background: #00ff00;
      color: black;
      padding: 4px 8px;
      margin: -10px -10px 10px -10px;
      cursor: move;
      user-select: none;
      font-weight: bold;
    `;
    header.textContent = 'Animation Debugger';

    this.debugOverlay.insertBefore(header, this.debugOverlay.firstChild);

    header.addEventListener('mousedown', (e) => {
      isDragging = true;
      startX = e.clientX - this.debugOverlay!.offsetLeft;
      startY = e.clientY - this.debugOverlay!.offsetTop;
    });

    document.addEventListener('mousemove', (e) => {
      if (isDragging && this.debugOverlay) {
        const newX = e.clientX - startX;
        const newY = e.clientY - startY;
        
        this.debugOverlay.style.left = `${Math.max(0, newX)}px`;
        this.debugOverlay.style.top = `${Math.max(0, newY)}px`;
        this.debugOverlay.style.right = 'auto';
      }
    });

    document.addEventListener('mouseup', () => {
      isDragging = false;
    });
  }

  private startUpdateLoop(): void {
    if (this.updateInterval) return;

    this.updateInterval = window.setInterval(() => {
      this.updatePerformancePanel();
      this.updateTimelinePanel();
      this.updateCharacterStatePanel();
      this.updateInteractionPanel();
      this.highlightInteractionZones();
    }, 100);
  }

  private stopUpdateLoop(): void {
    if (this.updateInterval) {
      clearInterval(this.updateInterval);
      this.updateInterval = null;
    }
  }

  private updatePerformancePanel(): void {
    if (!this.performancePanel) return;

    const metrics = performanceOptimizer.getMetrics();
    const fpsDisplay = this.performancePanel.querySelector('#fps-display');
    const memoryDisplay = this.performancePanel.querySelector('#memory-display');
    const animationsDisplay = this.performancePanel.querySelector('#animations-display');
    const optimizationDisplay = this.performancePanel.querySelector('#optimization-display');

    if (fpsDisplay) {
      fpsDisplay.textContent = `FPS: ${metrics.fps.toFixed(1)}`;
      fpsDisplay.style.color = metrics.fps > 50 ? '#00ff00' : metrics.fps > 30 ? '#ffff00' : '#ff0000';
    }

    if (memoryDisplay) {
      memoryDisplay.textContent = `Memory: ${metrics.memoryUsage.toFixed(1)} MB`;
    }

    if (animationsDisplay) {
      animationsDisplay.textContent = `Active Animations: ${metrics.activeAnimations}`;
    }

    if (optimizationDisplay) {
      const isOptimizing = performanceOptimizer.isPerformanceCritical();
      optimizationDisplay.textContent = `Status: ${isOptimizing ? 'Optimizing' : 'Normal'}`;
      optimizationDisplay.style.color = isOptimizing ? '#ff0000' : '#00ff00';
    }

    // Update performance graph
    this.updatePerformanceGraph(metrics);
  }

  private updatePerformanceGraph(metrics: PerformanceMetrics): void {
    const canvas = this.performancePanel?.querySelector('#performance-graph') as HTMLCanvasElement;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Simple FPS graph implementation
    ctx.fillStyle = '#222';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    const fpsHeight = (metrics.fps / 60) * canvas.height;
    ctx.fillStyle = metrics.fps > 50 ? '#00ff00' : metrics.fps > 30 ? '#ffff00' : '#ff0000';
    ctx.fillRect(canvas.width - 2, canvas.height - fpsHeight, 2, fpsHeight);
    
    // Scroll graph
    const imageData = ctx.getImageData(0, 0, canvas.width - 2, canvas.height);
    ctx.putImageData(imageData, -2, 0);
  }

  private updateTimelinePanel(): void {
    if (!this.timelinePanel) return;

    const progress = gsap.globalTimeline.progress();
    const currentTime = gsap.globalTimeline.time();

    const progressBar = this.timelinePanel.querySelector('#timeline-progress') as HTMLDivElement;
    const timeDisplay = this.timelinePanel.querySelector('#current-time');
    
    if (progressBar) {
      progressBar.style.width = `${progress * 100}%`;
    }

    if (timeDisplay) {
      timeDisplay.textContent = `Time: ${currentTime.toFixed(1)}s`;
    }
  }

  private updateCharacterStatePanel(): void {
    const characterList = this.debugOverlay?.querySelector('#character-list') as HTMLDivElement;
    if (!characterList) return;

    let html = '';
    Object.entries(CHARACTER_REGISTRY).forEach(([id, character]) => {
      html += `
        <div style="border: 1px solid #666; margin: 4px 0; padding: 4px; border-radius: 2px;">
          <div style="color: #00ffff; font-weight: bold;">${character.name}</div>
          <div style="font-size: 10px;">Type: ${character.type}</div>
          <div style="font-size: 10px;">Energy: ${character.personality.energy.toFixed(2)}</div>
        </div>
      `;
    });

    characterList.innerHTML = html;
  }

  private updateInteractionPanel(): void {
    const interactionList = this.debugOverlay?.querySelector('#interaction-list') as HTMLDivElement;
    if (!interactionList) return;

    let html = '';
    this.interactionRegistry.forEach((interaction, id) => {
      const status = interaction.isActive ? '🟢' : '🔴';
      html += `
        <div style="border: 1px solid #666; margin: 4px 0; padding: 4px; border-radius: 2px;">
          <div style="color: #ffa500; font-weight: bold;">${status} ${id}</div>
          <div style="font-size: 10px;">Triggers: ${interaction.triggerCount}</div>
          <div style="font-size: 10px;">Response: ${interaction.averageResponseTime.toFixed(1)}ms</div>
        </div>
      `;
    });

    interactionList.innerHTML = html || '<div style="color: #666;">No active interactions</div>';
  }

  private highlightInteractionZones(): void {
    if (!this.config.showInteractionZones) return;

    // Remove existing highlights
    document.querySelectorAll('.debug-interaction-highlight').forEach(el => el.remove());

    // Add highlights for active interactions
    this.interactionRegistry.forEach((interaction) => {
      if (!interaction.isActive) return;

      const highlight = document.createElement('div');
      highlight.className = 'debug-interaction-highlight';
      highlight.style.cssText = `
        position: absolute;
        pointer-events: none;
        border: 2px dashed #ffa500;
        background: rgba(255, 165, 0, 0.1);
        z-index: 9999;
      `;

      const rect = interaction.boundingRect;
      highlight.style.left = `${rect.left}px`;
      highlight.style.top = `${rect.top}px`;
      highlight.style.width = `${rect.width}px`;
      highlight.style.height = `${rect.height}px`;

      document.body.appendChild(highlight);
    });
  }

  // Public API methods
  public registerAnimation(id: string, element: HTMLElement, timeline: GSAPTimeline, character?: StoryCharacter): void {
    const debugData: AnimationDebugData = {
      id,
      type: 'breathing', // Default type
      element,
      timeline,
      character,
      startTime: Date.now(),
      duration: timeline.duration(),
      progress: 0,
      isPlaying: !timeline.paused(),
      isPaused: timeline.paused(),
      emotionalState: 'neutral',
      interactionCount: 0,
      memoryFootprint: 0, // Calculate based on timeline complexity
      performanceImpact: 'low',
      debugNotes: [],
    };

    this.animationRegistry.set(id, debugData);
    this.log('detailed', 'animation', `Animation registered: ${id}`, debugData);
  }

  public unregisterAnimation(id: string): void {
    this.animationRegistry.delete(id);
    this.log('detailed', 'animation', `Animation unregistered: ${id}`);
  }

  public registerInteraction(id: string, element: HTMLElement, type: InteractionType): void {
    const debugData: InteractionDebugData = {
      id,
      type,
      element,
      triggerCount: 0,
      lastTriggered: 0,
      averageResponseTime: 0,
      isActive: true,
      boundingRect: element.getBoundingClientRect(),
      debugNotes: [],
    };

    this.interactionRegistry.set(id, debugData);
    this.log('detailed', 'interaction', `Interaction registered: ${id}`, debugData);
  }

  public logInteractionTrigger(id: string, responseTime: number): void {
    const interaction = this.interactionRegistry.get(id);
    if (interaction) {
      interaction.triggerCount++;
      interaction.lastTriggered = Date.now();
      
      // Update average response time
      interaction.averageResponseTime = 
        (interaction.averageResponseTime * (interaction.triggerCount - 1) + responseTime) / interaction.triggerCount;
    }

    this.log('detailed', 'interaction', `Interaction triggered: ${id} (${responseTime}ms)`);
  }

  public log(level: 'basic' | 'detailed' | 'verbose', category: string, message: string, data?: any): void {
    if (this.config.logLevel === 'none') return;
    
    const levelOrder = { basic: 1, detailed: 2, verbose: 3 };
    const configLevelOrder = levelOrder[this.config.logLevel];
    const messageLevelOrder = levelOrder[level];
    
    if (messageLevelOrder <= configLevelOrder) {
      const logEntry = {
        timestamp: Date.now(),
        level,
        category,
        message,
        data,
      };

      this.debugLogs.push(logEntry);
      
      // Keep only last 1000 log entries
      if (this.debugLogs.length > 1000) {
        this.debugLogs = this.debugLogs.slice(-1000);
      }

      console.log(`[AnimDebug:${category.toUpperCase()}] ${message}`, data || '');
    }
  }

  public pauseAllAnimations(): void {
    gsap.globalTimeline.pause();
    performanceOptimizer.pauseAllNonCriticalAnimations();
    this.log('basic', 'control', 'All animations paused');
  }

  public resumeAllAnimations(): void {
    gsap.globalTimeline.resume();
    performanceOptimizer.resumeAllAnimations();
    this.log('basic', 'control', 'All animations resumed');
  }

  public resetAllAnimations(): void {
    gsap.globalTimeline.restart().pause();
    this.log('basic', 'control', 'All animations reset');
  }

  public startRecording(): void {
    this.currentRecording = {
      id: `recording-${Date.now()}`,
      startTime: Date.now(),
      endTime: 0,
      scenes: [],
      userInteractions: [],
      performanceProfile: {
        averageFPS: 0,
        memoryPeakUsage: 0,
        animationCount: 0,
        optimizationEvents: 0,
      },
    };

    this.log('basic', 'recording', 'Recording started');
  }

  public stopRecording(): void {
    if (this.currentRecording) {
      this.currentRecording.endTime = Date.now();
      this.log('basic', 'recording', 'Recording stopped', this.currentRecording);
    }
  }

  public exportDebugData(): void {
    const debugData = {
      config: this.config,
      animations: Array.from(this.animationRegistry.values()),
      interactions: Array.from(this.interactionRegistry.values()),
      logs: this.debugLogs.slice(-100), // Last 100 logs
      performanceMetrics: performanceOptimizer.getMetrics(),
      recording: this.currentRecording,
      timestamp: Date.now(),
    };

    const blob = new Blob([JSON.stringify(debugData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `animation-debug-${Date.now()}.json`;
    link.click();
    
    URL.revokeObjectURL(url);
    
    this.log('basic', 'export', 'Debug data exported');
  }

  public importDebugData(jsonData: string): void {
    try {
      const data = JSON.parse(jsonData);
      // Handle imported data
      this.log('basic', 'import', 'Debug data imported', data);
    } catch (error) {
      this.log('basic', 'import', 'Failed to import debug data', error);
    }
  }

  public getMetrics(): {
    animationCount: number;
    interactionCount: number;
    logCount: number;
    performanceMetrics: PerformanceMetrics;
  } {
    return {
      animationCount: this.animationRegistry.size,
      interactionCount: this.interactionRegistry.size,
      logCount: this.debugLogs.length,
      performanceMetrics: performanceOptimizer.getMetrics(),
    };
  }

  public cleanup(): void {
    this.disable();
    this.animationRegistry.clear();
    this.interactionRegistry.clear();
    this.debugLogs = [];
  }
}

// Export singleton instance
export const debugger = AnimationDebugger.getInstance();

// Export default
export default AnimationDebugger;