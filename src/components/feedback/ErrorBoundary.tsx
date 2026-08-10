import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertOctagon, RefreshCw } from 'lucide-react';
import { Button } from '@/components/common/Button';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error in Streamora component tree:', error, errorInfo);
  }

  public handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-dark-bg text-white flex flex-col items-center justify-center p-6 text-center">
          <div className="max-w-md w-full bg-dark-card border border-rose-800/40 p-8 rounded-3xl shadow-2xl flex flex-col items-center gap-4">
            <div className="p-4 rounded-2xl bg-rose-950/60 text-rose-500">
              <AlertOctagon className="w-12 h-12" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">Something unexpected happened</h1>
            <p className="text-sm text-slate-400 leading-relaxed">
              Streamora ran into a temporary error rendering this component scene.
            </p>
            {this.state.error && (
              <pre className="text-xs text-rose-300/80 bg-black/40 p-3 rounded-xl max-w-full overflow-x-auto text-left font-mono border border-rose-900/50">
                {this.state.error.message}
              </pre>
            )}
            <Button
              variant="primary"
              size="md"
              onClick={this.handleReset}
              leftIcon={<RefreshCw className="w-4 h-4" />}
              className="mt-2"
            >
              Reload Scene
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
