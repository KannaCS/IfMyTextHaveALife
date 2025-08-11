'use client';

import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { progressionManager } from '@/lib/progression/ProgressionManager';
import { contentManager } from '@/lib/content/ContentManager';
import { animationManager } from '@/lib/animations';
import type { ProgressionState } from '@/lib/progression/ProgressionManager';
import type { EmotionalState } from '@/types/animation';

// Global app state interface
interface AppState {
  // User and progression
  user: {
    id: string;
    isInitialized: boolean;
  };
  progression: ProgressionState | null;
  
  // UI state
  ui: {
    isLoading: boolean;
    currentRoute: string;
    sidebarOpen: boolean;
    settingsOpen: boolean;
    helpOpen: boolean;
    fullscreen: boolean;
  };
  
  // Settings and preferences
  settings: {
    reducedMotion: boolean;
    highContrast: boolean;
    fontSize: 'small' | 'medium' | 'large';
    animationSpeed: 'slow' | 'normal' | 'fast';
    autoPlay: boolean;
    soundEnabled: boolean;
    volume: number;
    theme: 'auto' | 'light' | 'dark';
  };
  
  // Story state
  story: {
    currentChapter: number;
    currentScene: string;
    isPlaying: boolean;
    isPaused: boolean;
    playbackSpeed: number;
    characters: Record<string, any>;
  };
  
  // Performance and debugging
  performance: {
    fps: number;
    memoryUsage: number;
    debugMode: boolean;
  };
}

// Action types
type AppAction =
  | { type: 'SET_USER'; payload: { id: string } }
  | { type: 'SET_PROGRESSION'; payload: ProgressionState }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ROUTE'; payload: string }
  | { type: 'TOGGLE_SIDEBAR' }
  | { type: 'TOGGLE_SETTINGS' }
  | { type: 'TOGGLE_HELP' }
  | { type: 'TOGGLE_FULLSCREEN' }
  | { type: 'UPDATE_SETTINGS'; payload: Partial<AppState['settings']> }
  | { type: 'SET_STORY_STATE'; payload: Partial<AppState['story']> }
  | { type: 'SET_PERFORMANCE'; payload: Partial<AppState['performance']> }
  | { type: 'RESET_STATE' };

// Initial state
const initialState: AppState = {
  user: {
    id: '',
    isInitialized: false,
  },
  progression: null,
  ui: {
    isLoading: true,
    currentRoute: '/',
    sidebarOpen: false,
    settingsOpen: false,
    helpOpen: false,
    fullscreen: false,
  },
  settings: {
    reducedMotion: false,
    highContrast: false,
    fontSize: 'medium',
    animationSpeed: 'normal',
    autoPlay: true,
    soundEnabled: true,
    volume: 0.7,
    theme: 'auto',
  },
  story: {
    currentChapter: 1,
    currentScene: 'the-stillness',
    isPlaying: false,
    isPaused: false,
    playbackSpeed: 1,
    characters: {},
  },
  performance: {
    fps: 60,
    memoryUsage: 0,
    debugMode: false,
  },
};

// Reducer
function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_USER':
      return {
        ...state,
        user: {
          id: action.payload.id,
          isInitialized: true,
        },
      };
      
    case 'SET_PROGRESSION':
      return {
        ...state,
        progression: action.payload,
        story: {
          ...state.story,
          currentChapter: action.payload.currentChapter,
          currentScene: action.payload.currentScene,
        },
      };
      
    case 'SET_LOADING':
      return {
        ...state,
        ui: {
          ...state.ui,
          isLoading: action.payload,
        },
      };
      
    case 'SET_ROUTE':
      return {
        ...state,
        ui: {
          ...state.ui,
          currentRoute: action.payload,
        },
      };
      
    case 'TOGGLE_SIDEBAR':
      return {
        ...state,
        ui: {
          ...state.ui,
          sidebarOpen: !state.ui.sidebarOpen,
        },
      };
      
    case 'TOGGLE_SETTINGS':
      return {
        ...state,
        ui: {
          ...state.ui,
          settingsOpen: !state.ui.settingsOpen,
        },
      };
      
    case 'TOGGLE_HELP':
      return {
        ...state,
        ui: {
          ...state.ui,
          helpOpen: !state.ui.helpOpen,
        },
      };
      
    case 'TOGGLE_FULLSCREEN':
      return {
        ...state,
        ui: {
          ...state.ui,
          fullscreen: !state.ui.fullscreen,
        },
      };
      
    case 'UPDATE_SETTINGS':
      return {
        ...state,
        settings: {
          ...state.settings,
          ...action.payload,
        },
      };
      
    case 'SET_STORY_STATE':
      return {
        ...state,
        story: {
          ...state.story,
          ...action.payload,
        },
      };
      
    case 'SET_PERFORMANCE':
      return {
        ...state,
        performance: {
          ...state.performance,
          ...action.payload,
        },
      };
      
    case 'RESET_STATE':
      return initialState;
      
    default:
      return state;
  }
}

