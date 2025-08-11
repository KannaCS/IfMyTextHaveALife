'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface SettingsProps {
  reducedMotion: boolean;
  highContrast: boolean;
  fontSize: 'small' | 'medium' | 'large';
  animationSpeed: 'slow' | 'normal' | 'fast';
  autoPlay: boolean;
  soundEnabled: boolean;
  volume: number;
  theme: 'auto' | 'light' | 'dark';
}

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  settings: SettingsProps;
  onUpdateSettings: (settings: Partial<SettingsProps>) => void;
}

export function SettingsPanel({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
}: SettingsPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  // Handle panel animation
  useEffect(() => {
    if (!panelRef.current || !overlayRef.current) return;

    if (isOpen) {
      // Show overlay
      gsap.set(overlayRef.current, { display: 'block' });
      gsap.to(overlayRef.current, {
        opacity: 1,
        duration: settings.reducedMotion ? 0 : 0.3,
        ease: 'power2.out',
      });

      // Slide in panel
      gsap.to(panelRef.current, {
        x: 0,
        duration: settings.reducedMotion ? 0 : 0.3,
        ease: 'power2.out',
      });
    } else {
      // Slide out panel
      gsap.to(panelRef.current, {
        x: '100%',
        duration: settings.reducedMotion ? 0 : 0.3,
        ease: 'power2.out',
      });

      // Hide overlay
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: settings.reducedMotion ? 0 : 0.3,
        ease: 'power2.out',
        onComplete: () => {
          gsap.set(overlayRef.current!, { display: 'none' });
        },
      });
    }
  }, [isOpen, settings.reducedMotion]);

  const handleSettingChange = <K extends keyof SettingsProps>(
    key: K,
    value: SettingsProps[K]
  ) => {
    onUpdateSettings({ [key]: value });
  };

  return (
    <>
      {/* Overlay */}
      <div
        ref={overlayRef}
        className="settings-overlay"
        onClick={onClose}
        style={{ display: 'none', opacity: 0 }}
        aria-hidden="true"
      />

      {/* Settings Panel */}
      <aside
        ref={panelRef}
        className={`settings-panel ${isOpen ? 'open' : ''}`}
        role="dialog"
        aria-labelledby="settings-title"
        aria-modal="true"
        style={{ transform: 'translateX(100%)' }}
      >
        <div className="settings-header">
          <h2 id="settings-title" className="settings-title">Settings</h2>
          <button
            className="close-button"
            onClick={onClose}
            aria-label="Close settings"
          >
            ✕
          </button>
        </div>

        <div className="settings-content">
          {/* Accessibility Settings */}
          <div className="settings-section">
            <h3 className="section-title">Accessibility</h3>
            
            <div className="setting-item">
              <label className="setting-label">
                <input
                  type="checkbox"
                  checked={settings.reducedMotion}
                  onChange={(e) => handleSettingChange('reducedMotion', e.target.checked)}
                  className="setting-checkbox"
                />
                <span className="checkbox-custom"></span>
                Reduced Motion
              </label>
              <p className="setting-description">
                Minimize animations and motion effects
              </p>
            </div>

            <div className="setting-item">
              <label className="setting-label">
                <input
                  type="checkbox"
                  checked={settings.highContrast}
                  onChange={(e) => handleSettingChange('highContrast', e.target.checked)}
                  className="setting-checkbox"
                />
                <span className="checkbox-custom"></span>
                High Contrast
              </label>
              <p className="setting-description">
                Increase contrast for better visibility
              </p>
            </div>

            <div className="setting-item">
              <label className="setting-label">Font Size</label>
              <div className="radio-group">
                {(['small', 'medium', 'large'] as const).map((size) => (
                  <label key={size} className="radio-label">
                    <input
                      type="radio"
                      name="fontSize"
                      value={size}
                      checked={settings.fontSize === size}
                      onChange={() => handleSettingChange('fontSize', size)}
                      className="setting-radio"
                    />
                    <span className="radio-custom"></span>
                    {size.charAt(0).toUpperCase() + size.slice(1)}
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Animation Settings */}
          <div className="settings-section">
            <h3 className="section-title">Animation</h3>
            
            <div className="setting-item">
              <label className="setting-label">Animation Speed</label>
              <div className="radio-group">
                {(['slow', 'normal', 'fast'] as const).map((speed) => (
                  <label key={speed} className="radio-label">
                    <input
                      type="radio"
                      name="animationSpeed"
                      value={speed}
                      checked={settings.animationSpeed === speed}
                      onChange={() => handleSettingChange('animationSpeed', speed)}
                      className="setting-radio"
                      disabled={settings.reducedMotion}
                    />
                    <span className="radio-custom"></span>
                    {speed.charAt(0).toUpperCase() + speed.slice(1)}
                  </label>
                ))}
              </div>
            </div>

            <div className="setting-item">
              <label className="setting-label">
                <input
                  type="checkbox"
                  checked={settings.autoPlay}
                  onChange={(e) => handleSettingChange('autoPlay', e.target.checked)}
                  className="setting-checkbox"
                />
                <span className="checkbox-custom"></span>
                Auto-play animations
              </label>
              <p className="setting-description">
                Start animations automatically when scenes load
              </p>
            </div>
          </div>

          {/* Audio Settings */}
          <div className="settings-section">
            <h3 className="section-title">Audio</h3>
            
            <div className="setting-item">
              <label className="setting-label">
                <input
                  type="checkbox"
                  checked={settings.soundEnabled}
                  onChange={(e) => handleSettingChange('soundEnabled', e.target.checked)}
                  className="setting-checkbox"
                />
                <span className="checkbox-custom"></span>
                Sound Effects
              </label>
              <p className="setting-description">
                Enable sound effects and audio feedback
              </p>
            </div>

            <div className="setting-item">
              <label className="setting-label">Volume</label>
              <div className="slider-container">
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={settings.volume}
                  onChange={(e) => handleSettingChange('volume', parseFloat(e.target.value))}
                  disabled={!settings.soundEnabled}
                  className="setting-slider"
                  aria-label="Volume level"
                />
                <span className="slider-value">
                  {Math.round(settings.volume * 100)}%
                </span>
              </div>
            </div>
          </div>

          {/* Appearance Settings */}
          <div className="settings-section">
            <h3 className="section-title">Appearance</h3>
            
            <div className="setting-item">
              <label className="setting-label">Theme</label>
              <div className="radio-group">
                {(['auto', 'light', 'dark'] as const).map((theme) => (
                  <label key={theme} className="radio-label">
                    <input
                      type="radio"
                      name="theme"
                      value={theme}
                      checked={settings.theme === theme}
                      onChange={() => handleSettingChange('theme', theme)}
                      className="setting-radio"
                    />
                    <span className="radio-custom"></span>
                    {theme === 'auto' ? 'System' : theme.charAt(0).toUpperCase() + theme.slice(1)}
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Reset Settings */}
          <div className="settings-section">
            <button 
              className="reset-button"
              onClick={() => {
                onUpdateSettings({
                  reducedMotion: false,
                  highContrast: false,
                  fontSize: 'medium',
                  animationSpeed: 'normal',
                  autoPlay: true,
                  soundEnabled: true,
                  volume: 0.7,
                  theme: 'auto',
                });
              }}
            >
              Reset to Defaults
            </button>
          </div>
        </div>
      </aside>

      <style jsx>{`
        .settings-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 1999;
        }

        .settings-panel {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          width: 400px;
          max-width: 90vw;
          background: white;
          border-left: 1px solid rgba(0, 0, 0, 0.1);
          z-index: 2000;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .settings-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 20px;
          border-bottom: 1px solid rgba(0, 0, 0, 0.1);
          background: #f8f9fa;
        }

        .settings-title {
          font-size: 18px;
          font-weight: 600;
          color: #2c3e50;
          margin: 0;
        }

        .close-button {
          width: 32px;
          height: 32px;
          border: none;
          background: transparent;
          border-radius: 6px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #6c757d;
          font-size: 16px;
          transition: all 0.2s ease;
        }

        .close-button:hover {
          background: rgba(0, 0, 0, 0.05);
          color: #2c3e50;
        }

        .settings-content {
          flex: 1;
          overflow-y: auto;
          padding: 20px;
        }

        .settings-section {
          margin-bottom: 32px;
        }

        .section-title {
          font-size: 16px;
          font-weight: 600;
          color: #2c3e50;
          margin-bottom: 16px;
          border-bottom: 2px solid #e9ecef;
          padding-bottom: 8px;
        }

        .setting-item {
          margin-bottom: 20px;
        }

        .setting-label {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 14px;
          color: #2c3e50;
          cursor: pointer;
          font-weight: 500;
        }

        .setting-checkbox,
        .setting-radio {
          position: absolute;
          opacity: 0;
          pointer-events: none;
        }

        .checkbox-custom,
        .radio-custom {
          width: 18px;
          height: 18px;
          border: 2px solid #dee2e6;
          background: white;
          transition: all 0.2s ease;
        }

        .checkbox-custom {
          border-radius: 4px;
        }

        .radio-custom {
          border-radius: 50%;
        }

        .setting-checkbox:checked + .checkbox-custom {
          background: #2c3e50;
          border-color: #2c3e50;
        }

        .setting-checkbox:checked + .checkbox-custom::after {
          content: '✓';
          color: white;
          font-size: 12px;
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }

        .setting-radio:checked + .radio-custom {
          border-color: #2c3e50;
        }

        .setting-radio:checked + .radio-custom::after {
          content: '';
          width: 8px;
          height: 8px;
          background: #2c3e50;
          border-radius: 50%;
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }

        .setting-description {
          font-size: 12px;
          color: #6c757d;
          margin: 4px 0 0 30px;
          line-height: 1.4;
        }

        .radio-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-top: 8px;
        }

        .radio-label {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: #495057;
          cursor: pointer;
          position: relative;
        }

        .radio-label .radio-custom {
          width: 16px;
          height: 16px;
        }

        .setting-radio:disabled + .radio-custom {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .slider-container {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 8px;
        }

        .setting-slider {
          flex: 1;
          height: 6px;
          -webkit-appearance: none;
          appearance: none;
          background: #e9ecef;
          border-radius: 3px;
          outline: none;
          cursor: pointer;
        }

        .setting-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 18px;
          height: 18px;
          background: #2c3e50;
          border-radius: 50%;
          cursor: pointer;
        }

        .setting-slider::-moz-range-thumb {
          width: 18px;
          height: 18px;
          background: #2c3e50;
          border-radius: 50%;
          cursor: pointer;
          border: none;
        }

        .setting-slider:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .slider-value {
          font-size: 12px;
          color: #6c757d;
          min-width: 32px;
        }

        .reset-button {
          width: 100%;
          padding: 12px;
          background: #dc3545;
          color: white;
          border: none;
          border-radius: 6px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .reset-button:hover {
          background: #c82333;
        }

        /* Dark theme */
        :global(.theme-dark) .settings-panel {
          background: #1a1a1a;
          border-left-color: rgba(255, 255, 255, 0.1);
        }

        :global(.theme-dark) .settings-header {
          background: #2a2a2a;
          border-bottom-color: rgba(255, 255, 255, 0.1);
        }

        :global(.theme-dark) .settings-title {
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
          border-bottom-color: #495057;
        }

        :global(.theme-dark) .setting-label {
          color: #ededed;
        }

        :global(.theme-dark) .checkbox-custom,
        :global(.theme-dark) .radio-custom {
          background: #2a2a2a;
          border-color: #495057;
        }

        :global(.theme-dark) .setting-checkbox:checked + .checkbox-custom {
          background: #ededed;
          border-color: #ededed;
          color: #1a1a1a;
        }

        :global(.theme-dark) .setting-radio:checked + .radio-custom {
          border-color: #ededed;
        }

        :global(.theme-dark) .setting-radio:checked + .radio-custom::after {
          background: #ededed;
        }

        :global(.theme-dark) .setting-description {
          color: #adb5bd;
        }

        :global(.theme-dark) .radio-label {
          color: #adb5bd;
        }

        :global(.theme-dark) .setting-slider {
          background: #495057;
        }

        :global(.theme-dark) .setting-slider::-webkit-slider-thumb {
          background: #ededed;
        }

        :global(.theme-dark) .setting-slider::-moz-range-thumb {
          background: #ededed;
        }

        :global(.theme-dark) .slider-value {
          color: #adb5bd;
        }

        /* Mobile responsive */
        @media (max-width: 768px) {
          .settings-panel {
            width: 100vw;
            max-width: none;
          }
        }

        /* Reduced motion */
        :global([data-reduced-motion="true"]) .close-button,
        :global([data-reduced-motion="true"]) .checkbox-custom,
        :global([data-reduced-motion="true"]) .radio-custom,
        :global([data-reduced-motion="true"]) .reset-button {
          transition: none;
        }
      `}</style>
    </>
  );
}

export default SettingsPanel;