import { Component } from 'react'

class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary ne pakda:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="status error">
          <h2>Kuch ghalat ho gaya</h2>
          <button className="btn" onClick={() => window.location.reload()}>
            Page dobara load karein
          </button>
        </div>
      )
    }
    return this.props.children
  }
}

export default ErrorBoundary