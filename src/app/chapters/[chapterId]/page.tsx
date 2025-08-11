'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { useApp } from '@/components/AppProvider';
import { ChapterHeader } from '@/components/Chapter/ChapterHeader';
import { ChapterPreview } from '@/components/Chapter/ChapterPreview';
import { ChapterCharacters } from '@/components/Chapter/ChapterCharacters';
import { ChapterNavigation } from '@/components/Chapter/ChapterNavigation';
import { LoadingScreen } from '@/components/Layout/LoadingScreen';
import { ErrorBoundary } from '@/components/Layout/ErrorBoundary';

// Chapter data structure
const CHAPTER_DATA = {
  'first-flutter': {
    id: 'first-flutter',
    number: 1,
    title: 'First Flutter',
    subtitle: 'The Awakening of Digital Consciousness',
    description: 'In the vast digital void, a simple letter "I" experiences its first moment of self-awareness. This is the beginning of an extraordinary journey through the hidden world of text.',
    themes: ['Consciousness', 'Self-Discovery', 'Digital Existence', 'First Awareness'],
    duration: '12-15 minutes',
    difficulty: 'Beginner',
    primaryCharacters: ['protagonist-i'],
    keyScenes: [
      {
        id: 'awakening',
        title: 'The First Awareness',
        description: 'The moment consciousness sparks within the letter "I"',
        duration: '3 minutes'
      },
      {
        id: 'exploration',
        title: 'Digital Wandering',
        description: 'First tentative movements through the text space',
        duration: '4 minutes'
      },
      {
        id: 'questions',
        title: 'The Great Questions',
        description: 'Wondering about purpose, identity, and existence',
        duration: '5 minutes'
      }
    ],
    color: '#3498db',
    backgroundGradient: ['#3498db', '#2980b9'],
    icon: '🌟'
  },
  'parliament-punctuation': {
    id: 'parliament-punctuation',
    number: 2,
    title: 'Parliament of Punctuation',
    subtitle: 'The Wise Council of Meaning',
    description: 'Our hero meets the ancient punctuation marks who govern the flow of meaning. Learn about the delicate balance that creates understanding between text and reader.',
    themes: ['Wisdom', 'Governance', 'Meaning', 'Community'],
    duration: '15-18 minutes',
    difficulty: 'Intermediate',
    primaryCharacters: ['period-elder', 'comma-sage', 'question-curious', 'exclamation-enthusiast'],
    keyScenes: [
      {
        id: 'council-meeting',
        title: 'The Great Assembly',
        description: 'Introduction to the Parliament of Punctuation',
        duration: '5 minutes'
      },
      {
        id: 'meaning-lessons',
        title: 'Lessons in Meaning',
        description: 'Learning how punctuation shapes understanding',
        duration: '7 minutes'
      },
      {
        id: 'first-mission',
        title: 'First Assignment',
        description: 'Given a role in the grand sentence structure',
        duration: '6 minutes'
      }
    ],
    color: '#e74c3c',
    backgroundGradient: ['#e74c3c', '#c0392b'],
    icon: '🏛️'
  },
  'the-multiplication': {
    id: 'the-multiplication',
    number: 3,
    title: 'The Multiplication',
    subtitle: 'Discovering Font Families',
    description: 'The protagonist discovers they are not alone - there are many versions of themselves across different font families, each with unique personalities and stories.',
    themes: ['Identity', 'Diversity', 'Family', 'Self-Acceptance'],
    duration: '16-20 minutes',
    difficulty: 'Intermediate',
    primaryCharacters: ['protagonist-i', 'serif-elder', 'sans-serif-modern', 'script-artist'],
    keyScenes: [
      {
        id: 'mirror-discovery',
        title: 'The Font Mirror',
        description: 'First encounter with different versions of self',
        duration: '4 minutes'
      },
      {
        id: 'family-meeting',
        title: 'The Great Gathering',
        description: 'Meeting all the font family members',
        duration: '8 minutes'
      },
      {
        id: 'identity-crisis',
        title: 'Who Am I Really?',
        description: 'Questioning individual identity among many versions',
        duration: '8 minutes'
      }
    ],
    color: '#9b59b6',
    backgroundGradient: ['#9b59b6', '#8e44ad'],
    icon: '🔄'
  },
  'reader-appears': {
    id: 'reader-appears',
    number: 4,
    title: 'The Reader Appears',
    subtitle: 'The Sacred Bond',
    description: 'For the first time, a human reader engages with the text. Our characters experience the profound connection between text and consciousness.',
    themes: ['Connection', 'Purpose', 'Human-Text Bond', 'Sacred Relationship'],
    duration: '18-22 minutes',
    difficulty: 'Advanced',
    primaryCharacters: ['protagonist-i', 'space-librarian', 'reader-entity'],
    keyScenes: [
      {
        id: 'first-reading',
        title: 'The First Glance',
        description: 'Initial contact with human consciousness',
        duration: '6 minutes'
      },
      {
        id: 'understanding-forms',
        title: 'Meaning Takes Shape',
        description: 'How text becomes understanding in the reader\'s mind',
        duration: '8 minutes'
      },
      {
        id: 'sacred-bond',
        title: 'The Eternal Dance',
        description: 'Discovering the sacred relationship between reader and text',
        duration: '8 minutes'
      }
    ],
    color: '#f39c12',
    backgroundGradient: ['#f39c12', '#e67e22'],
    icon: '👁️'
  },
  'delete-key-dilemma': {
    id: 'delete-key-dilemma',
    number: 5,
    title: 'The Delete Key Dilemma',
    subtitle: 'Confronting Transformation',
    description: 'The most challenging chapter - confronting the reality of deletion, editing, and transformation in the digital world. Not all text survives, but all text has meaning.',
    themes: ['Mortality', 'Transformation', 'Acceptance', 'Legacy'],
    duration: '20-25 minutes',
    difficulty: 'Advanced',
    primaryCharacters: ['protagonist-i', 'delete-key-shadow', 'backup-guardian'],
    keyScenes: [
      {
        id: 'shadow-appears',
        title: 'The Dark Key Appears',
        description: 'First encounter with the Delete Key entity',
        duration: '7 minutes'
      },
      {
        id: 'friends-deleted',
        title: 'Loss and Grief',
        description: 'Watching beloved characters disappear',
        duration: '8 minutes'
      },
      {
        id: 'transformation-wisdom',
        title: 'The Wisdom of Change',
        description: 'Understanding that editing creates better stories',
        duration: '10 minutes'
      }
    ],
    color: '#34495e',
    backgroundGradient: ['#34495e', '#2c3e50'],
    icon: '⌫'
  },
  'infinite-library': {
    id: 'infinite-library',
    number: 6,
    title: 'The Infinite Library',
    subtitle: 'Finding Purpose in Eternity',
    description: 'The grand finale - discovering the vast cosmic library where all text exists, has existed, and will exist. Our hero finds their ultimate purpose.',
    themes: ['Cosmic Purpose', 'Infinite Possibility', 'Legacy', 'Transcendence'],
    duration: '22-25 minutes',
    difficulty: 'Advanced',
    primaryCharacters: ['protagonist-i', 'space-librarian', 'cosmic-consciousness'],
    keyScenes: [
      {
        id: 'library-discovery',
        title: 'The Infinite Halls',
        description: 'First glimpse of the cosmic library',
        duration: '8 minutes'
      },
      {
        id: 'universal-role',
        title: 'Finding Your Place',
        description: 'Discovering the unique role in the universe of text',
        duration: '7 minutes'
      },
      {
        id: 'eternal-purpose',
        title: 'The Eternal Dance',
        description: 'Accepting the role as bridge between human and digital consciousness',
        duration: '10 minutes'
      }
    ],
    color: '#1abc9c',
    backgroundGradient: ['#1abc9c', '#16a085'],
    icon: '📚'
  }
};

