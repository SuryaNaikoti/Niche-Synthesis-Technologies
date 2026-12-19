import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#08090B] px-6 text-center text-[#F4F5F7]">
          <h1 className="font-display text-2xl font-semibold">Something went wrong</h1>
          <p className="mt-3 max-w-md text-sm text-[#9298A5]">
            Please reload the page to restore the portfolio experience.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 bg-[#2864FF] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1f54df] transition-colors cursor-pointer"
          >
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
