import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application error boundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAFAF8] text-[#17191D] flex items-center justify-center px-4">
          <div className="max-w-md w-full bg-[#FFFFFF] border border-[#E8EAED] rounded-xl p-8 text-center">
            <h1 className="font-editorial text-2xl font-semibold text-[#101D35]">
              Unable to complete request
            </h1>
            <p className="mt-3 text-sm text-[#17191D]/75 leading-relaxed">
              Something interrupted this page. Please refresh or return to the main edition.
            </p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, message: '' });
                window.location.reload();
              }}
              className="mt-6 px-5 py-2.5 text-sm font-medium bg-[#2864E9] hover:bg-[#101D35] text-white rounded-md transition-colors cursor-pointer"
            >
              Reload Edition
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
