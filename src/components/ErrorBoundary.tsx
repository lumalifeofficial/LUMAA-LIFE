import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    message: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'Unexpected error',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('LUMAA LIFE render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-light-background text-light-on-background p-6">
          <div className="max-w-md w-full rounded-[20px] bg-light-surface-container-lowest border border-light-outline-variant/60 p-6 shadow-lg text-center flex flex-col gap-3">
            <h1 className="font-headline text-title-lg text-light-primary">LUMAA LIFE</h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              页面加载遇到了一点小问题，请刷新页面重试。
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-2 px-5 py-2.5 rounded-full lumaa-ribbon-gradient text-light-on-primary font-label text-label-sm cursor-pointer"
            >
              重新加载 / Reload
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
