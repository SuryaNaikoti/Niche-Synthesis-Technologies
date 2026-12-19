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
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#000000] px-6 text-center text-[#DEDBC8]">
          <h1 className="text-2xl font-medium">Something went wrong</h1>
          <p className="mt-3 max-w-md text-sm text-[#9ca3af]">
            Please reload the page to restore the website.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-full bg-[#DEDBC8] px-6 py-2.5 text-sm font-medium text-black transition-opacity hover:opacity-90 cursor-pointer"
          >
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
