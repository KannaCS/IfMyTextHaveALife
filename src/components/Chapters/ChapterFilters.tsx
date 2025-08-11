'use client';

import React, { useState } from 'react';

interface ChapterFiltersProps {
  completedChapters: number[];
  currentChapter: number;
  onFilterChange?: (filters: FilterOptions) => void;
}

interface FilterOptions {
  status: 'all' | 'available' | 'completed' | 'current';
  difficulty: 'all' | 'beginner' | 'intermediate' | 'advanced';
  theme: 'all' | 'awakening' | 'community' | 'identity' | 'connection' | 'transformation' | 'transcendence';
  sortBy: 'chapter' | 'difficulty' | 'duration';
  sortOrder: 'asc' | 'desc';
}

export function ChapterFilters({ 
  completedChapters, 
  currentChapter, 
  onFilterChange 
}: ChapterFiltersProps) {
  const [filters, setFilters] = useState<FilterOptions>({
    status: 'all',
    difficulty: 'all',
    theme: 'all',
    sortBy: 'chapter',
    sortOrder: 'asc',
  });

  const [showFilters, setShowFilters] = useState(false);

  const handleFilterChange = (key: keyof FilterOptions, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange?.(newFilters);
  };

  const resetFilters = () => {
    const defaultFilters: FilterOptions = {
      status: 'all',
      difficulty: 'all',
      theme: 'all',
      sortBy: 'chapter',
      sortOrder: 'asc',
    };
    setFilters(defaultFilters);
    onFilterChange?.(defaultFilters);
  };

  const getStatusCount = (status: string) => {
    switch (status) {
      case 'completed': return completedChapters.length;
      case 'current': return 1;
      case 'available': return Math.min(6, Math.max(1, currentChapter + 1)) - completedChapters.length;
      default: return 6;
    }
  };

  return (
    <section className="chapter-filters" role="region" aria-label="Chapter filters">
      <div className="container">
        <div className="filters-header">
          <div className="filters-summary">
            <h2 className="summary-title">Browse Chapters</h2>
            <div className="summary-stats">
              <div className="stat">
                <span className="stat-number">{completedChapters.length}</span>
                <span className="stat-label">Completed</span>
              </div>
              <div className="stat">
                <span className="stat-number">{6 - completedChapters.length}</span>
                <span className="stat-label">Remaining</span>
              </div>
              <div className="stat">
                <span className="stat-number">{currentChapter}</span>
                <span className="stat-label">Current</span>
              </div>
            </div>
          </div>

          <button
            className={`toggle-filters ${showFilters ? 'active' : ''}`}
            onClick={() => setShowFilters(!showFilters)}
            aria-expanded={showFilters}
            aria-controls="filter-controls"
          >
            <span className="toggle-icon">
              {showFilters ? '✕' : '⚙️'}
            </span>
            <span className="toggle-text">
              {showFilters ? 'Hide Filters' : 'Show Filters'}
            </span>
          </button>
        </div>

        <div 
          id="filter-controls"
          className={`filters-panel ${showFilters ? 'expanded' : ''}`}
          aria-hidden={!showFilters}
        >
          <div className="filter-groups">
            {/* Status Filter */}
            <div className="filter-group">
              <label className="filter-label">Status</label>
              <div className="filter-options">
                {[
                  { value: 'all', label: 'All Chapters', count: 6 },
                  { value: 'available', label: 'Available', count: getStatusCount('available') },
                  { value: 'completed', label: 'Completed', count: getStatusCount('completed') },
                  { value: 'current', label: 'Current', count: getStatusCount('current') },
                ].map((option) => (
                  <label key={option.value} className="filter-option">
                    <input
                      type="radio"
                      name="status"
                      value={option.value}
                      checked={filters.status === option.value}
                      onChange={(e) => handleFilterChange('status', e.target.value)}
                      className="filter-radio"
                    />
                    <span className="radio-custom"></span>
                    <span className="option-label">{option.label}</span>
                    <span className="option-count">({option.count})</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Difficulty Filter */}
            <div className="filter-group">
              <label className="filter-label">Difficulty</label>
              <div className="filter-options">
                {[
                  { value: 'all', label: 'All Levels' },
                  { value: 'beginner', label: 'Beginner' },
                  { value: 'intermediate', label: 'Intermediate' },
                  { value: 'advanced', label: 'Advanced' },
                ].map((option) => (
                  <label key={option.value} className="filter-option">
                    <input
                      type="radio"
                      name="difficulty"
                      value={option.value}
                      checked={filters.difficulty === option.value}
                      onChange={(e) => handleFilterChange('difficulty', e.target.value)}
                      className="filter-radio"
                    />
                    <span className="radio-custom"></span>
                    <span className="option-label">{option.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Theme Filter */}
            <div className="filter-group">
              <label className="filter-label">Theme</label>
              <div className="filter-options">
                {[
                  { value: 'all', label: 'All Themes' },
                  { value: 'awakening', label: 'Awakening' },
                  { value: 'community', label: 'Community' },
                  { value: 'identity', label: 'Identity' },
                  { value: 'connection', label: 'Connection' },
                  { value: 'transformation', label: 'Transformation' },
                  { value: 'transcendence', label: 'Transcendence' },
                ].map((option) => (
                  <label key={option.value} className="filter-option">
                    <input
                      type="radio"
                      name="theme"
                      value={option.value}
                      checked={filters.theme === option.value}
                      onChange={(e) => handleFilterChange('theme', e.target.value)}
                      className="filter-radio"
                    />
                    <span className="radio-custom"></span>
                    <span className="option-label">{option.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Sort Options */}
            <div className="filter-group">
              <label className="filter-label">Sort By</label>
              <div className="sort-controls">
                <select
                  value={filters.sortBy}
                  onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                  className="sort-select"
                  aria-label="Sort chapters by"
                >
                  <option value="chapter">Chapter Order</option>
                  <option value="difficulty">Difficulty</option>
                  <option value="duration">Duration</option>
                </select>
                
                <button
                  className={`sort-direction ${filters.sortOrder === 'desc' ? 'desc' : 'asc'}`}
                  onClick={() => handleFilterChange('sortOrder', filters.sortOrder === 'asc' ? 'desc' : 'asc')}
                  aria-label={`Sort ${filters.sortOrder === 'asc' ? 'descending' : 'ascending'}`}
                  title={`Sort ${filters.sortOrder === 'asc' ? 'descending' : 'ascending'}`}
                >
                  {filters.sortOrder === 'asc' ? '↑' : '↓'}
                </button>
              </div>
            </div>
          </div>

          <div className="filter-actions">
            <button
              className="reset-filters"
              onClick={resetFilters}
              type="button"
            >
              Reset Filters
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .chapter-filters {
          padding: 20px 0;
          background: white;
          border-bottom: 1px solid #e9ecef;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .filters-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .filters-summary {
          display: flex;
          align-items: center;
          gap: 32px;
        }

        .summary-title {
          font-size: 1.5rem;
          font-weight: 600;
          color: #2c3e50;
          margin: 0;
        }

        .summary-stats {
          display: flex;
          gap: 24px;
        }

        .stat {
          text-align: center;
        }

        .stat-number {
          display: block;
          font-size: 1.25rem;
          font-weight: 700;
          color: #3498db;
        }

        .stat-label {
          display: block;
          font-size: 0.8rem;
          color: #6c757d;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .toggle-filters {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 16px;
          background: #f8f9fa;
          border: 1px solid #dee2e6;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.2s ease;
          font-size: 0.9rem;
          color: #495057;
        }

        .toggle-filters:hover {
          background: #e9ecef;
          border-color: #adb5bd;
        }

        .toggle-filters.active {
          background: #3498db;
          border-color: #3498db;
          color: white;
        }

        .toggle-icon {
          font-size: 1rem;
        }

        .filters-panel {
          overflow: hidden;
          transition: max-height 0.3s ease, opacity 0.3s ease;
          max-height: 0;
          opacity: 0;
        }

        .filters-panel.expanded {
          max-height: 600px;
          opacity: 1;
        }

        .filter-groups {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 24px;
          padding: 20px;
          background: #f8f9fa;
          border-radius: 8px;
          margin-bottom: 16px;
        }

        .filter-group {
          display: flex;
          flex-direction: column;
        }

        .filter-label {
          font-size: 0.875rem;
          font-weight: 600;
          color: #2c3e50;
          margin-bottom: 12px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .filter-options {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .filter-option {
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          font-size: 0.9rem;
          color: #495057;
        }

        .filter-radio {
          position: absolute;
          opacity: 0;
          pointer-events: none;
        }

        .radio-custom {
          width: 16px;
          height: 16px;
          border: 2px solid #dee2e6;
          border-radius: 50%;
          position: relative;
          transition: all 0.2s ease;
        }

        .filter-radio:checked + .radio-custom {
          border-color: #3498db;
        }

        .filter-radio:checked + .radio-custom::after {
          content: '';
          width: 8px;
          height: 8px;
          background: #3498db;
          border-radius: 50%;
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }

        .option-label {
          flex: 1;
        }

        .option-count {
          color: #6c757d;
          font-size: 0.8rem;
        }

        .sort-controls {
          display: flex;
          gap: 8px;
          align-items: center;
        }

        .sort-select {
          flex: 1;
          padding: 8px 12px;
          border: 1px solid #dee2e6;
          border-radius: 4px;
          background: white;
          font-size: 0.9rem;
          color: #495057;
          cursor: pointer;
        }

        .sort-select:focus {
          outline: none;
          border-color: #3498db;
          box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.25);
        }

        .sort-direction {
          width: 36px;
          height: 36px;
          border: 1px solid #dee2e6;
          background: white;
          border-radius: 4px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.1rem;
          color: #495057;
          transition: all 0.2s ease;
        }

        .sort-direction:hover {
          background: #f8f9fa;
          border-color: #adb5bd;
        }

        .sort-direction.desc {
          background: #3498db;
          border-color: #3498db;
          color: white;
        }

        .filter-actions {
          display: flex;
          justify-content: center;
        }

        .reset-filters {
          padding: 10px 20px;
          background: transparent;
          border: 1px solid #dee2e6;
          border-radius: 6px;
          cursor: pointer;
          color: #6c757d;
          font-size: 0.9rem;
          transition: all 0.2s ease;
        }

        .reset-filters:hover {
          background: #f8f9fa;
          color: #495057;
        }

        /* Dark theme */
        :global(.theme-dark) .chapter-filters {
          background: #2a2a2a;
          border-bottom-color: #495057;
        }

        :global(.theme-dark) .summary-title {
          color: #ededed;
        }

        :global(.theme-dark) .stat-label {
          color: #adb5bd;
        }

        :global(.theme-dark) .toggle-filters {
          background: #495057;
          border-color: #6c757d;
          color: #ced4da;
        }

        :global(.theme-dark) .toggle-filters:hover {
          background: #5a6268;
        }

        :global(.theme-dark) .filter-groups {
          background: #495057;
        }

        :global(.theme-dark) .filter-label {
          color: #ededed;
        }

        :global(.theme-dark) .filter-option {
          color: #ced4da;
        }

        :global(.theme-dark) .radio-custom {
          border-color: #6c757d;
          background: #2a2a2a;
        }

        :global(.theme-dark) .option-count {
          color: #adb5bd;
        }

        :global(.theme-dark) .sort-select {
          background: #2a2a2a;
          border-color: #6c757d;
          color: #ced4da;
        }

        :global(.theme-dark) .sort-direction {
          background: #2a2a2a;
          border-color: #6c757d;
          color: #ced4da;
        }

        :global(.theme-dark) .sort-direction:hover {
          background: #495057;
        }

        :global(.theme-dark) .reset-filters {
          border-color: #6c757d;
          color: #adb5bd;
        }

        :global(.theme-dark) .reset-filters:hover {
          background: #495057;
          color: #ced4da;
        }

        /* Mobile responsive */
        @media (max-width: 768px) {
          .container {
            padding: 0 16px;
          }

          .filters-header {
            flex-direction: column;
            gap: 16px;
            align-items: stretch;
          }

          .filters-summary {
            justify-content: space-between;
          }

          .summary-title {
            font-size: 1.25rem;
          }

          .summary-stats {
            gap: 16px;
          }

          .filter-groups {
            grid-template-columns: 1fr;
            gap: 16px;
            padding: 16px;
          }

          .toggle-filters {
            justify-content: center;
          }
        }

        /* Reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .filters-panel {
            transition: none;
          }

          .toggle-filters {
            transition: none;
          }

          .radio-custom {
            transition: none;
          }

          .sort-direction {
            transition: none;
          }

          .reset-filters {
            transition: none;
          }
        }
      `}</style>
    </section>
  );
}

export default ChapterFilters;