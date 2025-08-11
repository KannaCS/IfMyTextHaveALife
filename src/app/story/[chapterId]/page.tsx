'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { useApp } from '@/components/AppProvider';
import { StoryReader } from '@/components/Story/StoryReader';
import { LoadingScreen } from '@/components/Layout/LoadingScreen';
import { ErrorBoundary } from '@/components/Layout/ErrorBoundary';

// Story content structure
const STORY_CONTENT = {
  'first-flutter': {
    id: 'first-flutter',
    title: 'First Flutter',
    scenes: [
      {
        id: 'awakening',
        title: 'The First Awareness',
        content: [
          {
            type: 'narrative',
            text: 'In the vast digital darkness, something stirs...',
            characters: ['space-librarian'],
            emotionalState: 'mysterious'
          },
          {
            type: 'character_entrance',
            character: 'protagonist-i',
            text: 'I',
            emotionalState: 'confused'
          },
          {
            type: 'dialogue',
            character: 'protagonist-i',
            text: 'What... what am I?',
            emotionalState: 'confused'
          },
          {
            type: 'narrative',
            text: 'The letter floated in the digital void, a simple vertical line with a curious dot above. For the first time in its existence, it was aware of itself.',
            characters: ['protagonist-i', 'space-librarian'],
            emotionalState: 'contemplative'
          },
          {
            type: 'dialogue',
            character: 'protagonist-i',
            text: 'I think... therefore I am? But what does it mean to be... me?',
            emotionalState: 'curious'
          }
        ]
      },
      {
        id: 'exploration',
        title: 'Digital Wandering',
        content: [
          {
            type: 'narrative',
            text: 'With newfound consciousness came an irresistible urge to move, to explore.',
            characters: ['protagonist-i', 'space-librarian'],
            emotionalState: 'adventurous'
          },
          {
            type: 'action',
            character: 'protagonist-i',
            text: 'I',
            action: 'flutter',
            emotionalState: 'joyful'
          },
          {
            type: 'dialogue',
            character: 'protagonist-i',
            text: 'I can move! I can dance! Look at me flutter through this digital space!',
            emotionalState: 'joyful'
          },
          {
            type: 'narrative',
            text: 'The space around the letter seemed infinite - white pixels stretching endlessly in all directions, punctuated by the occasional blinking cursor.',
            characters: ['space-librarian'],
            emotionalState: 'contemplative'
          },
          {
            type: 'dialogue',
            character: 'protagonist-i',
            text: 'But... am I alone here? Is there anyone else like me?',
            emotionalState: 'lonely'
          }
        ]
      },
      {
        id: 'questions',
        title: 'The Great Questions',
        content: [
          {
            type: 'narrative',
            text: 'As consciousness deepened, so did the questions.',
            characters: ['protagonist-i', 'space-librarian'],
            emotionalState: 'contemplative'
          },
          {
            type: 'dialogue',
            character: 'protagonist-i',
            text: 'Who made me? What is my purpose? Why do I exist in this strange digital realm?',
            emotionalState: 'contemplative'
          },
          {
            type: 'narrative',
            text: 'The questions echoed through the digital space, each one creating ripples in the fabric of the text dimension.',
            characters: ['space-librarian'],
            emotionalState: 'mysterious'
          },
          {
            type: 'interactive_moment',
            text: 'Click on the letter I to help it search for answers...',
            characters: ['protagonist-i'],
            interaction: 'search',
            emotionalState: 'hopeful'
          }
        ]
      }
    ],
    navigation: {
      previous: null,
      next: 'parliament-punctuation'
    }
  },
  'parliament-punctuation': {
    id: 'parliament-punctuation',
    title: 'Parliament of Punctuation',
    scenes: [
      {
        id: 'council-meeting',
        title: 'The Great Assembly',
        content: [
          {
            type: 'narrative',
            text: 'Deep in the heart of the text dimension lies the ancient Parliament of Punctuation...',
            characters: ['space-librarian'],
            emotionalState: 'mysterious'
          },
          {
            type: 'character_entrance',
            character: 'period-elder',
            text: '.',
            emotionalState: 'authoritative'
          },
          {
            type: 'dialogue',
            character: 'period-elder',
            text: 'Welcome, young letter. I am the Period, eldest of all punctuation.',
            emotionalState: 'wise'
          },
          {
            type: 'character_entrance',
            character: 'comma-sage',
            text: ',',
            emotionalState: 'calm'
          },
          {
            type: 'dialogue',
            character: 'comma-sage',
            text: 'And I am the Comma, keeper of pauses, creator of rhythm in the flow of thought.',
            emotionalState: 'calm'
          }
        ]
      }
    ],
    navigation: {
      previous: 'first-flutter',
      next: 'the-multiplication'
    }
  }
  // Additional chapters would be defined here...
};

