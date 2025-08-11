'use client';

import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import type { ProgressionState } from '@/lib/progression/ProgressionManager';

interface ProgressOverviewProps {
  progression: ProgressionState;
  onContinueStory: () => void;
  onViewChapters: () => void;
}

export function ProgressOverview({
  progression,
  onContinueStory,
  onViewChapters,
}: ProgressOverviewProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sectionRef.current) {
      gsap.fromTo(sectionRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', delay: 0.2 }
      );
    }
  }, []);

  const completionPercentage = ((progression.completedChapters.length / 6) * 100);
  const currentChapterTitle = [
    '', 'First Flutter', 'Parliament of Punctuation', 'The Multiplication',
    'The Reader Appears', 'The Delete Key Dilemma', 'The Infinite Library'
  ][progression.currentChapter] || 'Unknown Chapter';

  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) {
      return `${minutes} min`;
    }
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours}h ${remainingMinutes}m`;
  };

  return (
    <section 
      ref={sectionRef}
      className="progress-overview"
      role="region"
      aria-labelledby="progress-overview-title"
    >
      <div className="container">
        <div className="progress-card">
          <div className="card-header">
            <h2 id="progress-overview-title" className="card-title">
              Welcome Back!
            </h2>
            <p className="card-subtitle">
              Continue your journey through the world of conscious text
            </p>
          </div>

          <div className="progress-content">
            {/* Current chapter info */}
            <div className="current-chapter">
              <div className="chapter-indicator">
                <div className="chapter-number">{progression.currentChapter}</div>
                <div className="chapter-progress">
                  <div className="progress-ring">
                    <svg width="60" height="60" viewBox="0 0 60 60">
                      <circle
                        cx="30"
                        cy="30"
                        r="25"
                        fill="none"
                        stroke="rgba(52, 152, 219, 0.2)"
                        strokeWidth="4"
                      />
                      <circle
                        cx="30"
                        cy="30"
                        r="25"
                        fill="none"
                        stroke="#3498db"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeDasharray={`${completionPercentage * 1.57} 157`}
                        transform="rotate(-90 30 30)"
                        className="progress-circle"
                      />
                    </svg>
                  </div>
                </div>
              </div>
              
              <div className="chapter-info">
                <h3 className="chapter-title">{currentChapterTitle}</h3>
                <p className="chapter-status">
                  {progression.completedChapters.includes(progression.currentChapter) 
                    ? 'Completed' 
                    : 'In Progress'
                  }
                </p>
              </div>
            </div>

            {/* Progress stats */}
            <div className="progress-stats">
              <div className="stat-group">
                <div className="stat">
                  <span className="stat-value">{progression.completedChapters.length}/6</span>
                  <span className="stat-label">Chapters Complete</span>
                </div>
                <div className="stat">
                  <span className="stat-value">{formatTime(progression.timeSpent)}</span>
                  <span className="stat-label">Time Spent</span>
                </div>
                <div className="stat">
                  <span className="stat-value">{progression.totalInteractions}</span>
                  <span className="stat-label">Interactions</span>
                </div>
                <div className="stat">
                  <span className="stat-value">{progression.bookmarks.length}</span>
                  <span className="stat-label">Bookmarks</span>
                </div>
              </div>
            </div>

            {/* Recent emotional responses */}
            {progression.emotionalResponses.length > 0 && (
              <div className="recent-emotions">
                <h4 className="emotions-title">Recent Emotional Journey</h4>
                <div className="emotion-timeline">
                  {progression.emotionalResponses
                    .slice(-5)
                    .map((response, index) => (
                      <div key={index} className="emotion-item">
                        <div className={`emotion-dot ${response.emotion}`} />
                        <span className="emotion-label">
                          {response.emotion.charAt(0).toUpperCase() + response.emotion.slice(1)}
                        </span>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* Action buttons */}
            <div className="progress-actions">
              <button 
                className="action-button primary"
                onClick={onContinueStory}
              >
                <span className="button-icon">📖</span>
                <span className="button-text">Continue Reading</span>
              </button>
              
              <button 
                className="action-button secondary"
                onClick={onViewChapters}
              >
                <span className="button-icon">📚</span>
                <span className="button-text">View All Chapters</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .progress-overview {
          padding: 0 0 40px 0;
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
        }

        .container {
          max-width: 800px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .progress-card {
          background: white;
          border-radius: 16px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          overflow: hidden;
        }

        .card-header {
          background: linear-gradient(135deg, #3498db, #2980b9);
          color: white;
          padding: 32px 32px 24px 32px;
          text-align: center;
        }

        .card-title {
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 8px;
        }

        .card-subtitle {
          font-size: 1.1rem;
          opacity: 0.9;
          margin: 0;
          font-weight: 300;
        }

        .progress-content {
          padding: 32px;
        }

        .current-chapter {
          display: flex;
          align-items: center;
          gap: 24px;
          margin-bottom: 32px;
          padding: 24px;
          background: #f8f9fa;
          border-radius: 12px;
        }

        .chapter-indicator {
          position: relative;
          flex-shrink: 0;
        }

        .chapter-number {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-size: 1.5rem;
          font-weight: 700;
          color: #3498db;
        }

        .progress-ring {
          width: 60px;
          height: 60px;
        }

        .progress-circle {
          transition: stroke-dasharray 0.5s ease;
        }

        .chapter-info {
          flex: 1;
        }

        .chapter-title {
          font-size: 1.5rem;
          font-weight: 600;
          color: #2c3e50;
          margin-bottom: 4px;
        }

        .chapter-status {
          font-size: 1rem;
          color: #6c757d;
          margin: 0;
        }

        .progress-stats {
          margin-bottom: 32px;
        }

        .stat-group {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
          gap: 16px;
        }

        .stat {
          text-align: center;
          padding: 16px 12px;
          background: rgba(52, 152, 219, 0.05);
          border-radius: 8px;
        }

        .stat-value {
          display: block;
          font-size: 1.5rem;
          font-weight: 700;
          color: #2c3e50;
          margin-bottom: 4px;
        }

        .stat-label {
          display: block;
          font-size: 0.8rem;
          color: #6c757d;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .recent-emotions {
          margin-bottom: 32px;
          padding: 20px;
          background: rgba(52, 152, 219, 0.05);
          border-radius: 12px;
        }

        .emotions-title {
          font-size: 1.1rem;
          font-weight: 600;
          color: #2c3e50;
          margin-bottom: 16px;
        }

        .emotion-timeline {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }

        .emotion-item {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .emotion-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        .emotion-dot.joyful { background: #f39c12; }
        .emotion-dot.excited { background: #e67e22; }
        .emotion-dot.contemplative { background: #9b59b6; }
        .emotion-dot.melancholic { background: #7f8c8d; }
        .emotion-dot.anxious { background: #e74c3c; }
        .emotion-dot.neutral { background: #95a5a6; }

        .emotion-label {
          font-size: 0.85rem;
          color: #6c757d;
        }

        .progress-actions {
          display: flex;
          gap: 16px;
          justify-content: center;
        }

        .action-button {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 14px 24px;
          border: none;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          min-width: 160px;
          justify-content: center;
        }

        .action-button.primary {
          background: #3498db;
          color: white;
          box-shadow: 0 2px 8px rgba(52, 152, 219, 0.2);
        }

        .action-button.primary:hover {
          background: #2980b9;
          transform: translateY(-2px);
          box-shadow: 0 4px 16px rgba(52, 152, 219, 0.3);
        }

        .action-button.secondary {
          background: white;
          color: #3498db;
          border: 2px solid #3498db;
        }

        .action-button.secondary:hover {
          background: #3498db;
          color: white;
          transform: translateY(-2px);
        }

        .button-icon {
          font-size: 1.1rem;
        }

        /* Dark theme */
        :global(.theme-dark) .progress-overview {
          background: linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%);
        }

        :global(.theme-dark) .progress-card {
          background: #2a2a2a;
        }

        :global(.theme-dark) .current-chapter {
          background: #495057;
        }

        :global(.theme-dark) .chapter-title {
          color: #ededed;
        }

        :global(.theme-dark) .chapter-status {
          color: #adb5bd;
        }

        :global(.theme-dark) .stat {
          background: rgba(52, 152, 219, 0.1);
        }

        :global(.theme-dark) .stat-value {
          color: #ededed;
        }

        :global(.theme-dark) .stat-label {
          color: #adb5bd;
        }

        :global(.theme-dark) .recent-emotions {
          background: rgba(52, 152, 219, 0.1);
        }

        :global(.theme-dark) .emotions-title {
          color: #ededed;
        }

        :global(.theme-dark) .emotion-label {
          color: #adb5bd;
        }

        :global(.theme-dark) .action-button.secondary {
          background: transparent;
          color: #3498db;
        }

        /* Mobile responsive */
        @media (max-width: 768px) {
          .container {
            padding: 0 16px;
          }

          .progress-card {
            border-radius: 12px;
          }

          .card-header {
            padding: 24px 24px 20px 24px;
          }

          .card-title {
            font-size: 1.5rem;
          }

          .card-subtitle {
            font-size: 1rem;
          }

          .progress-content {
            padding: 24px 20px;
          }

          .current-chapter {
            flex-direction: column;
            text-align: center;
            gap: 16px;
          }

          .stat-group {
            grid-template-columns: repeat(2, 1fr);
            gap: 12px;
          }

          .progress-actions {
            flex-direction: column;
            align-items: stretch;
          }

          .action-button {
            width: 100%;
          }

          .emotion-timeline {
            justify-content: center;
            gap: 12px;
          }
        }

        /* Reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .progress-circle {
            transition: none;
          }

          .action-button {
            transition: none;
          }

          .action-button:hover {
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}

export default ProgressOverview;