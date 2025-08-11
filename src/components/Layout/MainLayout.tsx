'use client';

import React, { useEffect, useState } from 'react';
import { useApp } from '@/components/AppProvider';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { SettingsPanel } from './SettingsPanel';
import { HelpOverlay } from './HelpOverlay';
import { LoadingScreen } from './LoadingScreen';
import { ErrorBoundary } from './ErrorBoundary';
import { ProgressIndicator } from './ProgressIndicator';
import { Breadcrumbs } from './Breadcrumbs';
import { gsap } from 'gsap';

interface MainLayoutProps {
  children: React.ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const {
    state,
    updateSettings,
    toggleSidebar,
    toggleSettings,
    toggleHelp,
    toggleFullscreen
  } = useApp();
  
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [currentRoute, setCurrentRoute] = useState('/');

  // Handle route changes with transitions
  useEffect(() => {
    if (state.ui.currentRoute !== currentRoute && !state.settings.reducedMotion) {
      setIsTransitioning(true);
      
      // Fade out current content
      gsap.to('.main-content', {
        opacity: 0,
        duration: 0.3,
        ease: 'power2.out',
        onComplete: () => {
          setCurrentRoute(state.ui.currentRoute);
          
          // Fade in new content
          gsap.to('.main-content', {
            opacity: 1,
            duration: 0.3,
            ease: 'power2.out',
            onComplete: () => {
              setIsTransitioning(false);
            }
          });
        }
      });
    } else {
      setCurrentRoute(state.ui.currentRoute);
    }
  }, [state.ui.currentRoute, currentRoute, state.settings.reducedMotion]);

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Don't trigger shortcuts if user is typing
      if (event.target && (event.target as HTMLElement).tagName === 'INPUT') {
        return;
      }

