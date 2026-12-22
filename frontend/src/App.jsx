import { useState } from 'react'
import AuthScreen from './components/AuthScreen'
import Dashboard from './components/Dashboard'
import './App.css'

const features = [
  {
    icon: '◷',
    title: 'My Day',
    description: 'Design a day that fits your priorities, energy and personal time.',
    color: 'violet',
  },
  {
    icon: '✦',
    title: 'Growth Zone',
    description: 'Explore new skills, build habits and celebrate small milestones.',
    color: 'cyan',
  },
  {
    icon: '◇',
    title: 'Play Zone',
    description: 'Take a break with fun games, puzzles and daily challenges.',
    color: 'pink',
  },
  {
    icon: '◎',
    title: 'Explore',
    description: 'Discover hobbies, activities and experiences worth trying.',
    color: 'orange',
  },
]

function Logo() {
  return (
    <a className="logo" href="#home" aria-label="DAYVERSE home">
      <span className="logo-symbol">
        <svg viewBox="0 0 44 44" fill="none">
          <path d="M22 4C12 4 5 12 5 22s7 18 17 18" stroke="url(#orbit)" strokeWidth="4" strokeLinecap="round"/>
          <path d="M22 11c6 0 11 5 11 11s-5 11-11 11" stroke="#22D3EE" strokeWidth="4" strokeLinecap="round"/>
          <path d="M18 22h17" stroke="#A78BFA" strokeWidth="4" strokeLinecap="round"/>
          <defs>
            <linearGradient id="orbit" x1="5" y1="4" x2="35" y2="40">
              <stop stopColor="#22D3EE"/>
              <stop offset="1" stopColor="#8B5CF6"/>
            </linearGradient>
          </defs>
        </svg>
      </span>
      <span>DAYVERSE<span className="logo-dot">.</span></span>
    </a>
  )
}

function App() {
  const [view, setView] = useState('home')
  const [token, setToken] = useState(null)
  const [user, setUser] = useState(null)

  function handleAuthenticated(accessToken, currentUser) {
    setToken(accessToken)
    setUser(currentUser)
    setView('dashboard')
  }

  function handleLogout() {
    setToken(null)
    setUser(null)
    setView('home')
  }

  if (view === 'auth') {
    return (
      <AuthScreen
        onAuthenticated={handleAuthenticated}
        onBack={() => setView('home')}
      />
    )
  }

  if (view === 'dashboard' && token && user) {
    return <Dashboard user={user} token={token} onLogout={handleLogout} />
  }

  return (
    <main id="home">
      <nav className="navbar">
        <Logo />

        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
        </div>

        <button type="button" className="nav-button" onClick={() => setView("auth")}>Get Started <span>↗</span></button>
      </nav>

      <section className="hero">
        <div className="hero-glow" />

        <div className="hero-content">
          <div className="announcement">
            <span className="live-dot" />
            YOUR PERSONAL UNIVERSE IS HERE
            <span>✦</span>
          </div>

          <h1>
            Your day.
            <br />
            <span className="gradient-text">Your universe.</span>
          </h1>

          <p className="hero-description">
            Life is more than a to-do list. Make space for your goals,
            discover new interests, enjoy your free time and experience
            every day your way.
          </p>

          <div className="hero-actions" id="start">
            <button type="button" className="primary-button" onClick={() => setView('auth')}>
              Explore DAYVERSE <span>↗</span>
            </button>
            <a href="#experience" className="secondary-button">
              Discover the experience <span>↓</span>
            </a>
          </div>

          <div className="hero-note">
            <span>✦</span> Your time. Your choices. Your universe.
          </div>
        </div>

        <div className="universe-art" aria-label="Abstract orbital illustration">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />
          <div className="planet">
            <div className="planet-core" />
          </div>
          <div className="floating-card card-top">
            <span className="mini-icon purple">✦</span>
            <span><b>Grow</b><small>Discover your potential</small></span>
          </div>
          <div className="floating-card card-bottom">
            <span className="mini-icon cyan">◇</span>
            <span><b>Play</b><small>Make room for fun</small></span>
          </div>
          <div className="star star-one">✦</div>
          <div className="star star-two">✧</div>
          <div className="star star-three">·</div>
        </div>

        <div className="scroll-indicator">
          <span /> SCROLL TO EXPLORE
        </div>
      </section>

      <section className="features-section" id="features">
        <div className="section-heading">
          <span className="eyebrow">ONE SPACE. MANY POSSIBILITIES.</span>
          <h2>Everything your day <span className="gradient-text">can be.</span></h2>
          <p>Not another productivity app. A space designed around your life.</p>
        </div>

        <div className="feature-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <div className={`feature-icon ${feature.color}`}>{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <span className="card-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="experience-section" id="experience">
        <div>
          <span className="eyebrow">A DIFFERENT KIND OF DAY</span>
          <h2>Make time for <span className="gradient-text">everything.</span></h2>
        </div>
        <p>
          Plan what matters. Play when you want. Explore what excites you.
          DAYVERSE brings your everyday experiences together, while you
          stay in control.
        </p>
      </section>

      <footer id="about">
        <Logo />
        <p>Your day. Your universe. © 2026 DAYVERSE</p>
      </footer>
    </main>
  )
}

export default App
