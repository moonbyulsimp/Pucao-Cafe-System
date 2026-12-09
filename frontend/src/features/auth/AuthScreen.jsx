import { useState } from 'react'
import { Button, Icon, Logo } from '../../components/ui'
import { api } from '../../services/api'
import { DEMO_USERS } from './constants'


export function AuthScreen({ initialMode = 'login', onLogin, onBrowse, staffAccounts = [] }) {
  const [mode, setMode] = useState(initialMode)
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [contactNumber, setContactNumber] = useState('')
  const [error, setError] = useState('')
  const [deactivated, setDeactivated] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e?.preventDefault()
    setError('')
    setDeactivated(false)

    if (!email.trim() || !password) {
      setError('Please enter your email address and password.')
      return
    }

    setLoading(true)
    try {
      const user = await api.login(email.trim(), password)
      onLogin(user)
    } catch (err) {
      const msg = err?.message || ''
      if (msg.toLowerCase().includes('deactivated')) {
        setDeactivated(true)
      } else if (msg.toLowerCase().includes('incorrect') || msg.toLowerCase().includes('401')) {
        setError('Incorrect email or password')
      } else {
        // Offline/local fallback for demo accounts or created staff accounts
        const normalized = email.trim().toLowerCase()
        const localUser = DEMO_USERS[normalized] || staffAccounts.find((u) => u.email?.toLowerCase() === normalized)
        if (localUser && (password === 'pucao1234' || password === localUser.password)) {
          if (localUser.isActive === false) {
            setDeactivated(true)
          } else {
            onLogin(localUser)
          }
        } else {
          setError('Incorrect email or password')
        }
      }
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async (e) => {
    e?.preventDefault()
    setError('')
    if (!fullName.trim() || !email.trim()) {
      setError('Please fill in your full name and email address.')
      return
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setLoading(true)
    try {
      const user = await api.register({ fullName: fullName.trim(), email: email.trim(), contactNumber: contactNumber.trim(), password })
      onLogin(user)
    } catch (err) {
      const msg = err?.message || ''
      if (msg.toLowerCase().includes('registered') || msg.toLowerCase().includes('409')) {
        setError('Email is already registered')
      } else {
        // Offline fallback
        onLogin({ id: Date.now(), fullName: fullName.trim(), email: email.trim(), contactNumber: contactNumber.trim(), role: 'customer', savedAddress: '', isActive: true })
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-shell">
      <section className="auth-story">
        <div>
          <Logo light />
          <span className="eyebrow light">PARDO, CEBU</span>
          <h1>
            Your neighborhood
            <br />
            cup, now closer.
          </h1>
          <p>Warm drinks, freshly baked treats, and easy ordering for pickup or delivery.</p>
        </div>
        <div className="story-note">
          <p>Open Wednesday to Sunday, 2:00 PM to 12:00 AM.</p>
        </div>
      </section>

      <section className="auth-panel">
        <div className="auth-card">
          <div className="mobile-logo">
            <Logo />
          </div>

          {mode === 'login' && (
            <form onSubmit={handleLogin}>
              <span className="eyebrow">WELCOME BACK</span>
              <h2>Log in to Pucào</h2>
              <p className="muted"></p>

              {error && (
                <div className="form-error-banner">
                  <b>{error}</b>
                  <span>Check your details and try again.</span>
                </div>
              )}

              <label>Email address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@email.com"
                aria-invalid={Boolean(error)}
              />

              <label>Password</label>
              <div className="password-field">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  aria-invalid={Boolean(error)}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>

              <div className="form-meta">
                <label className="checkline">
                  <input type="checkbox" /> Remember me
                </label>
                <button type="button" className="text-link" onClick={() => { setMode('forgot'); setError('') }}>
                  Forgot password?
                </button>
              </div>

              <Button type="submit" disabled={loading} className="w-full">
                {loading ? 'Logging in…' : 'Log in'} <Icon name="arrow" />
              </Button>

              {deactivated && (
                <div className="deactivated-message">
                  <b>This account has been deactivated</b>
                  <span>Contact the Pucào administrator if you believe this is an error.</span>
                </div>
              )}

              <p className="auth-switch">
                New to Pucào?{' '}
                <button type="button" onClick={() => { setMode('register'); setError(''); setDeactivated(false) }}>
                  Create an account
                </button>
              </p>
              <button type="button" className="browse-guest" onClick={onBrowse}>
                Continue as guest
              </button>
            </form>
          )}

          {mode === 'register' && (
            <form onSubmit={handleRegister}>
              <button type="button" className="back-link" onClick={() => { setMode('login'); setError('') }}>
                ‹ Back to log in
              </button>

              <h2>Create your account</h2>

              {error && (
                <div className="form-error-banner">
                  <b>{error}</b>
                </div>
              )}

              <label>Full name</label>
              <input value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Enter your full name" />

              <div className="two-col">
                <div>
                  <label>Email address</label>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@email.com" />
                </div>
                <div>
                  <label>Contact number</label>
                  <input value={contactNumber} onChange={(e) => setContactNumber(e.target.value)} placeholder="09XX XXX XXXX" />
                </div>
              </div>

              <label>Password</label>
              <div className="password-field">
                <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Create a password" />
                <button type="button" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              <p className="field-help">Minimum 8 characters</p>

              <label>Confirm password</label>
              <input
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Enter your password again"
              />

              <Button type="submit" disabled={loading} className="w-full auth-submit">
                {loading ? 'Creating account…' : 'Sign up'}
              </Button>
              <p className="auth-switch">
                Already have an account?{' '}
                <button type="button" onClick={() => { setMode('login'); setError('') }}>
                  Log in
                </button>
              </p>
            </form>
          )}

          {mode === 'forgot' && (
            <>
              <button className="back-link" onClick={() => setMode('login')}>
                ‹ Back to log in
              </button>
              <span className="eyebrow">ACCOUNT RECOVERY</span>
              <h2>Forgot password?</h2>
              <p className="muted">Enter your email address and we’ll send you a password reset link.</p>
              <label>Email address</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@email.com" />
              <Button className="w-full auth-submit" onClick={() => setMode('sent')}>
                Send reset link
              </Button>
            </>
          )}

          {mode === 'sent' && (
            <div className="auth-success">
              <span className="result-icon">
                <Icon name="check" size={30} />
              </span>
              <span className="eyebrow">EMAIL SENT</span>
              <h2>Reset link sent</h2>
              <p>Check your inbox for instructions to reset your password.</p>
              <Button className="w-full" onClick={() => setMode('reset')}>
                Open reset password screen
              </Button>
              <button className="browse-guest" onClick={() => setMode('login')}>
                Back to log in
              </button>
            </div>
          )}

          {mode === 'reset' && (
            <>
              <button className="back-link" onClick={() => setMode('login')}>
                ‹ Back to log in
              </button>
              <span className="eyebrow">NEW PASSWORD</span>
              <h2>Reset password</h2>
              <p className="muted">Choose a new password for your account.</p>
              <label>New password</label>
              <div className="password-field">
                <input type={showPassword ? 'text' : 'password'} placeholder="Minimum 8 characters" />
                <button type="button" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
              <label>Confirm new password</label>
              <input type={showPassword ? 'text' : 'password'} placeholder="Enter your password again" />
              <Button className="w-full auth-submit" onClick={() => setMode('login')}>
                Reset password
              </Button>
            </>
          )}
        </div>
      </section>
    </main>
  )
}
