'use client';

import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import type { ProgressionState } from '@/lib/progression/ProgressionManager';

interface ProgressSummaryProps {
  progression: ProgressionState;
  onContinueStory: () => void;
}

export function ProgressSummary({
  progression,
  onContinueStory,
}: ProgressSummaryProps) {
  const summaryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (summaryRef.current) {
      gsap.fromTo(summaryRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
      );
    }
  }, []);

  const overallProgress = Math.round((progression.completedChapters.length / 6) * 100);
  const currentChapterTitle = [
    '', 'First Flutter', 'Parliament of Punctuation', 'The Multiplication',
    'The Reader Appears', 'The Delete Key Dilemma', 'The Infinite Library'
  ][progression.currentChapter] || 'Unknown Chapter';

  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) {
      return `${minutes}min`;
    }
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    return `${hours}h ${remainingMinutes}m`;
  };

  const getRecentEmotions = () => {
    return progression.emotionalResponses
      .slice(-3)
      .map(response => response.emotion);
  };

  const getEmotionEmoji = (emotion: string) => {
    const emojiMap: Record<string, string> = {
      joyful: '😊',
      excited: '🤩',
      contemplative: '🤔',
      melancholic: '😔',
      anxious: '😰',
      neutral: '😐',
    };
    return emojiMap[emotion] || '😐';
  };

  const recentEmotions = getRecentEmotions();

  return (
    <section 
      ref={summaryRef}
      className="progress-summary"
      role="region"
      aria-labelledby="progress-summary-title"
    >
      <div className="container">
        <div className="summary-card">
          <div className="summary-header">
            <div className="welcome-section">
              <h1 id="progress-summary-title" className="welcome-title">
                Welcome Back!
              </h1>
              <p className="welcome-subtitle">
                Continue your journey through the conscious text universe
              </p>
            </div>

            <button 
              className="continue-button"
              onClick={onContinueStory}
              aria-label={`Continue reading Chapter ${progression.currentChapter}: ${currentChapterTitle}`}
            >
              <span className="button-icon">📖</span>
              <span className="button-text">Continue Reading</span>
            </button>
          </div>

          <div className="summary-content">
            {/* Current Chapter */}
            <div className="current-chapter">
              <div className="chapter-visual">
                <div className="chapter-circle">
                  <span className="chapter-number">{progression.currentChapter}</span>
                  <div className="progress-ring">
                    <svg width="80" height="80" viewBox="0 0 80 80">
                      <circle
                        cx="40"
                        cy="40"
                        r="35"
                        fill="none"
                        stroke="rgba(52, 152, 219, 0.2)"
                        strokeWidth="6"
                      />
                      <circle
                        cx="40"
                        cy="40"
                        r="35"
                        fill="none"
                        stroke="#3498db"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeDasharray={`${overallProgress * 2.2} 220`}
                        transform="rotate(-90 40 40)"
                        className="progress-stroke"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="chapter-info">
                <h2 className="chapter-title">{currentChapterTitle}</h2>
                <div className="chapter-status">
                  {progression.completedChapters.includes(progression.currentChapter) 
                    ? '✓ Completed' 
                    : '📖 In Progress'
                  }
                </div>
                <div className="chapter-progress">
                  <span className="progress-text">
                    Overall Progress: {overallProgress}%
                  </span>
                </div>
              </div>
            </div>

            {/* Statistics Grid */}
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">📚</div>
                <div className="stat-content">
                  <div className="stat-value">{progression.completedChapters.length}/6</div>
                  <div className="stat-label">Chapters</div>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">⏱️</div>
                <div className="stat-content">
                  <div className="stat-value">{formatTime(progression.timeSpent)}</div>
                  <div className="stat-label">Time Spent</div>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">🎭</div>
                <div className="stat-content">
                  <div className="stat-value">{progression.totalInteractions}</div>
                  <div className="stat-label">Interactions</div>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">🔖</div>
                <div className="stat-content">
                  <div className="stat-value">{progression.bookmarks.length}</div>
                  <div className="stat-label">Bookmarks</div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="recent-activity">
              <h3 className="activity-title">Recent Emotional Journey</h3>
              <div className="activity-content">
                {recentEmotions.length > 0 ? (
                  <div className="emotion-trail">
                    {recentEmotions.map((emotion, index) => (
                      <div key={index} className="emotion-bubble">
                        <span className="emotion-emoji">
                          {getEmotionEmoji(emotion)}
                        </span>
                        <span className="emotion-name">
                          {emotion.charAt(0).toUpperCase() + emotion.slice(1)}
                        </span>
                      </div>
                    ))}
                    <div className="trail-arrow">→</div>
                  </div>
                ) : (
                  <div className="no-activity">
                    <span className="no-activity-icon">✨</span>
                    <span className="no-activity-text">
                      Start reading to build your emotional journey
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="quick-actions">
              <div className="actions-title">Quick Actions</div>
              <div className="actions-buttons">
                <button 
                  className="action-btn"
                  onClick={onContinueStory}
                  title="Continue from where you left off"
                >
                  <span className="action-icon">▶️</span>
                  <span className="action-label">Continue</span>
                </button>

                <button 
                  className="action-btn"
                  onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
                  title="Browse all chapters"
                >
                  <span className="action-icon">📋</span>
                  <span className="action-label">Browse</span>
                </button>

                <button 
                  className="action-btn"
                  onClick={() => {/* Would open bookmarks */}}
                  title="View saved bookmarks"
                  disabled={progression.bookmarks.length === 0}
                >
                  <span className="action-icon">🔖</span>
                  <span className="action-label">Bookmarks</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .progress-summary {
          padding: 20px 0 40px 0;
          background: linear-gradient(135deg, #3498db, #2980b9);
          color: white;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .summary-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 16px;
          padding: 32px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        }

        .summary-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 32px;
        }

        .welcome-section {
          flex: 1;
        }

        .welcome-title {
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 8px;
          color: white;
        }

        .welcome-subtitle {
          font-size: 1.1rem;
          opacity: 0.9;
          margin: 0;
          font-weight: 300;
        }

        .continue-button {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 16px 24px;
          background: white;
          color: #3498db;
          border: none;
          border-radius: 8px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .continue-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
        }

        .button-icon {
          font-size: 1.2rem;
        }

        .summary-content {
          display: grid;
          gap: 32px;
        }

        .current-chapter {
          display: flex;
          align-items: center;
          gap: 24px;
          padding: 24px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 12px;
        }

        .chapter-visual {
          flex-shrink: 0;
        }

        .chapter-circle {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .chapter-number {
          position: absolute;
          font-size: 1.5rem;
          font-weight: 700;
          color: white;
        }

        .progress-stroke {
          transition: stroke-dasharray 0.6s ease;
        }

        .chapter-info {
          flex: 1;
        }

        .chapter-title {
          font-size: 1.5rem;
          font-weight: 600;
          margin-bottom: 8px;
          color: white;
        }

        .chapter-status {
          font-size: 1rem;
          opacity: 0.9;
          margin-bottom: 6px;
        }

        .progress-text {
          font-size: 0.9rem;
          opacity: 0.8;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
          gap: 16px;
        }

        .stat-card {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .stat-icon {
          font-size: 1.5rem;
        }

        .stat-content {
          flex: 1;
        }

        .stat-value {
          display: block;
          font-size: 1.25rem;
          font-weight: 700;
          color: white;
        }

        .stat-label {
          display: block;
          font-size: 0.8rem;
          opacity: 0.8;
        }

        .recent-activity {
          padding: 20px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 12px;
        }

        .activity-title {
          font-size: 1.1rem;
          font-weight: 600;
          margin-bottom: 16px;
          color: white;
        }

        .emotion-trail {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .emotion-bubble {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          padding: 8px 12px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 8px;
          min-width: 60px;
        }

        .emotion-emoji {
          font-size: 1.2rem;
        }

        .emotion-name {
          font-size: 0.75rem;
          opacity: 0.9;
        }

        .trail-arrow {
          font-size: 1.2rem;
          opacity: 0.6;
        }

        .no-activity {
          text-align: center;
          padding: 20px;
          opacity: 0.7;
        }

        .no-activity-icon {
          display: block;
          font-size: 2rem;
          margin-bottom: 8px;
        }

        .no-activity-text {
          font-size: 0.9rem;
        }

        .quick-actions {
          text-align: center;
        }

        .actions-title {
          font-size: 1rem;
          font-weight: 600;
          margin-bottom: 16px;
          opacity: 0.9;
        }

        .actions-buttons {
          display: flex;
          justify-content: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .action-btn {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          padding: 12px 16px;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s ease;
          color: white;
          min-width: 70px;
        }

        .action-btn:hover:not(:disabled) {
          background: rgba(255, 255, 255, 0.2);
          transform: translateY(-2px);
        }

        .action-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .action-icon {
          font-size: 1.2rem;
        }

        .action-label {
          font-size: 0.75rem;
          font-weight: 500;
        }

        /* Dark theme adjustments */
        :global(.theme-dark) .progress-summary {
          background: linear-gradient(135deg, #2c3e50, #34495e);
        }

        /* Mobile responsive */
        @media (max-width: 768px) {
          .container {
            padding: 0 16px;
          }

          .summary-card {
            padding: 24px 20px;
          }

          .summary-header {
            flex-direction: column;
            gap: 16px;
            text-align: center;
          }

          .welcome-title {
            font-size: 1.5rem;
          }

          .welcome-subtitle {
            font-size: 1rem;
          }

          .continue-button {
            width: 100%;
            justify-content: center;
          }

          .current-chapter {
            flex-direction: column;
            text-align: center;
            gap: 16px;
          }

          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 12px;
          }

          .stat-card {
            padding: 12px;
          }

          .actions-buttons {
            gap: 8px;
          }

          .action-btn {
            min-width: 60px;
            padding: 10px 12px;
          }

          .emotion-trail {
            justify-content: center;
          }
        }

        /* Reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .continue-button {
            transition: none;
          }

          .continue-button:hover {
            transform: none;
          }

          .action-btn {
            transition: none;
          }

          .action-btn:hover {
            transform: none;
          }

          .progress-stroke {
            transition: none;
          }
        }

        /* Accessibility */
        .continue-button:focus {
          outline: 2px solid rgba(255, 255, 255, 0.8);
          outline-offset: 2px;
        }

        .action-btn:focus {
          outline: 2px solid rgba(255, 255, 255, 0.6);
          outline-offset: 2px;
        }
      `}</style>
    </section>
  );
}

export default ProgressSummary;