// Context
interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  
  // Convenience methods
  initializeUser: (userId: string) => Promise<void>;
  updateSettings: (settings: Partial<AppState['settings']>) => void;
  navigateTo: (route: string) => void;
  toggleSidebar: () => void;
  toggleSettings: () => void;
  toggleHelp: () => void;
  toggleFullscreen: () => void;
  playStory: () => void;
  pauseStory: () => void;
  setPlaybackSpeed: (speed: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Hook to use the app context
export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

// Provider component
interface AppProviderProps {
  children: ReactNode;
}

export function AppProvider({ children }: AppProviderProps) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load settings from localStorage on mount
  useEffect(() => {
    const loadSettings = async () => {
      try {
        // Load saved settings
        const savedSettings = localStorage.getItem('ifmytexthavealife-settings');
        if (savedSettings) {
          const settings = JSON.parse(savedSettings);
          dispatch({ type: 'UPDATE_SETTINGS', payload: settings });
        }

        // Detect user preferences
        const preferredReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const preferredColorScheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        
        if (preferredReducedMotion || !savedSettings) {
          dispatch({ 
            type: 'UPDATE_SETTINGS', 
            payload: { 
              reducedMotion: preferredReducedMotion,
              theme: !savedSettings ? 'auto' : state.settings.theme,
            } 
          });
        }

        // Initialize user with a default ID (in a real app, this would come from auth)
        const userId = localStorage.getItem('ifmytexthavealife-userid') || `user-${Date.now()}`;
        localStorage.setItem('ifmytexthavealife-userid', userId);
        
        await initializeUser(userId);
        
      } catch (error) {
        console.error('Failed to load app settings:', error);
      } finally {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    };

    loadSettings();
  }, []);

  // Save settings to localStorage when they change
  useEffect(() => {
    if (state.user.isInitialized) {
      localStorage.setItem('ifmytexthavealife-settings', JSON.stringify(state.settings));
    }
  }, [state.settings, state.user.isInitialized]);

  // Apply settings to the document
  useEffect(() => {
    const { reducedMotion, highContrast, fontSize, theme } = state.settings;
    
    // Set CSS custom properties
    document.documentElement.style.setProperty('--reduced-motion', reducedMotion ? '1' : '0');
    document.documentElement.style.setProperty('--high-contrast', highContrast ? '1' : '0');
    document.documentElement.style.setProperty('--font-size-scale', 
      fontSize === 'small' ? '0.875' : fontSize === 'large' ? '1.125' : '1'
    );

    // Set theme class
    document.documentElement.className = `theme-${theme === 'auto' ? 
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : theme}`;

    // Update GSAP settings
    if (reducedMotion) {
      animationManager.setGlobalScale(0);
    } else {
      const speedMultiplier = state.settings.animationSpeed === 'slow' ? 0.5 : 
                             state.settings.animationSpeed === 'fast' ? 1.5 : 1;
      animationManager.setGlobalScale(speedMultiplier);
    }
  }, [state.settings]);

  // Listen for progression changes
  useEffect(() => {
    const handleProgressionChange = (progression: ProgressionState) => {
      dispatch({ type: 'SET_PROGRESSION', payload: progression });
    };

    progressionManager.addProgressListener(handleProgressionChange);

    return () => {
      progressionManager.removeProgressListener(handleProgressionChange);
    };
  }, []);

  // Performance monitoring
  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();

    const measureFPS = () => {
      frameCount++;
      const currentTime = performance.now();
      
      if (currentTime >= lastTime + 1000) {
        const fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
        dispatch({ type: 'SET_PERFORMANCE', payload: { fps } });
        frameCount = 0;
        lastTime = currentTime;
      }
      
      requestAnimationFrame(measureFPS);
    };

    if (state.performance.debugMode) {
      requestAnimationFrame(measureFPS);
    }
  }, [state.performance.debugMode]);

  // Context methods
  const initializeUser = async (userId: string) => {
    try {
      dispatch({ type: 'SET_USER', payload: { id: userId } });
      const progression = await progressionManager.initializeUser(userId);
      dispatch({ type: 'SET_PROGRESSION', payload: progression });
      console.log('✅ User initialized successfully');
    } catch (error) {
      console.error('❌ Failed to initialize user:', error);
    }
  };

  const updateSettings = (settings: Partial<AppState['settings']>) => {
    dispatch({ type: 'UPDATE_SETTINGS', payload: settings });
  };

  const navigateTo = (route: string) => {
    dispatch({ type: 'SET_ROUTE', payload: route });
  };

  const toggleSidebar = () => {
    dispatch({ type: 'TOGGLE_SIDEBAR' });
  };

  const toggleSettings = () => {
    dispatch({ type: 'TOGGLE_SETTINGS' });
  };

  const toggleHelp = () => {
    dispatch({ type: 'TOGGLE_HELP' });
  };

  const toggleFullscreen = () => {
    dispatch({ type: 'TOGGLE_FULLSCREEN' });
    
    if (!state.ui.fullscreen) {
      document.documentElement.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  };

  const playStory = () => {
    dispatch({ type: 'SET_STORY_STATE', payload: { isPlaying: true, isPaused: false } });
  };

  const pauseStory = () => {
    dispatch({ type: 'SET_STORY_STATE', payload: { isPlaying: false, isPaused: true } });
  };

  const setPlaybackSpeed = (speed: number) => {
    dispatch({ type: 'SET_STORY_STATE', payload: { playbackSpeed: speed } });
  };

  const contextValue: AppContextType = {
    state,
    dispatch,
    initializeUser,
    updateSettings,
    navigateTo,
    toggleSidebar,
    toggleSettings,
    toggleHelp,
    toggleFullscreen,
    playStory,
    pauseStory,
    setPlaybackSpeed,
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
}

export default AppProvider;