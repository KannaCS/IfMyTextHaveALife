'use client';

import React, { useRef, useEffect } from 'react';
import { InteractiveText } from '@/components/AnimatedText/InteractiveText';
import { gsap } from 'gsap';

interface ChapterNavigationProps {
  currentChapter: {
    id: string;
    number: number;
    title: string;
    color: string;
    icon: string;
  };
  allChapters: Array<{
    id: string;
    number: number;
    title: string;
    color: string;
    icon: string;
    difficulty: string;
    duration: string;
  }>;
  onNavigate: (path: string) => void;
}

export function ChapterNavigation({ currentChapter, allChapters, onNavigate }: ChapterNavigationProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sectionRef.current) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.fromTo(entry.target.children,
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out' }
              );
            }
          });
        },
        { threshold: 0.1 }
      );

      observer.observe(sectionRef.current);
      return () => observer.disconnect();
    }
  }, []);

  const currentIndex = allChapters.findIndex(ch => ch.id === currentChapter.id);
  const previousChapter = currentIndex > 0 ? allChapters[currentIndex - 1] : null;
  const nextChapter = currentIndex < allChapters.length - 1 ? allChapters[currentIndex + 1] : null;

  const handleChapterClick = (chapterId: string) => {
    onNavigate(`/chapters/${chapterId}`);
  };

  const handleStartReading = () => {
    onNavigate(`/story/${currentChapter.id}`);
  };

  const handleBackToOverview = () => {
    onNavigate('/chapters');
  };

  return (
    <section 
      ref={sectionRef}
      className="chapter-navigation"
      role="navigation"
      aria-labelledby="navigation-title"
    >
      <div className="container">
        <div className="navigation-header">
          <h2 id="navigation-title" className="section-title">
            <InteractiveText
              text="Continue Your Journey"
              characters={['space-librarian', 'protagonist-i']}
              className="title-animated"
              emotionalState="encouraging"
            />
          </h2>
          <p className="section-description">
            Navigate between chapters or return to the chapter overview
          </p>
        </div>

        <div className="navigation-content">
          {/* Current Chapter Actions */}
          <div className="current-chapter-actions">
            <div className="current-chapter-card">
              <div className="chapter-icon">
                <span role="img" aria-hidden="true">{currentChapter.icon}</span>
              </div>
              <div className="chapter-info">
                <h3 className="chapter-title">
                  Chapter {currentChapter.number}: {currentChapter.title}
                </h3>
                <p className="chapter-subtitle">Ready to dive into the story?</p>
              </div>
              <div className="chapter-actions">
                <button 
                  className="action-button primary"
                  onClick={handleStartReading}
                  aria-label={`Start reading ${currentChapter.title}`}
                >
                  <span className="button-icon">📖</span>
                  <span>Start Reading</span>
                </button>
                <button 
                  className="action-button secondary"
                  onClick={handleBackToOverview}
                  aria-label="Return to chapter overview"
                >
                  <span className="button-icon">📚</span>
                  <span>Chapter Overview</span>
                </button>
              </div>
            </div>
          </div>

          {/* Adjacent Chapter Navigation */}
          <div className="adjacent-navigation">
            <div className="nav-section">
              <h3 className="nav-section-title">
                <span className="title-icon">⬅️</span>
                Previous Chapter
              </h3>
              {previousChapter ? (
                <div 
                  className="nav-chapter-card clickable"
                  onClick={() => handleChapterClick(previousChapter.id)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Go to ${previousChapter.title}`}
                >
                  <div className="nav-chapter-icon">
                    <span role="img" aria-hidden="true">{previousChapter.icon}</span>
                  </div>
                  <div className="nav-chapter-info">
                    <h4 className="nav-chapter-title">
                      Chapter {previousChapter.number}: {previousChapter.title}
                    </h4>
                    <div className="nav-chapter-meta">
                      <span className="meta-item">
                        <span className="meta-icon">📊</span>
                        {previousChapter.difficulty}
                      </span>
                      <span className="meta-item">
                        <span className="meta-icon">⏱️</span>
                        {previousChapter.duration}
                      </span>
                    </div>
                  </div>
                  <div className="nav-arrow">
                    <span aria-hidden="true">→</span>
                  </div>
                </div>
              ) : (
                <div className="nav-chapter-card disabled">
                  <div className="nav-chapter-icon">
                    <span role="img" aria-hidden="true">📚</span>
                  </div>
                  <div className="nav-chapter-info">
                    <h4 className="nav-chapter-title">You're at the beginning!</h4>
                    <p className="nav-chapter-subtitle">This is the first chapter of your journey</p>
                  </div>
                </div>
              )}
            </div>

            <div className="nav-section">
              <h3 className="nav-section-title">
                <span className="title-icon">➡️</span>
                Next Chapter
              </h3>
              {nextChapter ? (
                <div 
                  className="nav-chapter-card clickable"
                  onClick={() => handleChapterClick(nextChapter.id)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Go to ${nextChapter.title}`}
                >
                  <div className="nav-chapter-icon">
                    <span role="img" aria-hidden="true">{nextChapter.icon}</span>
                  </div>
                  <div className="nav-chapter-info">
                    <h4 className="nav-chapter-title">
                      Chapter {nextChapter.number}: {nextChapter.title}
                    </h4>
                    <div className="nav-chapter-meta">
                      <span className="meta-item">
                        <span className="meta-icon">📊</span>
                        {nextChapter.difficulty}
                      </span>
                      <span className="meta-item">
                        <span className="meta-icon">⏱️</span>
                        {nextChapter.duration}
                      </span>
                    </div>
                  </div>
                  <div className="nav-arrow">
                    <span aria-hidden="true">→</span>
                  </div>
                </div>
              ) : (
                <div className="nav-chapter-card disabled">
                  <div className="nav-chapter-icon">
                    <span role="img" aria-hidden="true">🎉</span>
                  </div>
                  <div className="nav-chapter-info">
                    <h4 className="nav-chapter-title">You've reached the end!</h4>
                    <p className="nav-chapter-subtitle">This is the final chapter of the story</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Chapter Overview Grid */}
          <div className="all-chapters-section">
            <h3 className="nav-section-title">
              <span className="title-icon">🗺️</span>
              All Chapters
            </h3>
            <div className="chapters-grid">
              {allChapters.map((chapter, index) => (
                <div
                  key={chapter.id}
                  className={`chapter-overview-card ${chapter.id === currentChapter.id ? 'current' : 'clickable'}`}
                  onClick={() => chapter.id !== currentChapter.id && handleChapterClick(chapter.id)}
                  role={chapter.id !== currentChapter.id ? "button" : undefined}
                  tabIndex={chapter.id !== currentChapter.id ? 0 : -1}
                  aria-label={chapter.id !== currentChapter.id ? `Go to ${chapter.title}` : `Current chapter: ${chapter.title}`}
                  aria-current={chapter.id === currentChapter.id ? "page" : undefined}
                >
                  <div className="overview-chapter-number">
                    <span className="chapter-icon" role="img" aria-hidden="true">
                      {chapter.icon}
                    </span>
                    <span className="chapter-num">{chapter.number}</span>
                  </div>
                  <div className="overview-chapter-info">
                    <h4 className="overview-chapter-title">{chapter.title}</h4>
                    <div className="overview-chapter-meta">
                      <span className="meta-badge">{chapter.difficulty}</span>
                      <span className="meta-badge">{chapter.duration}</span>
                    </div>
                  </div>
                  {chapter.id === currentChapter.id && (
                    <div className="current-indicator">
                      <span className="indicator-text">Current</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .chapter-navigation {
          padding: 80px 0;
          background: rgba(0, 0, 0, 0.2);
          backdrop-filter: blur(10px);
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .navigation-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .section-title {
          font-size: 2.5rem;
          font-weight: 700;
          color: white;
          margin-bottom: 16px;
        }

        :global(.title-animated) {
          color: rgba(255, 255, 255, 0.95) !important;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
        }

        .section-description {
          font-size: 1.25rem;
          color: rgba(255, 255, 255, 0.8);
          max-width: 600px;
          margin: 0 auto;
        }

        .navigation-content {
          display: flex;
          flex-direction: column;
          gap: 60px;
        }

        /* Current Chapter Actions */
        .current-chapter-card {
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(15px);
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: 20px;
          padding: 32px;
          display: flex;
          align-items: center;
          gap: 24px;
        }

        .chapter-icon {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.1));
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2.5rem;
          flex-shrink: 0;
        }

        .chapter-info {
          flex: 1;
          min-width: 0;
        }

        .chapter-title {
          font-size: 1.75rem;
          font-weight: 700;
          color: white;
          margin-bottom: 8px;
        }

        .chapter-subtitle {
          font-size: 1.125rem;
          color: rgba(255, 255, 255, 0.8);
          margin: 0;
        }

        .chapter-actions {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .action-button {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 20px;
          border: none;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
          min-width: 180px;
          justify-content: center;
        }

        .action-button.primary {
          background: rgba(255, 255, 255, 0.9);
          color: ${currentChapter.color};
          border: 2px solid transparent;
        }

        .action-button.primary:hover {
          background: white;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        }

        .action-button.secondary {
          background: transparent;
          color: white;
          border: 2px solid rgba(255, 255, 255, 0.5);
        }

        .action-button.secondary:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: rgba(255, 255, 255, 0.8);
          transform: translateY(-2px);
        }

        .button-icon {
          font-size: 1.1rem;
        }

        /* Adjacent Navigation */
        .adjacent-navigation {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 32px;
        }

        .nav-section-title {
          font-size: 1.375rem;
          font-weight: 600;
          color: white;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .title-icon {
          font-size: 1.25rem;
        }

        .nav-chapter-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(5px);
          border: 2px solid rgba(255, 255, 255, 0.2);
          border-radius: 16px;
          padding: 20px;
          display: flex;
          align-items: center;
          gap: 16px;
          transition: all 0.3s ease;
          position: relative;
        }

        .nav-chapter-card.clickable {
          cursor: pointer;
        }

        .nav-chapter-card.clickable:hover {
          background: rgba(255, 255, 255, 0.15);
          border-color: rgba(255, 255, 255, 0.4);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .nav-chapter-card.disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .nav-chapter-icon {
          width: 48px;
          height: 48px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          flex-shrink: 0;
        }

        .nav-chapter-info {
          flex: 1;
          min-width: 0;
        }

        .nav-chapter-title {
          font-size: 1.125rem;
          font-weight: 600;
          color: white;
          margin-bottom: 8px;
          line-height: 1.3;
        }

        .nav-chapter-subtitle {
          font-size: 0.9rem;
          color: rgba(255, 255, 255, 0.7);
          margin: 0;
          line-height: 1.4;
        }

        .nav-chapter-meta {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        .meta-item {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 0.8rem;
          color: rgba(255, 255, 255, 0.7);
        }

        .meta-icon {
          font-size: 0.85rem;
        }

        .nav-arrow {
          font-size: 1.25rem;
          color: rgba(255, 255, 255, 0.6);
          transition: all 0.3s ease;
        }

        .nav-chapter-card.clickable:hover .nav-arrow {
          color: white;
          transform: translateX(4px);
        }

        /* All Chapters Grid */
        .chapters-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
        }

        .chapter-overview-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(5px);
          border: 2px solid rgba(255, 255, 255, 0.2);
          border-radius: 12px;
          padding: 20px;
          display: flex;
          align-items: center;
          gap: 16px;
          transition: all 0.3s ease;
          position: relative;
        }

        .chapter-overview-card.clickable {
          cursor: pointer;
        }

        .chapter-overview-card.clickable:hover {
          background: rgba(255, 255, 255, 0.15);
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .chapter-overview-card.current {
          background: rgba(255, 255, 255, 0.2);
          border-color: ${currentChapter.color};
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
        }

        .overview-chapter-number {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          width: 60px;
          flex-shrink: 0;
        }

        .chapter-icon {
          font-size: 1.5rem;
        }

        .chapter-num {
          font-size: 0.8rem;
          font-weight: 700;
          color: rgba(255, 255, 255, 0.8);
        }

        .overview-chapter-info {
          flex: 1;
          min-width: 0;
        }

        .overview-chapter-title {
          font-size: 1rem;
          font-weight: 600;
          color: white;
          margin-bottom: 8px;
          line-height: 1.3;
        }

        .overview-chapter-meta {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .meta-badge {
          background: rgba(255, 255, 255, 0.2);
          padding: 2px 8px;
          border-radius: 12px;
          font-size: 0.7rem;
          color: rgba(255, 255, 255, 0.8);
          font-weight: 500;
        }

        .current-indicator {
          position: absolute;
          top: -8px;
          right: -8px;
          background: ${currentChapter.color};
          color: white;
          padding: 4px 8px;
          border-radius: 12px;
          font-size: 0.7rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        /* Dark theme adjustments */
        :global(.theme-dark) .chapter-navigation {
          background: rgba(0, 0, 0, 0.4);
        }

        /* Mobile responsive */
        @media (max-width: 1024px) {
          .adjacent-navigation {
            grid-template-columns: 1fr;
            gap: 24px;
          }

          .current-chapter-card {
            flex-direction: column;
            text-align: center;
            gap: 20px;
          }

          .chapter-actions {
            flex-direction: row;
            justify-content: center;
            flex-wrap: wrap;
          }
        }

        @media (max-width: 768px) {
          .chapter-navigation {
            padding: 60px 0;
          }

          .container {
            padding: 0 16px;
          }

          .section-title {
            font-size: 2rem;
          }

          .section-description {
            font-size: 1.125rem;
          }

          .navigation-content {
            gap: 40px;
          }

          .current-chapter-card {
            padding: 24px;
          }

          .chapter-icon {
            width: 64px;
            height: 64px;
            font-size: 2rem;
          }

          .chapter-title {
            font-size: 1.5rem;
          }

          .chapter-subtitle {
            font-size: 1rem;
          }

          .chapter-actions {
            flex-direction: column;
            width: 100%;
          }

          .action-button {
            width: 100%;
            max-width: 280px;
          }

          .nav-section-title {
            font-size: 1.25rem;
          }

          .chapters-grid {
            grid-template-columns: 1fr;
          }

          .nav-chapter-card {
            padding: 16px;
          }
        }

        /* Reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .nav-chapter-card,
          .chapter-overview-card,
          .action-button {
            transition: none;
          }

          .nav-chapter-card:hover,
          .chapter-overview-card:hover,
          .action-button:hover {
            transform: none;
          }

          .nav-arrow {
            transition: none;
          }

          .nav-chapter-card:hover .nav-arrow {
            transform: none;
          }
        }

        /* Focus styles */
        .nav-chapter-card:focus,
        .chapter-overview-card:focus,
        .action-button:focus {
          outline: 2px solid rgba(255, 255, 255, 0.8);
          outline-offset: 2px;
        }
      `}</style>
    </section>
  );
}

export default ChapterNavigation;