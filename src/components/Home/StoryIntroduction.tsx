'use client';

import React, { useEffect, useRef } from 'react';
import { InteractiveText } from '@/components/AnimatedText/InteractiveText';
import { gsap } from 'gsap';

interface StoryIntroductionProps {
  onStartStory: () => void;
  onExploreChapters: () => void;
  hasProgress: boolean;
}

export function StoryIntroduction({
  onStartStory,
  onExploreChapters,
  hasProgress,
}: StoryIntroductionProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const descriptionRef = useRef<HTMLDivElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  // Animate hero section on mount
  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 });
    
    tl.fromTo(titleRef.current, 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }
    )
    .fromTo(subtitleRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
      '-=0.5'
    )
    .fromTo(descriptionRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
      '-=0.3'
    )
    .fromTo(buttonsRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
      '-=0.3'
    );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section 
      ref={heroRef}
      className="story-introduction"
      role="banner"
    >
      <div className="hero-container">
        <div className="hero-content">
          {/* Main title with animated text */}
          <div ref={titleRef} className="hero-title">
            <h1 className="title-text">
              <span className="title-part">If My</span>{' '}
              <InteractiveText
                text="Text"
                characters={['protagonist-i', 'serif-elder', 'sans-serif-modern']}
                className="title-animated"
                emotionalState="joyful"
                autoPlay={true}
              />{' '}
              <span className="title-part">Have A Life</span>
            </h1>
          </div>

          {/* Subtitle */}
          <div ref={subtitleRef} className="hero-subtitle">
            <p>An Interactive Story of Consciousness and Digital Identity</p>
          </div>

          {/* Description */}
          <div ref={descriptionRef} className="hero-description">
            <p>
              Journey into a world where letters, punctuation, and spaces develop consciousness. 
              Experience the awakening of the letter 'I' as it discovers identity, friendship, 
              and purpose in the infinite digital library of existence.
            </p>
            <div className="story-features">
              <div className="feature">
                <span className="feature-icon">🎭</span>
                <span>Interactive Characters</span>
              </div>
              <div className="feature">
                <span className="feature-icon">✨</span>
                <span>Dynamic Animations</span>
              </div>
              <div className="feature">
                <span className="feature-icon">📚</span>
                <span>6 Chapters</span>
              </div>
              <div className="feature">
                <span className="feature-icon">♿</span>
                <span>Fully Accessible</span>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div ref={buttonsRef} className="hero-buttons">
            <button 
              className="cta-button primary"
              onClick={onStartStory}
              type="button"
            >
              <span className="button-icon">
                {hasProgress ? '📖' : '✨'}
              </span>
              <span className="button-text">
                {hasProgress ? 'Continue Story' : 'Begin Journey'}
              </span>
            </button>
            
            <button 
              className="cta-button secondary"
              onClick={onExploreChapters}
              type="button"
            >
              <span className="button-icon">📚</span>
              <span className="button-text">Explore Chapters</span>
            </button>
          </div>

          {/* Story stats */}
          <div className="story-stats">
            <div className="stat">
              <span className="stat-number">~15 min</span>
              <span className="stat-label">Reading Time</span>
            </div>
            <div className="stat">
              <span className="stat-number">Interactive</span>
              <span className="stat-label">Experience</span>
            </div>
            <div className="stat">
              <span className="stat-number">All Ages</span>
              <span className="stat-label">Suitable For</span>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="hero-decoration">
          <div className="floating-letters">
            {['H', 'e', 'l', 'l', 'o', '.'].map((letter, index) => (
              <div
                key={index}
                className="floating-letter"
                style={{
                  animationDelay: `${index * 0.5}s`,
                  left: `${10 + index * 15}%`,
                }}
              >
                {letter}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .story-introduction {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding: 80px 0;
          overflow: hidden;
        }

        .hero-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
          position: relative;
          z-index: 2;
        }

        .hero-content {
          max-width: 800px;
          text-align: center;
        }

        .hero-title {
          margin-bottom: 24px;
        }

        .title-text {
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 700;
          line-height: 1.1;
          color: #2c3e50;
          margin: 0;
        }

        .title-part {
          display: inline-block;
        }

        :global(.title-animated) {
          display: inline-block;
          color: #3498db !important;
          font-weight: 700 !important;
        }

        .hero-subtitle {
          margin-bottom: 32px;
        }

        .hero-subtitle p {
          font-size: 1.5rem;
          color: #6c757d;
          font-weight: 300;
          margin: 0;
          font-style: italic;
        }

        .hero-description {
          margin-bottom: 40px;
        }

        .hero-description p {
          font-size: 1.125rem;
          line-height: 1.7;
          color: #495057;
          margin-bottom: 32px;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }

        .story-features {
          display: flex;
          justify-content: center;
          gap: 24px;
          flex-wrap: wrap;
          margin-bottom: 8px;
        }

        .feature {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.9rem;
          color: #6c757d;
          background: rgba(52, 152, 219, 0.1);
          padding: 8px 16px;
          border-radius: 20px;
          border: 1px solid rgba(52, 152, 219, 0.2);
        }

        .feature-icon {
          font-size: 1rem;
        }

        .hero-buttons {
          display: flex;
          gap: 16px;
          justify-content: center;
          margin-bottom: 48px;
          flex-wrap: wrap;
        }

        .cta-button {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 16px 24px;
          border: none;
          border-radius: 8px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          min-width: 180px;
          justify-content: center;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .cta-button.primary {
          background: #2c3e50;
          color: white;
        }

        .cta-button.primary:hover {
          background: #34495e;
          transform: translateY(-2px);
          box-shadow: 0 4px 16px rgba(44, 62, 80, 0.2);
        }

        .cta-button.secondary {
          background: white;
          color: #2c3e50;
          border: 2px solid #2c3e50;
        }

        .cta-button.secondary:hover {
          background: #2c3e50;
          color: white;
          transform: translateY(-2px);
          box-shadow: 0 4px 16px rgba(44, 62, 80, 0.2);
        }

        .button-icon {
          font-size: 1.2rem;
        }

        .story-stats {
          display: flex;
          justify-content: center;
          gap: 32px;
          flex-wrap: wrap;
        }

        .stat {
          text-align: center;
        }

        .stat-number {
          display: block;
          font-size: 1.25rem;
          font-weight: 600;
          color: #2c3e50;
        }

        .stat-label {
          display: block;
          font-size: 0.875rem;
          color: #6c757d;
          margin-top: 4px;
        }

        .hero-decoration {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .floating-letters {
          position: absolute;
          top: 20%;
          left: 0;
          right: 0;
          height: 60%;
        }

        .floating-letter {
          position: absolute;
          font-size: 2rem;
          font-family: 'Times New Roman', serif;
          color: rgba(52, 152, 219, 0.1);
          animation: float 8s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.3;
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
            opacity: 0.1;
          }
        }

        /* Dark theme */
        :global(.theme-dark) .title-text {
          color: #ededed;
        }

        :global(.theme-dark) .title-animated {
          color: #3498db !important;
        }

        :global(.theme-dark) .hero-subtitle p {
          color: #adb5bd;
        }

        :global(.theme-dark) .hero-description p {
          color: #ced4da;
        }

        :global(.theme-dark) .feature {
          color: #adb5bd;
          background: rgba(52, 152, 219, 0.2);
          border-color: rgba(52, 152, 219, 0.3);
        }

        :global(.theme-dark) .cta-button.primary {
          background: #3498db;
        }

        :global(.theme-dark) .cta-button.primary:hover {
          background: #2980b9;
        }

        :global(.theme-dark) .cta-button.secondary {
          background: transparent;
          color: #3498db;
          border-color: #3498db;
        }

        :global(.theme-dark) .cta-button.secondary:hover {
          background: #3498db;
          color: #1a1a1a;
        }

        :global(.theme-dark) .stat-number {
          color: #ededed;
        }

        :global(.theme-dark) .stat-label {
          color: #adb5bd;
        }

        :global(.theme-dark) .floating-letter {
          color: rgba(52, 152, 219, 0.2);
        }

        /* Mobile responsive */
        @media (max-width: 768px) {
          .story-introduction {
            min-height: auto;
            padding: 40px 0;
          }

          .hero-container {
            padding: 0 16px;
          }

          .title-text {
            font-size: clamp(2rem, 8vw, 3rem);
          }

          .hero-subtitle p {
            font-size: 1.125rem;
          }

          .hero-description p {
            font-size: 1rem;
          }

          .story-features {
            gap: 16px;
            justify-content: center;
          }

          .feature {
            font-size: 0.8rem;
            padding: 6px 12px;
          }

          .hero-buttons {
            flex-direction: column;
            align-items: center;
          }

          .cta-button {
            width: 100%;
            max-width: 280px;
          }

          .story-stats {
            gap: 24px;
          }

          .floating-letters {
            display: none;
          }
        }

        /* Reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .cta-button {
            transition: none;
          }

          .cta-button:hover {
            transform: none;
          }

          .floating-letter {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}

export default StoryIntroduction;