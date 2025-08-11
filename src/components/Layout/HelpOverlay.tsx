'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface HelpOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  currentRoute: string;
}

interface HelpSection {
  title: string;
  content: string[];
  shortcuts?: Array<{ key: string; description: string }>;
}

export function HelpOverlay({ isOpen, onClose, currentRoute }: HelpOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // Handle overlay animation
  useEffect(() => {
    if (!overlayRef.current || !contentRef.current) return;

    if (isOpen) {
      gsap.set(overlayRef.current, { display: 'flex' });
      gsap.fromTo(overlayRef.current, 
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: 'power2.out' }
      );
      gsap.fromTo(contentRef.current,
        { scale: 0.9, y: 20, opacity: 0 },
        { scale: 1, y: 0, opacity: 1, duration: 0.3, ease: 'back.out(1.7)', delay: 0.1 }
      );
    } else {
      gsap.to(contentRef.current, {
        scale: 0.9,
        y: 20,
        opacity: 0,
        duration: 0.2,
        ease: 'power2.in',
      });
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.2,
        ease: 'power2.in',
        delay: 0.1,
        onComplete: () => {
          gsap.set(overlayRef.current!, { display: 'none' });
        },
      });
    }
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Generate help content based on current route
  const getHelpContent = (): HelpSection[] => {
    const baseContent: HelpSection[] = [
      {
        title: "Getting Started",
        content: [
          "Welcome to 'If My Text Have A Life' - an interactive story about consciousness and the secret lives of letters.",
          "Navigate through chapters using the sidebar or chapter navigation.",
          "Interact with animated text by hovering, clicking, or touching characters.",
          "Your progress is automatically saved as you read.",
        ],
      },
      {
        title: "Keyboard Shortcuts",
        shortcuts: [
          { key: "Ctrl+H", description: "Open/close help" },
          { key: "Ctrl+S", description: "Open/close settings" },
          { key: "Ctrl+M", description: "Open/close navigation" },
          { key: "Ctrl+F", description: "Toggle fullscreen" },
          { key: "Esc", description: "Close overlays" },
          { key: "Space/Enter", description: "Skip dialogue (when available)" },
        ],
      },
      {
        title: "Accessibility",
        content: [
          "This story includes comprehensive accessibility features.",
          "Enable 'Reduced Motion' in settings to minimize animations.",
          "Use 'High Contrast' mode for better visibility.",
          "Adjust font size in the accessibility settings.",
          "All interactive elements are keyboard navigable.",
          "Screen readers are supported with detailed descriptions.",
        ],
      },
    ];

    // Add route-specific content
    if (currentRoute === '/' || currentRoute === '') {
      baseContent.unshift({
        title: "Home Page",
        content: [
          "From here, you can start or continue your story journey.",
          "Preview characters and explore the story concept.",
          "Access all chapters and view your reading progress.",
        ],
      });
    } else if (currentRoute.startsWith('/chapter') || currentRoute.startsWith('/story')) {
      baseContent.unshift({
        title: "Reading the Story",
        content: [
          "Click or hover over animated letters to interact with them.",
          "Each character has unique personality and animations.",
          "Use playback controls to adjust animation speed or pause/play.",
          "Progress automatically saves - you can return anytime.",
          "Look for visual cues indicating interactive elements.",
        ],
        shortcuts: [
          { key: "Click", description: "Interact with characters" },
          { key: "Space", description: "Skip current animation" },
          { key: "←/→", description: "Navigate between scenes" },
        ],
      });
    } else if (currentRoute === '/chapters') {
      baseContent.unshift({
        title: "Chapter Selection",
        content: [
          "Browse all story chapters and track your progress.",
          "Completed chapters show a checkmark.",
          "Your current chapter is highlighted.",
          "Future chapters unlock as you progress through the story.",
        ],
      });
    }

    return baseContent;
  };

  const helpSections = getHelpContent();

  if (!isOpen) return null;

  return (
    <div
      ref={overlayRef}
      className="help-overlay"
      onClick={(e) => {
        if (e.target === overlayRef.current) {
          onClose();
        }
      }}
      role="dialog"
      aria-labelledby="help-title"
      aria-modal="true"
      style={{ display: 'none' }}
    >
      <div ref={contentRef} className="help-content">
        <div className="help-header">
          <h2 id="help-title" className="help-title">Help & Guide</h2>
          <button
            className="close-button"
            onClick={onClose}
            aria-label="Close help"
          >
            ✕
          </button>
        </div>

        <div className="help-body">
          {helpSections.map((section, index) => (
            <div key={index} className="help-section">
              <h3 className="section-title">{section.title}</h3>
              
              {section.content && (
                <div className="section-content">
                  {section.content.map((paragraph, pIndex) => (
                    <p key={pIndex} className="content-paragraph">
                      {paragraph}
                    </p>
                  ))}
                </div>
              )}

              {section.shortcuts && (
                <div className="shortcuts-list">
                  {section.shortcuts.map((shortcut, sIndex) => (
                    <div key={sIndex} className="shortcut-item">
                      <kbd className="shortcut-key">{shortcut.key}</kbd>
                      <span className="shortcut-description">{shortcut.description}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Story-specific tips */}
          <div className="help-section">
            <h3 className="section-title">Story Tips</h3>
            <div className="tips-grid">
              <div className="tip-item">
                <div className="tip-icon">💡</div>
                <div className="tip-content">
                  <strong>Take Your Time</strong>
                  <p>The story is designed to be savored. Don't rush through the animations.</p>
                </div>
              </div>
              <div className="tip-item">
                <div className="tip-icon">🎭</div>
                <div className="tip-content">
                  <strong>Character Personalities</strong>
                  <p>Each letter and punctuation mark has unique traits. Observe their behavior!</p>
                </div>
              </div>
              <div className="tip-item">
                <div className="tip-icon">📱</div>
                <div className="tip-content">
                  <strong>Mobile Friendly</strong>
                  <p>The story adapts to touch interactions on mobile devices.</p>
                </div>
              </div>
              <div className="tip-item">
                <div className="tip-icon">🔖</div>
                <div className="tip-content">
                  <strong>Bookmarks</strong>
                  <p>Save memorable moments using the bookmark feature in navigation.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="help-section">
            <h3 className="section-title">Need More Help?</h3>
            <div className="contact-info">
              <p>If you encounter any issues or have questions about the story:</p>
              <div className="contact-links">
                <button 
                  className="contact-button"
                  onClick={() => window.open('mailto:support@ifmytexthavealife.com')}
                >
                  📧 Contact Support
                </button>
                <button 
                  className="contact-button"
                  onClick={() => window.open('https://github.com/ifmytexthavealife/issues', '_blank')}
                >
                  🐛 Report Issue
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .help-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(4px);
          z-index: 3000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .help-content {
          background: white;
          border-radius: 12px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
          max-width: 700px;
          width: 100%;
          max-height: 90vh;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .help-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 20px 24px;
          border-bottom: 1px solid #e9ecef;
          background: #f8f9fa;
          border-radius: 12px 12px 0 0;
        }

        .help-title {
          font-size: 20px;
          font-weight: 600;
          color: #2c3e50;
          margin: 0;
        }

        .close-button {
          width: 36px;
          height: 36px;
          border: none;
          background: transparent;
          border-radius: 6px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #6c757d;
          font-size: 18px;
          transition: all 0.2s ease;
        }

        .close-button:hover {
          background: rgba(0, 0, 0, 0.05);
          color: #2c3e50;
        }

        .help-body {
          padding: 24px;
          overflow-y: auto;
          flex: 1;
        }

        .help-section {
          margin-bottom: 32px;
        }

        .section-title {
          font-size: 18px;
          font-weight: 600;
          color: #2c3e50;
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .section-title::before {
          content: '';
          width: 4px;
          height: 20px;
          background: #3498db;
          border-radius: 2px;
        }

        .section-content {
          margin-bottom: 16px;
        }

        .content-paragraph {
          font-size: 14px;
          line-height: 1.6;
          color: #495057;
          margin-bottom: 12px;
        }

        .content-paragraph:last-child {
          margin-bottom: 0;
        }

        .shortcuts-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .shortcut-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 8px 12px;
          background: #f8f9fa;
          border-radius: 6px;
        }

        .shortcut-key {
          background: #e9ecef;
          color: #495057;
          padding: 4px 8px;
          border-radius: 4px;
          font-family: monospace;
          font-size: 12px;
          font-weight: 600;
          min-width: 60px;
          text-align: center;
          border: 1px solid #dee2e6;
        }

        .shortcut-description {
          font-size: 13px;
          color: #6c757d;
        }

        .tips-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 16px;
        }

        .tip-item {
          display: flex;
          gap: 12px;
          padding: 16px;
          background: #f8f9fa;
          border-radius: 8px;
          border-left: 4px solid #27ae60;
        }

        .tip-icon {
          font-size: 20px;
          flex-shrink: 0;
        }

        .tip-content strong {
          font-size: 14px;
          color: #2c3e50;
          display: block;
          margin-bottom: 4px;
        }

        .tip-content p {
          font-size: 12px;
          color: #6c757d;
          line-height: 1.4;
          margin: 0;
        }

        .contact-info {
          text-align: center;
        }

        .contact-info p {
          font-size: 14px;
          color: #6c757d;
          margin-bottom: 16px;
        }

        .contact-links {
          display: flex;
          gap: 12px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .contact-button {
          padding: 10px 16px;
          background: #3498db;
          color: white;
          border: none;
          border-radius: 6px;
          font-size: 13px;
          cursor: pointer;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .contact-button:hover {
          background: #2980b9;
          transform: translateY(-1px);
        }

        /* Dark theme */
        :global(.theme-dark) .help-content {
          background: #2a2a2a;
        }

        :global(.theme-dark) .help-header {
          background: #1a1a1a;
          border-bottom-color: #495057;
        }

        :global(.theme-dark) .help-title {
          color: #ededed;
        }

        :global(.theme-dark) .close-button {
          color: #adb5bd;
        }

        :global(.theme-dark) .close-button:hover {
          background: rgba(255, 255, 255, 0.05);
          color: #ededed;
        }

        :global(.theme-dark) .section-title {
          color: #ededed;
        }

        :global(.theme-dark) .content-paragraph {
          color: #ced4da;
        }

        :global(.theme-dark) .shortcut-item {
          background: #495057;
        }

        :global(.theme-dark) .shortcut-key {
          background: #6c757d;
          color: #ededed;
          border-color: #adb5bd;
        }

        :global(.theme-dark) .shortcut-description {
          color: #ced4da;
        }

        :global(.theme-dark) .tip-item {
          background: #495057;
        }

        :global(.theme-dark) .tip-content strong {
          color: #ededed;
        }

        :global(.theme-dark) .tip-content p {
          color: #ced4da;
        }

        :global(.theme-dark) .contact-info p {
          color: #ced4da;
        }

        /* Mobile responsive */
        @media (max-width: 768px) {
          .help-overlay {
            padding: 10px;
          }

          .help-content {
            max-height: 95vh;
          }

          .help-header {
            padding: 16px 20px;
          }

          .help-title {
            font-size: 18px;
          }

          .help-body {
            padding: 20px;
          }

          .tips-grid {
            grid-template-columns: 1fr;
            gap: 12px;
          }

          .contact-links {
            flex-direction: column;
          }

          .contact-button {
            width: 100%;
            justify-content: center;
          }
        }

        /* Reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .close-button,
          .contact-button {
            transition: none;
          }

          .contact-button:hover {
            transform: none;
          }
        }
      `}</style>
    </div>
  );
}

export default HelpOverlay;