'use client';

import React from 'react';
import { StoryOverview } from '@/components/About/StoryOverview';
import { Credits } from '@/components/About/Credits';
import { TechnicalDetails } from '@/components/About/TechnicalDetails';
import { ContactSupport } from '@/components/About/ContactSupport';

export default function AboutPage() {
  return (
    <div className="about-page">
      {/* Story Overview */}
      <StoryOverview />

      {/* Credits */}
      <Credits />

      {/* Technical Details */}
      <TechnicalDetails />

      {/* Contact & Support */}
      <ContactSupport />

      <style jsx>{`
        .about-page {
          min-height: calc(100vh - 64px);
          background: linear-gradient(
            135deg,
            #f8f9fa 0%,
            #e9ecef 50%,
            #f8f9fa 100%
          );
        }

        /* Dark theme */
        :global(.theme-dark) .about-page {
          background: linear-gradient(
            135deg,
            #1a1a1a 0%,
            #2a2a2a 50%,
            #1a1a1a 100%
          );
        }
      `}</style>
    </div>
  );
}