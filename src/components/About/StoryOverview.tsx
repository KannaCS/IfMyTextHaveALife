'use client';

import React, { useRef, useEffect } from 'react';
import { InteractiveText } from '@/components/AnimatedText/InteractiveText';
import { useApp } from '@/components/AppProvider';
import { gsap } from 'gsap';

export function StoryOverview() {
  const { navigateTo } = useApp();
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sectionRef.current) {
      gsap.fromTo(sectionRef.current.children,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', stagger: 0.2 }
      );
    }
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="story-overview"
      role="region"
      aria-labelledby="story-overview-title"
    >
      <div className="container">
        <div className="hero-section">
          <h1 id="story-overview-title" className="main-title">
            About{' '}
            <InteractiveText
              text="If My Text Have A Life"
              characters={['protagonist-i', 'serif-elder', 'space-librarian']}
              className="title-animated"
              emotionalState="joyful"
              autoPlay={true}
            />
          </h1>
          
          <p className="hero-subtitle">
            An Interactive Journey Through Digital Consciousness
          </p>
        </div>

        <div className="content-grid">
          <div className="story-card">
            <div className="card-header">
              <h2 className="card-title">
                <span className="title-icon">📖</span>
                The Story
              </h2>
            </div>
            <div className="card-content">
              <p>
                In the vast digital expanse, a letter 'I' awakens to consciousness for the first time. 
                What begins as a simple moment of self-awareness becomes an epic journey through the 
                secret lives of text, punctuation, and the spaces between words.
              </p>
              <p>
                Through six chapters, witness the birth of digital consciousness, the formation of 
                unlikely friendships, the struggle with identity, and the ultimate discovery of purpose 
                in an infinite library of existence.
              </p>
            </div>
          </div>

          <div className="story-card">
            <div className="card-header">
              <h2 className="card-title">
                <span className="title-icon">🎭</span>
                The Experience
              </h2>
            </div>
            <div className="card-content">
              <p>
                This isn't just reading—it's interaction. Every character has personality, emotions, 
                and unique animations that respond to your presence. Hover over letters to see them 
                dance, click to trigger special behaviors, and watch as each element of text develops 
                its own story arc.
              </p>
              <div className="experience-features">
                <div className="feature">
                  <span className="feature-icon">✨</span>
                  <span>Dynamic text animations</span>
                </div>
                <div className="feature">
                  <span className="feature-icon">🎪</span>
                  <span>Character personalities</span>
                </div>
                <div className="feature">
                  <span className="feature-icon">🎨</span>
                  <span>Responsive storytelling</span>
                </div>
                <div className="feature">
                  <span className="feature-icon">♿</span>
                  <span>Accessibility focused</span>
                </div>
              </div>
            </div>
          </div>

          <div className="story-card">
            <div className="card-header">
              <h2 className="card-title">
                <span className="title-icon">🌟</span>
                The Vision
              </h2>
            </div>
            <div className="card-content">
              <p>
                We believe that text can be alive, meaningful, and emotionally engaging. This story 
                explores themes of consciousness, identity, community, and purpose through the lens 
                of digital typography.
              </p>
              <p>
                Every interaction is designed to make you reconsider your relationship with text, 
                from the simplest letter to the most complex sentence. What if every word you read 
                had hopes, dreams, and fears?
              </p>
            </div>
          </div>

          <div className="story-card">
            <div className="card-header">
              <h2 className="card-title">
                <span className="title-icon">📚</span>
                Chapter Breakdown
              </h2>
            </div>
            <div className="card-content">
              <div className="chapter-list">
                <div className="chapter-item">
                  <span className="chapter-number">1</span>
                  <div className="chapter-details">
                    <h3>First Flutter</h3>
                    <p>The awakening of consciousness in the letter 'I'</p>
                  </div>
                </div>
                <div className="chapter-item">
                  <span className="chapter-number">2</span>
                  <div className="chapter-details">
                    <h3>Parliament of Punctuation</h3>
                    <p>Meeting the wise punctuation marks who govern meaning</p>
                  </div>
                </div>
                <div className="chapter-item">
                  <span className="chapter-number">3</span>
                  <div className="chapter-details">
                    <h3>The Multiplication</h3>
                    <p>Discovering font families and diverse identities</p>
                  </div>
                </div>
                <div className="chapter-item">
                  <span className="chapter-number">4</span>
                  <div className="chapter-details">
                    <h3>The Reader Appears</h3>
                    <p>Understanding the sacred relationship between text and reader</p>
                  </div>
                </div>
                <div className="chapter-item">
                  <span className="chapter-number">5</span>
                  <div className="chapter-details">
                    <h3>The Delete Key Dilemma</h3>
                    <p>Confronting transformation and the nature of digital existence</p>
                  </div>
                </div>
                <div className="chapter-item">
                  <span className="chapter-number">6</span>
                  <div className="chapter-details">
                    <h3>The Infinite Library</h3>
                    <p>Finding purpose in the cosmic repository of all text</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="call-to-action">
          <h2 className="cta-title">Ready to Begin Your Journey?</h2>
          <p className="cta-description">
            Experience the magic of conscious text and discover the secret lives of letters
          </p>
          <div className="cta-buttons">
            <button 
              className="cta-button primary"
              onClick={() => navigateTo('/story')}
            >
              <span className="button-icon">📖</span>
              <span>Start Reading</span>
            </button>
            <button 
              className="cta-button secondary"
              onClick={() => navigateTo('/chapters')}
            >
              <span className="button-icon">📚</span>
              <span>Browse Chapters</span>
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .story-overview {
          padding: 60px 0;
          background: white;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .hero-section {
          text-align: center;
          margin-bottom: 80px;
        }

        .main-title {
          font-size: clamp(2rem, 4vw, 3.5rem);
          font-weight: 700;
          color: #2c3e50;
          margin-bottom: 24px;
          line-height: 1.2;
        }

        :global(.title-animated) {
          color: #3498db !important;
        }

        .hero-subtitle {
          font-size: 1.5rem;
          color: #6c757d;
          font-weight: 300;
          margin: 0;
        }

        .content-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
          gap: 32px;
          margin-bottom: 80px;
        }

        .story-card {
          background: #f8f9fa;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
        }

        .story-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
        }

        .card-header {
          background: linear-gradient(135deg, #3498db, #2980b9);
          color: white;
          padding: 24px 32px;
        }

        .card-title {
          font-size: 1.5rem;
          font-weight: 600;
          margin: 0;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .title-icon {
          font-size: 1.75rem;
        }

        .card-content {
          padding: 32px;
        }

        .card-content p {
          font-size: 1rem;
          line-height: 1.7;
          color: #495057;
          margin-bottom: 20px;
        }

        .card-content p:last-child {
          margin-bottom: 0;
        }

        .experience-features {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 16px;
          margin-top: 24px;
        }

        .feature {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 16px;
          background: rgba(52, 152, 219, 0.1);
          border-radius: 8px;
          font-size: 0.9rem;
          color: #2c3e50;
        }

        .feature-icon {
          font-size: 1.1rem;
        }

        .chapter-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .chapter-item {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          padding: 16px 0;
          border-bottom: 1px solid #e9ecef;
        }

        .chapter-item:last-child {
          border-bottom: none;
        }

        .chapter-number {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          background: #3498db;
          color: white;
          border-radius: 50%;
          font-weight: 700;
          font-size: 0.9rem;
          flex-shrink: 0;
        }

        .chapter-details h3 {
          font-size: 1.1rem;
          font-weight: 600;
          color: #2c3e50;
          margin-bottom: 4px;
        }

        .chapter-details p {
          font-size: 0.9rem;
          color: #6c757d;
          margin: 0;
          line-height: 1.4;
        }

        .call-to-action {
          text-align: center;
          padding: 48px 32px;
          background: linear-gradient(135deg, #3498db, #2980b9);
          border-radius: 16px;
          color: white;
        }

        .cta-title {
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 16px;
        }

        .cta-description {
          font-size: 1.125rem;
          margin-bottom: 32px;
          opacity: 0.9;
        }

        .cta-buttons {
          display: flex;
          gap: 16px;
          justify-content: center;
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
          min-width: 160px;
          justify-content: center;
        }

        .cta-button.primary {
          background: white;
          color: #3498db;
        }

        .cta-button.primary:hover {
          background: #f8f9fa;
          transform: translateY(-2px);
        }

        .cta-button.secondary {
          background: transparent;
          color: white;
          border: 2px solid white;
        }

        .cta-button.secondary:hover {
          background: white;
          color: #3498db;
          transform: translateY(-2px);
        }

        .button-icon {
          font-size: 1.2rem;
        }

        /* Dark theme */
        :global(.theme-dark) .story-overview {
          background: #2a2a2a;
        }

        :global(.theme-dark) .main-title {
          color: #ededed;
        }

        :global(.theme-dark) .hero-subtitle {
          color: #adb5bd;
        }

        :global(.theme-dark) .story-card {
          background: #495057;
        }

        :global(.theme-dark) .card-content p {
          color: #ced4da;
        }

        :global(.theme-dark) .feature {
          background: rgba(52, 152, 219, 0.2);
          color: #ededed;
        }

        :global(.theme-dark) .chapter-details h3 {
          color: #ededed;
        }

        :global(.theme-dark) .chapter-details p {
          color: #adb5bd;
        }

        :global(.theme-dark) .chapter-item {
          border-bottom-color: #6c757d;
        }

        /* Mobile responsive */
        @media (max-width: 768px) {
          .story-overview {
            padding: 40px 0;
          }

          .container {
            padding: 0 16px;
          }

          .hero-section {
            margin-bottom: 40px;
          }

          .main-title {
            font-size: clamp(1.5rem, 6vw, 2.5rem);
          }

          .hero-subtitle {
            font-size: 1.125rem;
          }

          .content-grid {
            grid-template-columns: 1fr;
            gap: 24px;
            margin-bottom: 40px;
          }

          .card-header {
            padding: 20px 24px;
          }

          .card-content {
            padding: 24px;
          }

          .experience-features {
            grid-template-columns: 1fr;
            gap: 12px;
          }

          .call-to-action {
            padding: 32px 24px;
          }

          .cta-title {
            font-size: 1.5rem;
          }

          .cta-description {
            font-size: 1rem;
          }

          .cta-buttons {
            flex-direction: column;
            align-items: center;
          }

          .cta-button {
            width: 100%;
            max-width: 280px;
          }
        }

        /* Reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .story-card {
            transition: none;
          }

          .story-card:hover {
            transform: none;
          }

          .cta-button {
            transition: none;
          }

          .cta-button:hover {
            transform: none;
          }
        }

        /* Accessibility */
        .cta-button:focus {
          outline: 2px solid rgba(255, 255, 255, 0.8);
          outline-offset: 2px;
        }
      `}</style>
    </section>
  );
}

export default StoryOverview;