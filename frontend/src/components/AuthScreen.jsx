import { useState } from 'react'
import { getCurrentUser, loginUser, registerUser } from '../api'

export default function AuthScreen({ onAuthenticated, onBack }) {
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      if (mode === 'register') {
        await registerUser(email.trim(), password)
      }

      const auth = await loginUser(email.trim(), password)
      const user = await getCurrentUser(auth.access_token)

      onAuthenticated(auth.access_token, user)
    } catch (err) {
      setError(
        Array.isArray(err.message)
          ? err.message.map((item) => item.msg).join(', ')
          : err.message
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-page">
      <button className="auth-back" onClick={onBack}>
        ← Back to DAYVERSE
      </button>

      <section className="auth-card">
        <div className="auth-brand">✦ DAYVERSE<span>.</span></div>
        <div className="auth-eyebrow">YOUR PERSONAL UNIVERSE</div>

        <h1>{mode === 'login' ? 'Welcome back.' : 'Create your space.'}</h1>
        <p className="auth-description">
          {mode === 'login'
            ? 'Sign in and continue making every day yours.'
            : 'Create an account and start your DAYVERSE journey.'}
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="auth-email">Email address</label>
          <input
            id="auth-email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            required
          />

          <label htmlFor="auth-password">Password</label>
          <input
            id="auth-password"
            type="password"
            placeholder="At least 8 characters"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            minLength={8}
            required
          />

          {error && <div className="auth-error" role="alert">{error}</div>}

          <button className="auth-submit" type="submit" disabled={loading}>
            {loading
              ? 'Please wait...'
              : mode === 'login'
                ? 'Sign in →'
                : 'Create account →'}
          </button>
        </form>

        <div className="auth-switch">
          {mode === 'login' ? "Don't have an account?" : 'Already have an account?'}
          <button
            type="button"
            onClick={() => {
              setMode(mode === 'login' ? 'register' : 'login')
              setError('')
            }}
          >
            {mode === 'login' ? 'Create one' : 'Sign in'}
          </button>
        </div>
      </section>
    </main>
  )
}
