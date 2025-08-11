'use client';

import React from 'react';
import { useApp } from '@/components/AppProvider';

interface BreadcrumbsProps {
  currentRoute: string;
  currentChapter: number;
  currentScene: string;
  className?: string;
}

interface BreadcrumbItem {
  label: string;
  href?: string;
  current?: boolean;
}

export function Breadcrumbs({
  currentRoute,
  currentChapter,
  currentScene,
  className = '',
}: BreadcrumbsProps) {
  const { navigateTo } = useApp();

  // Generate breadcrumb items based on current route
  const generateBreadcrumbs = (): BreadcrumbItem[] => {
    const breadcrumbs: BreadcrumbItem[] = [
      { label: 'Home', href: '/' }
    ];

    if (currentRoute.startsWith('/story')) {
      breadcrumbs.push(
        { label: 'Story', href: '/story' }
      );
    } else if (currentRoute.startsWith('/chapter')) {
      breadcrumbs.push(
        { label: 'Chapters', href: '/chapters' },
        { label: `Chapter ${currentChapter}`, href: `/chapter/${currentChapter}` }
      );

      if (currentRoute.includes('/scene/')) {
        breadcrumbs.push({
          label: currentScene.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
          current: true
        });
      }
    } else if (currentRoute === '/chapters') {
      breadcrumbs.push(
        { label: 'All Chapters', current: true }
      );
    } else if (currentRoute === '/about') {
      breadcrumbs.push(
        { label: 'About', current: true }
      );
    } else if (currentRoute === '/settings') {
      breadcrumbs.push(
        { label: 'Settings', current: true }
      );
    }

    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();

  // Don't show breadcrumbs on home page
  if (currentRoute === '/' || breadcrumbs.length <= 1) {
    return null;
  }

  const handleBreadcrumbClick = (item: BreadcrumbItem) => {
    if (item.href && !item.current) {
      navigateTo(item.href);
    }
  };

  return (
    <nav 
      className={`breadcrumbs ${className}`}
      aria-label="Breadcrumb navigation"
    >
      <ol className="breadcrumb-list">
        {breadcrumbs.map((item, index) => (
          <li 
            key={index}
            className={`breadcrumb-item ${item.current ? 'current' : ''}`}
          >
            {item.current ? (
              <span className="breadcrumb-current" aria-current="page">
                {item.label}
              </span>
            ) : (
              <button
                className="breadcrumb-link"
                onClick={() => handleBreadcrumbClick(item)}
                type="button"
              >
                {item.label}
              </button>
            )}
            {index < breadcrumbs.length - 1 && (
              <span className="breadcrumb-separator" aria-hidden="true">
                ›
              </span>
            )}
          </li>
        ))}
      </ol>

      <style jsx>{`
        .breadcrumbs {
          background: rgba(248, 249, 250, 0.8);
          border-bottom: 1px solid rgba(0, 0, 0, 0.05);
          padding: 8px 16px;
          margin-left: 0;
          transition: margin-left 0.3s ease;
          position: relative;
          z-index: 800;
        }

        .breadcrumbs.sidebar-open {
          margin-left: 300px;
        }

        .breadcrumb-list {
          display: flex;
          align-items: center;
          gap: 8px;
          list-style: none;
          margin: 0;
          padding: 0;
          max-width: 1200px;
          margin: 0 auto;
        }

        .breadcrumb-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
        }

        .breadcrumb-link {
          background: none;
          border: none;
          color: #6c757d;
          text-decoration: none;
          cursor: pointer;
          padding: 4px 8px;
          border-radius: 4px;
          transition: all 0.2s ease;
          font-size: inherit;
        }

        .breadcrumb-link:hover {
          color: #2c3e50;
          background: rgba(44, 62, 80, 0.05);
        }

        .breadcrumb-current {
          color: #2c3e50;
          font-weight: 500;
          padding: 4px 8px;
        }

        .breadcrumb-separator {
          color: #adb5bd;
          font-size: 12px;
          user-select: none;
        }

        /* Dark theme */
        :global(.theme-dark) .breadcrumbs {
          background: rgba(42, 42, 42, 0.8);
          border-bottom-color: rgba(255, 255, 255, 0.05);
        }

        :global(.theme-dark) .breadcrumb-link {
          color: #adb5bd;
        }

        :global(.theme-dark) .breadcrumb-link:hover {
          color: #ededed;
          background: rgba(255, 255, 255, 0.05);
        }

        :global(.theme-dark) .breadcrumb-current {
          color: #ededed;
        }

        :global(.theme-dark) .breadcrumb-separator {
          color: #6c757d;
        }

        /* Mobile responsive */
        @media (max-width: 768px) {
          .breadcrumbs {
            padding: 6px 12px;
          }

          .breadcrumbs.sidebar-open {
            margin-left: 0;
          }

          .breadcrumb-list {
            gap: 6px;
          }

          .breadcrumb-item {
            font-size: 12px;
            gap: 6px;
          }

          .breadcrumb-link,
          .breadcrumb-current {
            padding: 2px 6px;
          }

          .breadcrumb-separator {
            font-size: 10px;
          }

          /* Hide intermediate breadcrumbs on very small screens */
          @media (max-width: 480px) {
            .breadcrumb-item:not(:first-child):not(:last-child) {
              display: none;
            }

            .breadcrumb-item:not(:first-child):not(:last-child) + .breadcrumb-item::before {
              content: '... › ';
              color: #adb5bd;
              font-size: 12px;
              margin-right: 6px;
            }
          }
        }

        /* High contrast mode */
        :global([data-high-contrast="true"]) .breadcrumb-link {
          color: #000;
          background: #fff;
          border: 1px solid #000;
        }

        :global([data-high-contrast="true"]) .breadcrumb-link:hover {
          background: #000;
          color: #fff;
        }

        :global([data-high-contrast="true"]) .breadcrumb-current {
          color: #000;
          font-weight: 700;
        }

        /* Reduced motion */
        :global([data-reduced-motion="true"]) .breadcrumbs {
          transition: none;
        }

        :global([data-reduced-motion="true"]) .breadcrumb-link {
          transition: none;
        }
      `}</style>
    </nav>
  );
}

export default Breadcrumbs;