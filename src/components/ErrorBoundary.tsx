import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export default class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error in HIBARRA SPACE:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-softwhite dark:bg-navy-dark p-6">
          <div className="bg-white dark:bg-navy rounded-3xl p-8 max-w-lg w-full shadow-2xl border border-gray-100 dark:border-navy-light text-center space-y-4">
            <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 text-red-500 rounded-2xl flex items-center justify-center mx-auto text-2xl font-bold">
              ⚠️
            </div>
            <h2 className="text-2xl font-bold text-navy dark:text-white">Sanctuary Recovered from Exception</h2>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              An unexpected error occurred. Your sanctuary data is safe in localStorage.
            </p>
            {this.state.error && (
              <pre className="text-xs bg-gray-50 dark:bg-navy-dark p-3 rounded-xl text-left overflow-x-auto text-red-500">
                {this.state.error.message}
              </pre>
            )}
            <button
              onClick={() => {
                localStorage.removeItem('hibarra_focus_session_state');
                window.location.hash = 'dashboard';
                window.location.reload();
              }}
              className="px-6 py-3 bg-royal text-white rounded-xl font-semibold shadow-lg hover:bg-royal-light transition-colors w-full"
            >
              Restart Sanctuary Session
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
