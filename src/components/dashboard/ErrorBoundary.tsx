import React, { Component, ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { AlertTriangle, RefreshCw, Home, Bug } from 'lucide-react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
  errorInfo?: React.ErrorInfo;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
    this.setState({ error, errorInfo });
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: undefined, errorInfo: undefined });
  };

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-screen bg-background flex items-center justify-center p-6">
          <div className="bg-card rounded-xl shadow-card p-8 max-w-lg w-full text-center">
            <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertTriangle className="h-8 w-8 text-destructive" />
            </div>
            
            <h1 className="text-2xl font-bold mb-4">Something went wrong</h1>
            
            <p className="text-muted-foreground mb-6">
              We encountered an unexpected error. This has been reported to our team.
            </p>

            {process.env.NODE_ENV === 'development' && this.state.error && (
              <div className="bg-muted rounded-lg p-4 mb-6 text-left">
                <h3 className="font-medium mb-2 flex items-center">
                  <Bug className="h-4 w-4 mr-2" />
                  Error Details (Development)
                </h3>
                <pre className="text-xs text-muted-foreground overflow-auto">
                  {this.state.error.toString()}
                  {this.state.errorInfo?.componentStack}
                </pre>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button onClick={this.handleRetry} variant="outline">
                <RefreshCw className="h-4 w-4 mr-2" />
                Try Again
              </Button>
              
              <Button onClick={this.handleReload}>
                <Home className="h-4 w-4 mr-2" />
                Reload Page
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

// Server/Network Error Component
export const ServerErrorPage = ({ onRetry }: { onRetry?: () => void }) => (
  <div className="min-h-screen bg-background flex items-center justify-center p-6">
    <div className="bg-card rounded-xl shadow-card p-8 max-w-lg w-full text-center">
      <div className="w-16 h-16 bg-warning/10 rounded-full flex items-center justify-center mx-auto mb-6">
        <AlertTriangle className="h-8 w-8 text-warning" />
      </div>
      
      <h1 className="text-2xl font-bold mb-4">Service Temporarily Unavailable</h1>
      
      <p className="text-muted-foreground mb-6">
        Our servers are temporarily unavailable. This is likely due to maintenance or high traffic. 
        Please try again in a few minutes.
      </p>

      <div className="bg-muted/50 rounded-lg p-4 mb-6">
        <h3 className="font-medium mb-2">What you can do:</h3>
        <ul className="text-sm text-muted-foreground text-left space-y-1">
          <li>• Wait a few minutes and try again</li>
          <li>• Check your internet connection</li>
          <li>• Contact IT support if the issue persists</li>
        </ul>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        {onRetry && (
          <Button onClick={onRetry} variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Try Again
          </Button>
        )}
        
        <Button onClick={() => window.location.reload()}>
          <Home className="h-4 w-4 mr-2" />
          Reload Page
        </Button>
      </div>
    </div>
  </div>
);

// Loading Error Component
export const LoadingError = ({ message, onRetry }: { message?: string; onRetry?: () => void }) => (
  <div className="bg-card rounded-xl shadow-card p-8 text-center">
    <div className="w-12 h-12 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-4">
      <AlertTriangle className="h-6 w-6 text-destructive" />
    </div>
    
    <h3 className="text-lg font-semibold mb-2">Failed to Load</h3>
    
    <p className="text-muted-foreground mb-4">
      {message || 'Unable to load the requested content. Please try again.'}
    </p>

    {onRetry && (
      <Button onClick={onRetry} variant="outline" size="sm">
        <RefreshCw className="h-4 w-4 mr-2" />
        Retry
      </Button>
    )}
  </div>
);

// Network Status Component
export const NetworkStatus = () => {
  const [isOnline, setIsOnline] = React.useState(navigator.onLine);

  React.useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div className="fixed top-0 left-0 right-0 bg-destructive text-destructive-foreground p-2 text-center text-sm z-50">
      <div className="flex items-center justify-center space-x-2">
        <AlertTriangle className="h-4 w-4" />
        <span>No internet connection. Some features may not work properly.</span>
      </div>
    </div>
  );
};