import { Component, StrictMode, type ErrorInfo, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

/**
 * Global error boundary — catches any unexpected render error so the app
 * NEVER white-screens. Shows a friendly retry screen instead.
 */
class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean; message: string }> {
  constructor(props: { children: ReactNode }) {
    super(props)
    this.state = { hasError: false, message: '' }
  }

  static getDerivedStateFromError(err: Error) {
    return { hasError: true, message: err?.message || String(err) }
  }

  componentDidCatch(_err: Error, _info: ErrorInfo) {
    // Log for debugging without breaking the user experience.
    console.warn('TriNetra caught an error:', _err, _info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <div className="error-boundary-card">
            <span className="error-boundary-icon">🧿</span>
            <h2>Something went wrong</h2>
            <p>TriNetra hit an unexpected problem. Your photos are safe — they never leave this device.</p>
            <button type="button" className="action-btn primary" onClick={() => window.location.reload()}>
              Reload TriNetra
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
)

// Register the service worker ONLY in production builds (npm run build).
// In development it is skipped so hot-reload never gets cached.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  const swUrl = `${import.meta.env.BASE_URL}sw.js`
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(swUrl).catch(() => {
      /* SW unsupported or blocked — the app still works fine without it. */
    })
  })
}