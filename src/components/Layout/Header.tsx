'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '@/components/AppProvider';
import { InteractiveText } from '@/components/AnimatedText/InteractiveText';

interface HeaderProps {
  onMenuClick: () => void;
  onSettingsClick: () => void;
  onHelpClick: () => void;
  onFullscreenClick: () => void;
  sidebarOpen: boolean;
  settingsOpen: boolean;
  helpOpen: boolean;
  fullscreen: boolean;
}

export function Header({
  onMenuClick,
  onSettingsClick,
  onHelpClick,
  onFullscreenClick,
  sidebarOpen,
  settingsOpen,
  helpOpen,
  fullscreen,
}: HeaderProps) {
  const { state, navigateTo } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll for header styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Don't show header in fullscreen mode
  if (fullscreen) {
    return null;
  }

  return (
    <header 
      className={`app-header ${isScrolled ? 'scrolled' : ''}`}
      role="banner"
    >
      <div className="header-container">
        {/* Left section - Menu and Logo */}
        <div className="header-left">
          <button
            className={`menu-button ${sidebarOpen ? 'active' : ''}`}
            onClick={onMenuClick}
            aria-label={sidebarOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={sidebarOpen}
          >
            <div className="hamburger-icon">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </button>

          <div className="logo-container">
            <button
              className="logo-button"
              onClick={() => navigateTo('/')}
              aria-label="Go to homepage"
            >
              <InteractiveText
                text="I"
                characters={['protagonist-i']}
                className="logo-text"
                emotionalState="neutral"
                reducedMotion={state.settings.reducedMotion}
              />
              <span className="logo-title">
                If My Text Have A Life
              </span>
            </button>
          </div>
        </div>

        {/* Center section - Current chapter/scene info */}
        <div className="header-center">
          {state.progression && state.ui.currentRoute.includes('/chapter') && (
            <div className="chapter-info">
              <div className="chapter-number">
                Chapter {state.story.currentChapter}
              </div>
              <div className="scene-name">
                {state.story.currentScene.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </div>
            </div>
          )}
        </div>

        {/* Right section - Controls */}
        <div className="header-right">
          {/* Story controls (when in story mode) */}
          {state.ui.currentRoute.includes('/story') && (
            <div className="story-controls">
              <button
                className={`control-button play-pause ${state.story.isPlaying ? 'playing' : 'paused'}`}
                onClick={() => {
                  if (state.story.isPlaying) {
                    // This would connect to the story playback system
                  } else {
                    // This would connect to the story playback system
                  }
                }}
                aria-label={state.story.isPlaying ? 'Pause story' : 'Play story'}
              >
                {state.story.isPlaying ? '⏸️' : '▶️'}
              </button>
              
              <div className="playback-speed">
                <select
                  value={state.story.playbackSpeed}
                  onChange={(e) => {
                    // This would connect to playback speed control
                  }}
                  aria-label="Playback speed"
                  className="speed-select"
                >
                  <option value={0.5}>0.5x</option>
                  <option value={0.75}>0.75x</option>
                  <option value={1}>1x</option>
                  <option value={1.25}>1.25x</option>
                  <option value={1.5}>1.5x</option>
                  <option value={2}>2x</option>
                </select>
              </div>
            </div>
          )}

          {/* Main action buttons */}
          <div className="action-buttons">
            <button
              className={`action-button help-button ${helpOpen ? 'active' : ''}`}
              onClick={onHelpClick}
              aria-label="Toggle help"
              title="Help (Ctrl+H)"
            >
              <span className="button-icon">❓</span>
            </button>

            <button
              className={`action-button settings-button ${settingsOpen ? 'active' : ''}`}
              onClick={onSettingsClick}
              aria-label="Toggle settings"
              title="Settings (Ctrl+S)"
            >
              <span className="button-icon">⚙️</span>
            </button>

            <button
              className="action-button fullscreen-button"
              onClick={onFullscreenClick}
              aria-label="Toggle fullscreen"
              title="Fullscreen (Ctrl+F)"
            >
              <span className="button-icon">⛶</span>
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .app-header {
          position: sticky;
          top: 0;
          z-index: 1000;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
          height: 64px;
        }

        .app-header.scrolled {
          background: rgba(255, 255, 255, 0.98);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .header-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 100%;
          padding: 0 16px;
          max-width: 1200px;
          margin: 0 auto;
        }

        .header-left {
          display: flex;
          align-items: center;
          gap: 16px;
          flex: 1;
        }

        .menu-button {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border: none;
          background: transparent;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .menu-button:hover {
          background: rgba(0, 0, 0, 0.05);
        }

        .menu-button.active {
          background: rgba(44, 62, 80, 0.1);
        }

        .hamburger-icon {
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .hamburger-icon span {
          width: 18px;
          height: 2px;
          background: #2c3e50;
          transition: all 0.3s ease;
          transform-origin: center;
        }

        .menu-button.active .hamburger-icon span:nth-child(1) {
          transform: rotate(45deg) translate(5px, 5px);
        }

        .menu-button.active .hamburger-icon span:nth-child(2) {
          opacity: 0;
        }

        .menu-button.active .hamburger-icon span:nth-child(3) {
          transform: rotate(-45deg) translate(5px, -5px);
        }

        .logo-container {
          flex: 1;
        }

        .logo-button {
          display: flex;
          align-items: center;
          gap: 12px;
          border: none;
          background: transparent;
          cursor: pointer;
          padding: 8px;
          border-radius: 6px;
          transition: all 0.2s ease;
        }

        .logo-button:hover {
          background: rgba(0, 0, 0, 0.05);
        }

        :global(.logo-text) {
          font-size: 24px;
          font-weight: 700;
          color: #2c3e50;
          font-family: 'Times New Roman', serif;
        }

        .logo-title {
          font-size: 16px;
          font-weight: 600;
          color: #2c3e50;
          font-family: var(--font-geist-sans);
        }

        .header-center {
          flex: 1;
          display: flex;
          justify-content: center;
        }

        .chapter-info {
          text-align: center;
          color: #2c3e50;
        }

        .chapter-number {
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 2px;
        }

        .scene-name {
          font-size: 12px;
          opacity: 0.7;
        }

        .header-right {
          display: flex;
          align-items: center;
          gap: 12px;
          flex: 1;
          justify-content: flex-end;
        }

        .story-controls {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 4px 8px;
          background: rgba(44, 62, 80, 0.05);
          border-radius: 8px;
        }

        .control-button {
          width: 32px;
          height: 32px;
          border: none;
          background: transparent;
          border-radius: 4px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
        }

        .control-button:hover {
          background: rgba(44, 62, 80, 0.1);
        }

        .control-button.playing {
          color: #e74c3c;
        }

        .speed-select {
          border: none;
          background: transparent;
          font-size: 12px;
          color: #2c3e50;
          cursor: pointer;
        }

        .action-buttons {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .action-button {
          width: 40px;
          height: 40px;
          border: none;
          background: transparent;
          border-radius: 6px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
          color: #2c3e50;
        }

        .action-button:hover {
          background: rgba(44, 62, 80, 0.05);
        }

        .action-button.active {
          background: rgba(44, 62, 80, 0.1);
          color: #2c3e50;
        }

        .button-icon {
          font-size: 16px;
        }

        /* Dark theme */
        :global(.theme-dark) .app-header {
          background: rgba(10, 10, 10, 0.95);
          border-bottom-color: rgba(255, 255, 255, 0.1);
        }

        :global(.theme-dark) .app-header.scrolled {
          background: rgba(10, 10, 10, 0.98);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
        }

        :global(.theme-dark) .hamburger-icon span {
          background: #ededed;
        }

        :global(.theme-dark) .logo-text {
          color: #ededed;
        }

        :global(.theme-dark) .logo-title {
          color: #ededed;
        }

        :global(.theme-dark) .chapter-info {
          color: #ededed;
        }

        :global(.theme-dark) .action-button {
          color: #ededed;
        }

        :global(.theme-dark) .menu-button:hover,
        :global(.theme-dark) .logo-button:hover,
        :global(.theme-dark) .action-button:hover {
          background: rgba(255, 255, 255, 0.05);
        }

        :global(.theme-dark) .menu-button.active,
        :global(.theme-dark) .action-button.active {
          background: rgba(255, 255, 255, 0.1);
        }

        /* Mobile responsive */
        @media (max-width: 768px) {
          .header-container {
            padding: 0 12px;
          }

          .logo-title {
            display: none;
          }

          .chapter-info {
            display: none;
          }

          .story-controls {
            gap: 4px;
          }

          .action-buttons {
            gap: 4px;
          }

          .action-button {
            width: 36px;
            height: 36px;
          }
        }

        /* Reduced motion */
        :global([data-reduced-motion="true"]) .app-header,
        :global([data-reduced-motion="true"]) .menu-button,
        :global([data-reduced-motion="true"]) .logo-button,
        :global([data-reduced-motion="true"]) .action-button,
        :global([data-reduced-motion="true"]) .hamburger-icon span {
          transition: none;
        }
      `}</style>
    </header>
  );
}

export default Header;