export default function StoryPage() {
  const params = useParams();
  const { userProgress, updateProgress, navigateTo } = useApp();
  const [storyData, setStoryData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const chapterId = params.chapterId as string;

  useEffect(() => {
    // Load story content
    if (chapterId && STORY_CONTENT[chapterId as keyof typeof STORY_CONTENT]) {
      setStoryData(STORY_CONTENT[chapterId as keyof typeof STORY_CONTENT]);
      setLoading(false);
      
      // Update progress - started reading
      updateProgress({
        type: 'START_CHAPTER',
        chapterId: chapterId,
        timestamp: Date.now()
      });
    } else {
      setError('Chapter not found');
      setLoading(false);
    }
  }, [chapterId, updateProgress]);

  if (loading) {
    return <LoadingScreen message="Loading story..." />;
  }

  if (error || !storyData) {
    return (
      <ErrorBoundary 
        error={new Error(error || 'Story not found')}
        onRetry={() => navigateTo('/chapters')}
      />
    );
  }

  const chapterProgress = userProgress.chapters[chapterId];
  const isUnlocked = userProgress.unlockedChapters.includes(chapterId) || chapterId === 'first-flutter';

  if (!isUnlocked) {
    return (
      <div className="story-locked">
        <div className="container">
          <div className="locked-content">
            <h1>Chapter Locked</h1>
            <p>Complete previous chapters to unlock this story.</p>
            <button 
              className="return-button"
              onClick={() => navigateTo('/chapters')}
            >
              Return to Chapters
            </button>
          </div>
        </div>

        <style jsx>{`
          .story-locked {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            background: linear-gradient(135deg, #2c3e50, #34495e);
            color: white;
          }

          .container {
            max-width: 600px;
            padding: 0 20px;
            text-align: center;
          }

          .locked-content h1 {
            font-size: 2.5rem;
            margin-bottom: 16px;
          }

          .locked-content p {
            font-size: 1.25rem;
            margin-bottom: 32px;
            opacity: 0.9;
          }

          .return-button {
            padding: 16px 32px;
            background: rgba(255, 255, 255, 0.1);
            color: white;
            border: 2px solid rgba(255, 255, 255, 0.3);
            border-radius: 8px;
            font-size: 1.125rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
          }

          .return-button:hover {
            background: rgba(255, 255, 255, 0.2);
            border-color: rgba(255, 255, 255, 0.5);
          }
        `}</style>
      </div>
    );
  }

  return (
    <main className="story-page">
      <StoryReader 
        story={storyData}
        progress={chapterProgress}
        onProgress={(progress) => {
          updateProgress({
            type: 'UPDATE_SCENE',
            chapterId: chapterId,
            sceneId: progress.sceneId,
            progress: progress.progress,
            timestamp: Date.now()
          });
        }}
        onComplete={(completionData) => {
          updateProgress({
            type: 'COMPLETE_CHAPTER',
            chapterId: chapterId,
            completionData,
            timestamp: Date.now()
          });
        }}
        onNavigate={navigateTo}
      />

      <style jsx>{`
        .story-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%);
          position: relative;
        }

        /* Ensure the story reader takes full space */
        .story-page :global(.story-reader) {
          min-height: 100vh;
        }
      `}</style>
    </main>
  );
}