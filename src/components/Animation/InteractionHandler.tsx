'use client';

import React, { useEffect, useRef, useState, useCallback, forwardRef, useImperativeHandle } from 'react';
import { gsap } from 'gsap';
import type { 
  InteractionType,
  ResponseAnimation,
  EmotionalState 
} from '@/types/animation';
import type { StorySceneContent } from '@/types/storyContent';
import { animationManager } from '@/lib/animations';
import { progressionManager } from '@/lib/progression/ProgressionManager';

export interface GestureConfig {
  type: 'swipe' | 'pinch' | 'tap' | 'double-tap' | 'long-press' | 'drag';
  direction?: 'up' | 'down' | 'left' | 'right';
  minDistance?: number;
  maxDistance?: number;
  minDuration?: number;
  maxDuration?: number;
  fingers?: number;
}

export interface InteractionHandlerProps {
  sceneContent: StorySceneContent;
  activeInteractions: Set<string>;
  onInteractionTriggered?: (interactionId: string, interactionType: InteractionType, data?: any) => void;
  onInteractionComplete?: (interactionId: string, success: boolean) => void;
  onGestureDetected?: (gesture: GestureConfig, element: HTMLElement) => void;
  onHoverStateChange?: (element: HTMLElement, isHovered: boolean) => void;
  
  // Configuration
  enableMouse?: boolean;
  enableTouch?: boolean;
  enableKeyboard?: boolean;
  enableGestures?: boolean;
  enableVoice?: boolean;
  
  // Gesture settings
  swipeThreshold?: number;
  longPressDelay?: number;
  doubleTapDelay?: number;
  pinchSensitivity?: number;
  
  // Haptic feedback
  enableHaptics?: boolean;
  hapticIntensity?: 'light' | 'medium' | 'heavy';
  
  // Audio feedback
  enableAudioFeedback?: boolean;
  audioVolume?: number;
  
  // Accessibility
  reducedMotion?: boolean;
  highContrast?: boolean;
  screenReaderAnnouncements?: boolean;
  
  // Performance
  throttleDelay?: number;
  enablePredictiveLoading?: boolean;
  