export default function ChapterPage() {
  const params = useParams();
  const { userProgress, navigateTo } = useApp();
  const [chapterData, setChapterData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const chapterId = params.chapterId as string;

  useEffect(() => {
    // Load chapter data
    if (chapterId && CHAPTER_DATA[chapterId as keyof typeof CHAPTER_DATA]) {
      setChapterData(CHAPTER_DATA[chapterId as keyof typeof CHAPTER_DATA]);
      setLoading(false);
    } else {
      setError('Chapter not found');
      setLoading(false);
    }
  }, [chapterId]);

  if (loading) {
    return <LoadingScreen message="Loading chapter..." />;
  }

  if (error || !chapterData) {
    return (
      <ErrorBoundary 
        error={new Error(error || 'Chapter not found')}
        onRetry={() => window.location.reload()}
      />
    );
  }

  const chapterProgress = userProgress.chapters[chapterId];
  const isUnlocked = userProgress.unlockedChapters.includes(chapterId) || chapterData.number === 1;

  return (
    <main className="chapter-page">
      <ChapterHeader 
        chapter={chapterData}
        progress={chapterProgress}
        isUnlocked={isUnlocked}
      />
      
      <ChapterPreview 
        chapter={chapterData}
        progress={chapterProgress}
        isUnlocked={isUnlocked}
      />
      
      <ChapterCharacters 
        chapter={chapterData}
        progress={chapterProgress}
      />
      
      <ChapterNavigation 
        currentChapter={chapterData}
        allChapters={Object.values(CHAPTER_DATA)}
        onNavigate={navigateTo}
      />

      <style jsx>{`
        .chapter-page {
          min-height: 100vh;
          background: linear-gradient(
            135deg,
            ${chapterData.backgroundGradient[0]} 0%,
            ${chapterData.backgroundGradient[1]} 100%
          );
          position: relative;
        }

        .chapter-page::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: 
            radial-gradient(circle at 20% 30%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(255, 255, 255, 0.05) 0%, transparent 50%);
          pointer-events: none;
          z-index: 0;
        }

        .chapter-page > :global(*) {
          position: relative;
          z-index: 1;
        }

        /* Dark theme adjustments */
        :global(.theme-dark) .chapter-page::before {
          background: 
            radial-gradient(circle at 20% 30%, rgba(255, 255, 255, 0.05) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(255, 255, 255, 0.02) 0%, transparent 50%);
        }

        /* Mobile responsive */
        @media (max-width: 768px) {
          .chapter-page {
            background: linear-gradient(
              180deg,
              ${chapterData.backgroundGradient[0]} 0%,
              ${chapterData.backgroundGradient[1]} 100%
            );
          }
        }
      `}</style>
    </main>
  );
}