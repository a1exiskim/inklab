import { useEffect, useState, type FormEvent } from 'react'
import './App.css'

const apiUrl = import.meta.env.VITE_API_URL ?? 'http://localhost:8000'

type ApiHealth = {
  status: string
}

type DesignRequestResponse = {
  message: string
}

function App() {
  const [idea, setIdea] = useState('')
  const [apiConnected, setApiConnected] = useState<boolean | null>(null)
  const [message, setMessage] = useState('')
  const [isSending, setIsSending] = useState(false)

  useEffect(() => {
    let isMounted = true

    fetch(`${apiUrl}/api/health`)
      .then((response) => {
        if (!response.ok) throw new Error('API is unavailable')
        return response.json() as Promise<ApiHealth>
      })
      .then(() => {
        if (isMounted) setApiConnected(true)
      })
      .catch(() => {
        if (isMounted) setApiConnected(false)
      })

    return () => {
      isMounted = false
    }
  }, [])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage('')
    setIsSending(true)

    try {
      const response = await fetch(`${apiUrl}/api/design-requests`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idea }),
      })
      const result = (await response.json()) as DesignRequestResponse

      if (!response.ok) throw new Error(result.message || 'Request failed')
      setMessage(result.message)
    } catch {
      setMessage('Could not reach the InkLab API. Make sure the backend is running.')
    } finally {
      setIsSending(false)
    }
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="wordmark" href="/" aria-label="InkLab home">
          <span className="wordmark-mark" aria-hidden="true">i</span>
          <span>inklab</span>
        </a>
        <div className="topbar-note">A space to explore your next tattoo</div>
        <div className="api-status" aria-live="polite">
          <span className={`status-dot ${apiConnected ? 'is-online' : ''}`} />
          {apiConnected === null ? 'Connecting' : apiConnected ? 'API connected' : 'API offline'}
        </div>
      </header>

      <section className="workspace">
        <div className="intro">
          <p className="eyebrow">YOUR IDEA, YOUR INK</p>
          <h1>Start with a thought.</h1>
          <p className="intro-copy">
            Describe the tattoo you have in mind. It can be a rough idea — we can shape it together.
          </p>
        </div>

        <div className="creation-layout">
          <form className="prompt-card" onSubmit={handleSubmit}>
            <label htmlFor="idea">What are you thinking about?</label>
            <textarea
              id="idea"
              value={idea}
              onChange={(event) => setIdea(event.target.value)}
              placeholder="A tiny moon surrounded by wildflowers..."
              rows={6}
              required
            />
            <div className="prompt-footer">
              <span className="hint">Start simple. You can refine the details later.</span>
              <button type="submit" disabled={isSending || !idea.trim()}>
                {isSending ? 'Sending…' : 'Start creating'}
                <span aria-hidden="true">↗</span>
              </button>
            </div>
            {message && <p className="notice" role="status">{message}</p>}
          </form>

          <aside className="preview-card" aria-label="Design preview">
            <div className="preview-heading">
              <span>YOUR CANVAS</span>
              <span className="preview-count">01</span>
            </div>
            <div className="preview-empty">
              <div className="sparkle" aria-hidden="true">✳</div>
              <p>Your ideas will take shape here.</p>
              <span>Generated designs will appear in this space.</span>
            </div>
            <div className="preview-footer">
              <span className="preview-line" />
              <span>DESIGN WORKSPACE</span>
              <span className="preview-line" />
            </div>
          </aside>
        </div>
      </section>

      <footer className="page-footer">
        <span>Made for exploring, not rushing.</span>
        <span>InkLab · Design workspace</span>
      </footer>
    </main>
  )
}

export default App
