'use client';

import React, { useRef, useEffect, useState } from 'react';
import { InteractiveText } from '@/components/AnimatedText/InteractiveText';
import { useApp } from '@/components/AppProvider';
import { gsap } from 'gsap';

interface ChapterPreviewProps {
  chapter: {
    id: string;
    number: number;
    title: string;
    themes: string[];
    keyScenes: Array<{
      id: string;
      title: string;
      description: string;
      duration: string;
    }>;
    primaryCharacters: string[];
    color: string;
  };
  progress?: {
    completed: boolean;
    currentScene: number;
    totalScenes: number;
    completedScenes: string[];
  };
  isUnlocked: boolean;
}

export function ChapterPreview({ chapter, progress, isUnlocked }: ChapterPreviewProps) {
  const { navigateTo, userPreferences } = useApp();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeScene, setActiveScene] = useState(0);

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

  const handleSceneClick = (sceneIndex: number) => {
    if (isUnlocked) {
      const scene = chapter.keyScenes[sceneIndex];
      navigateTo(`/story/${chapter.id}/scene/${scene.id}`);
    }
  };

  const isSceneCompleted = (sceneId: string) => {
    return progress?.completedScenes?.includes(sceneId) || false;
  };

  const isSceneAccessible = (sceneIndex: number) => {
    if (!isUnlocked) return false;
    if (sceneIndex === 0) return true;
    return progress?.currentScene !== undefined && sceneIndex <= progress.currentScene;
  };

  return (
    <section 
      ref={sectionRef}
      className="chapter-preview"
      role="region"
      aria-labelledby="preview-title"
    >
      <div className="container">
        <div className="preview-header">
          <h2 id="preview-title" className="section-title">
            <InteractiveText
              text="Chapter Preview"
              characters={['space-librarian', 'serif-elder']}
              className="title-animated"
              emotionalState="curious"
            />
          </h2>
          <p className="section-description">
            Explore the key scenes and themes that make this chapter unique
          </p>
        </div>

        <div className="preview-content">
          {/* Themes Section */}
          <div className="themes-section">
            <h3 className="subsection-title">
              <span className="title-icon">🎭</span>
              Core Themes
            </h3>
            <div className="themes-grid">
              {chapter.themes.map((theme, index) => (
                <div key={index} className="theme-card">
                  <span className="theme-text">{theme}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Scenes Section */}
          <div className="scenes-section">
            <h3 className="subsection-title">
              <span className="title-icon">🎬</span>
              Key Scenes
            </h3>
            <div className="scenes-grid">
              {chapter.keyScenes.map((scene, index) => (
                <div 
                  key={scene.id} 
                  className={`scene-card ${!isSceneAccessible(index) ? 'locked' : ''} ${isSceneCompleted(scene.id) ? 'completed' : ''}`}
                  onClick={() => handleSceneClick(index)}
                  role="button"
                  tabIndex={isSceneAccessible(index) ? 0 : -1}
                  aria-label={`${scene.title} - ${scene.description}`}
                  aria-disabled={!isSceneAccessible(index)}
                >
                  <div className="scene-number">
                    {isSceneCompleted(scene.id) ? (
                      <span className="completion-icon">✓</span>
                    ) : !isSceneAccessible(index) ? (
                      <span className="lock-icon">🔒</span>
                    ) : (
                      <span className="scene-index">{index + 1}</span>
                    )}
                  </div>
                  
                  <div className="scene-content">
                    <h4 className="scene-title">{scene.title}</h4>
                    <p className="scene-description">{scene.description}</p>
                    <div className="scene-meta">
                      <span className="scene-duration">
                        <span className="duration-icon">⏱️</span>
                        {scene.duration}
                      </span>
                    </div>
                  </div>

                  <div className="scene-preview">
                    <div className="preview-animation">
                      <InteractiveText
                        text="✨"
                        characters={chapter.primaryCharacters}
                        className="preview-sparkle"
                        emotionalState="joyful"
                        autoPlay={isSceneAccessible(index)}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Preview */}
          <div className="interactive-preview">
            <h3 className="subsection-title">
              <span className="title-icon">🎪</span>
              Interactive Preview
            </h3>
            <div className="preview-container">
              <div className="preview-text-area">
                <p className="preview-intro">
                  Get a taste of the interactive storytelling experience:
                </p>
                <div className="sample-text">
                  <InteractiveText
                    text="I am a letter in search of meaning..."
                    characters={chapter.primaryCharacters}
                    className="sample-interactive-text"
                    emotionalState="contemplative"
                    autoPlay={true}
                  />
                </div>
                <p className="preview-hint">
                  <span className="hint-icon">💡</span>
                  Hover over the text to see characters come alive!
                </p>
              </div>
              
              <div className="preview-features">
                <div className="feature-item">
                  <span className="feature-icon">🎨</span>
                  <span className="feature-text">Dynamic animations</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">🎭</span>
                  <span className="feature-text">Character personalities</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">📱</span>
                  <span className="feature-text">Touch interactions</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">♿</span>
                  <span className="feature-text">Accessibility support</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .chapter-preview {
          padding: 80px 0;
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .preview-header {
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

        .preview-content {
          display: flex;
          flex-direction: column;
          gap: 60px;
        }

        .subsection-title {
          font-size: 1.75rem;
          font-weight: 600;
          color: white;
          margin-bottom: 32px;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .title-icon {
          font-size: 1.5rem;
        }

        /* Themes Section */
        .themes-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 16px;
        }

        .theme-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(5px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 12px;
          padding: 16px 20px;
          text-align: center;
          transition: all 0.3s ease;
        }

        .theme-card:hover {
          background: rgba(255, 255, 255, 0.15);
          transform: translateY(-2px);
        }

        .theme-text {
          font-size: 1rem;
          font-weight: 500;
          color: white;
        }

        /* Scenes Section */
        .scenes-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 24px;
        }

        .scene-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 2px solid rgba(255, 255, 255, 0.2);
          border-radius: 16px;
          padding: 24px;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          gap: 20px;
          align-items: flex-start;
          position: relative;
          overflow: hidden;
        }

        .scene-card:hover:not(.locked) {
          background: rgba(255, 255, 255, 0.15);
          border-color: rgba(255, 255, 255, 0.4);
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
        }

        .scene-card.completed {
          border-color: rgba(76, 175, 80, 0.6);
          background: rgba(76, 175, 80, 0.1);
        }

        .scene-card.locked {
          opacity: 0.5;
          cursor: not-allowed;
          background: rgba(255, 255, 255, 0.05);
        }

        .scene-number {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 1.25rem;
          color: white;
          flex-shrink: 0;
        }

        .scene-card.completed .scene-number {
          background: rgba(76, 175, 80, 0.8);
        }

        .scene-card.locked .scene-number {
          background: rgba(255, 255, 255, 0.1);
        }

        .completion-icon,
        .lock-icon,
        .scene-index {
          font-size: 1.25rem;
        }

        .scene-content {
          flex: 1;
          min-width: 0;
        }

        .scene-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: white;
          margin-bottom: 8px;
        }

        .scene-description {
          font-size: 0.95rem;
          line-height: 1.5;
          color: rgba(255, 255, 255, 0.8);
          margin-bottom: 12px;
        }

        .scene-meta {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .scene-duration {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.85rem;
          color: rgba(255, 255, 255, 0.7);
        }

        .duration-icon {
          font-size: 0.9rem;
        }

        .scene-preview {
          width: 64px;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          flex-shrink: 0;
        }

        :global(.preview-sparkle) {
          font-size: 2rem !important;
          color: rgba(255, 255, 255, 0.8) !important;
        }

        /* Interactive Preview */
        .preview-container {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 20px;
          padding: 40px;
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 40px;
          align-items: center;
        }

        .preview-intro {
          font-size: 1.125rem;
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: 20px;
        }

        .sample-text {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 20px;
          margin-bottom: 16px;
          text-align: center;
        }

        :global(.sample-interactive-text) {
          font-size: 1.25rem !important;
          color: white !important;
          font-style: italic;
        }

        .preview-hint {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.9rem;
          color: rgba(255, 255, 255, 0.7);
          font-style: italic;
        }

        .hint-icon {
          font-size: 1rem;
        }

        .preview-features {
          display: grid;
          gap: 12px;
          min-width: 200px;
        }

        .feature-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 8px;
        }

        .feature-icon {
          font-size: 1.1rem;
        }

        .feature-text {
          font-size: 0.9rem;
          color: rgba(255, 255, 255, 0.9);
          font-weight: 500;
        }

        /* Dark theme adjustments */
        :global(.theme-dark) .chapter-preview {
          background: rgba(0, 0, 0, 0.2);
        }

        /* Mobile responsive */
        @media (max-width: 1024px) {
          .preview-container {
            grid-template-columns: 1fr;
            gap: 32px;
          }

          .scenes-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 768px) {
          .chapter-preview {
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

          .preview-content {
            gap: 40px;
          }

          .subsection-title {
            font-size: 1.5rem;
          }

          .themes-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 12px;
          }

          .scene-card {
            flex-direction: column;
            gap: 16px;
            text-align: center;
          }

          .scene-content {
            order: 1;
          }

          .scene-number {
            order: 0;
            align-self: center;
          }

          .scene-preview {
            order: 2;
            align-self: center;
          }

          .preview-container {
            padding: 24px;
          }

          .preview-features {
            grid-template-columns: repeat(2, 1fr);
            gap: 8px;
          }

          .feature-item {
            padding: 8px;
          }

          .feature-text {
            font-size: 0.8rem;
          }
        }

        /* Reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .theme-card:hover,
          .scene-card:hover {
            transform: none;
          }
        }

        /* Focus styles */
        .scene-card:focus {
          outline: 2px solid rgba(255, 255, 255, 0.8);
          outline-offset: 2px;
        }

        .scene-card:focus:not(.locked) {
          background: rgba(255, 255, 255, 0.15);
        }
      `}</style>
    </section>
  );
}

export default ChapterPreview;