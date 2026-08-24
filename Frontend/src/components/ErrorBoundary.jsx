// Frontend/src/components/ErrorBoundary.jsx

import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Novexa frontend error:", error);
    console.error("Component stack:", errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main
          style={{
            minHeight: "100vh",
            display: "grid",
            placeItems: "center",
            padding: "30px",
            fontFamily: "system-ui",
          }}
        >
          <div style={{ maxWidth: "700px" }}>
            <h1>Novexa LMS</h1>

            <h2>Frontend error</h2>

            <p>
              The application encountered an error. Open the browser
              console for the exact error message.
            </p>

            <pre
              style={{
                whiteSpace: "pre-wrap",
                background: "#f3f4f6",
                padding: "20px",
                borderRadius: "12px",
              }}
            >
              {this.state.error?.message}
            </pre>

            <button
              onClick={() => window.location.reload()}
              style={{
                padding: "12px 18px",
                border: 0,
                borderRadius: "10px",
                background: "#5b4bff",
                color: "#fff",
                cursor: "pointer",
              }}
            >
              Reload
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}