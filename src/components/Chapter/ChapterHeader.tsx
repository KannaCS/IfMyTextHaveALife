'use client';

import React, { useRef, useEffect } from 'react';
import { InteractiveText } from '@/components/AnimatedText/InteractiveText';
import { useApp } from '@/components/AppProvider';
import { gsap } from 'gsap';

interface ChapterHeaderProps {
  chapter: {
    id: string;
    number: number;
    title: string;
    subtitle: string;
    description: string;
    duration: string;
    difficulty: string;
    color: string;
    icon: string;
  };
  progress?: {
    completed: boolean;
    currentScene: number;
    totalScenes: number;
    timeSpent: number;
  };
  isUnlocked: boolean;
}

export function ChapterHeader({ chapter, progress, isUnlocked }: ChapterHeaderProps) {
  const { navigateTo, userPreferences } = useApp();
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (headerRef.current) {
      const tl = gsap.timeline();
      
      tl.fromTo(headerRef.current.querySelector('.chapter-number'), 
        { scale: 0, rotation: -180 },
        { scale: 1, rotation: 0, duration: 0.8, ease: 'back.out(1.7)' }
      )
      .fromTo(headerRef.current.querySelector('.chapter-title'),
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6 }, '-=0.4'
      )
      .fromTo(headerRef.current.querySelector('.chapter-subtitle'),
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6 }, '-=0.3'
      )
      .fromTo(headerRef.current.querySelector('.chapter-description'),
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6 }, '-=0.2'
      )
      .fromTo(headerRef.current.querySelectorAll('.chapter-meta > *'),
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.4, stagger: 0.1 }, '-=0.3'
      );
    }
  }, []);

  const getProgressPercentage = () => {
    if (!progress) return 0;
    return (progress.currentScene / progress.totalScenes) * 100;
  };

  const formatDuration = (minutes: number) => {
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const handleStartReading = () => {
    if (isUnlocked) {
      navigateTo(`/story/${chapter.id}`);
    }
  };

  const handleContinueReading = () => {
    if (isUnlocked && progress) {
      navigateTo(`/story/${chapter.id}/scene/${progress.currentScene}`);
    }
  };

  return (
    <header 
      ref={headerRef}
      className="chapter-header"
      role="banner"
      aria-labelledby="chapter-title"
    >
      <div className="container">
        <div className="header-content">
          <div className="chapter-badge">
            <span className="chapter-number" role="img" aria-label={`Chapter ${chapter.number}`}>
              {chapter.icon}
            </span>
            <div className="badge-text">
              <span className="badge-label">Chapter</span>
              <span className="badge-number">{chapter.number}</span>
            </div>
          </div>

          <div className="chapter-info">
            <h1 id="chapter-title" className="chapter-title">
              <InteractiveText
                text={chapter.title}
                characters={['protagonist-i', 'serif-elder']}
                className="title-animated"
                emotionalState="determined"
                autoPlay={true}
              />
            </h1>
            
            <p className="chapter-subtitle">{chapter.subtitle}</p>
            
            <p className="chapter-description">{chapter.description}</p>

            <div className="chapter-meta">
              <div className="meta-item">
                <span className="meta-icon" role="img" aria-hidden="true">⏱️</span>
                <span className="meta-text">
                  <span className="meta-label">Duration:</span>
                  <span className="meta-value">{chapter.duration}</span>
                </span>
              </div>
              
              <div className="meta-item">
                <span className="meta-icon" role="img" aria-hidden="true">📊</span>
                <span className="meta-text">
                  <span className="meta-label">Difficulty:</span>
                  <span className="meta-value">{chapter.difficulty}</span>
                </span>
              </div>

              {progress && (
                <div className="meta-item">
                  <span className="meta-icon" role="img" aria-hidden="true">📖</span>
                  <span className="meta-text">
                    <span className="meta-label">Progress:</span>
                    <span className="meta-value">{Math.round(getProgressPercentage())}%</span>
                  </span>
                </div>
              )}

              {progress && progress.timeSpent > 0 && (
                <div className="meta-item">
                  <span className="meta-icon" role="img" aria-hidden="true">⌚</span>
                  <span className="meta-text">
                    <span className="meta-label">Time spent:</span>
                    <span className="meta-value">{formatDuration(progress.timeSpent)}</span>
                  </span>
                </div>
              )}
            </div>

            {progress && (
              <div className="progress-bar" role="progressbar" 
                   aria-valuenow={getProgressPercentage()} 
                   aria-valuemin={0} 
                   aria-valuemax={100}
                   aria-label={`Chapter progress: ${Math.round(getProgressPercentage())}%`}>
                <div 
                  className="progress-fill"
                  style={{ width: `${getProgressPercentage()}%` }}
                />
              </div>
            )}
          </div>

          <div className="chapter-actions">
            {!isUnlocked ? (
              <div className="locked-notice">
                <span className="lock-icon" role="img" aria-hidden="true">🔒</span>
                <span className="lock-text">Complete previous chapters to unlock</span>
              </div>
            ) : progress?.completed ? (
              <div className="action-buttons">
                <button 
                  className="action-button secondary"
                  onClick={handleStartReading}
                  aria-label={`Re-read ${chapter.title}`}
                >
                  <span className="button-icon">🔄</span>
                  <span>Re-read</span>
                </button>
                <span className="completed-badge">
                  <span className="badge-icon">✅</span>
                  <span>Completed</span>
                </span>
              </div>
            ) : progress && progress.currentScene > 0 ? (
              <div className="action-buttons">
                <button 
                  className="action-button secondary"
                  onClick={handleStartReading}
                  aria-label={`Start ${chapter.title} from beginning`}
                >
                  <span className="button-icon">⏮️</span>
                  <span>Start Over</span>
                </button>
                <button 
                  className="action-button primary"
                  onClick={handleContinueReading}
                  aria-label={`Continue reading ${chapter.title}`}
                >
                  <span className="button-icon">▶️</span>
                  <span>Continue</span>
                </button>
              </div>
            ) : (
              <button 
                className="action-button primary large"
                onClick={handleStartReading}
                aria-label={`Start reading ${chapter.title}`}
              >
                <span className="button-icon">📖</span>
                <span>Start Reading</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .chapter-header {
          padding: 80px 0 60px;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.2);
          position: relative;
          overflow: hidden;
        }

        .chapter-header::before {
          content: '';
          position: absolute;
          top: -50%;
          right: -50%;
          width: 100%;
          height: 200%;
          background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
          animation: float 20s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          33% { transform: translate(30px, -30px) rotate(120deg); }
          66% { transform: translate(-20px, 20px) rotate(240deg); }
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
          position: relative;
          z-index: 2;
        }

        .header-content {
          display: grid;
          grid-template-columns: auto 1fr auto;
          gap: 40px;
          align-items: start;
        }

        .chapter-badge {
          display: flex;
          align-items: center;
          gap: 16px;
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          border-radius: 16px;
          padding: 16px 20px;
          border: 1px solid rgba(255, 255, 255, 0.3);
        }

        .chapter-number {
          font-size: 3rem;
          line-height: 1;
        }

        .badge-text {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .badge-label {
          font-size: 0.75rem;
          text-transform: uppercase;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.8);
          letter-spacing: 0.5px;
        }

        .badge-number {
          font-size: 1.5rem;
          font-weight: 700;
          color: white;
        }

        .chapter-info {
          flex: 1;
          min-width: 0;
        }

        .chapter-title {
          font-size: clamp(2rem, 4vw, 3.5rem);
          font-weight: 700;
          color: white;
          margin-bottom: 16px;
          line-height: 1.2;
        }

        :global(.title-animated) {
          color: rgba(255, 255, 255, 0.95) !important;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
        }

        .chapter-subtitle {
          font-size: 1.5rem;
          color: rgba(255, 255, 255, 0.9);
          font-weight: 300;
          margin-bottom: 20px;
          font-style: italic;
        }

        .chapter-description {
          font-size: 1.125rem;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.85);
          margin-bottom: 32px;
          max-width: 600px;
        }

        .chapter-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 24px;
          margin-bottom: 24px;
        }

        .meta-item {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(5px);
          border-radius: 8px;
          padding: 8px 12px;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .meta-icon {
          font-size: 1.1rem;
          opacity: 0.9;
        }

        .meta-text {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .meta-label {
          font-size: 0.7rem;
          text-transform: uppercase;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.7);
          letter-spacing: 0.3px;
        }

        .meta-value {
          font-size: 0.9rem;
          font-weight: 600;
          color: white;
        }

        .progress-bar {
          width: 100%;
          height: 6px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 3px;
          overflow: hidden;
          margin-bottom: 16px;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.6));
          border-radius: 3px;
          transition: width 0.3s ease;
        }

        .chapter-actions {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }

        .locked-notice {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          padding: 16px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          text-align: center;
        }

        .lock-icon {
          font-size: 2rem;
          opacity: 0.7;
        }

        .lock-text {
          font-size: 0.9rem;
          color: rgba(255, 255, 255, 0.8);
          font-weight: 500;
        }

        .action-buttons {
          display: flex;
          flex-direction: column;
          gap: 12px;
          align-items: center;
        }

        .action-button {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 24px;
          border: none;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
          min-width: 160px;
          justify-content: center;
        }

        .action-button.large {
          padding: 16px 32px;
          font-size: 1.125rem;
          min-width: 200px;
        }

        .action-button.primary {
          background: rgba(255, 255, 255, 0.9);
          color: ${chapter.color};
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
          font-size: 1.2rem;
        }

        .completed-badge {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 16px;
          background: rgba(76, 175, 80, 0.2);
          color: rgba(255, 255, 255, 0.9);
          border-radius: 20px;
          font-size: 0.9rem;
          font-weight: 500;
          border: 1px solid rgba(76, 175, 80, 0.3);
        }

        .badge-icon {
          font-size: 1rem;
        }

        /* Dark theme adjustments */
        :global(.theme-dark) .chapter-header {
          background: rgba(0, 0, 0, 0.3);
        }

        /* Mobile responsive */
        @media (max-width: 1024px) {
          .header-content {
            grid-template-columns: 1fr;
            gap: 32px;
            text-align: center;
          }

          .chapter-badge {
            justify-self: center;
          }

          .chapter-description {
            margin-left: auto;
            margin-right: auto;
          }
        }

        @media (max-width: 768px) {
          .chapter-header {
            padding: 60px 0 40px;
          }

          .container {
            padding: 0 16px;
          }

          .chapter-badge {
            flex-direction: column;
            text-align: center;
            gap: 8px;
          }

          .chapter-number {
            font-size: 2.5rem;
          }

          .chapter-title {
            font-size: clamp(1.5rem, 6vw, 2.5rem);
          }

          .chapter-subtitle {
            font-size: 1.25rem;
          }

          .chapter-meta {
            justify-content: center;
            gap: 16px;
          }

          .action-buttons {
            width: 100%;
          }

          .action-button {
            width: 100%;
            max-width: 280px;
          }
        }

        /* Reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .chapter-header::before {
            animation: none;
          }

          .action-button:hover {
            transform: none;
          }
        }

        /* Focus styles */
        .action-button:focus {
          outline: 2px solid rgba(255, 255, 255, 0.8);
          outline-offset: 2px;
        }
      `}</style>
    </header>
  );
}

export default ChapterHeader;