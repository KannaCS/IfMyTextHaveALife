'use client';

import React from 'react';
import { useApp } from '@/components/AppProvider';
import { ChapterGrid } from '@/components/Chapters/ChapterGrid';
import { ChapterFilters } from '@/components/Chapters/ChapterFilters';
import { ProgressSummary } from '@/components/Chapters/ProgressSummary';

export default function ChaptersPage() {
  const { state, navigateTo } = useApp();

  const handleChapterSelect = (chapterId: number) => {
    navigateTo(`/chapter/${chapterId}`);
  };

  const handleStartStory = () => {
    navigateTo('/story');
  };

  return (
    <div className="chapters-page">
      {/* Progress Summary */}
      {state.progression && (
        <ProgressSummary
          progression={state.progression}
          onContinueStory={handleStartStory}
        />
      )}

      {/* Chapter Filters */}
      <ChapterFilters
        completedChapters={state.progression?.completedChapters || []}
        currentChapter={state.story.currentChapter}
      />

      {/* Chapters Grid */}
      <ChapterGrid
        currentChapter={state.story.currentChapter}
        completedChapters={state.progression?.completedChapters || []}
        onChapterSelect={handleChapterSelect}
        userPreferences={state.settings}
      />

      <style jsx>{`
        .chapters-page {
          min-height: calc(100vh - 64px);
          background: linear-gradient(
            135deg,
            #f8f9fa 0%,
            #e9ecef 50%,
            #f8f9fa 100%
          );
          padding: 20px 0;
        }

        /* Dark theme */
        :global(.theme-dark) .chapters-page {
          background: linear-gradient(
            135deg,
            #1a1a1a 0%,
            #2a2a2a 50%,
            #1a1a1a 100%
          );
        }

        /* Mobile responsive */
        @media (max-width: 768px) {
          .chapters-page {
            padding: 10px 0;
          }
        }
      `}</style>
    </div>
  );
}