'use client';

import React from 'react';
import { useApp } from '@/components/AppProvider';
import { StoryIntroduction } from '@/components/Home/StoryIntroduction';
import { CharacterPreview } from '@/components/Home/CharacterPreview';
import { GettingStarted } from '@/components/Home/GettingStarted';
import { ProgressOverview } from '@/components/Home/ProgressOverview';

export default function HomePage() {
  const { state, navigateTo } = useApp();

  const hasProgress = state.progression && (
    state.progression.completedChapters.length > 0 || 
    state.progression.currentChapter > 1 || 
    state.progression.timeSpent > 60
  );

  return (
    <div className="homepage">
      {/* Hero Section with Story Introduction */}
      <StoryIntroduction
        onStartStory={() => navigateTo('/story')}
        onExploreChapters={() => navigateTo('/chapters')}
        hasProgress={hasProgress}
      />

      {/* Progress Overview (if user has existing progress) */}
      {hasProgress && state.progression && (
        <ProgressOverview
          progression={state.progression}
          onContinueStory={() => navigateTo('/story')}
          onViewChapters={() => navigateTo('/chapters')}
        />
      )}

      {/* Character Preview Section */}
      <CharacterPreview
        onStartStory={() => navigateTo('/story')}
      />

      {/* Getting Started Section */}
      <GettingStarted
        onStartReading={() => navigateTo('/story')}
        onLearnMore={() => navigateTo('/about')}
        reducedMotion={state.settings.reducedMotion}
      />

      <style jsx>{`
        .homepage {
          min-height: calc(100vh - 64px);
          background: linear-gradient(
            135deg,
            #f8f9fa 0%,
            #e9ecef 50%,
            #f8f9fa 100%
          );
        }

        /* Dark theme */
        :global(.theme-dark) .homepage {
          background: linear-gradient(
            135deg,
            #1a1a1a 0%,
            #2a2a2a 50%,
            #1a1a1a 100%
          );
        }

        /* Responsive */
        @media (max-width: 768px) {
          .homepage {
            min-height: calc(100vh - 64px);
          }
        }
      `}</style>
    </div>
  );
}