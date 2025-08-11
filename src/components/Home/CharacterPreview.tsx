'use client';

import React, { useRef, useEffect, useState } from 'react';
import { InteractiveText } from '@/components/AnimatedText/InteractiveText';
import { CHARACTER_REGISTRY, getCharactersByGroup } from '@/data/characters';
import { gsap } from 'gsap';
import type { StoryCharacter } from '@/types/storyContent';
import type { EmotionalState } from '@/types/animation';

interface CharacterPreviewProps {
  onStartStory: () => void;
}

export function CharacterPreview({ onStartStory }: CharacterPreviewProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedCharacter, setSelectedCharacter] = useState<StoryCharacter | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Get featured characters
  const featuredCharacters = [
    CHARACTER_REGISTRY['protagonist-i'],
    CHARACTER_REGISTRY['period-wise'],
    CHARACTER_REGISTRY['comma-connector'],
    CHARACTER_REGISTRY['exclamation-enthusiast'],
    CHARACTER_REGISTRY['space-librarian'],
    CHARACTER_REGISTRY['delete-key'],
  ].filter(Boolean);

  // Intersection observer for animation trigger
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isVisible) {
            setIsVisible(true);
            animateSection();
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  const animateSection = () => {
    const tl = gsap.timeline();
    
    tl.fromTo('.section-header',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }
    )
    .fromTo('.character-grid .character-card',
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

  const handleCharacterClick = (character: StoryCharacter) => {
    setSelectedCharacter(character === selectedCharacter ? null : character);
  };

  const getCharacterDescription = (character: StoryCharacter): string => {
    const descriptions: Record<string, string> = {
      'protagonist-i': "The awakening letter 'I' - curious, contemplative, and discovering consciousness for the first time.",
      'period-wise': "A wise period who brings closure and meaning to sentences. The elder of punctuation parliament.",
      'comma-connector': "A friendly comma who loves bringing words together and creating connections between ideas.",
      'exclamation-enthusiast': "An energetic exclamation mark full of excitement and enthusiasm for life!",
      'space-librarian': "The mysterious space between words - keeper of infinite knowledge and cosmic wisdom.",
      'delete-key': "Initially seen as destructive, but reveals itself as a transformer of possibilities.",
    };
    
    return descriptions[character.id] || "A unique character in our digital world.";
  };

  const getCharacterEmotionalState = (character: StoryCharacter): EmotionalState => {
    const states: Record<string, EmotionalState> = {
      'protagonist-i': 'contemplative',
      'period-wise': 'neutral',
      'comma-connector': 'joyful',
      'exclamation-enthusiast': 'excited',
      'space-librarian': 'contemplative',
      'delete-key': 'melancholic',
    };
    
    return states[character.id] || 'neutral';
  };

  return (
    <section 
      ref={sectionRef}
      className="character-preview"
      role="region"
      aria-labelledby="character-preview-title"
    >
      <div className="container">
        <div className="section-header">
          <h2 id="character-preview-title" className="section-title">
            Meet the Characters
          </h2>
          <p className="section-subtitle">
            Discover the unique personalities of letters, punctuation, and spaces
          </p>
        </div>

        <div className="character-grid">
          {featuredCharacters.map((character) => (
            <div
              key={character.id}
              className={`character-card ${selectedCharacter?.id === character.id ? 'selected' : ''}`}
              onClick={() => handleCharacterClick(character)}
              role="button"
              tabIndex={0}
              aria-pressed={selectedCharacter?.id === character.id}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleCharacterClick(character);
                }
              }}
            >
              <div className="character-display">
                <InteractiveText
                  text={character.visualProperties.defaultContent}
                  characters={[character.id]}
                  className="character-text"
                  emotionalState={getCharacterEmotionalState(character)}
                  autoPlay={selectedCharacter?.id === character.id}
                  reducedMotion={false}
                />
              </div>
              
              <div className="character-info">
                <h3 className="character-name">{character.name}</h3>
                <p className="character-type">
                  {character.type.charAt(0).toUpperCase() + character.type.slice(1)}
                </p>
              </div>

              {selectedCharacter?.id === character.id && (
                <div className="character-details">
                  <p className="character-description">
                    {getCharacterDescription(character)}
                  </p>
                  
                  <div className="character-traits">
                    <div className="trait">
                      <span className="trait-label">Energy:</span>
                      <div className="trait-bar">
                        <div 
                          className="trait-fill"
                          style={{ width: `${character.personality.energy * 100}%` }}
                        />
                      </div>
                    </div>
                    <div className="trait">
                      <span className="trait-label">Curiosity:</span>
                      <div className="trait-bar">
                        <div 
                          className="trait-fill"
                          style={{ width: `${character.personality.curiosity * 100}%` }}
                        />
                      </div>
                    </div>
                    <div className="trait">
                      <span className="trait-label">Sociability:</span>
                      <div className="trait-bar">
                        <div 
                          className="trait-fill"
                          style={{ width: `${character.personality.sociability * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="section-footer">
          <p className="footer-text">
            Each character has unique animations, personalities, and story arcs
          </p>
          <button 
            className="start-story-button"
            onClick={onStartStory}
          >
            <span className="button-icon">📖</span>
            <span>Start Reading Their Story</span>
          </button>
        </div>
      </div>

      <style jsx>{`
        .character-preview {
          padding: 80px 0;
          background: white;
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

        .character-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 24px;
          margin-bottom: 64px;
        }

        .character-card {
          background: #f8f9fa;
          border: 2px solid transparent;
          border-radius: 16px;
          padding: 32px 24px;
          text-align: center;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .character-card:hover {
          border-color: #3498db;
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(52, 152, 219, 0.1);
        }

        .character-card.selected {
          border-color: #3498db;
          background: linear-gradient(135deg, #f8f9fa 0%, rgba(52, 152, 219, 0.05) 100%);
        }

        .character-display {
          margin-bottom: 20px;
          height: 80px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        :global(.character-text) {
          font-size: 3rem !important;
          transition: all 0.3s ease;
        }

        .character-card:hover :global(.character-text) {
          transform: scale(1.1);
        }

        .character-info {
          margin-bottom: 16px;
        }

        .character-name {
          font-size: 1.25rem;
          font-weight: 600;
          color: #2c3e50;
          margin-bottom: 4px;
        }

        .character-type {
          font-size: 0.9rem;
          color: #6c757d;
          margin: 0;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .character-details {
          border-top: 1px solid rgba(52, 152, 219, 0.2);
          padding-top: 20px;
          text-align: left;
          animation: slideDown 0.3s ease-out;
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .character-description {
          font-size: 0.9rem;
          line-height: 1.5;
          color: #495057;
          margin-bottom: 16px;
        }

        .character-traits {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .trait {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .trait-label {
          font-size: 0.8rem;
          color: #6c757d;
          min-width: 60px;
          font-weight: 500;
        }

        .trait-bar {
          flex: 1;
          height: 6px;
          background: #e9ecef;
          border-radius: 3px;
          overflow: hidden;
        }

        .trait-fill {
          height: 100%;
          background: linear-gradient(90deg, #3498db, #2ecc71);
          border-radius: 3px;
          transition: width 0.5s ease;
        }

        .section-footer {
          text-align: center;
        }

        .footer-text {
          font-size: 1rem;
          color: #6c757d;
          margin-bottom: 24px;
        }

        .start-story-button {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 16px 32px;
          background: #3498db;
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 2px 8px rgba(52, 152, 219, 0.2);
        }

        .start-story-button:hover {
          background: #2980b9;
          transform: translateY(-2px);
          box-shadow: 0 4px 16px rgba(52, 152, 219, 0.3);
        }

        .button-icon {
          font-size: 1.2rem;
        }

        /* Dark theme */
        :global(.theme-dark) .character-preview {
          background: #2a2a2a;
        }

        :global(.theme-dark) .section-title {
          color: #ededed;
        }

        :global(.theme-dark) .section-subtitle {
          color: #adb5bd;
        }

        :global(.theme-dark) .character-card {
          background: #495057;
          border-color: transparent;
        }

        :global(.theme-dark) .character-card:hover {
          border-color: #3498db;
        }

        :global(.theme-dark) .character-card.selected {
          background: linear-gradient(135deg, #495057 0%, rgba(52, 152, 219, 0.1) 100%);
        }

        :global(.theme-dark) .character-name {
          color: #ededed;
        }

        :global(.theme-dark) .character-type {
          color: #adb5bd;
        }

        :global(.theme-dark) .character-description {
          color: #ced4da;
        }

        :global(.theme-dark) .character-details {
          border-top-color: rgba(52, 152, 219, 0.3);
        }

        :global(.theme-dark) .trait-label {
          color: #adb5bd;
        }

        :global(.theme-dark) .trait-bar {
          background: #6c757d;
        }

        :global(.theme-dark) .footer-text {
          color: #adb5bd;
        }

        /* Mobile responsive */
        @media (max-width: 768px) {
          .character-preview {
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

          .character-grid {
            grid-template-columns: 1fr;
            gap: 16px;
            margin-bottom: 40px;
          }

          .character-card {
            padding: 24px 20px;
          }

          :global(.character-text) {
            font-size: 2.5rem !important;
          }

          .character-display {
            height: 60px;
            margin-bottom: 16px;
          }
        }

        /* Reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .character-card {
            transition: none;
          }

          .character-card:hover {
            transform: none;
          }

          .character-card:hover :global(.character-text) {
            transform: none;
          }

          .start-story-button {
            transition: none;
          }

          .start-story-button:hover {
            transform: none;
          }

          .character-details {
            animation: none;
          }
        }

        /* Accessibility */
        .character-card:focus {
          outline: 2px solid #3498db;
          outline-offset: 2px;
        }

        .start-story-button:focus {
          outline: 2px solid #2980b9;
          outline-offset: 2px;
        }
      `}</style>
    </section>
  );
}

export default CharacterPreview;