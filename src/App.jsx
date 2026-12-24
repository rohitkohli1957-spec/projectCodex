import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="page">
      <header className="topbar">
        <a className="brand" href="/" aria-label="React Hello World home">
          <span className="brand-mark" aria-hidden="true">⚛</span>
          <span>React Starter camp</span>
        </a>
        <span className="status"><span className="status-dot" /> Running locally</span>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="eyebrow"><span /> YOUR FIRST REACT APP</div>
        <h1 id="hero-title">Hello,Dear <span>World!</span> 👋</h1>
        <p className="subtitle">
          Welcome to your first React application. A small start with plenty of room to build.
        </p>

        <div className="demo-card">
          <div className="card-top">
            <span className="card-label">INTERACTIVE DEMO</span>
            <span className="live-indicator">LIVE</span>
          </div>
          <div className="counter">
            <span className="counter-number" aria-live="polite">{count}</span>
            <span className="counter-label">button {count === 1 ? 'click' : 'clicks'}</span>
          </div>
          <button className="primary-button" onClick={() => setCount((current) => current + 1)}>
            Click me <span aria-hidden="true">→</span>
          </button>
          <button className="reset-button" onClick={() => setCount(0)} disabled={count === 0}>
            Reset counter
          </button>
        </div>

        <div className="features" aria-label="Technologies">
          <div className="feature"><span className="feature-icon">⚛</span><span><strong>React</strong><small>UI components</small></span></div>
          <div className="feature"><span className="feature-icon">⚡</span><span><strong>Vite</strong><small>Fast development</small></span></div>
          <div className="feature"><span className="feature-icon">✦</span><span><strong>CSS</strong><small>Custom styling</small></span></div>
        </div>
      </section>

      <footer>Built with React + Vite <span>·</span> Start building something great.</footer>
    </main>
  )
}

export default App
