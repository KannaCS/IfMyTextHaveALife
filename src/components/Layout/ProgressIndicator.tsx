'use client';

import React, { useEffect, useState } from 'react';
import { gsap } from 'gsap';

interface ProgressIndicatorProps {
  currentChapter: number;
  currentScene: string;
  completedChapters: number[];
  totalChapters: number;
  visible: boolean;
  className?: string;
}

export function ProgressIndicator({
  currentChapter,
  currentScene,
  completedChapters,
  totalChapters,
  visible,
  className = '',
}: ProgressIndicatorProps) {
  const [isVisible, setIsVisible] = useState(visible);
  const [progress, setProgress] = useState(0);

  // Calculate overall progress
  useEffect(() => {
    const completedProgress = completedChapters.length / totalChapters;
    const currentChapterProgress = completedChapters.includes(currentChapter) ? 
      1 : 0.5; // Assume 50% if currently reading
    
    const totalProgress = ((completedChapters.length + (completedChapters.includes(currentChapter) ? 0 : 0.5)) / totalChapters) * 100;
    setProgress(Math.min(100, Math.max(0, totalProgress)));
  }, [currentChapter, completedChapters, totalChapters]);

  // Handle visibility changes
  useEffect(() => {
    setIsVisible(visible);
  }, [visible]);

  // Chapter titles for reference
  const chapterTitles = {
    1: "First Flutter",
    2: "Parliament of Punctuation", 
    3: "The Multiplication",
    4: "The Reader Appears",
    5: "The Delete Key Dilemma",
    6: "The Infinite Library"
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div className={`progress-indicator ${className}`} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
      <div className="progress-container">
        {/* Overall progress bar */}
        <div className="progress-bar">
          <div 
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
          <div className="progress-chapters">
            {Array.from({ length: totalChapters }, (_, i) => i + 1).map(chapterNum => {
              const isCompleted = completedChapters.includes(chapterNum);
              const isCurrent = chapterNum === currentChapter;
              const position = ((chapterNum - 1) / (totalChapters - 1)) * 100;
              
              return (
                <div
                  key={chapterNum}
                  className={`chapter-marker ${isCompleted ? 'completed' : ''} ${isCurrent ? 'current' : ''}`}
                  style={{ left: `${position}%` }}
                  title={`Chapter ${chapterNum}: ${chapterTitles[chapterNum as keyof typeof chapterTitles]}`}
                >
                  <div className="marker-dot">
                    <span className="marker-number">{chapterNum}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Current chapter info */}
        <div className="current-info">
          <div className="chapter-info">
            <span className="chapter-label">Chapter {currentChapter}</span>
            <span className="chapter-title">
              {chapterTitles[currentChapter as keyof typeof chapterTitles]}
            </span>
          </div>
          <div className="scene-info">
            <span className="scene-name">
              {currentScene.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
            </span>
          </div>
        </div>

        {/* Progress stats */}
        <div className="progress-stats">
          <span className="progress-text">
            {Math.round(progress)}% Complete
          </span>
          <span className="chapters-text">
            {completedChapters.length}/{totalChapters} Chapters
          </span>
        </div>
      </div>

      <style jsx>{`
        .progress-indicator {
          position: fixed;
          top: 64px;
          left: 0;
          right: 0;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(0, 0, 0, 0.1);
          z-index: 900;
          transition: all 0.3s ease;
        }

        .progress-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 12px 16px;
        }

        .progress-bar {
          position: relative;
          height: 8px;
          background: rgba(44, 62, 80, 0.1);
          border-radius: 4px;
          margin-bottom: 12px;
          overflow: visible;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #2c3e50, #3498db, #27ae60);
          border-radius: 4px;
          transition: width 0.8s ease;
          position: relative;
        }

        .progress-fill::after {
          content: '';
          position: absolute;
          right: -2px;
          top: -2px;
          width: 12px;
          height: 12px;
          background: white;
          border: 2px solid #3498db;
          border-radius: 50%;
          transform: translateY(-50%);
        }

        .progress-chapters {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 100%;
        }

        .chapter-marker {
          position: absolute;
          top: 50%;
          transform: translate(-50%, -50%);
          z-index: 1;
        }

        .marker-dot {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: white;
          border: 2px solid rgba(44, 62, 80, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .chapter-marker.completed .marker-dot {
          background: #27ae60;
          border-color: #27ae60;
          color: white;
        }

        .chapter-marker.current .marker-dot {
          background: #3498db;
          border-color: #3498db;
          color: white;
          animation: pulse 2s ease-in-out infinite;
        }

        .marker-number {
          font-size: 8px;
          font-weight: 600;
        }

        @keyframes pulse {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(52, 152, 219, 0.4);
          }
          50% {
            box-shadow: 0 0 0 4px rgba(52, 152, 219, 0.1);
          }
        }

        .current-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }

        .chapter-info {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .chapter-label {
          font-size: 12px;
          color: #6c757d;
          font-weight: 500;
        }

        .chapter-title {
          font-size: 14px;
          color: #2c3e50;
          font-weight: 600;
        }

        .scene-info {
          text-align: right;
        }

        .scene-name {
          font-size: 12px;
          color: #6c757d;
          font-style: italic;
        }

        .progress-stats {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .progress-text {
          font-size: 12px;
          color: #2c3e50;
          font-weight: 600;
        }

        .chapters-text {
          font-size: 12px;
          color: #6c757d;
        }

        /* Dark theme */
        :global(.theme-dark) .progress-indicator {
          background: rgba(26, 26, 26, 0.95);
          border-bottom-color: rgba(255, 255, 255, 0.1);
        }

        :global(.theme-dark) .progress-bar {
          background: rgba(255, 255, 255, 0.1);
        }

        :global(.theme-dark) .progress-fill {
          background: linear-gradient(90deg, #ededed, #3498db, #27ae60);
        }

        :global(.theme-dark) .progress-fill::after {
          background: #1a1a1a;
          border-color: #3498db;
        }

        :global(.theme-dark) .marker-dot {
          background: #1a1a1a;
          border-color: rgba(255, 255, 255, 0.3);
        }

        :global(.theme-dark) .chapter-marker.completed .marker-dot {
          background: #27ae60;
          border-color: #27ae60;
        }

        :global(.theme-dark) .chapter-marker.current .marker-dot {
          background: #3498db;
          border-color: #3498db;
        }

        :global(.theme-dark) .chapter-label {
          color: #adb5bd;
        }

        :global(.theme-dark) .chapter-title {
          color: #ededed;
        }

        :global(.theme-dark) .scene-name {
          color: #adb5bd;
        }

        :global(.theme-dark) .progress-text {
          color: #ededed;
        }

        :global(.theme-dark) .chapters-text {
          color: #adb5bd;
        }

        /* Mobile responsive */
        @media (max-width: 768px) {
          .progress-container {
            padding: 8px 12px;
          }

          .current-info {
            flex-direction: column;
            align-items: flex-start;
            gap: 4px;
            margin-bottom: 6px;
          }

          .scene-info {
            text-align: left;
            width: 100%;
          }

          .chapter-title {
            font-size: 12px;
          }

          .scene-name {
            font-size: 11px;
          }

          .progress-stats {
            font-size: 11px;
          }

          .marker-dot {
            width: 12px;
            height: 12px;
          }

          .marker-number {
            font-size: 7px;
          }
        }

        @media (max-width: 480px) {
          .current-info {
            margin-bottom: 4px;
          }

          .progress-stats {
            flex-direction: column;
            align-items: flex-start;
            gap: 2px;
          }

          .marker-dot {
            width: 10px;
            height: 10px;
          }

          .marker-number {
            font-size: 6px;
          }
        }

        /* Reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .progress-fill {
            transition: none;
          }

          .marker-dot {
            transition: none;
          }

          .chapter-marker.current .marker-dot {
            animation: none;
          }
        }

        /* High contrast mode */
        :global([data-high-contrast="true"]) .progress-bar {
          background: #000;
        }

        :global([data-high-contrast="true"]) .progress-fill {
          background: #fff;
        }

        :global([data-high-contrast="true"]) .marker-dot {
          background: #fff;
          border-color: #000;
        }
      `}</style>
    </div>
  );
}

export default ProgressIndicator;