  // Debug
  debug?: boolean;
  showInteractionZones?: boolean;
  logInteractions?: boolean;
  
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export interface InteractionHandlerRef {
  enableInteraction: (interactionId: string) => void;
  disableInteraction: (interactionId: string) => void;
  triggerInteraction: (interactionId: string, synthetic?: boolean) => void;
  setInteractionCooldown: (interactionId: string, cooldownMs: number) => void;
  getActiveInteractions: () => string[];
  getInteractionHistory: () => InteractionHistoryEntry[];
  clearInteractionHistory: () => void;
  enableGlobalInteractions: () => void;
  disableGlobalInteractions: () => void;
  calibrateGestures: () => void;
  cleanup: () => void;
}

interface InteractionHistoryEntry {
  interactionId: string;
  type: InteractionType;
  timestamp: number;
  element: HTMLElement | null;
  data?: any;
  success: boolean;
}

interface TouchTracker {
  id: number;
  startX: number;
  startY: number;
  currentX: number;
  currentY: number;
  startTime: number;
  element: HTMLElement | null;
}

interface GestureState {
  isActive: boolean;
  type: GestureConfig['type'] | null;
  startTime: number;
  touches: TouchTracker[];
  element: HTMLElement | null;
  data?: any;
}

export const InteractionHandler = forwardRef<InteractionHandlerRef, InteractionHandlerProps>(({
  sceneContent,
  activeInteractions,
  onInteractionTriggered,
  onInteractionComplete,
  onGestureDetected,
  onHoverStateChange,
  enableMouse = true,
  enableTouch = true,
  enableKeyboard = true,
  enableGestures = true,
  enableVoice = false,
  swipeThreshold = 50,
  longPressDelay = 800,
  doubleTapDelay = 300,
  pinchSensitivity = 0.1,
  enableHaptics = true,
  hapticIntensity = 'medium',
  enableAudioFeedback = false,
  audioVolume = 0.5,
  reducedMotion = false,
  highContrast = false,
  screenReaderAnnouncements = true,
  throttleDelay = 16,
  enablePredictiveLoading = false,
  debug = false,
  showInteractionZones = false,
  logInteractions = false,
  className = '',
  style = {},
  children,
}, ref) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const gestureStateRef = useRef<GestureState>({
    isActive: false,
    type: null,
    startTime: 0,
    touches: [],
    element: null,
  });
  
  const [interactionHistory, setInteractionHistory] = useState<InteractionHistoryEntry[]>([]);
  const [interactionCooldowns, setInteractionCooldowns] = useState<Map<string, number>>(new Map());
  const [hoveredElements, setHoveredElements] = useState<Set<HTMLElement>>(new Set());
  const [globalInteractionsEnabled, setGlobalInteractionsEnabled] = useState(true);
  const [detectedGestures, setDetectedGestures] = useState<GestureConfig[]>([]);

  // Throttled event handlers
  const throttledHandlers = useRef<Map<string, (...args: any[]) => void>>(new Map());

  // Voice recognition setup
  const speechRecognition = useRef<any>(null);
  const [voiceCommands, setVoiceCommands] = useState<Map<string, string>>(new Map());

  useEffect(() => {
    setupEventListeners();
    setupVoiceRecognition();
    setupPredictiveLoading();

    return () => {
      cleanup();
    };
  }, []);

  useEffect(() => {
    updateInteractionZones();
  }, [activeInteractions, showInteractionZones]);

  const setupEventListeners = () => {
    const container = containerRef.current;
    if (!container) return;

    // Mouse events
    if (enableMouse && !reducedMotion) {
      container.addEventListener('mouseenter', handleMouseEnter, { passive: true });
      container.addEventListener('mouseleave', handleMouseLeave, { passive: true });
      container.addEventListener('mousemove', throttle(handleMouseMove, throttleDelay), { passive: true });
      container.addEventListener('mousedown', handleMouseDown, { passive: false });
      container.addEventListener('mouseup', handleMouseUp, { passive: true });
      container.addEventListener('click', handleClick, { passive: false });
      container.addEventListener('dblclick', handleDoubleClick, { passive: false });
      container.addEventListener('contextmenu', handleContextMenu, { passive: false });
    }

    // Touch events
    if (enableTouch && 'ontouchstart' in window) {
      container.addEventListener('touchstart', handleTouchStart, { passive: false });
      container.addEventListener('touchmove', handleTouchMove, { passive: false });
      container.addEventListener('touchend', handleTouchEnd, { passive: false });
      container.addEventListener('touchcancel', handleTouchCancel, { passive: true });
    }

    // Keyboard events
    if (enableKeyboard) {
      container.addEventListener('keydown', handleKeyDown, { passive: false });
      container.addEventListener('keyup', handleKeyUp, { passive: true });
      container.tabIndex = 0; // Make focusable
    }

    // Drag events
    container.addEventListener('dragstart', handleDragStart, { passive: false });
    container.addEventListener('dragend', handleDragEnd, { passive: true });

    // Focus events
    container.addEventListener('focus', handleFocus, { passive: true });
    container.addEventListener('blur', handleBlur, { passive: true });
  };

  const setupVoiceRecognition = () => {
    if (!enableVoice || typeof window === 'undefined') return;

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      console.warn('Speech recognition not supported');
      return;
    }

    speechRecognition.current = new SpeechRecognition();
    speechRecognition.current.continuous = true;
    speechRecognition.current.interimResults = false;

    speechRecognition.current.onresult = (event: any) => {
      const command = event.results[event.resultIndex][0].transcript.toLowerCase().trim();
      handleVoiceCommand(command);
    };

    speechRecognition.current.onerror = (error: any) => {
      if (debug) console.warn('Voice recognition error:', error);
    };

    // Setup voice commands based on scene interactions
    const commands = new Map<string, string>();
    sceneContent.interactions.forEach(interaction => {
      const command = `activate ${interaction.description.toLowerCase()}`;
      commands.set(command, interaction.id);
      commands.set(interaction.id, interaction.id);
    });
    setVoiceCommands(commands);
  };

