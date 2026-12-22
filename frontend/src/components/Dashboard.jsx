import { useState } from 'react'
import MyDay from './MyDay'

const modules = [
  {
    icon: '◷',
    title: 'My Day',
    description: 'Organise your priorities and make time for what matters.',
    status: 'Open zone ↗',
    color: 'violet',
  },
  {
    icon: '✦',
    title: 'Growth Zone',
    description: 'Build habits, explore skills and track your progress.',
    status: 'Coming soon',
    color: 'cyan',
  },
  {
    icon: '◇',
    title: 'Play Zone',
    description: 'Make room for puzzles, games and daily challenges.',
    status: 'Coming soon',
    color: 'pink',
  },
  {
    icon: '◎',
    title: 'Explore',
    description: 'Find new interests and experiences to try.',
    status: 'Coming soon',
    color: 'orange',
  },
]

export default function Dashboard({ user, token, onLogout }) {
  const [activeZone, setActiveZone] = useState(null)
  const firstName = user?.email?.split('@')[0] || 'there'

  if (activeZone === 'my-day') {
    return (
      <main className="dashboard-page">
        <header className="dashboard-header">
          <a className="auth-brand" href="#dashboard" onClick={(event) => {
            event.preventDefault()
            setActiveZone(null)
          }}>✦ DAYVERSE<span>.</span></a>
          <button className="logout-button" onClick={onLogout}>Log out ↗</button>
        </header>
        <MyDay token={token} onBack={() => setActiveZone(null)} />
      </main>
    )
  }

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <a className="auth-brand" href="#dashboard">✦ DAYVERSE<span>.</span></a>
        <button className="logout-button" onClick={onLogout}>Log out ↗</button>
      </header>

      <section className="dashboard-content">
        <div className="dashboard-welcome">
          <span className="auth-eyebrow">YOUR SPACE. YOUR PACE.</span>
          <h1>Welcome, <span className="gradient-text">{firstName}.</span></h1>
          <p>Your universe is ready. Make today count, one moment at a time.</p>
        </div>

        <div className="profile-strip">
          <div className="profile-avatar">{firstName.charAt(0).toUpperCase()}</div>
          <div>
            <strong>{user?.email}</strong>
            <span>DAYVERSE member</span>
          </div>
          <span className="profile-status">● Account active</span>
        </div>

        <div className="dashboard-section-title">
          <div>
            <span className="auth-eyebrow">YOUR UNIVERSE</span>
            <h2>Explore your zones</h2>
          </div>
          <span>01 / 04</span>
        </div>

        <div className="dashboard-grid">
          {modules.map((module) => (
            <article
              className={`dashboard-module ${module.title === 'My Day' ? 'module-clickable' : ''}`}
              key={module.title}
              onClick={module.title === 'My Day' ? () => setActiveZone('my-day') : undefined}
              onKeyDown={module.title === 'My Day' ? (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  setActiveZone('my-day')
                }
              } : undefined}
              role={module.title === 'My Day' ? 'button' : undefined}
              tabIndex={module.title === 'My Day' ? 0 : undefined}
            >
              <div className={`feature-icon ${module.color}`}>{module.icon}</div>
              <h3>{module.title}</h3>
              <p>{module.description}</p>
              <span className="module-status">{module.status}</span>
            </article>
          ))}
        </div>

        <p className="dashboard-footer">
          Your day. Your universe. © 2026 DAYVERSE
        </p>
      </section>
    </main>
  )
}
