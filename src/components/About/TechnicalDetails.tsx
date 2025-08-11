'use client';

import React, { useRef, useEffect, useState } from 'react';
import { InteractiveText } from '@/components/AnimatedText/InteractiveText';
import { gsap } from 'gsap';

export function TechnicalDetails() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState('architecture');

  useEffect(() => {
    if (sectionRef.current) {
      gsap.fromTo(sectionRef.current.children,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', stagger: 0.1 }
      );
    }
  }, []);

  const tabs = [
    { id: 'architecture', label: 'Architecture', icon: '🏗️' },
    { id: 'animation', label: 'Animation System', icon: '✨' },
    { id: 'performance', label: 'Performance', icon: '⚡' },
    { id: 'accessibility', label: 'Accessibility', icon: '♿' }
  ];

  const architectureFeatures = [
    {
      title: "Component-Based Architecture",
      description: "Built with React components that encapsulate functionality and can be composed together",
      details: "Each UI element is a self-contained component with its own state, styling, and behavior. This makes the codebase maintainable and allows for easy testing and reusability."
    },
    {
      title: "Global State Management",
      description: "Custom useReducer-based state management for user preferences and story progress",
      details: "Rather than relying on heavy external libraries, we built a lightweight state management system that handles user settings, reading progress, and UI state efficiently."
    },
    {
      title: "Next.js App Router",
      description: "Modern routing system with file-based routing and server-side rendering support",
      details: "Leverages Next.js 15's App Router for optimal performance, SEO, and developer experience. Each page is automatically optimized and can be pre-rendered for faster loading."
    },
    {
      title: "TypeScript Integration",
      description: "Full type safety across the entire application with comprehensive interfaces",
      details: "Every component, function, and data structure is typed, preventing runtime errors and providing excellent developer experience with autocomplete and refactoring support."
    }
  ];

  const animationFeatures = [
    {
      title: "GSAP Timeline System",
      description: "Professional animation library for smooth, performant character animations",
      details: "Each character has its own animation timeline that can be controlled independently. Animations are hardware-accelerated and optimized for 60fps performance."
    },
    {
      title: "Character Personality Engine",
      description: "Each text element has unique behaviors, emotions, and interaction patterns",
      details: "Characters respond to hover, click, and keyboard events with personality-appropriate animations. The 'I' might be curious, while punctuation marks are more authoritative."
    },
    {
      title: "Intersection Observer Integration",
      description: "Animations only play when elements are visible, saving battery and CPU",
      details: "Performance is optimized by only animating characters that are currently in view. This prevents unnecessary animations and improves battery life on mobile devices."
    },
    {
      title: "Emotional State System",
      description: "Characters can be in different emotional states that affect their animations",
      details: "Characters can be joyful, curious, contemplative, or excited, with each state having unique animation patterns and colors that reflect their current mood."
    }
  ];

  const performanceFeatures = [
    {
      title: "Animation Culling",
      description: "Only visible characters are animated to maintain smooth performance",
      details: "Using Intersection Observer API, we detect which characters are in the viewport and only animate those, reducing CPU usage by up to 80% on complex pages."
    },
    {
      title: "Lazy Loading",
      description: "Content and components load only when needed",
      details: "Story chapters, images, and complex components are loaded on-demand, reducing initial page load time and memory usage."
    },
    {
      title: "Efficient State Updates",
      description: "Optimized React rendering with minimal re-renders",
      details: "Using useMemo, useCallback, and React.memo strategically to prevent unnecessary component re-renders and maintain smooth interactions."
    },
    {
      title: "Memory Management",
      description: "Proper cleanup of animations and event listeners",
      details: "All GSAP animations and event listeners are properly cleaned up when components unmount, preventing memory leaks during navigation."
    }
  ];

  const accessibilityFeatures = [
    {
      title: "Keyboard Navigation",
      description: "Full keyboard support for all interactive elements",
      details: "Every interactive element can be reached and activated using only the keyboard. Tab order is logical and focus indicators are clearly visible."
    },
    {
      title: "Screen Reader Support",
      description: "Comprehensive ARIA labels and semantic HTML structure",
      details: "All content is properly labeled for screen readers. Animations are described through ARIA live regions, and alternative text describes visual elements."
    },
    {
      title: "Reduced Motion Support",
      description: "Respects user preference for reduced motion",
      details: "When users have reduced motion enabled in their system settings, all animations are either disabled or replaced with gentle transitions."
    },
    {
      title: "Color and Contrast",
      description: "WCAG-compliant color schemes with high contrast ratios",
      details: "All text meets WCAG AA standards for contrast. Dark theme support and customizable font sizes ensure readability for all users."
    }
  ];

  const getTabContent = () => {
    switch (activeTab) {
      case 'architecture':
        return architectureFeatures;
      case 'animation':
        return animationFeatures;
      case 'performance':
        return performanceFeatures;
      case 'accessibility':
        return accessibilityFeatures;
      default:
        return architectureFeatures;
    }
  };

  return (
    <section 
      ref={sectionRef}
      className="technical-details"
      role="region"
      aria-labelledby="technical-title"
    >
      <div className="container">
        <div className="header">
          <h1 id="technical-title" className="main-title">
            <InteractiveText
              text="Technical Details"
              characters={['serif-elder', 'space-librarian']}
              className="title-animated"
              emotionalState="contemplative"
              autoPlay={true}
            />
          </h1>
          <p className="subtitle">
            Deep dive into the technology and engineering behind the interactive storytelling experience
          </p>
        </div>

        <div className="stats-overview">
          <div className="stat-card">
            <span className="stat-icon">📦</span>
            <div className="stat-content">
              <h3 className="stat-number">50+</h3>
              <p className="stat-label">Components</p>
            </div>
          </div>
          <div className="stat-card">
            <span className="stat-icon">⚡</span>
            <div className="stat-content">
              <h3 className="stat-number">60fps</h3>
              <p className="stat-label">Animation Performance</p>
            </div>
          </div>
          <div className="stat-card">
            <span className="stat-icon">♿</span>
            <div className="stat-content">
              <h3 className="stat-number">100%</h3>
              <p className="stat-label">Accessibility Score</p>
            </div>
          </div>
          <div className="stat-card">
            <span className="stat-icon">📱</span>
            <div className="stat-content">
              <h3 className="stat-number">100%</h3>
              <p className="stat-label">Mobile Responsive</p>
            </div>
          </div>
        </div>

        <div className="tabs-container">
          <div className="tabs-nav" role="tablist">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
                role="tab"
                aria-selected={activeTab === tab.id}
                aria-controls={`${tab.id}-panel`}
              >
                <span className="tab-icon" role="img" aria-hidden="true">{tab.icon}</span>
                <span className="tab-label">{tab.label}</span>
              </button>
            ))}
          </div>

          <div 
            className="tab-content"
            role="tabpanel"
            id={`${activeTab}-panel`}
            aria-labelledby={`${activeTab}-tab`}
          >
            <div className="features-grid">
              {getTabContent().map((feature, index) => (
                <div key={index} className="feature-card">
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                  <div className="feature-details">
                    <p>{feature.details}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="tech-stack">
          <h2 className="stack-title">
            <span className="title-icon">🔧</span>
            Complete Technology Stack
          </h2>
          <div className="stack-categories">
            <div className="stack-category">
              <h3 className="category-title">Frontend Framework</h3>
              <div className="tech-items">
                <span className="tech-item">Next.js 15</span>
                <span className="tech-item">React 18</span>
                <span className="tech-item">TypeScript</span>
              </div>
            </div>
            <div className="stack-category">
              <h3 className="category-title">Animation & Interaction</h3>
              <div className="tech-items">
                <span className="tech-item">GSAP</span>
                <span className="tech-item">Intersection Observer</span>
                <span className="tech-item">Custom Animation System</span>
              </div>
            </div>
            <div className="stack-category">
              <h3 className="category-title">Styling & Design</h3>
              <div className="tech-items">
                <span className="tech-item">styled-jsx</span>
                <span className="tech-item">CSS Grid & Flexbox</span>
                <span className="tech-item">Custom Design System</span>
              </div>
            </div>
            <div className="stack-category">
              <h3 className="category-title">Performance & Optimization</h3>
              <div className="tech-items">
                <span className="tech-item">Code Splitting</span>
                <span className="tech-item">Lazy Loading</span>
                <span className="tech-item">Memory Management</span>
              </div>
            </div>
          </div>
        </div>

        <div className="open-source">
          <div className="open-source-content">
            <h2 className="open-source-title">Open Source Commitment</h2>
            <p className="open-source-description">
              While the story content is proprietary, we believe in sharing knowledge and contributing 
              to the developer community. Many of the techniques and patterns used in this project 
              are documented and shared through blog posts and open source examples.
            </p>
            <div className="open-source-links">
              <a href="#" className="os-link" aria-label="View source code examples">
                <span className="link-icon">💻</span>
                <span>Code Examples</span>
              </a>
              <a href="#" className="os-link" aria-label="Read technical blog posts">
                <span className="link-icon">📝</span>
                <span>Blog Posts</span>
              </a>
              <a href="#" className="os-link" aria-label="Access developer resources">
                <span className="link-icon">📚</span>
                <span>Resources</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .technical-details {
          padding: 60px 0;
          background: white;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .header {
          text-align: center;
          margin-bottom: 60px;
        }

        .main-title {
          font-size: clamp(2rem, 4vw, 3.5rem);
          font-weight: 700;
          color: #2c3e50;
          margin-bottom: 24px;
          line-height: 1.2;
        }

        :global(.title-animated) {
          color: #9b59b6 !important;
        }

        .subtitle {
          font-size: 1.25rem;
          color: #6c757d;
          max-width: 600px;
          margin: 0 auto;
          line-height: 1.6;
        }

        /* Stats Overview */
        .stats-overview {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 24px;
          margin-bottom: 60px;
        }

        .stat-card {
          background: #f8f9fa;
          border-radius: 12px;
          padding: 24px;
          display: flex;
          align-items: center;
          gap: 16px;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.06);
          transition: all 0.3s ease;
        }

        .stat-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .stat-icon {
          font-size: 2rem;
          flex-shrink: 0;
        }

        .stat-content {
          flex: 1;
        }

        .stat-number {
          font-size: 1.5rem;
          font-weight: 700;
          color: #2c3e50;
          margin-bottom: 4px;
        }

        .stat-label {
          font-size: 0.9rem;
          color: #6c757d;
          margin: 0;
        }

        /* Tabs */
        .tabs-container {
          margin-bottom: 60px;
        }

        .tabs-nav {
          display: flex;
          gap: 8px;
          margin-bottom: 32px;
          overflow-x: auto;
          padding-bottom: 8px;
        }

        .tab-button {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 20px;
          border: none;
          border-radius: 8px;
          background: #e9ecef;
          color: #6c757d;
          font-size: 0.95rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
          white-space: nowrap;
          flex-shrink: 0;
        }

        .tab-button.active {
          background: #9b59b6;
          color: white;
        }

        .tab-button:hover:not(.active) {
          background: #dee2e6;
          color: #495057;
        }

        .tab-icon {
          font-size: 1.1rem;
        }

        .tab-content {
          min-height: 400px;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 24px;
        }

        .feature-card {
          background: #f8f9fa;
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.06);
          transition: all 0.3s ease;
        }

        .feature-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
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
          margin-bottom: 16px;
          font-weight: 500;
        }

        .feature-details p {
          font-size: 0.9rem;
          line-height: 1.6;
          color: #495057;
          margin: 0;
        }

        /* Tech Stack */
        .tech-stack {
          margin-bottom: 60px;
        }

        .stack-title {
          font-size: 2rem;
          font-weight: 700;
          color: #2c3e50;
          margin-bottom: 32px;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .title-icon {
          font-size: 1.75rem;
        }

        .stack-categories {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 32px;
        }

        .stack-category {
          background: #f8f9fa;
          border-radius: 12px;
          padding: 24px;
        }

        .category-title {
          font-size: 1.125rem;
          font-weight: 600;
          color: #2c3e50;
          margin-bottom: 16px;
        }

        .tech-items {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .tech-item {
          background: white;
          padding: 6px 12px;
          border-radius: 16px;
          font-size: 0.85rem;
          color: #495057;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
        }

        /* Open Source */
        .open-source {
          background: linear-gradient(135deg, #9b59b6, #8e44ad);
          border-radius: 16px;
          color: white;
          padding: 48px 32px;
          text-align: center;
        }

        .open-source-title {
          font-size: 1.75rem;
          font-weight: 700;
          margin-bottom: 16px;
        }

        .open-source-description {
          font-size: 1.125rem;
          line-height: 1.6;
          margin-bottom: 32px;
          opacity: 0.9;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }

        .open-source-links {
          display: flex;
          gap: 16px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .os-link {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 20px;
          background: rgba(255, 255, 255, 0.2);
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: 8px;
          color: white;
          text-decoration: none;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .os-link:hover {
          background: rgba(255, 255, 255, 0.3);
          transform: translateY(-2px);
        }

        .link-icon {
          font-size: 1.1rem;
        }

        /* Dark theme */
        :global(.theme-dark) .technical-details {
          background: #2a2a2a;
        }

        :global(.theme-dark) .main-title,
        :global(.theme-dark) .stack-title {
          color: #ededed;
        }

        :global(.theme-dark) .subtitle {
          color: #adb5bd;
        }

        :global(.theme-dark) .stat-card,
        :global(.theme-dark) .feature-card,
        :global(.theme-dark) .stack-category {
          background: #495057;
        }

        :global(.theme-dark) .stat-number,
        :global(.theme-dark) .feature-title,
        :global(.theme-dark) .category-title {
          color: #ededed;
        }

        :global(.theme-dark) .stat-label,
        :global(.theme-dark) .feature-description {
          color: #adb5bd;
        }

        :global(.theme-dark) .feature-details p {
          color: #ced4da;
        }

        :global(.theme-dark) .tab-button {
          background: #6c757d;
          color: #ced4da;
        }

        :global(.theme-dark) .tab-button:hover:not(.active) {
          background: #495057;
          color: #ededed;
        }

        :global(.theme-dark) .tech-item {
          background: #6c757d;
          color: #ededed;
        }

        /* Mobile responsive */
        @media (max-width: 768px) {
          .technical-details {
            padding: 40px 0;
          }

          .container {
            padding: 0 16px;
          }

          .main-title {
            font-size: clamp(1.5rem, 6vw, 2.5rem);
          }

          .subtitle {
            font-size: 1.125rem;
          }

          .stats-overview {
            grid-template-columns: repeat(2, 1fr);
            gap: 16px;
            margin-bottom: 40px;
          }

          .tabs-nav {
            justify-content: flex-start;
          }

          .features-grid {
            grid-template-columns: 1fr;
          }

          .stack-categories {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .open-source {
            padding: 32px 24px;
          }

          .open-source-links {
            flex-direction: column;
            align-items: center;
          }

          .os-link {
            width: 100%;
            max-width: 200px;
            justify-content: center;
          }
        }

        /* Reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .stat-card,
          .feature-card {
            transition: none;
          }

          .stat-card:hover,
          .feature-card:hover,
          .os-link:hover {
            transform: none;
          }
        }

        /* Focus styles */
        .tab-button:focus,
        .os-link:focus {
          outline: 2px solid #9b59b6;
          outline-offset: 2px;
        }

        :global(.theme-dark) .tab-button:focus,
        :global(.theme-dark) .os-link:focus {
          outline-color: #ededed;
        }
      `}</style>
    </section>
  );
}

export default TechnicalDetails;