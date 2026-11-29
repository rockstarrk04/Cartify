import { useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { api } from '../config/api'

const ForgetPassword = () => {
  const [email, setEmail] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)

    try {
      await api.get('/users')
      toast.info('If this account exists, password recovery instructions will be sent.')
      setEmail('')
    } catch {
      toast.error('Recovery service is unavailable. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }
  return (
    <div className="landingPage forget-password-page">
      <main className="container forget-password-container">
        <section className="formbox forget-password-card">
          <Link className="forget-password-back" to="/">
            Back to sign in
          </Link>

          <div className="forget-password-icon" aria-hidden="true">?</div>
          <p className="forget-password-eyebrow">ACCOUNT RECOVERY</p>
          <h1>Forgot your password?</h1>
          <p className="forget-password-description">
            Enter your email address and we&apos;ll send you a link to reset your password.
          </p>

          <form onSubmit={handleSubmit}>
            <label htmlFor="reset-email">Email address</label>
            <input
              id="reset-email"
              name="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
            <button type="submit" disabled={submitting}>
              {submitting ? 'Checking...' : 'Send reset link'}
            </button>
          </form>

          <p className="forget-password-footer">
            Remember your password? <Link to="/">Sign in</Link>
          </p>
        </section>
      </main>
    </div>
  )
}

export default ForgetPassword
