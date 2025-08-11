'use client';

import React, { useEffect, useRef } from 'react';
import { useApp } from '@/components/AppProvider';
import { progressionManager } from '@/lib/progression/ProgressionManager';
import { gsap } from 'gsap';
import type { Bookmark } from '@/types/story';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  currentChapter: number;
  completedChapters: number[];
  bookmarks: Bookmark[];
}

export function Sidebar({
  isOpen,
  onClose,
  currentChapter,
  completedChapters,
  bookmarks,
}: SidebarProps) {
  const { navigateTo, state } = useApp();
  const sidebarRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  // Handle sidebar animation
  useEffect(() => {
    if (!sidebarRef.current || !overlayRef.current) return;

    if (isOpen) {
      // Show overlay
      gsap.set(overlayRef.current, { display: 'block' });
      gsap.to(overlayRef.current, {
        opacity: 1,
        duration: state.settings.reducedMotion ? 0 : 0.3,
        ease: 'power2.out',
      });

      // Slide in sidebar
      gsap.to(sidebarRef.current, {
        x: 0,
        duration: state.settings.reducedMotion ? 0 : 0.3,
        ease: 'power2.out',
      });
    } else {
      // Slide out sidebar
      gsap.to(sidebarRef.current, {
        x: '-100%',
        duration: state.settings.reducedMotion ? 0 : 0.3,
        ease: 'power2.out',
      });

      // Hide overlay
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: state.settings.reducedMotion ? 0 : 0.3,
        ease: 'power2.out',
        onComplete: () => {
          gsap.set(overlayRef.current!, { display: 'none' });
        },
      });
    }
  }, [isOpen, state.settings.reducedMotion]);

  const handleChapterClick = async (chapterId: number) => {
    if (chapterId === currentChapter || completedChapters.includes(chapterId)) {
      navigateTo(`/chapter/${chapterId}`);
      onClose();
    }
  };

  const handleBookmarkClick = async (bookmark: Bookmark) => {
    const success = await progressionManager.loadBookmark(bookmark.id);
    if (success) {
      navigateTo(`/chapter/${bookmark.chapterId}`);
      onClose();
    }
  };

  const chapters = [
    { id: 1, title: "First Flutter", description: "The awakening of consciousness" },
    { id: 2, title: "Parliament of Punctuation", description: "Discovering others and meaning" },
    { id: 3, title: "The Multiplication", description: "Exploring identity and belonging" },
    { id: 4, title: "The Reader Appears", description: "Understanding empathy and connection" },
    { id: 5, title: "The Delete Key Dilemma", description: "Facing transformation and sacrifice" },
    { id: 6, title: "The Infinite Library", description: "Finding purpose in the cosmic library" },
  ];

  return (
    <>
      {/* Overlay */}
      <div
        ref={overlayRef}
        className="sidebar-overlay"
        onClick={onClose}
        style={{ display: 'none', opacity: 0 }}
        aria-hidden="true"
      />

      {/* Sidebar */}
      <aside
        ref={sidebarRef}
        className={`sidebar ${isOpen ? 'open' : ''}`}
        role="navigation"
        aria-label="Main navigation"
        style={{ transform: 'translateX(-100%)' }}
      >
        <div className="sidebar-header">
          <h2 className="sidebar-title">Navigation</h2>
          <button
            className="close-button"
            onClick={onClose}
            aria-label="Close navigation"
          >
            ✕
          </button>
        </div>

        <div className="sidebar-content">
          {/* Main Navigation */}
          <nav className="main-nav">
            <ul>
              <li>
                <button
                  className={`nav-item ${state.ui.currentRoute === '/' ? 'active' : ''}`}
                  onClick={() => {
                    navigateTo('/');
                    onClose();
                  }}
                >
                  <span className="nav-icon">🏠</span>
                  <span className="nav-text">Home</span>
                </button>
              </li>
              <li>
                <button
                  className={`nav-item ${state.ui.currentRoute === '/story' ? 'active' : ''}`}
                  onClick={() => {
                    navigateTo('/story');
                    onClose();
                  }}
                >
                  <span className="nav-icon">📖</span>
                  <span className="nav-text">Continue Story</span>
                </button>
              </li>
              <li>
                <button
                  className={`nav-item ${state.ui.currentRoute === '/chapters' ? 'active' : ''}`}
                  onClick={() => {
                    navigateTo('/chapters');
                    onClose();
                  }}
                >
                  <span className="nav-icon">📚</span>
                  <span className="nav-text">All Chapters</span>
                </button>
              </li>
              <li>
                <button
                  className={`nav-item ${state.ui.currentRoute === '/about' ? 'active' : ''}`}
                  onClick={() => {
                    navigateTo('/about');
                    onClose();
                  }}
                >
                  <span className="nav-icon">ℹ️</span>
                  <span className="nav-text">About</span>
                </button>
              </li>
            </ul>
          </nav>

          {/* Chapter Navigation */}
          <div className="chapter-nav">
            <h3 className="section-title">Chapters</h3>
            <ul>
              {chapters.map((chapter) => {
                const isCompleted = completedChapters.includes(chapter.id);
                const isCurrent = chapter.id === currentChapter;
                const isLocked = !isCompleted && !isCurrent && chapter.id > currentChapter;

                return (
                  <li key={chapter.id}>
                    <button
                      className={`chapter-item ${isCurrent ? 'current' : ''} ${isCompleted ? 'completed' : ''} ${isLocked ? 'locked' : ''}`}
                      onClick={() => handleChapterClick(chapter.id)}
                      disabled={isLocked}
                      title={isLocked ? 'Complete previous chapters to unlock' : ''}
                    >
                      <div className="chapter-number">
                        <span className="chapter-digit">{chapter.id}</span>
                        <div className="chapter-status">
                          {isCompleted && <span className="status-icon completed">✓</span>}
                          {isCurrent && !isCompleted && <span className="status-icon current">▶</span>}
                          {isLocked && <span className="status-icon locked">🔒</span>}
                        </div>
                      </div>
                      <div className="chapter-info">
                        <div className="chapter-title">{chapter.title}</div>
                        <div className="chapter-description">{chapter.description}</div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Bookmarks */}
          {bookmarks.length > 0 && (
            <div className="bookmarks-section">
              <h3 className="section-title">Bookmarks</h3>
              <ul>
                {bookmarks.map((bookmark) => (
                  <li key={bookmark.id}>
                    <button
                      className="bookmark-item"
                      onClick={() => handleBookmarkClick(bookmark)}
                    >
                      <span className="bookmark-icon">🔖</span>
                      <div className="bookmark-info">
                        <div className="bookmark-name">{bookmark.name}</div>
                        <div className="bookmark-location">
                          Chapter {bookmark.chapterId} • {bookmark.sceneId}
                        </div>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Progress Summary */}
          <div className="progress-summary">
            <h3 className="section-title">Progress</h3>
            <div className="progress-stats">
              <div className="stat">
                <span className="stat-label">Chapters</span>
                <span className="stat-value">{completedChapters.length}/6</span>
              </div>
              <div className="stat">
                <span className="stat-label">Current</span>
                <span className="stat-value">Chapter {currentChapter}</span>
              </div>
              {state.progression && (
                <div className="stat">
                  <span className="stat-label">Time</span>
                  <span className="stat-value">
                    {Math.floor(state.progression.timeSpent / 60)}min
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </aside>

      <style jsx>{`
        .sidebar-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 1999;
        }

        .sidebar {
          position: fixed;
          top: 0;
          left: 0;
          bottom: 0;
          width: 300px;
          background: white;
          border-right: 1px solid rgba(0, 0, 0, 0.1);
          z-index: 2000;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .sidebar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 20px;
          border-bottom: 1px solid rgba(0, 0, 0, 0.1);
          background: #f8f9fa;
        }

        .sidebar-title {
          font-size: 18px;
          font-weight: 600;
          color: #2c3e50;
          margin: 0;
        }

        .close-button {
          width: 32px;
          height: 32px;
          border: none;
          background: transparent;
          border-radius: 6px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #6c757d;
          font-size: 16px;
          transition: all 0.2s ease;
        }

        .close-button:hover {
          background: rgba(0, 0, 0, 0.05);
          color: #2c3e50;
        }

        .sidebar-content {
          flex: 1;
          overflow-y: auto;
          padding: 20px 0;
        }

        .main-nav ul,
        .chapter-nav ul,
        .bookmarks-section ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .section-title {
          font-size: 14px;
          font-weight: 600;
          color: #6c757d;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin: 0 20px 12px 20px;
        }

        .nav-item,
        .chapter-item,
        .bookmark-item {
          width: 100%;
          border: none;
          background: transparent;
          text-align: left;
          padding: 12px 20px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 12px;
          transition: all 0.2s ease;
          color: #2c3e50;
        }

        .nav-item:hover,
        .chapter-item:hover:not(:disabled),
        .bookmark-item:hover {
          background: rgba(44, 62, 80, 0.05);
        }

        .nav-item.active {
          background: rgba(44, 62, 80, 0.1);
          color: #2c3e50;
          font-weight: 600;
        }

        .nav-icon {
          font-size: 18px;
          width: 20px;
          text-align: center;
        }

        .nav-text {
          flex: 1;
        }

        .chapter-item {
          padding: 16px 20px;
        }

        .chapter-item.current {
          background: rgba(44, 62, 80, 0.08);
          border-right: 3px solid #2c3e50;
        }

        .chapter-item.completed {
          color: #27ae60;
        }

        .chapter-item.locked {
          color: #95a5a6;
          cursor: not-allowed;
        }

        .chapter-number {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: rgba(44, 62, 80, 0.1);
          font-weight: 600;
          flex-shrink: 0;
        }

        .chapter-item.completed .chapter-number {
          background: #27ae60;
          color: white;
        }

        .chapter-item.current .chapter-number {
          background: #2c3e50;
          color: white;
        }

        .chapter-item.locked .chapter-number {
          background: #e9ecef;
          color: #95a5a6;
        }

        .chapter-digit {
          font-size: 14px;
        }

        .status-icon {
          position: absolute;
          bottom: -2px;
          right: -2px;
          font-size: 12px;
          width: 16px;
          height: 16px;
          background: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .status-icon.completed {
          color: #27ae60;
        }

        .status-icon.current {
          color: #2c3e50;
        }

        .status-icon.locked {
          color: #95a5a6;
          font-size: 10px;
        }

        .chapter-info {
          flex: 1;
        }

        .chapter-title {
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 4px;
        }

        .chapter-description {
          font-size: 12px;
          opacity: 0.7;
          line-height: 1.3;
        }

        .bookmarks-section {
          margin-top: 24px;
          border-top: 1px solid rgba(0, 0, 0, 0.1);
          padding-top: 20px;
        }

        .bookmark-item {
          padding: 12px 20px;
        }

        .bookmark-icon {
          font-size: 16px;
        }

        .bookmark-info {
          flex: 1;
        }

        .bookmark-name {
          font-size: 14px;
          font-weight: 500;
          margin-bottom: 2px;
        }

        .bookmark-location {
          font-size: 12px;
          opacity: 0.7;
        }

        .progress-summary {
          margin-top: 24px;
          border-top: 1px solid rgba(0, 0, 0, 0.1);
          padding-top: 20px;
        }

        .progress-stats {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding: 0 20px;
        }

        .stat {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .stat-label {
          font-size: 12px;
          color: #6c757d;
        }

        .stat-value {
          font-size: 12px;
          font-weight: 600;
          color: #2c3e50;
        }

        /* Dark theme */
        :global(.theme-dark) .sidebar {
          background: #1a1a1a;
          border-right-color: rgba(255, 255, 255, 0.1);
        }

        :global(.theme-dark) .sidebar-header {
          background: #2a2a2a;
          border-bottom-color: rgba(255, 255, 255, 0.1);
        }

        :global(.theme-dark) .sidebar-title {
          color: #ededed;
        }

        :global(.theme-dark) .close-button {
          color: #adb5bd;
        }

        :global(.theme-dark) .close-button:hover {
          background: rgba(255, 255, 255, 0.05);
          color: #ededed;
        }

        :global(.theme-dark) .section-title {
          color: #adb5bd;
        }

        :global(.theme-dark) .nav-item,
        :global(.theme-dark) .chapter-item,
        :global(.theme-dark) .bookmark-item {
          color: #ededed;
        }

        :global(.theme-dark) .nav-item:hover,
        :global(.theme-dark) .chapter-item:hover:not(:disabled),
        :global(.theme-dark) .bookmark-item:hover {
          background: rgba(255, 255, 255, 0.05);
        }

        :global(.theme-dark) .nav-item.active {
          background: rgba(255, 255, 255, 0.1);
        }

        :global(.theme-dark) .chapter-item.current {
          background: rgba(255, 255, 255, 0.08);
          border-right-color: #ededed;
        }

        :global(.theme-dark) .chapter-number {
          background: rgba(255, 255, 255, 0.1);
        }

        :global(.theme-dark) .chapter-item.current .chapter-number {
          background: #ededed;
          color: #1a1a1a;
        }

        :global(.theme-dark) .bookmarks-section,
        :global(.theme-dark) .progress-summary {
          border-top-color: rgba(255, 255, 255, 0.1);
        }

        :global(.theme-dark) .stat-value {
          color: #ededed;
        }

        /* Mobile responsive */
        @media (max-width: 768px) {
          .sidebar {
            width: 280px;
          }
        }

        /* Reduced motion */
        :global([data-reduced-motion="true"]) .nav-item,
        :global([data-reduced-motion="true"]) .chapter-item,
        :global([data-reduced-motion="true"]) .bookmark-item,
        :global([data-reduced-motion="true"]) .close-button {
          transition: none;
        }
      `}</style>
    </>
  );
}

export default Sidebar;