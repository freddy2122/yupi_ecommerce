"use client";
import React, { Component } from "react";
interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: any) {
    if (typeof error?.message === "string" && error.message.includes("ToastContainer")) {
      this.setState({ hasError: false });
      return;
    }
    console.error(error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[50vh] w-full px-4 py-10">
          <div className="mx-auto max-w-2xl rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
            <h2 className="text-base font-semibold text-neutral-900">Une erreur est survenue</h2>
            <p className="mt-2 text-sm text-neutral-600">
              Ouvre la console du navigateur pour voir le détail de l’erreur.
            </p>
            <button
              type="button"
              className="mt-4 inline-flex items-center justify-center rounded-full bg-neutral-900 px-4 py-2 text-sm font-semibold text-white"
              onClick={() => window.location.reload()}
            >
              Recharger
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;