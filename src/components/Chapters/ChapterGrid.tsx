'use client';

import React, { useRef, useEffect, useState } from 'react';
import { InteractiveText } from '@/components/AnimatedText/InteractiveText';
import { CHARACTER_REGISTRY } from '@/data/characters';
import { gsap } from 'gsap';

interface ChapterData {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  theme: string;
  duration: string;
  mainCharacters: string[];
  concepts: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  emotionalTone: string;
}

interface ChapterGridProps {
  currentChapter: number;
  completedChapters: number[];
  onChapterSelect: (chapterId: number) => void;
  userPreferences: {
    reducedMotion: boolean;
    [key: string]: any;
  };
}

export function ChapterGrid({
  currentChapter,
  completedChapters,
  onChapterSelect,
  userPreferences,
}: ChapterGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const [selectedChapter, setSelectedChapter] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  const chapters: ChapterData[] = [
    {
      id: 1,
      title: "First Flutter",
      subtitle: "The Awakening",
      description: "Experience the birth of consciousness as the letter 'I' discovers its existence in the digital void. Watch as curiosity and self-awareness emerge from stillness.",
      theme: "awakening",
      duration: "3-4 min",
      mainCharacters: ['protagonist-i'],
      concepts: ['consciousness', 'identity', 'self-awareness'],
      difficulty: 'beginner',
      emotionalTone: 'contemplative'
    },
    {
      id: 2,
      title: "Parliament of Punctuation",
      subtitle: "Finding Community",
      description: "Meet the wise punctuation marks who form the parliament of meaning. Discover how periods, commas, and exclamations work together to create understanding.",
      theme: "community",
      duration: "4-5 min",
      mainCharacters: ['period-wise', 'comma-connector', 'exclamation-enthusiast'],
      concepts: ['wisdom', 'connection', 'meaning'],
      difficulty: 'beginner',
      emotionalTone: 'joyful'
    },
    {
      id: 3,
      title: "The Multiplication",
      subtitle: "Diverse Identities",
      description: "Explore the rich diversity of font families as letters discover they can be different while remaining themselves. Serif meets Sans-serif in a celebration of identity.",
      theme: "identity",
      duration: "5-6 min",
      mainCharacters: ['serif-elder', 'sans-serif-modern'],
      concepts: ['diversity', 'belonging', 'self-expression'],
      difficulty: 'intermediate',
      emotionalTone: 'excited'
    },
    {
      id: 4,
      title: "The Reader Appears",
      subtitle: "Shared Understanding",
      description: "A profound moment when text realizes it needs a reader to fulfill its purpose. Explore the beautiful symbiosis between writer, text, and reader.",
      theme: "connection",
      duration: "4-5 min",
      mainCharacters: ['protagonist-i', 'space-librarian'],
      concepts: ['empathy', 'purpose', 'understanding'],
      difficulty: 'intermediate',
      emotionalTone: 'contemplative'
    },
    {
      id: 5,
      title: "The Delete Key Dilemma",
      subtitle: "Transformation & Sacrifice",
      description: "Face the ultimate question of existence when the Delete Key appears. Discover that endings can be beginnings and deletion can mean transformation.",
      theme: "transformation",
      duration: "6-7 min",
      mainCharacters: ['delete-key', 'protagonist-i'],
      concepts: ['change', 'sacrifice', 'transformation'],
      difficulty: 'advanced',
      emotionalTone: 'melancholic'
    },
    {
      id: 6,
      title: "The Infinite Library",
      subtitle: "Cosmic Purpose",
      description: "Journey to the cosmic library where all text exists eternally. Understand the greater purpose of conscious text in the infinite conversation of knowledge.",
      theme: "transcendence",
      duration: "5-6 min",
      mainCharacters: ['space-librarian', 'protagonist-i'],
      concepts: ['infinity', 'purpose', 'transcendence'],
      difficulty: 'advanced',
      emotionalTone: 'contemplative'
    }
  ];

  // Animation on mount
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isVisible) {
            setIsVisible(true);
            if (!userPreferences.reducedMotion) {
              animateGrid();
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    if (gridRef.current) {
      observer.observe(gridRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible, userPreferences.reducedMotion]);

  const animateGrid = () => {
    const cards = gridRef.current?.querySelectorAll('.chapter-card');
    if (cards) {
      gsap.fromTo(cards,
        { opacity: 0, y: 30, scale: 0.9 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1, 
          duration: 0.6, 
          ease: 'back.out(1.7)',
          stagger: 0.1 
        }
      );
    }
  };

  const getChapterStatus = (chapterId: number) => {
    if (completedChapters.includes(chapterId)) return 'completed';
    if (chapterId === currentChapter) return 'current';
    if (chapterId < currentChapter || completedChapters.includes(chapterId - 1)) return 'available';
    return 'locked';
  };

  const handleChapterClick = (chapter: ChapterData) => {
    const status = getChapterStatus(chapter.id);
    if (status !== 'locked') {
      onChapterSelect(chapter.id);
    }
  };

  const handleCardHover = (chapterId: number, isHovering: boolean) => {
    if (userPreferences.reducedMotion) return;
    
    setSelectedChapter(isHovering ? chapterId : null);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return '#27ae60';
      case 'intermediate': return '#f39c12';
      case 'advanced': return '#e74c3c';
      default: return '#95a5a6';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return '✓';
      case 'current': return '▶';
      case 'available': return '📖';
      case 'locked': return '🔒';
      default: return '';
    }
  };

  return (
    <section 
      ref={gridRef}
      className="chapter-grid"
      role="region"
      aria-labelledby="chapters-title"
    >
      <div className="container">
        <div className="section-header">
          <h1 id="chapters-title" className="section-title">Story Chapters</h1>
          <p className="section-subtitle">
            Choose your chapter to begin or continue the journey
          </p>
        </div>

        <div className="grid">
          {chapters.map((chapter) => {
            const status = getChapterStatus(chapter.id);
            const isSelected = selectedChapter === chapter.id;
            
            return (
              <article
                key={chapter.id}
                className={`chapter-card ${status} ${isSelected ? 'selected' : ''}`}
                onClick={() => handleChapterClick(chapter)}
                onMouseEnter={() => handleCardHover(chapter.id, true)}
                onMouseLeave={() => handleCardHover(chapter.id, false)}
                role="button"
                tabIndex={status === 'locked' ? -1 : 0}
                aria-disabled={status === 'locked'}
                onKeyDown={(e) => {
                  if ((e.key === 'Enter' || e.key === ' ') && status !== 'locked') {
                    e.preventDefault();
                    handleChapterClick(chapter);
                  }
                }}
              >
                <div className="card-header">
                  <div className="chapter-number">
                    <span className="number">{chapter.id}</span>
                    <div className="status-indicator">
                      <span className="status-icon">{getStatusIcon(status)}</span>
                    </div>
                  </div>
                  
                  <div className="chapter-meta">
                    <div className="difficulty-badge" style={{ backgroundColor: getDifficultyColor(chapter.difficulty) }}>
                      {chapter.difficulty}
                    </div>
                    <div className="duration">{chapter.duration}</div>
                  </div>
                </div>

                <div className="card-content">
                  <div className="title-section">
                    <h2 className="chapter-title">{chapter.title}</h2>
                    <p className="chapter-subtitle">{chapter.subtitle}</p>
                  </div>

                  <div className="character-preview">
                    {chapter.mainCharacters.map((characterId, index) => {
                      const character = CHARACTER_REGISTRY[characterId];
                      if (!character) return null;
                      
                      return (
                        <div key={characterId} className="character-display">
                          <InteractiveText
                            text={character.visualProperties.defaultContent}
                            characters={[characterId]}
                            className="character-mini"
                            emotionalState={status === 'current' ? 'excited' : 'neutral'}
                            autoPlay={isSelected && !userPreferences.reducedMotion}
                            reducedMotion={userPreferences.reducedMotion}
                          />
                        </div>
                      );
                    })}
                  </div>

                  <p className="chapter-description">{chapter.description}</p>

                  <div className="chapter-tags">
                    {chapter.concepts.map((concept) => (
                      <span key={concept} className="concept-tag">
                        {concept}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="card-footer">
                  <div className="chapter-theme">
                    Theme: {chapter.theme}
                  </div>
                  {status === 'locked' && (
                    <div className="locked-message">
                      Complete previous chapters to unlock
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        .chapter-grid {
          padding: 40px 0 80px 0;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .section-header {
          text-align: center;
          margin-bottom: 48px;
        }

        .section-title {
          font-size: 2.5rem;
          font-weight: 700;
          color: #2c3e50;
          margin-bottom: 12px;
        }

        .section-subtitle {
          font-size: 1.125rem;
          color: #6c757d;
          margin: 0;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
          gap: 24px;
        }

        .chapter-card {
          background: white;
          border: 2px solid transparent;
          border-radius: 16px;
          overflow: hidden;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        .chapter-card:hover:not(.locked) {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
          border-color: #3498db;
        }

        .chapter-card.current {
          border-color: #3498db;
          background: linear-gradient(135deg, white 0%, rgba(52, 152, 219, 0.03) 100%);
        }

        .chapter-card.completed {
          border-color: #27ae60;
          background: linear-gradient(135deg, white 0%, rgba(39, 174, 96, 0.03) 100%);
        }

        .chapter-card.locked {
          opacity: 0.6;
          cursor: not-allowed;
          background: #f8f9fa;
        }

        .chapter-card.selected {
          transform: translateY(-6px);
          box-shadow: 0 12px 32px rgba(52, 152, 219, 0.2);
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          padding: 24px 24px 0 24px;
        }

        .chapter-number {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 48px;
          height: 48px;
          background: #f8f9fa;
          border-radius: 50%;
          font-weight: 700;
          font-size: 1.25rem;
          color: #2c3e50;
        }

        .chapter-card.current .chapter-number {
          background: #3498db;
          color: white;
        }

        .chapter-card.completed .chapter-number {
          background: #27ae60;
          color: white;
        }

        .chapter-card.locked .chapter-number {
          background: #e9ecef;
          color: #adb5bd;
        }

        .status-indicator {
          position: absolute;
          bottom: -4px;
          right: -4px;
          width: 18px;
          height: 18px;
          background: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 10px;
        }

        .chapter-meta {
          display: flex;
          flex-direction: column;
          gap: 8px;
          align-items: flex-end;
        }

        .difficulty-badge {
          padding: 4px 8px;
          border-radius: 12px;
          color: white;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .duration {
          font-size: 0.875rem;
          color: #6c757d;
        }

        .card-content {
          padding: 20px 24px;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .title-section {
          margin-bottom: 16px;
        }

        .chapter-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #2c3e50;
          margin-bottom: 4px;
        }

        .chapter-subtitle {
          font-size: 1rem;
          color: #6c757d;
          font-style: italic;
          margin: 0;
        }

        .character-preview {
          display: flex;
          gap: 8px;
          margin-bottom: 16px;
          justify-content: center;
        }

        .character-display {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(52, 152, 219, 0.1);
          border-radius: 8px;
        }

        :global(.character-mini) {
          font-size: 1.5rem !important;
        }

        .chapter-description {
          font-size: 0.9rem;
          line-height: 1.6;
          color: #495057;
          margin-bottom: 16px;
          flex: 1;
        }

        .chapter-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-bottom: 8px;
        }

        .concept-tag {
          padding: 4px 8px;
          background: rgba(52, 152, 219, 0.1);
          color: #3498db;
          border-radius: 12px;
          font-size: 0.75rem;
          font-weight: 500;
        }

        .card-footer {
          padding: 16px 24px;
          border-top: 1px solid #f1f3f4;
          background: #fafbfc;
        }

        .chapter-theme {
          font-size: 0.8rem;
          color: #6c757d;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          font-weight: 600;
        }

        .locked-message {
          font-size: 0.8rem;
          color: #e74c3c;
          margin-top: 4px;
        }

        /* Dark theme */
        :global(.theme-dark) .section-title {
          color: #ededed;
        }

        :global(.theme-dark) .section-subtitle {
          color: #adb5bd;
        }

        :global(.theme-dark) .chapter-card {
          background: #495057;
          border-color: transparent;
        }

        :global(.theme-dark) .chapter-card.current {
          background: linear-gradient(135deg, #495057 0%, rgba(52, 152, 219, 0.1) 100%);
        }

        :global(.theme-dark) .chapter-card.completed {
          background: linear-gradient(135deg, #495057 0%, rgba(39, 174, 96, 0.1) 100%);
        }

        :global(.theme-dark) .chapter-card.locked {
          background: #6c757d;
        }

        :global(.theme-dark) .chapter-number {
          background: #6c757d;
          color: #ededed;
        }

        :global(.theme-dark) .chapter-title {
          color: #ededed;
        }

        :global(.theme-dark) .chapter-subtitle {
          color: #adb5bd;
        }

        :global(.theme-dark) .chapter-description {
          color: #ced4da;
        }

        :global(.theme-dark) .duration {
          color: #adb5bd;
        }

        :global(.theme-dark) .chapter-theme {
          color: #adb5bd;
        }

        :global(.theme-dark) .card-footer {
          background: #6c757d;
          border-top-color: #495057;
        }

        /* Mobile responsive */
        @media (max-width: 768px) {
          .container {
            padding: 0 16px;
          }

          .section-title {
            font-size: 2rem;
          }

          .grid {
            grid-template-columns: 1fr;
            gap: 16px;
          }

          .card-header {
            padding: 20px 20px 0 20px;
          }

          .card-content {
            padding: 16px 20px;
          }

          .card-footer {
            padding: 12px 20px;
          }

          .chapter-title {
            font-size: 1.25rem;
          }

          .character-preview {
            margin-bottom: 12px;
          }

          .character-display {
            width: 32px;
            height: 32px;
          }

          :global(.character-mini) {
            font-size: 1.2rem !important;
          }
        }

        /* Accessibility */
        .chapter-card:focus {
          outline: 2px solid #3498db;
          outline-offset: 2px;
        }

        .chapter-card.locked:focus {
          outline-color: #adb5bd;
        }

        /* Reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .chapter-card {
            transition: none;
          }

          .chapter-card:hover {
            transform: none;
          }

          .chapter-card.selected {
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}

export default ChapterGrid;