      switch (event.key) {
        case 'Escape':
          if (state.ui.settingsOpen) {
            toggleSettings();
          } else if (state.ui.helpOpen) {
            toggleHelp();
          } else if (state.ui.sidebarOpen) {
            toggleSidebar();
          }
          break;
        
        case 'h':
        case 'H':
          if (event.ctrlKey || event.metaKey) {
            event.preventDefault();
            toggleHelp();
          }
          break;
          
        case 's':
        case 'S':
          if (event.ctrlKey || event.metaKey) {
            event.preventDefault();
            toggleSettings();
          }
          break;
          
        case 'm':
        case 'M':
          if (event.ctrlKey || event.metaKey) {
            event.preventDefault();
            toggleSidebar();
          }
          break;
          
        case 'f':
        case 'F':
          if (event.ctrlKey || event.metaKey) {
            event.preventDefault();
            toggleFullscreen();
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [state.ui, toggleSidebar, toggleSettings, toggleHelp, toggleFullscreen]);

  // Apply fullscreen styles
  useEffect(() => {
    if (state.ui.fullscreen) {
      document.body.classList.add('fullscreen-mode');
    } else {
      document.body.classList.remove('fullscreen-mode');
    }
  }, [state.ui.fullscreen]);

  // Show loading screen during initial load
  if (state.ui.isLoading) {
    return <LoadingScreen />;
  }

  return (
    <ErrorBoundary>
      <div className={`main-layout ${state.ui.fullscreen ? 'fullscreen' : ''}`}>
        {/* Progress indicator for story progression */}
        <ProgressIndicator 
          currentChapter={state.story.currentChapter}
          currentScene={state.story.currentScene}
          completedChapters={state.progression?.completedChapters || []}
          totalChapters={6}
          visible={state.ui.currentRoute.startsWith('/story') || state.ui.currentRoute.startsWith('/chapter')}
        />

        {/* Main header */}
        <Header 
          onMenuClick={toggleSidebar}
          onSettingsClick={toggleSettings}
          onHelpClick={toggleHelp}
          onFullscreenClick={toggleFullscreen}
          sidebarOpen={state.ui.sidebarOpen}
          settingsOpen={state.ui.settingsOpen}
          helpOpen={state.ui.helpOpen}
          fullscreen={state.ui.fullscreen}
        />

        {/* Sidebar navigation */}
        <Sidebar 
          isOpen={state.ui.sidebarOpen}
          onClose={toggleSidebar}
          currentChapter={state.story.currentChapter}
          completedChapters={state.progression?.completedChapters || []}
          bookmarks={state.progression?.bookmarks || []}
        />

        {/* Breadcrumbs for navigation context */}
        {state.ui.currentRoute !== '/' && (
          <Breadcrumbs 
            currentRoute={state.ui.currentRoute}
            currentChapter={state.story.currentChapter}
            currentScene={state.story.currentScene}
            className={`${state.ui.sidebarOpen ? 'sidebar-open' : ''}`}
          />
        )}

        {/* Main content area */}
        <main 
          className={`
            main-content
            ${state.ui.sidebarOpen ? 'sidebar-open' : ''}
            ${state.ui.fullscreen ? 'fullscreen' : ''}
            ${isTransitioning ? 'transitioning' : ''}
          `}
          role="main"
          aria-live="polite"
        >
          {children}
        </main>

        {/* Settings panel overlay */}
        <SettingsPanel 
          isOpen={state.ui.settingsOpen}
          onClose={toggleSettings}
          settings={state.settings}
          onUpdateSettings={updateSettings => {
            const { updateSettings: updateAppSettings } = useApp();
            updateAppSettings(updateSettings);
          }}
        />

        {/* Help overlay */}
        <HelpOverlay 
          isOpen={state.ui.helpOpen}
          onClose={toggleHelp}
          currentRoute={state.ui.currentRoute}
        />

        {/* Debug info (development only) */}
        {process.env.NODE_ENV === 'development' && state.performance.debugMode && (
          <div className="debug-info">
            <div>FPS: {state.performance.fps}</div>
            <div>Chapter: {state.story.currentChapter}</div>
            <div>Scene: {state.story.currentScene}</div>
            <div>Route: {state.ui.currentRoute}</div>
            <div>Playing: {state.story.isPlaying ? '▶️' : '⏸️'}</div>
          </div>
        )}
      </div>

      <style jsx>{`
        .main-layout {
          min-height: 100vh;
          display: grid;
          grid-template-rows: auto 1fr;
          grid-template-areas: 
            "header"
            "content";
          position: relative;
          transition: all 0.3s ease;
        }

        .main-layout.fullscreen {
          grid-template-rows: 1fr;
          grid-template-areas: "content";
        }

        .main-content {
          grid-area: content;
          position: relative;
          min-height: 0;
          transition: margin-left 0.3s ease, opacity 0.3s ease;
          padding: 0;
        }

        .main-content.sidebar-open {
          margin-left: 300px;
        }

        .main-content.fullscreen {
          margin: 0;
          padding: 0;
        }

        .main-content.transitioning {
          pointer-events: none;
        }

        .debug-info {
          position: fixed;
          top: 10px;
          right: 10px;
          background: rgba(0, 0, 0, 0.8);
          color: white;
          padding: 8px 12px;
          border-radius: 4px;
          font-family: monospace;
          font-size: 12px;
          z-index: 10000;
          pointer-events: none;
        }

        .debug-info div {
          margin: 2px 0;
        }

        /* Responsive design */
        @media (max-width: 768px) {
          .main-content.sidebar-open {
            margin-left: 0;
          }
        }

        /* High contrast mode */
        :global(.theme-dark) .main-layout {
          background: #0a0a0a;
          color: #ededed;
        }

        :global(.theme-light) .main-layout {
          background: #ffffff;
          color: #171717;
        }

        /* Reduced motion */
        :global([data-reduced-motion="true"]) .main-content {
          transition: none;
        }

        /* Fullscreen mode styles */
        :global(body.fullscreen-mode) {
          overflow: hidden;
        }

        :global(body.fullscreen-mode) .main-layout {
          height: 100vh;
        }
      `}</style>
    </ErrorBoundary>
  );
}

export default MainLayout;