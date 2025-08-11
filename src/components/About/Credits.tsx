'use client';

import React, { useRef, useEffect } from 'react';
import { InteractiveText } from '@/components/AnimatedText/InteractiveText';
import { gsap } from 'gsap';

export function Credits() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sectionRef.current) {
      gsap.fromTo(sectionRef.current.children,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', stagger: 0.1 }
      );
    }
  }, []);

  const teamMembers = [
    {
      role: "Story Creator & Lead Developer",
      name: "The Digital Storyteller",
      description: "Conceived the world where text comes alive and built the foundation for interactive storytelling.",
      contributions: ["Story concept and writing", "Character development", "Animation systems", "User experience design"],
      avatar: "👩‍💻"
    },
    {
      role: "Animation Engineer",
      name: "Motion Architect",
      description: "Brought characters to life through GSAP animations and interactive text behaviors.",
      contributions: ["GSAP integration", "Character animations", "Transition effects", "Performance optimization"],
      avatar: "🎭"
    },
    {
      role: "UI/UX Designer",
      name: "Interface Craftsperson",
      description: "Designed intuitive interfaces that make complex interactions feel natural and accessible.",
      contributions: ["Interface design", "Accessibility features", "Responsive layouts", "Theme systems"],
      avatar: "🎨"
    },
    {
      role: "Typography Specialist",
      name: "Letter Whisperer",
      description: "Crafted the personality and behavior of every character, punctuation mark, and space.",
      contributions: ["Character personalities", "Font integrations", "Text behaviors", "Emotional states"],
      avatar: "✍️"
    }
  ];

  const technologies = [
    { name: "Next.js 15", purpose: "Modern React framework with App Router", icon: "⚛️" },
    { name: "TypeScript", purpose: "Type-safe development and better code quality", icon: "📘" },
    { name: "GSAP", purpose: "Professional-grade animations and interactions", icon: "✨" },
    { name: "styled-jsx", purpose: "Component-scoped CSS with theme support", icon: "🎨" },
    { name: "React Hooks", purpose: "State management and lifecycle handling", icon: "🔄" },
    { name: "Intersection Observer", purpose: "Performance-optimized animation triggers", icon: "👁️" }
  ];

  const specialThanks = [
    {
      to: "The Typography Community",
      for: "Inspiration from centuries of beautiful letterforms and typographic traditions",
      icon: "📜"
    },
    {
      to: "Accessibility Advocates",
      for: "Guidance on making interactive content inclusive for all users",
      icon: "♿"
    },
    {
      to: "Open Source Contributors",
      for: "The amazing libraries and tools that made this project possible",
      icon: "🌟"
    },
    {
      to: "Beta Readers & Testers",
      for: "Valuable feedback that shaped the final experience",
      icon: "🧪"
    },
    {
      to: "The Letter 'I'",
      for: "Being brave enough to wake up and start this whole adventure",
      icon: "🎪"
    }
  ];

  return (
    <section 
      ref={sectionRef}
      className="credits"
      role="region"
      aria-labelledby="credits-title"
    >
      <div className="container">
        <div className="header">
          <h1 id="credits-title" className="main-title">
            <InteractiveText
              text="Credits & Acknowledgments"
              characters={['serif-elder', 'space-librarian', 'protagonist-i']}
              className="title-animated"
              emotionalState="grateful"
              autoPlay={true}
            />
          </h1>
          <p className="subtitle">
            This story exists because of the creativity, dedication, and passion of amazing people and communities
          </p>
        </div>

        <div className="team-section">
          <h2 className="section-title">
            <span className="title-icon">👥</span>
            The Creative Team
          </h2>
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div key={index} className="team-card">
                <div className="member-header">
                  <span className="member-avatar" role="img" aria-hidden="true">
                    {member.avatar}
                  </span>
                  <div className="member-info">
                    <h3 className="member-name">{member.name}</h3>
                    <p className="member-role">{member.role}</p>
                  </div>
                </div>
                <p className="member-description">{member.description}</p>
                <div className="contributions">
                  <h4 className="contributions-title">Key Contributions:</h4>
                  <ul className="contributions-list">
                    {member.contributions.map((contribution, i) => (
                      <li key={i} className="contribution-item">{contribution}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="tech-section">
          <h2 className="section-title">
            <span className="title-icon">⚙️</span>
            Technology Stack
          </h2>
          <p className="section-description">
            Built with modern web technologies that prioritize performance, accessibility, and developer experience
          </p>
          <div className="tech-grid">
            {technologies.map((tech, index) => (
              <div key={index} className="tech-card">
                <span className="tech-icon" role="img" aria-hidden="true">{tech.icon}</span>
                <div className="tech-info">
                  <h3 className="tech-name">{tech.name}</h3>
                  <p className="tech-purpose">{tech.purpose}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="thanks-section">
          <h2 className="section-title">
            <span className="title-icon">💙</span>
            Special Thanks
          </h2>
          <div className="thanks-grid">
            {specialThanks.map((thanks, index) => (
              <div key={index} className="thanks-card">
                <span className="thanks-icon" role="img" aria-hidden="true">{thanks.icon}</span>
                <div className="thanks-content">
                  <h3 className="thanks-to">{thanks.to}</h3>
                  <p className="thanks-for">{thanks.for}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="dedication">
          <div className="dedication-content">
            <h2 className="dedication-title">Dedicated To</h2>
            <p className="dedication-text">
              Every reader who has ever wondered about the secret lives of the words they read, 
              and to the typographers, writers, and designers who give meaning to marks on a page.
            </p>
            <div className="dedication-signature">
              <InteractiveText
                text="— With Love, The 'If My Text Have A Life' Team"
                characters={['serif-elder', 'space-librarian']}
                className="signature-text"
                emotionalState="grateful"
              />
            </div>
          </div>
        </div>

        <div className="copyright">
          <p className="copyright-text">
            © 2024 "If My Text Have A Life" Interactive Story. All rights reserved.
          </p>
          <p className="copyright-note">
            Made with ❤️ for lovers of typography, storytelling, and digital creativity
          </p>
        </div>
      </div>

      <style jsx>{`
        .credits {
          padding: 60px 0;
          background: #f8f9fa;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .header {
          text-align: center;
          margin-bottom: 80px;
        }

        .main-title {
          font-size: clamp(2rem, 4vw, 3.5rem);
          font-weight: 700;
          color: #2c3e50;
          margin-bottom: 24px;
          line-height: 1.2;
        }

        :global(.title-animated) {
          color: #e74c3c !important;
        }

        .subtitle {
          font-size: 1.25rem;
          color: #6c757d;
          max-width: 600px;
          margin: 0 auto;
          line-height: 1.6;
        }

        .section-title {
          font-size: 2rem;
          font-weight: 700;
          color: #2c3e50;
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .title-icon {
          font-size: 1.75rem;
        }

        .section-description {
          font-size: 1.125rem;
          color: #6c757d;
          margin-bottom: 40px;
          line-height: 1.6;
        }

        /* Team Section */
        .team-section {
          margin-bottom: 80px;
        }

        .team-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
          gap: 32px;
        }

        .team-card {
          background: white;
          border-radius: 16px;
          padding: 32px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
        }

        .team-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
        }

        .member-header {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 16px;
        }

        .member-avatar {
          font-size: 3rem;
          width: 64px;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #3498db, #2980b9);
          border-radius: 50%;
        }

        .member-info {
          flex: 1;
        }

        .member-name {
          font-size: 1.375rem;
          font-weight: 700;
          color: #2c3e50;
          margin-bottom: 4px;
        }

        .member-role {
          font-size: 1rem;
          color: #3498db;
          font-weight: 600;
          margin: 0;
        }

        .member-description {
          font-size: 1rem;
          line-height: 1.6;
          color: #495057;
          margin-bottom: 24px;
        }

        .contributions-title {
          font-size: 1rem;
          font-weight: 600;
          color: #2c3e50;
          margin-bottom: 12px;
        }

        .contributions-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .contribution-item {
          font-size: 0.9rem;
          color: #6c757d;
          margin-bottom: 6px;
          padding-left: 16px;
          position: relative;
        }

        .contribution-item::before {
          content: '•';
          color: #3498db;
          position: absolute;
          left: 0;
          font-weight: bold;
        }

        /* Technology Section */
        .tech-section {
          margin-bottom: 80px;
        }

        .tech-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 24px;
        }

        .tech-card {
          background: white;
          border-radius: 12px;
          padding: 24px;
          display: flex;
          align-items: flex-start;
          gap: 16px;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.06);
          transition: all 0.3s ease;
        }

        .tech-card:hover {
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .tech-icon {
          font-size: 2rem;
          flex-shrink: 0;
        }

        .tech-info {
          flex: 1;
        }

        .tech-name {
          font-size: 1.125rem;
          font-weight: 600;
          color: #2c3e50;
          margin-bottom: 4px;
        }

        .tech-purpose {
          font-size: 0.9rem;
          color: #6c757d;
          line-height: 1.4;
          margin: 0;
        }

        /* Thanks Section */
        .thanks-section {
          margin-bottom: 80px;
        }

        .thanks-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 24px;
        }

        .thanks-card {
          background: white;
          border-radius: 12px;
          padding: 24px;
          display: flex;
          align-items: flex-start;
          gap: 16px;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.06);
        }

        .thanks-icon {
          font-size: 1.5rem;
          flex-shrink: 0;
        }

        .thanks-content {
          flex: 1;
        }

        .thanks-to {
          font-size: 1.125rem;
          font-weight: 600;
          color: #2c3e50;
          margin-bottom: 4px;
        }

        .thanks-for {
          font-size: 0.9rem;
          color: #6c757d;
          line-height: 1.4;
          margin: 0;
        }

        /* Dedication Section */
        .dedication {
          margin-bottom: 60px;
        }

        .dedication-content {
          text-align: center;
          background: linear-gradient(135deg, #e74c3c, #c0392b);
          color: white;
          padding: 48px 32px;
          border-radius: 16px;
        }

        .dedication-title {
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 20px;
        }

        .dedication-text {
          font-size: 1.125rem;
          line-height: 1.7;
          margin-bottom: 24px;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }

        .dedication-signature {
          font-style: italic;
        }

        :global(.signature-text) {
          color: rgba(255, 255, 255, 0.9) !important;
        }

        /* Copyright Section */
        .copyright {
          text-align: center;
          padding-top: 40px;
          border-top: 1px solid #e9ecef;
        }

        .copyright-text {
          font-size: 0.9rem;
          color: #6c757d;
          margin-bottom: 8px;
        }

        .copyright-note {
          font-size: 0.9rem;
          color: #adb5bd;
          margin: 0;
        }

        /* Dark theme */
        :global(.theme-dark) .credits {
          background: #2a2a2a;
        }

        :global(.theme-dark) .main-title,
        :global(.theme-dark) .section-title {
          color: #ededed;
        }

        :global(.theme-dark) .subtitle,
        :global(.theme-dark) .section-description {
          color: #adb5bd;
        }

        :global(.theme-dark) .team-card,
        :global(.theme-dark) .tech-card,
        :global(.theme-dark) .thanks-card {
          background: #495057;
        }

        :global(.theme-dark) .member-name,
        :global(.theme-dark) .contributions-title,
        :global(.theme-dark) .tech-name,
        :global(.theme-dark) .thanks-to {
          color: #ededed;
        }

        :global(.theme-dark) .member-description,
        :global(.theme-dark) .contribution-item,
        :global(.theme-dark) .tech-purpose,
        :global(.theme-dark) .thanks-for {
          color: #ced4da;
        }

        :global(.theme-dark) .copyright {
          border-top-color: #6c757d;
        }

        :global(.theme-dark) .copyright-text,
        :global(.theme-dark) .copyright-note {
          color: #adb5bd;
        }

        /* Mobile responsive */
        @media (max-width: 768px) {
          .credits {
            padding: 40px 0;
          }

          .container {
            padding: 0 16px;
          }

          .header {
            margin-bottom: 40px;
          }

          .main-title {
            font-size: clamp(1.5rem, 6vw, 2.5rem);
          }

          .subtitle {
            font-size: 1.125rem;
          }

          .section-title {
            font-size: 1.5rem;
          }

          .team-section,
          .tech-section,
          .thanks-section {
            margin-bottom: 40px;
          }

          .team-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }

          .tech-grid,
          .thanks-grid {
            grid-template-columns: 1fr;
          }

          .team-card {
            padding: 24px;
          }

          .member-header {
            flex-direction: column;
            text-align: center;
            gap: 12px;
          }

          .dedication-content {
            padding: 32px 24px;
          }

          .dedication-text {
            font-size: 1rem;
          }
        }

        /* Reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .team-card,
          .tech-card {
            transition: none;
          }

          .team-card:hover,
          .tech-card:hover {
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}

export default Credits;