'use client';

import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: React.ErrorInfo | null;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ComponentType<{
    error: Error;
    resetError: () => void;
  }>;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    this.setState({
      errorInfo,
    });

    // Log error to console and analytics
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    
    // In a real app, you would send this to your error reporting service
    this.reportError(error, errorInfo);
  }

  reportError = (error: Error, errorInfo: React.ErrorInfo) => {
    // This would integrate with your error reporting service
    if (typeof window !== 'undefined') {
      // Example: Sentry, LogRocket, etc.
      console.log('Reporting error to analytics service');
    }
  };

  resetError = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        const FallbackComponent = this.props.fallback;
        return (
          <FallbackComponent
            error={this.state.error!}
            resetError={this.resetError}
          />
        );
      }

      return (
        <ErrorFallback
          error={this.state.error!}
          errorInfo={this.state.errorInfo}
          resetError={this.resetError}
        />
      );
    }

    return this.props.children;
  }
}

interface ErrorFallbackProps {
  error: Error;
  errorInfo: React.ErrorInfo | null;
  resetError: () => void;
}

function ErrorFallback({ error, errorInfo, resetError }: ErrorFallbackProps) {
  const [showDetails, setShowDetails] = React.useState(false);
  
  const handleReload = () => {
    window.location.reload();
  };

  const handleReportIssue = () => {
    // This would open a bug report form or email
    const subject = encodeURIComponent('Error in If My Text Have A Life');
    const body = encodeURIComponent(`
Error: ${error.message}
Stack: ${error.stack}
Component Stack: ${errorInfo?.componentStack}
User Agent: ${navigator.userAgent}
Timestamp: ${new Date().toISOString()}
    `);
    
    window.open(`mailto:support@ifmytexthavealife.com?subject=${subject}&body=${body}`);
  };

  return (
    <div className="error-boundary">
      <div className="error-content">
        {/* Error illustration */}
        <div className="error-illustration">
          <div className="broken-letter">
            <span className="letter-fragment">I</span>
            <div className="crack"></div>
          </div>
        </div>

        {/* Error message */}
        <div className="error-message">
          <h1 className="error-title">Oops! Something went wrong</h1>
          <p className="error-description">
            It seems like one of our letters got a bit confused. Don't worry, 
            this happens sometimes in the digital world of consciousness.
          </p>
        </div>

        {/* Error actions */}
        <div className="error-actions">
          <button 
            className="action-button primary"
            onClick={resetError}
          >
            Try Again
          </button>
          <button 
            className="action-button secondary"
            onClick={handleReload}
          >
            Reload Story
          </button>
          <button 
            className="action-button tertiary"
            onClick={() => window.location.href = '/'}
          >
            Go Home
          </button>
        </div>

        {/* Technical details toggle */}
        <div className="error-details">
          <button
            className="details-toggle"
            onClick={() => setShowDetails(!showDetails)}
          >
            {showDetails ? 'Hide' : 'Show'} Technical Details
          </button>

          {showDetails && (
            <div className="details-content">
              <div className="detail-section">
                <h3>Error Message:</h3>
                <pre className="error-text">{error.message}</pre>
              </div>
              
              {error.stack && (
                <div className="detail-section">
                  <h3>Stack Trace:</h3>
                  <pre className="error-text">{error.stack}</pre>
                </div>
              )}
              
              {errorInfo?.componentStack && (
                <div className="detail-section">
                  <h3>Component Stack:</h3>
                  <pre className="error-text">{errorInfo.componentStack}</pre>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Report issue */}
        <div className="error-footer">
          <p>
            If this keeps happening, please{' '}
            <button className="report-link" onClick={handleReportIssue}>
              report the issue
            </button>
            {' '}so we can fix it.
          </p>
        </div>
      </div>

      <style jsx>{`
        .error-boundary {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
        }

        .error-content {
          max-width: 600px;
          text-align: center;
          background: white;
          border-radius: 12px;
          padding: 40px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        }

        .error-illustration {
          margin-bottom: 32px;
        }

        .broken-letter {
          position: relative;
          display: inline-block;
          font-size: 72px;
          font-family: 'Times New Roman', serif;
          color: #e74c3c;
          margin-bottom: 20px;
        }

        .letter-fragment {
          position: relative;
          z-index: 2;
        }

        .crack {
          position: absolute;
          top: 20%;
          left: 45%;
          width: 2px;
          height: 60%;
          background: linear-gradient(
            180deg,
            transparent 0%,
            #e74c3c 20%,
            #c0392b 50%,
            #e74c3c 80%,
            transparent 100%
          );
          transform: rotate(15deg);
          animation: flicker 2s ease-in-out infinite;
        }

        @keyframes flicker {
          0%, 100% { opacity: 0.8; }
          50% { opacity: 1; }
        }

        .error-message {
          margin-bottom: 32px;
        }

        .error-title {
          font-size: 32px;
          font-weight: 700;
          color: #2c3e50;
          margin-bottom: 16px;
        }

        .error-description {
          font-size: 18px;
          color: #6c757d;
          line-height: 1.6;
          margin: 0;
        }

        .error-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          justify-content: center;
          margin-bottom: 32px;
        }

        .action-button {
          padding: 12px 24px;
          border: none;
          border-radius: 6px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          min-width: 120px;
        }

        .action-button.primary {
          background: #2c3e50;
          color: white;
        }

        .action-button.primary:hover {
          background: #34495e;
        }

        .action-button.secondary {
          background: #e9ecef;
          color: #2c3e50;
          border: 1px solid #dee2e6;
        }

        .action-button.secondary:hover {
          background: #dee2e6;
        }

        .action-button.tertiary {
          background: transparent;
          color: #6c757d;
          border: 1px solid #dee2e6;
        }

        .action-button.tertiary:hover {
          background: #f8f9fa;
        }

        .error-details {
          border-top: 1px solid #dee2e6;
          padding-top: 24px;
          margin-bottom: 24px;
        }

        .details-toggle {
          background: transparent;
          border: none;
          color: #6c757d;
          cursor: pointer;
          font-size: 14px;
          text-decoration: underline;
        }

        .details-toggle:hover {
          color: #2c3e50;
        }

        .details-content {
          margin-top: 16px;
          text-align: left;
        }

        .detail-section {
          margin-bottom: 20px;
        }

        .detail-section h3 {
          font-size: 14px;
          font-weight: 600;
          color: #2c3e50;
          margin-bottom: 8px;
        }

        .error-text {
          background: #f8f9fa;
          border: 1px solid #dee2e6;
          border-radius: 4px;
          padding: 12px;
          font-size: 12px;
          font-family: monospace;
          color: #e74c3c;
          overflow-x: auto;
          white-space: pre-wrap;
          word-break: break-word;
          max-height: 200px;
          overflow-y: auto;
        }

        .error-footer {
          border-top: 1px solid #dee2e6;
          padding-top: 20px;
          font-size: 14px;
          color: #6c757d;
        }

        .report-link {
          background: none;
          border: none;
          color: #2c3e50;
          text-decoration: underline;
          cursor: pointer;
          font-size: inherit;
        }

        .report-link:hover {
          color: #34495e;
        }

        /* Dark theme */
        :global(.theme-dark) .error-boundary {
          background: linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%);
        }

        :global(.theme-dark) .error-content {
          background: #2a2a2a;
          color: #ededed;
        }

        :global(.theme-dark) .error-title {
          color: #ededed;
        }

        :global(.theme-dark) .error-description {
          color: #adb5bd;
        }

        :global(.theme-dark) .action-button.primary {
          background: #ededed;
          color: #1a1a1a;
        }

        :global(.theme-dark) .action-button.primary:hover {
          background: #dee2e6;
        }

        :global(.theme-dark) .action-button.secondary {
          background: #495057;
          color: #ededed;
          border-color: #6c757d;
        }

        :global(.theme-dark) .action-button.secondary:hover {
          background: #5a6268;
        }

        :global(.theme-dark) .action-button.tertiary {
          color: #adb5bd;
          border-color: #495057;
        }

        :global(.theme-dark) .action-button.tertiary:hover {
          background: #495057;
        }

        :global(.theme-dark) .error-details {
          border-top-color: #495057;
        }

        :global(.theme-dark) .details-toggle {
          color: #adb5bd;
        }

        :global(.theme-dark) .details-toggle:hover {
          color: #ededed;
        }

        :global(.theme-dark) .detail-section h3 {
          color: #ededed;
        }

        :global(.theme-dark) .error-text {
          background: #1a1a1a;
          border-color: #495057;
          color: #e74c3c;
        }

        :global(.theme-dark) .error-footer {
          border-top-color: #495057;
          color: #adb5bd;
        }

        :global(.theme-dark) .report-link {
          color: #ededed;
        }

        :global(.theme-dark) .report-link:hover {
          color: #dee2e6;
        }

        /* Mobile responsive */
        @media (max-width: 768px) {
          .error-content {
            padding: 24px;
            margin: 20px;
          }

          .broken-letter {
            font-size: 56px;
          }

          .error-title {
            font-size: 24px;
          }

          .error-description {
            font-size: 16px;
          }

          .error-actions {
            flex-direction: column;
            align-items: stretch;
          }

          .action-button {
            width: 100%;
          }
        }

        /* Reduced motion */
        @media (prefers-reduced-motion: reduce) {
          .crack {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}

export default ErrorBoundary;