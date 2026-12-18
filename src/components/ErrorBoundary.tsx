import { Component, type ErrorInfo, type ReactNode } from 'react';

type Props = { children: ReactNode };
type State = { hasError: boolean };

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, details: ErrorInfo) {
    console.error('PIOS demo rendering error', { error, details });
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="fatal-error" role="alert">
          <h1>The demo could not be loaded.</h1>
          <p>Please refresh the page and try again.</p>
        </main>
      );
    }
    return this.props.children;
  }
}
