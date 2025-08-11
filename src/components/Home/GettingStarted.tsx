'use client';

import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';

interface GettingStartedProps {
  onStartReading: () => void;
  onLearnMore: () => void;
  reducedMotion: boolean;
}

export function GettingStarted({
  onStartReading,
  onLearnMore,
  reducedMotion,
}: GettingStartedProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Intersection observer for animation trigger
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isVisible) {
            setIsVisible(true);
            if (!reducedMotion) {
              animateSection();
            }
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible, reducedMotion]);

  const animateSection = () => {
    const tl = gsap.timeline();
    
    tl.fromTo('.getting-started-content',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }
    )
    .fromTo('.feature-card',
      { opacity: 0, y: 20, scale: 0.9 },
      { 
        opacity: 1, 
        y: 0, 
        scale: 1, 
        duration: 0.6, 
        ease: 'back.out(1.7)',
        stagger: 0.1 
      },
      '-=0.4'
    );
  };

  const features = [
    {
      icon: '🎭',
      title: 'Interactive Characters',
      description: 'Each letter and punctuation mark has its own personality, animations, and story arc.',
      tips: ['Hover over characters', 'Click to interact', 'Watch their unique behaviors']
    },
    {
      icon: '✨',
      title: 'Dynamic Storytelling',
      description: 'The story unfolds through animated text that responds to your interactions.',
      tips: ['Text comes alive', 'Animations tell the story', 'Multiple viewing experiences']
    },
    {
      icon: '♿',
      title: 'Accessible Experience',
      description: 'Fully accessible with reduced motion options, keyboard navigation, and screen reader support.',
      tips: ['Reduce motion in settings', 'Use keyboard to navigate', 'Screen reader compatible']
    },
    {
      icon: '📱',
      title: 'Multi-Device Support',
      description: 'Optimized for desktop, tablet, and mobile with touch-friendly interactions.',
      tips: ['Touch to interact on mobile', 'Responsive design', 'Cross-device progress sync']
    }
  ];

  return (
    <section 
      ref={sectionRef}
      className="getting-started"
      role="region"
      aria-labelledby="getting-started-title"
    >
      <div className="container">
        <div className="getting-started-content">
          <div className="section-header">
            <h2 id="getting-started-title" className="section-title">
              Ready to Begin?
            </h2>
            <p className="section-subtitle">
              Here's what makes this story special
            </p>
          </div>

          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">
                  <span>{feature.icon}</span>
                </div>
                <div className="feature-content">
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                  <div className="feature-tips">
                    {feature.tips.map((tip, tipIndex) => (
                      <div key={tipIndex} className="tip-item">
                        <span className="tip-bullet">•</span>
                        <span className="tip-text">{tip}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Quick start guide */}
          <div className="quick-start">
            <h3 className="quick-start-title">How to Experience the Story</h3>
            <div className="steps-container">
              <div className="step">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h4>Start Reading</h4>
                  <p>Begin with Chapter 1 to meet the awakening letter 'I'</p>
                </div>
              </div>
              <div className="step">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h4>Interact</h4>
                  <p>Click, hover, or touch animated characters to see them respond</p>
                </div>
              </div>
              <div className="step">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h4>Explore</h4>
                  <p>Each character has unique personalities and behaviors to discover</p>
                </div>
              </div>
              <div className="step">
                <div className="step-number">4</div>
                <div className="step-content">
                  <h4>Progress</h4>
                  <p>Your journey is automatically saved as you read through the chapters</p>
                </div>
              </div>
            </div>
          </div>

          {/* Call to action */}
          <div className="cta-section">
            <div className="cta-content">
              <h3 className="cta-title">Experience the Magic of Conscious Text</h3>
              <p className="cta-description">
                Join thousands of readers who have discovered the secret lives of letters
              </p>
              <div className="cta-buttons">
                <button 
                  className="cta-button primary"
                  onClick={onStartReading}
                >
                  <span className="button-icon">📖</span>
                  <span>Start Reading Now</span>
                </button>
                <button 
                  className="cta-button secondary"
                  onClick={onLearnMore}
                >
                  <span className="button-icon">ℹ️</span>
                  <span>Learn More</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .getting-started {
          padding: 80px 0;
          background: #f8f9fa;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .section-header {
          text-align: center;
          margin-bottom: 64px;
        }

        .section-title {
          font-size: 2.5rem;
          font-weight: 700;
          color: #2c3e50;
          margin-bottom: 16px;
        }

        .section-subtitle {
          font-size: 1.25rem;
          color: #6c757d;
          margin: 0;
          font-weight: 300;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 32px;
          margin-bottom: 80px;
        }

        .feature-card {
          background: white;
          border-radius: 12px;
          padding: 32px 24px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
          border: 2px solid transparent;
        }

        .feature-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
          border-color: rgba(52, 152, 219, 0.2);
        }

        .feature-icon {
          text-align: center;
          margin-bottom: 20px;
        }

        .feature-icon span {
          font-size: 3rem;
          display: inline-block;
        }

        .feature-content {
          text-align: center;
        }

        .feature-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: #2c3e50;
          margin-bottom: 12px;
        }

        .feature-description {
          font-size: 1rem;
          color: #6c757d;
          line-height: 1.6;
          margin-bottom: 16px;
        }

        .feature-tips {
          text-align: left;
        }

        .tip-item {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 6px;
          font-size: 0.9rem;
          color: #495057;
        }

        .tip-item:last-child {
          margin-bottom: 0;
        }

        .tip-bullet {
          color: #3498db;
          font-weight: 600;
        }

        .quick-start {
          background: white;
          border-radius: 16px;
          padding: 40px 32px;
          margin-bottom: 80px;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
        }

        .quick-start-title {
          font-size: 1.75rem;
          font-weight: 600;
          color: #2c3e50;
          text-align: center;
          margin-bottom: 32px;
        }

        .steps-container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 24px;
        }

        .step {
          display: flex;
          gap: 16px;
          align-items: flex-start;
        }

        .step-number {
          width: 40px;
          height: 40px;
          background: #3498db;
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          font-size: 1.1rem;
          flex-shrink: 0;
        }

        .step-content h4 {
          font-size: 1.1rem;
          font-weight: 600;
          color: #2c3e50;
          margin-bottom: 6px;
        }

        .step-content p {
          font-size: 0.9rem;
          color: #6c757d;
          line-height: 1.5;
          margin: 0;
        }

        .cta-section {
          text-align: center;
          background: linear-gradient(135deg, #3498db, #2980b9);
          border-radius: 16px;
          padding: 48px 32px;
          color: white;
        }

        .cta-title {
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 12px;
        }

        .cta-description {
          font-size: 1.125rem;
          opacity: 0.9;
          margin-bottom: 32px;
          font-weight: 300;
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
          min-width: 180px;
          justify-content: center;
        }

        .cta-button.primary {
          background: white;
          color: #3498db;
        }

        .cta-button.primary:hover {
          background: #f8f9fa;
          transform: translateY(-2px);
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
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
        :global(.theme-dark) .getting-started {
          background: #2a2a2a;
        }

        :global(.theme-dark) .section-title {
          color: #ededed;
        }

        :global(.theme-dark) .section-subtitle {
          color: #adb5bd;
        }

        :global(.theme-dark) .feature-card {
          background: #495057;
          border-color: transparent;
        }

        :global(.theme-dark) .feature-card:hover {
          border-color: rgba(52, 152, 219, 0.3);
        }

        :global(.theme-dark) .feature-title {
          color: #ededed;
        }

        :global(.theme-dark) .feature-description {
          color: #adb5bd;
        }

        :global(.theme-dark) .tip-item {
          color: #ced4da;
        }

        :global(.theme-dark) .quick-start {
          background: #495057;
        }

        :global(.theme-dark) .quick-start-title {
          color: #ededed;
        }

        :global(.theme-dark) .step-content h4 {
          color: #ededed;
        }

        :global(.theme-dark) .step-content p {
          color: #adb5bd;
        }

        /* Mobile responsive */
        @media (max-width: 768px) {
          .getting-started {
            padding: 40px 0;
          }

          .container {
            padding: 0 16px;
          }

          .section-header {
            margin-bottom: 40px;
          }

          .section-title {
            font-size: 2rem;
          }

          .section-subtitle {
            font-size: 1rem;
          }

          .features-grid {
            grid-template-columns: 1fr;
            gap: 24px;
            margin-bottom: 40px;
          }

          .feature-card {
            padding: 24px 20px;
          }

          .quick-start {
            padding: 32px 24px;
            margin-bottom: 40px;
          }

          .quick-start-title {
            font-size: 1.5rem;
          }

          .steps-container {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .step {
            flex-direction: row;
            text-align: left;
          }

          .cta-section {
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
          .feature-card {
            transition: none;
          }

          .feature-card:hover {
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

        .feature-card:focus-within {
          border-color: #3498db;
          outline: 2px solid rgba(52, 152, 219, 0.3);
          outline-offset: 2px;
        }
      `}</style>
    </section>
  );
}

export default GettingStarted;