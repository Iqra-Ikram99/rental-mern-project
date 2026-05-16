import React from "react";
import { AlertCircle, RefreshCw, Home } from 'lucide-react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error:", error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col justify-center items-center bg-slate-50 dark:bg-slate-900 text-center px-6">
          <div className="bg-red-100 dark:bg-red-900 rounded-full p-4 mb-6">
            <AlertCircle className="w-16 h-16 text-red-600 dark:text-red-400" />
          </div>
          
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
            Something went wrong
          </h2>

          <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-md">
            An unexpected error occurred. Please try again.
          </p>

          <div className="flex gap-4">
            <button
              onClick={this.handleReload}
              className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              <RefreshCw size={18} />
              Reload Page
            </button>
            
            <button
              onClick={this.handleGoHome}
              className="bg-slate-600 text-white px-6 py-3 rounded-xl hover:bg-slate-700 transition-colors flex items-center gap-2"
            >
              <Home size={18} />
              Go Home
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;