'use client';

import React, { useEffect, useState } from 'react';
import { InteractiveText } from '@/components/AnimatedText/InteractiveText';

interface LoadingScreenProps {
  message?: string;
  progress?: number;
  showProgress?: boolean;
}

export function LoadingScreen({ 
  message = "Loading your story...", 
  progress = 0,
  showProgress = false 
}: LoadingScreenProps) {
  const [loadingText, setLoadingText] = useState('');
  const [dots, setDots] = useState('');

  // Animate loading text reveal
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= message.length) {
        setLoadingText(message.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [message]);

  // Animate loading dots
  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => {
        switch (prev) {
          case '': return '.';
          case '.': return '..';
          case '..': return '...';
          case '...': return '';
          default: return '';
        }
      });
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loading-screen" role="status" aria-live="polite">
      <div className="loading-content">
        {/* Central animated letter */}
        <div className="loading-logo">
          <InteractiveText
            text="I"
            characters={['protagonist-i']}
            className="loading-letter"
            emotionalState="contemplative"
            autoPlay={true}
          />
        </div>

        {/* Loading message */}
        <div className="loading-message">
          <span className="message-text">{loadingText}</span>
          <span className="loading-dots">{dots}</span>
        </div>

        {/* Progress bar (optional) */}
        {showProgress && (
          <div className="progress-container">
            <div className="progress-bar">
              <div 
                className="progress-fill"
                style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
              />
            </div>
            <div className="progress-text">
              {Math.round(progress)}%
            </div>
          </div>
        )}

        {/* Loading states */}
        <div className="loading-states">
          <div className="state-item active">
            <div className="state-dot"></div>
            <span>Awakening consciousness</span>
          </div>
          <div className="state-item">
            <div className="state-dot"></div>
            <span>Loading characters</span>
          </div>
          <div className="state-item">
            <div className="state-dot"></div>
            <span>Preparing animations</span>
          </div>
        </div>

        {/* Subtle background animation */}
        <div className="background-particles">
          {Array.from({ length: 20 }).map((_, i) => (
            <div 
              key={i} 
              className="particle" 
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      </div>

      <style jsx>{`
        .loading-screen {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          overflow: hidden;
        }

        .loading-content {
          text-align: center;
          position: relative;
          max-width: 400px;
          padding: 40px 20px;
        }

        .loading-logo {
          margin-bottom: 32px;
        }

        :global(.loading-letter) {
          font-size: 72px !important;
          color: #2c3e50;
          display: inline-block;
          animation: breathe 3s ease-in-out infinite;
        }

        @keyframes breathe {
          0%, 100% { 
            transform: scale(1) rotate(0deg);
            opacity: 0.8;
          }
          50% { 
            transform: scale(1.1) rotate(2deg);
            opacity: 1;
          }
        }

        .loading-message {
          margin-bottom: 32px;
          font-size: 18px;
          color: #2c3e50;
          min-height: 28px;
        }

        .message-text {
          font-weight: 500;
        }

        .loading-dots {
          display: inline-block;
          width: 24px;
          text-align: left;
          color: #6c757d;
        }

        .progress-container {
          margin-bottom: 32px;
        }

        .progress-bar {
          width: 100%;
          height: 4px;
          background: rgba(44, 62, 80, 0.1);
          border-radius: 2px;
          overflow: hidden;
          margin-bottom: 8px;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #2c3e50, #34495e);
          border-radius: 2px;
          transition: width 0.3s ease;
        }

        .progress-text {
          font-size: 12px;
          color: #6c757d;
        }

        .loading-states {
          display: flex;
          flex-direction: column;
          gap: 12px;
          align-items: flex-start;
          max-width: 200px;
          margin: 0 auto;
        }

        .state-item {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 14px;
          color: #6c757d;
          opacity: 0.5;
          transition: opacity 0.3s ease;
        }

        .state-item.active {
          opacity: 1;
          color: #2c3e50;
        }

        .state-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #dee2e6;
          transition: background-color 0.3s ease;
        }

        .state-item.active .state-dot {
          background: #2c3e50;
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { 
            transform: scale(1);
            opacity: 1;
          }
          50% { 
            transform: scale(1.2);
            opacity: 0.7;
          }
        }

        .background-particles {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .particle {
          position: absolute;
          width: 2px;
          height: 2px;
          background: rgba(44, 62, 80, 0.1);
          border-radius: 50%;
          animation: float linear infinite;
        }

        @keyframes float {
          0% {
            transform: translateY(100vh) scale(0);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100vh) scale(1);
            opacity: 0;
          }
        }

        /* Dark theme */
        :global(.theme-dark) .loading-screen {
          background: linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%);
        }

        :global(.theme-dark) .loading-letter {
          color: #ededed !important;
        }

        :global(.theme-dark) .loading-message {
          color: #ededed;
        }

        :global(.theme-dark) .loading-dots {
          color: #adb5bd;
        }

        :global(.theme-dark) .progress-bar {
          background: rgba(255, 255, 255, 0.1);
        }

        :global(.theme-dark) .progress-fill {
          background: linear-gradient(90deg, #ededed, #adb5bd);
        }

        :global(.theme-dark) .progress-text {
          color: #adb5bd;
        }

        :global(.theme-dark) .state-item {
          color: #adb5bd;
        }

        :global(.theme-dark) .state-item.active {
          color: #ededed;
        }

        :global(.theme-dark) .state-dot {
          background: #495057;
        }

        :global(.theme-dark) .state-item.active .state-dot {
          background: #ededed;
        }

        :global(.theme-dark) .particle {
          background: rgba(255, 255, 255, 0.1);
        }

        /* Reduced motion */
        @media (prefers-reduced-motion: reduce) {
          :global(.loading-letter) {
            animation: none;
          }

          .state-item.active .state-dot {
            animation: none;
          }

          .particle {
            animation: none;
            display: none;
          }

          .progress-fill {
            transition: none;
          }
        }

        /* Mobile responsive */
        @media (max-width: 768px) {
          .loading-content {
            padding: 20px;
            max-width: 300px;
          }

          :global(.loading-letter) {
            font-size: 56px !important;
          }

          .loading-message {
            font-size: 16px;
          }

          .loading-states {
            gap: 8px;
          }

          .state-item {
            font-size: 12px;
          }
        }
      `}</style>
    </div>
  );
}

export default LoadingScreen;