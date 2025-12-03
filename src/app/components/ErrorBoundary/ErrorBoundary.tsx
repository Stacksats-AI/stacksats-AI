"use client";
import React, { Component, ErrorInfo, ReactNode } from "react";
import { useRouter } from "next/navigation";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundaryInner extends Component<
  Props & {router: ReturnType<typeof useRouter>;},
  State>
{
  public state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Error Boundary caught an error:", error, errorInfo);
    try {
      localStorage.setItem(
        "app-error",
        JSON.stringify({
          message: error.message,
          stack: error.stack,
          timestamp: new Date().toISOString()
        })
      );
    } catch {}
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;
      return (
        <div className="bg-background-secondary flex min-h-[100svh] items-center justify-center p-4">
          <div className="max-w-md text-center">
            <h1 className="mb-4 text-2xl font-bold text-white">
              Something went wrong
            </h1>
            <p className="mb-6 text-white/80">
              Unexpected error. Try refreshing the page.
            </p>
            <div className="space-y-3">
              <button
                onClick={() => {
                  this.props.router.refresh();
                  this.setState({ hasError: false, error: undefined });
                }}
                className="btn btn-ripple bg-secondary hover:bg-secondary/90 w-full rounded-lg px-4 py-2 font-medium text-white">

                Refresh Page
              </button>
              <button
                onClick={() =>
                this.setState({ hasError: false, error: undefined })
                }
                className="btn w-full rounded-lg border border-white/20 px-4 py-2 font-medium text-white hover:bg-white/10">

                Try Again
              </button>
            </div>
            {process.env.NODE_ENV === "development" && this.state.error &&
            <details className="mt-6 text-left">
                <summary className="cursor-pointer text-sm text-white/60">
                  Error Details (Dev)
                </summary>
                <pre className="mt-2 text-xs whitespace-pre-wrap text-red-400">
                  {this.state.error.message}
                  {this.state.error.stack}
                </pre>
              </details>
            }
          </div>
        </div>);

    }
    return this.props.children;
  }
}

function ErrorBoundary(props: Props) {
  const router = useRouter();
  return <ErrorBoundaryInner {...props} router={router} />;
}

export default ErrorBoundary;