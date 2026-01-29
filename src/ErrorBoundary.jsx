import React, { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render shows an error fallback UI
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.log("Error occurred:", error);
    console.log("Error info:", errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <h2>Something went wrong with the chart. Please try again later.</h2>;
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
