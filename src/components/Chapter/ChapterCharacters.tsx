'use client';

import React, { useRef, useEffect, useState } from 'react';
import { InteractiveText } from '@/components/AnimatedText/InteractiveText';
import { CHARACTER_REGISTRY } from '@/components/AnimatedText/types';
import { gsap } from 'gsap';

interface ChapterCharactersProps {
  chapter: {
    id: string;
    title: string;
    primaryCharacters: string[];
    color: string;
  };
  progress?: {
    completed: boolean;
    unlockedCharacters?: string[];
  };
}

export function ChapterCharacters({ chapter, progress }: ChapterCharactersProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedCharacter, setSelectedCharacter] = useState<string | null>(null);

  useEffect(() => {
    if (sectionRef.current) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              gsap.fromTo(entry.target.children,
                { opacity: 0, scale: 0.8 },
                { opacity: 1, scale: 1, duration: 0.6, stagger: 0.1, ease: 'back.out(1.7)' }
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

  const getCharacterInfo = (characterId: string) => {
    return CHARACTER_REGISTRY[characterId as keyof typeof CHARACTER_REGISTRY] || {
      name: characterId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
      personality: 'mysterious',
      description: 'A character in the story',
      primaryColor: '#666',
      role: 'Supporting Character'
    };
  };

  const handleCharacterClick = (characterId: string) => {
    setSelectedCharacter(selectedCharacter === characterId ? null : characterId);
  };

  const isCharacterUnlocked = (characterId: string) => {
    return progress?.unlockedCharacters?.includes(characterId) ?? true;
  };

  const getCharacterDisplayText = (characterId: string) => {
    const charInfo = getCharacterInfo(characterId);
    
    // Map character IDs to their display representations
    const characterDisplays: Record<string, string> = {
      'protagonist-i': 'I',
      'period-elder': '.',
      'comma-sage': ',',
      'question-curious': '?',
      'exclamation-enthusiast': '!',
      'serif-elder': 'A',
      'sans-serif-modern': 'A',
      'script-artist': 'A',
      'space-librarian': ' ',
      'reader-entity': '👁',
      'delete-key-shadow': '⌫',
      'backup-guardian': '💾',
      'cosmic-consciousness': '∞'
    };

    return characterDisplays[characterId] || charInfo.name[0];
  };

  return (
    <section 
      ref={sectionRef}
      className="chapter-characters"
      role="region"
      aria-labelledby="characters-title"
    >
      <div className="container">
        <div className="section-header">
          <h2 id="characters-title" className="section-title">
            <InteractiveText
              text="Meet the Characters"
              characters={chapter.primaryCharacters}
              className="title-animated"
              emotionalState="friendly"
            />
          </h2>
          <p className="section-description">
            Get to know the personalities that drive this chapter's story
          </p>
        </div>

        <div className="characters-grid">
          {chapter.primaryCharacters.map((characterId, index) => {
            const charInfo = getCharacterInfo(characterId);
            const isUnlocked = isCharacterUnlocked(characterId);
            const isSelected = selectedCharacter === characterId;
            
            return (
              <div
                key={characterId}
                className={`character-card ${!isUnlocked ? 'locked' : ''} ${isSelected ? 'selected' : ''}`}
                onClick={() => isUnlocked && handleCharacterClick(characterId)}
                role="button"
                tabIndex={isUnlocked ? 0 : -1}
                aria-label={`${charInfo.name} - ${charInfo.role}`}
                aria-expanded={isSelected}
                aria-disabled={!isUnlocked}
              >
                <div className="character-avatar">
                  <div className="avatar-background">
                    <InteractiveText
                      text={getCharacterDisplayText(characterId)}
                      characters={[characterId]}
                      className="character-display"
                      emotionalState={charInfo.personality as any}
                      autoPlay={isUnlocked && !isSelected}
                    />
                  </div>
                  {!isUnlocked && (
                    <div className="lock-overlay">
                      <span className="lock-icon">🔒</span>
                    </div>
                  )}
                </div>

                <div className="character-info">
                  <h3 className="character-name">{charInfo.name}</h3>
                  <p className="character-role">{charInfo.role}</p>
                  
                  {isSelected && (
                    <div className="character-details">
                      <div className="detail-section">
                        <h4 className="detail-title">Personality</h4>
                        <p className="detail-text">{charInfo.personality}</p>
                      </div>
                      
                      <div className="detail-section">
                        <h4 className="detail-title">Description</h4>
                        <p className="detail-text">{charInfo.description}</p>
                      </div>

                      <div className="character-traits">
                        <div className="trait-item">
                          <span className="trait-icon">🎨</span>
                          <span className="trait-text">
                            Color: <span className="trait-value" style={{color: charInfo.primaryColor}}>{charInfo.primaryColor}</span>
                          </span>
                        </div>
                        
                        <div className="trait-item">
                          <span className="trait-icon">⚡</span>
                          <span className="trait-text">
                            Energy: <span className="trait-value">
                              {charInfo.personality === 'energetic' ? 'High' : 
                               charInfo.personality === 'calm' ? 'Low' : 'Medium'}
                            </span>
                          </span>
                        </div>
                      </div>

                      <div className="interaction-hint">
                        <span className="hint-icon">💡</span>
                        <span className="hint-text">
                          Click on the character above to see them animate!
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="character-actions">
                  {isSelected ? (
                    <button 
                      className="action-button collapse"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedCharacter(null);
                      }}
                      aria-label="Collapse character details"
                    >
                      <span className="button-icon">▲</span>
                    </button>
                  ) : (
                    <button 
                      className="action-button expand"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCharacterClick(characterId);
                      }}
                      aria-label="Expand character details"
                      disabled={!isUnlocked}
                    >
                      <span className="button-icon">▼</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Character Relationships */}
        <div className="relationships-section">
          <h3 className="subsection-title">
            <span className="title-icon">🤝</span>
            Character Relationships
          </h3>
          <div className="relationships-grid">
            <div className="relationship-card">
              <div className="relationship-header">
                <span className="relationship-icon">💫</span>
                <h4 className="relationship-title">Dynamic Interactions</h4>
              </div>
              <p className="relationship-description">
                Characters in this chapter interact through dialogue, shared scenes, and emotional connections that drive the narrative forward.
              </p>
            </div>
            
            <div className="relationship-card">
              <div className="relationship-header">
                <span className="relationship-icon">🎭</span>
                <h4 className="relationship-title">Personality Clashes</h4>
              </div>
              <p className="relationship-description">
                Different character personalities create conflict and harmony, adding depth to the storytelling experience.
              </p>
            </div>

            <div className="relationship-card">
              <div className="relationship-header">
                <span className="relationship-icon">🌱</span>
                <h4 className="relationship-title">Character Growth</h4>
              </div>
              <p className="relationship-description">
                Watch as characters evolve throughout the chapter, learning from each other and developing new traits.
              </p>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .chapter-characters {
          padding: 80px 0;
          background: rgba(0, 0, 0, 0.1);
          backdrop-filter: blur(5px);
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .section-header {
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

        .characters-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 32px;
          margin-bottom: 80px;
        }

        .character-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 2px solid rgba(255, 255, 255, 0.2);
          border-radius: 20px;
          padding: 32px;
          cursor: pointer;
          transition: all 0.4s ease;
          position: relative;
          overflow: hidden;
        }

        .character-card:hover:not(.locked) {
          background: rgba(255, 255, 255, 0.15);
          border-color: rgba(255, 255, 255, 0.4);
          transform: translateY(-8px);
          box-shadow: 0 16px 32px rgba(0, 0, 0, 0.2);
        }

        .character-card.selected {
          background: rgba(255, 255, 255, 0.2);
          border-color: ${chapter.color};
          box-shadow: 0 16px 32px rgba(0, 0, 0, 0.3);
        }

        .character-card.locked {
          opacity: 0.4;
          cursor: not-allowed;
          background: rgba(255, 255, 255, 0.05);
        }

        .character-avatar {
          position: relative;
          width: 100px;
          height: 100px;
          margin: 0 auto 24px;
        }

        .avatar-background {
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.1));
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2.5rem;
          font-weight: bold;
          color: white;
          overflow: hidden;
        }

        :global(.character-display) {
          font-size: 2.5rem !important;
          color: white !important;
        }

        .lock-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.6);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .lock-icon {
          font-size: 1.5rem;
          color: rgba(255, 255, 255, 0.7);
        }

        .character-info {
          text-align: center;
        }

        .character-name {
          font-size: 1.5rem;
          font-weight: 600;
          color: white;
          margin-bottom: 8px;
        }

        .character-role {
          font-size: 1rem;
          color: rgba(255, 255, 255, 0.7);
          margin-bottom: 24px;
          font-style: italic;
        }

        .character-details {
          margin-top: 24px;
          padding-top: 24px;
          border-top: 1px solid rgba(255, 255, 255, 0.2);
          text-align: left;
          animation: slideDown 0.3s ease-out;
        }

        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .detail-section {
          margin-bottom: 20px;
        }

        .detail-title {
          font-size: 1rem;
          font-weight: 600;
          color: white;
          margin-bottom: 8px;
        }

        .detail-text {
          font-size: 0.9rem;
          line-height: 1.5;
          color: rgba(255, 255, 255, 0.8);
          margin: 0;
        }

        .character-traits {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 20px;
        }

        .trait-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.85rem;
        }

        .trait-icon {
          font-size: 1rem;
        }

        .trait-text {
          color: rgba(255, 255, 255, 0.8);
        }

        .trait-value {
          font-weight: 600;
          color: white;
        }

        .interaction-hint {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 8px;
          font-size: 0.8rem;
          color: rgba(255, 255, 255, 0.7);
          font-style: italic;
        }

        .hint-icon {
          font-size: 1rem;
        }

        .character-actions {
          position: absolute;
          top: 16px;
          right: 16px;
        }

        .action-button {
          background: rgba(255, 255, 255, 0.2);
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          color: white;
        }

        .action-button:hover:not(:disabled) {
          background: rgba(255, 255, 255, 0.3);
          transform: scale(1.1);
        }

        .action-button:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }

        .button-icon {
          font-size: 0.8rem;
        }

        /* Relationships Section */
        .relationships-section {
          margin-top: 60px;
        }

        .subsection-title {
          font-size: 1.75rem;
          font-weight: 600;
          color: white;
          margin-bottom: 32px;
          display: flex;
          align-items: center;
          gap: 12px;
          justify-content: center;
        }

        .title-icon {
          font-size: 1.5rem;
        }

        .relationships-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 24px;
        }

        .relationship-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(5px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 16px;
          padding: 24px;
          transition: all 0.3s ease;
        }

        .relationship-card:hover {
          background: rgba(255, 255, 255, 0.15);
          transform: translateY(-4px);
        }

        .relationship-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }

        .relationship-icon {
          font-size: 1.5rem;
        }

        .relationship-title {
          font-size: 1.125rem;
          font-weight: 600;
          color: white;
          margin: 0;
        }

        .relationship-description {
          font-size: 0.95rem;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.8);
          margin: 0;
        }

        /* Dark theme adjustments */
        :global(.theme-dark) .chapter-characters {
          background: rgba(0, 0, 0, 0.3);
        }

        /* Mobile responsive */
        @media (max-width: 768px) {
          .chapter-characters {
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

          .characters-grid {
            grid-template-columns: 1fr;
            gap: 24px;
            margin-bottom: 60px;
          }

          .character-card {
            padding: 24px;
          }

          .character-avatar {
            width: 80px;
            height: 80px;
            margin-bottom: 20px;
          }

          .avatar-background {
            font-size: 2rem;
          }

          :global(.character-display) {
            font-size: 2rem !important;
          }

          .subsection-title {
            font-size: 1.5rem;
          }

          .relationships-grid {
            grid-template-columns: 1fr;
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

          .character-details {
            animation: none;
          }

          .action-button:hover {
            transform: none;
          }
        }

        /* Focus styles */
        .character-card:focus {
          outline: 2px solid rgba(255, 255, 255, 0.8);
          outline-offset: 2px;
        }

        .action-button:focus {
          outline: 2px solid rgba(255, 255, 255, 0.8);
          outline-offset: 2px;
        }
      `}</style>
    </section>
  );
}

export default ChapterCharacters;