  const setupPredictiveLoading = () => {
    if (!enablePredictiveLoading) return;

    // Analyze interaction patterns and preload likely next interactions
    const analyzePatterns = () => {
      // Implementation would analyze user behavior patterns
      // and preload animations for likely next interactions
    };

    const interval = setInterval(analyzePatterns, 5000);
    return () => clearInterval(interval);
  };

  const throttle = (func: Function, delay: number) => {
    let timeoutId: NodeJS.Timeout | null = null;
    let lastExecTime = 0;

    return function (this: any, ...args: any[]) {
      const currentTime = Date.now();

      if (currentTime - lastExecTime > delay) {
        func.apply(this, args);
        lastExecTime = currentTime;
      } else {
        if (timeoutId) clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
          func.apply(this, args);
          lastExecTime = Date.now();
        }, delay - (currentTime - lastExecTime));
      }
    };
  };

  // Mouse event handlers
  const handleMouseEnter = (event: MouseEvent) => {
    const element = event.target as HTMLElement;
    handleHover(element, 'hover', true);
  };

  const handleMouseLeave = (event: MouseEvent) => {
    const element = event.target as HTMLElement;
    handleHover(element, 'hover', false);
  };

  const handleMouseMove = (event: MouseEvent) => {
    // Handle cursor tracking for interactive elements
    updateCursor(event.clientX, event.clientY);
  };

  const handleMouseDown = (event: MouseEvent) => {
    const element = event.target as HTMLElement;
    const interactionId = getInteractionId(element);
    
    if (interactionId) {
      handleInteractionStart(interactionId, 'click', element, {
        x: event.clientX,
        y: event.clientY,
        button: event.button,
      });
    }
  };

  const handleMouseUp = (event: MouseEvent) => {
    const element = event.target as HTMLElement;
    const interactionId = getInteractionId(element);
    
    if (interactionId) {
      handleInteractionEnd(interactionId, 'click', element);
    }
  };

  const handleClick = (event: MouseEvent) => {
    const element = event.target as HTMLElement;
    const interactionId = getInteractionId(element);
    
    if (interactionId && canTriggerInteraction(interactionId)) {
      event.preventDefault();
      executeInteraction(interactionId, 'click', element, {
        x: event.clientX,
        y: event.clientY,
        button: event.button,
      });
    }
  };

  const handleDoubleClick = (event: MouseEvent) => {
    const element = event.target as HTMLElement;
    const interactionId = getInteractionId(element);
    
    if (interactionId && canTriggerInteraction(interactionId)) {
      event.preventDefault();
      executeInteraction(interactionId, 'click', element, {
        x: event.clientX,
        y: event.clientY,
        doubleClick: true,
      });
    }
  };

  const handleContextMenu = (event: MouseEvent) => {
    if (debug) {
      event.preventDefault();
      showInteractionDebugInfo(event.target as HTMLElement);
    }
  };

  // Touch event handlers
  const handleTouchStart = (event: TouchEvent) => {
    if (!enableGestures) return;

    const touches = Array.from(event.touches).map(touch => ({
      id: touch.identifier,
      startX: touch.clientX,
      startY: touch.clientY,
      currentX: touch.clientX,
      currentY: touch.clientY,
      startTime: Date.now(),
      element: touch.target as HTMLElement,
    }));

    gestureStateRef.current = {
      isActive: true,
      type: null,
      startTime: Date.now(),
      touches,
      element: touches[0]?.element || null,
    };

    // Handle single touch as potential tap
    if (touches.length === 1) {
      const element = touches[0].element;
      const interactionId = getInteractionId(element);
      
      if (interactionId) {
        handleInteractionStart(interactionId, 'click', element, {
          x: touches[0].startX,
          y: touches[0].startY,
          touch: true,
        });
      }
    }
  };

  const handleTouchMove = (event: TouchEvent) => {
    if (!gestureStateRef.current.isActive) return;

    const currentTouches = Array.from(event.touches);
    const gestureState = gestureStateRef.current;

    // Update touch positions
    gestureState.touches.forEach(touch => {
      const currentTouch = currentTouches.find(ct => ct.identifier === touch.id);
      if (currentTouch) {
        touch.currentX = currentTouch.clientX;
        touch.currentY = currentTouch.clientY;
      }
    });

    // Detect gestures
    detectGesture(gestureState);
  };

  const handleTouchEnd = (event: TouchEvent) => {
    const gestureState = gestureStateRef.current;
    
    if (!gestureState.isActive) return;

    const duration = Date.now() - gestureState.startTime;
    const remainingTouches = event.touches.length;

    if (remainingTouches === 0) {
      // All fingers lifted
      finalizeGesture(gestureState, duration);
      
      // Reset gesture state
      gestureStateRef.current = {
        isActive: false,
        type: null,
        startTime: 0,
        touches: [],
        element: null,
      };
    }
  };

  const handleTouchCancel = () => {
    gestureStateRef.current.isActive = false;
  };

  // Keyboard event handlers
  const handleKeyDown = (event: KeyboardEvent) => {
    if (!enableKeyboard || !globalInteractionsEnabled) return;

    const key = event.key.toLowerCase();
    
    // Handle accessibility shortcuts
    switch (key) {
      case 'enter':
      case ' ':
        handleKeyboardActivation(event);
        break;
      case 'tab':
        handleKeyboardNavigation(event);
        break;
      case 'escape':
        handleEscape(event);
        break;
      default:
        handleCustomKeyCommand(event);
    }
  };

  const handleKeyUp = (event: KeyboardEvent) => {
    // Handle key release events if needed
  };

  // Drag event handlers
  const handleDragStart = (event: DragEvent) => {
    const element = event.target as HTMLElement;
    const interactionId = getInteractionId(element);
    
    if (interactionId && canTriggerInteraction(interactionId)) {
      handleInteractionStart(interactionId, 'drag', element, {
        x: event.clientX,
        y: event.clientY,
      });
    }
  };

  const handleDragEnd = (event: DragEvent) => {
    const element = event.target as HTMLElement;
    const interactionId = getInteractionId(element);
    
    if (interactionId) {
      handleInteractionEnd(interactionId, 'drag', element);
    }
  };

  // Focus event handlers
  const handleFocus = (event: FocusEvent) => {
    const element = event.target as HTMLElement;
    handleHover(element, 'hover', true);
  };

  const handleBlur = (event: FocusEvent) => {
    const element = event.target as HTMLElement;
    handleHover(element, 'hover', false);
  };

  // Helper functions
  const getInteractionId = (element: HTMLElement): string | null => {
    // Look for interaction ID in data attributes or class names
    const interactionId = element.getAttribute('data-interaction-id') ||
                         element.getAttribute('data-character-id') ||
                         element.closest('[data-interaction-id]')?.getAttribute('data-interaction-id');
    
    return interactionId;
  };

  const canTriggerInteraction = (interactionId: string): boolean => {
    if (!globalInteractionsEnabled) return false;
    if (!activeInteractions.has(interactionId)) return false;
    
    const cooldownEnd = interactionCooldowns.get(interactionId) || 0;
    return Date.now() > cooldownEnd;
  };

  const executeInteraction = (
    interactionId: string, 
    type: InteractionType, 
    element: HTMLElement, 
    data?: any
  ) => {
    const interaction = sceneContent.interactions.find(i => i.id === interactionId);
    if (!interaction) return;

    // Haptic feedback
    if (enableHaptics && navigator.vibrate) {
      const intensity = hapticIntensity === 'light' ? 25 : hapticIntensity === 'medium' ? 50 : 100;
      navigator.vibrate(intensity);
    }

    // Audio feedback
    if (enableAudioFeedback) {
      playAudioFeedback(interaction.type);
    }

    // Screen reader announcement
    if (screenReaderAnnouncements) {
      announceToScreenReader(`Activated ${interaction.description}`);
    }

    // Record interaction
    const historyEntry: InteractionHistoryEntry = {
      interactionId,
      type,
      timestamp: Date.now(),
      element,
      data,
      success: true,
    };
    
    setInteractionHistory(prev => [...prev, historyEntry]);

    // Set cooldown if specified
    if (interaction.response) {
      const cooldown = 1000; // Default 1 second cooldown
      setInteractionCooldowns(prev => new Map(prev.set(interactionId, Date.now() + cooldown)));
    }

    // Trigger callbacks
    onInteractionTriggered?.(interactionId, type, data);
    
    // Record in progression manager
    progressionManager.recordInteraction(interactionId, sceneContent.id, data);

    if (logInteractions) {
      console.log(`🎯 Interaction executed:`, {
        id: interactionId,
        type,
        element: element.tagName,
        data,
      });
    }

    onInteractionComplete?.(interactionId, true);
  };

  const handleInteractionStart = (
    interactionId: string, 
    type: InteractionType, 
    element: HTMLElement, 
    data?: any
  ) => {
    // Add visual feedback for interaction start
    gsap.to(element, {
      scale: 0.95,
      duration: 0.1,
      ease: 'power2.out',
    });
  };

  const handleInteractionEnd = (
    interactionId: string, 
    type: InteractionType, 
    element: HTMLElement
  ) => {
    // Remove visual feedback
    gsap.to(element, {
      scale: 1,
      duration: 0.2,
      ease: 'back.out(1.7)',
    });
  };

  const handleHover = (element: HTMLElement, type: InteractionType, isEntering: boolean) => {
    if (isEntering) {
      setHoveredElements(prev => new Set(prev.add(element)));
      onHoverStateChange?.(element, true);
      
      // Add hover animation
      if (!reducedMotion) {
        gsap.to(element, {
          scale: 1.05,
          duration: 0.3,
          ease: 'power2.out',
        });
      }
    } else {
      setHoveredElements(prev => {
        const newSet = new Set(prev);
        newSet.delete(element);
        return newSet;
      });
      onHoverStateChange?.(element, false);
      
      // Remove hover animation
      if (!reducedMotion) {
        gsap.to(element, {
          scale: 1,
          duration: 0.3,
          ease: 'power2.out',
        });
      }
    }
  };

  const detectGesture = (gestureState: GestureState) => {
    const { touches, startTime } = gestureState;
    const duration = Date.now() - startTime;

    if (touches.length === 1) {
      // Single finger gestures
      const touch = touches[0];
      const deltaX = touch.currentX - touch.startX;
      const deltaY = touch.currentY - touch.startY;
      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

      // Swipe detection
      if (distance > swipeThreshold) {
        const angle = Math.atan2(deltaY, deltaX) * 180 / Math.PI;
        let direction: GestureConfig['direction'];
        
        if (angle > -45 && angle < 45) direction = 'right';
        else if (angle >= 45 && angle < 135) direction = 'down';
        else if (angle >= 135 || angle < -135) direction = 'left';
        else direction = 'up';

        gestureState.type = 'swipe';
        gestureState.data = { direction, distance };
      }
      
      // Long press detection
      else if (distance < 20 && duration > longPressDelay) {
        gestureState.type = 'long-press';
      }
    }
    
    else if (touches.length === 2) {
      // Two finger gestures (pinch/zoom)
      const touch1 = touches[0];
      const touch2 = touches[1];
      
      const currentDistance = Math.sqrt(
        Math.pow(touch2.currentX - touch1.currentX, 2) + 
        Math.pow(touch2.currentY - touch1.currentY, 2)
      );
      
      const startDistance = Math.sqrt(
        Math.pow(touch2.startX - touch1.startX, 2) + 
        Math.pow(touch2.startY - touch1.startY, 2)
      );
      
      const pinchRatio = currentDistance / startDistance;
      
      if (Math.abs(pinchRatio - 1) > pinchSensitivity) {
        gestureState.type = 'pinch';
        gestureState.data = { 
          ratio: pinchRatio,
          scale: pinchRatio > 1 ? 'zoom-in' : 'zoom-out',
        };
      }
    }
  };

  const finalizeGesture = (gestureState: GestureState, duration: number) => {
    if (!gestureState.type || !gestureState.element) return;

    const gestureConfig: GestureConfig = {
      type: gestureState.type,
      ...gestureState.data,
    };

    // Check if this is a recognized interaction
    const interactionId = getInteractionId(gestureState.element);
    if (interactionId && canTriggerInteraction(interactionId)) {
      executeInteraction(interactionId, 'gesture', gestureState.element, gestureConfig);
    }

    onGestureDetected?.(gestureConfig, gestureState.element);
    
    if (debug) {
      console.log('👆 Gesture detected:', gestureConfig);
    }
  };

  const handleKeyboardActivation = (event: KeyboardEvent) => {
    const element = event.target as HTMLElement;
    const interactionId = getInteractionId(element);
    
    if (interactionId && canTriggerInteraction(interactionId)) {
      event.preventDefault();
      executeInteraction(interactionId, 'click', element, { keyboard: true });
    }
  };

  const handleKeyboardNavigation = (event: KeyboardEvent) => {
    // Handle tab navigation between interactive elements
    const interactiveElements = containerRef.current?.querySelectorAll('[data-interaction-id]');
    // Implementation for focus management
  };

  const handleEscape = (event: KeyboardEvent) => {
    // Handle escape key - could pause animations or cancel interactions
    event.preventDefault();
  };

  const handleCustomKeyCommand = (event: KeyboardEvent) => {
    // Handle custom keyboard shortcuts
    const key = event.key.toLowerCase();
    
    // Example: 'i' for info, 's' for skip, etc.
    switch (key) {
      case 'i':
        if (debug) showInteractionInfo();
        break;
      case 's':
        // Skip current interaction
        break;
    }
  };

  const handleVoiceCommand = (command: string) => {
    const interactionId = voiceCommands.get(command);
    if (interactionId && canTriggerInteraction(interactionId)) {
      const element = containerRef.current?.querySelector(`[data-interaction-id="${interactionId}"]`) as HTMLElement;
      if (element) {
        executeInteraction(interactionId, 'gesture', element, { voice: command });
      }
    }
  };

  const updateCursor = (x: number, y: number) => {
    // Update custom cursor position and state
    const element = document.elementFromPoint(x, y) as HTMLElement;
    const interactionId = getInteractionId(element);
    
    if (interactionId && activeInteractions.has(interactionId)) {
      document.body.style.cursor = 'pointer';
    } else {
      document.body.style.cursor = 'default';
    }
  };

  const updateInteractionZones = () => {
    if (!showInteractionZones) return;

    const container = containerRef.current;
    if (!container) return;

    // Remove existing zone indicators
    container.querySelectorAll('.interaction-zone-indicator').forEach(el => el.remove());

    // Add zone indicators for active interactions
    activeInteractions.forEach(interactionId => {
      const element = container.querySelector(`[data-interaction-id="${interactionId}"]`);
      if (element) {
        const indicator = document.createElement('div');
        indicator.className = 'interaction-zone-indicator';
        indicator.style.cssText = `
          position: absolute;
          pointer-events: none;
          border: 2px dashed rgba(0, 255, 0, 0.5);
          background: rgba(0, 255, 0, 0.1);
          z-index: 1000;
        `;
        
        const rect = element.getBoundingClientRect();
        const containerRect = container.getBoundingClientRect();
        
        indicator.style.left = `${rect.left - containerRect.left}px`;
        indicator.style.top = `${rect.top - containerRect.top}px`;
        indicator.style.width = `${rect.width}px`;
        indicator.style.height = `${rect.height}px`;
        
        container.appendChild(indicator);
      }
    });
  };

  const playAudioFeedback = (interactionType: InteractionType) => {
    // Play appropriate audio feedback
    if (debug) {
      console.log(`🔊 Audio feedback: ${interactionType}`);
    }
  };

  const announceToScreenReader = (message: string) => {
    const announcement = document.createElement('div');
    announcement.setAttribute('aria-live', 'polite');
    announcement.setAttribute('aria-atomic', 'true');
    announcement.style.cssText = 'position: absolute; left: -10000px; width: 1px; height: 1px; overflow: hidden;';
    announcement.textContent = message;
    
    document.body.appendChild(announcement);
    setTimeout(() => document.body.removeChild(announcement), 1000);
  };

  const showInteractionDebugInfo = (element: HTMLElement) => {
    const interactionId = getInteractionId(element);
    const interaction = sceneContent.interactions.find(i => i.id === interactionId);
    
    console.log('🐛 Interaction Debug:', {
      element,
      interactionId,
      interaction,
      isActive: activeInteractions.has(interactionId || ''),
      canTrigger: canTriggerInteraction(interactionId || ''),
    });
  };

  const showInteractionInfo = () => {
    console.log('ℹ️ Interaction Handler State:', {
      activeInteractions: Array.from(activeInteractions),
      interactionHistory: interactionHistory.slice(-5),
      hoveredElements: hoveredElements.size,
      globalEnabled: globalInteractionsEnabled,
      cooldowns: Object.fromEntries(interactionCooldowns),
    });
  };

  const cleanup = () => {
    // Remove event listeners
    const container = containerRef.current;
    if (container) {
      // Remove all event listeners
      const events = ['mouseenter', 'mouseleave', 'mousemove', 'mousedown', 'mouseup', 'click', 'dblclick', 'contextmenu',
                     'touchstart', 'touchmove', 'touchend', 'touchcancel', 'keydown', 'keyup',
                     'dragstart', 'dragend', 'focus', 'blur'];
      
      events.forEach(event => {
        container.removeEventListener(event, () => {});
      });
    }

    // Stop voice recognition
    if (speechRecognition.current) {
      speechRecognition.current.stop();
    }

    // Clear timeouts and intervals
    throttledHandlers.current.clear();
  };

  // Imperative API
  useImperativeHandle(ref, () => ({
    enableInteraction: (interactionId: string) => {
      // Enable specific interaction
    },
    disableInteraction: (interactionId: string) => {
      // Disable specific interaction
    },
    triggerInteraction: (interactionId: string, synthetic = true) => {
      const element = containerRef.current?.querySelector(`[data-interaction-id="${interactionId}"]`) as HTMLElement;
      if (element) {
        executeInteraction(interactionId, 'click', element, { synthetic });
      }
    },
    setInteractionCooldown: (interactionId: string, cooldownMs: number) => {
      setInteractionCooldowns(prev => new Map(prev.set(interactionId, Date.now() + cooldownMs)));
    },
    getActiveInteractions: () => Array.from(activeInteractions),
    getInteractionHistory: () => [...interactionHistory],
    clearInteractionHistory: () => setInteractionHistory([]),
    enableGlobalInteractions: () => setGlobalInteractionsEnabled(true),
    disableGlobalInteractions: () => setGlobalInteractionsEnabled(false),
    calibrateGestures: () => {
      // Calibrate gesture sensitivity
    },
    cleanup,
  }));

  const cssClasses = [
    'interaction-handler',
    globalInteractionsEnabled ? 'interaction-handler--enabled' : 'interaction-handler--disabled',
    reducedMotion ? 'interaction-handler--reduced-motion' : '',
    debug ? 'interaction-handler--debug' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div
      ref={containerRef}
      className={cssClasses}
      style={style}
      role="application"
      aria-label="Interactive story scene"
    >
      {children}
      
      {debug && (
        <div className="interaction-handler__debug-overlay">
          <div>Active: {activeInteractions.size}</div>
          <div>History: {interactionHistory.length}</div>
          <div>Hovered: {hoveredElements.size}</div>
          <div>Cooldowns: {interactionCooldowns.size}</div>
        </div>
      )}
    </div>
  );
});

InteractionHandler.displayName = 'InteractionHandler';

export default InteractionHandler;