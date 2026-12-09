import { Component, type ErrorInfo, type ReactNode } from 'react';
import { STORE_INFO } from '../data/storeInfo';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application ErrorBoundary:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FBF8F2] flex items-center justify-center px-6 py-16">
          <div className="max-w-md border border-[#C5A46D]/40 bg-white p-8 text-center">
            <p className="text-xs uppercase tracking-[0.2em] text-[#A9854F]">
              {STORE_INFO.brandName}
            </p>
            <h1 className="mt-2 font-serif text-3xl font-semibold text-[#4A1827]">
              Something went wrong
            </h1>
            <p className="mt-3 text-sm text-[#77716A]">
              Please refresh the page to continue browsing, or call our showroom
              directly at {STORE_INFO.phoneDisplay}.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 bg-[#4A1827] px-6 py-2.5 text-xs font-medium uppercase tracking-widest text-[#FBF8F2] hover:bg-[#35121F]"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
