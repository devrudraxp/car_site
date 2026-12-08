import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../Context/AuthContext'
import './admin.css'

function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      await login(username.trim(), password)
      navigate('/admin', { replace: true })
    } catch (err) {
      setError(err.message || 'Sign in failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="admin-login">
      <div className="admin-login-card">
        <div className="admin-login-logo">
          <span className="logo-mark">CC</span>
          <div>
            <h1 className="admin-login-title">Admin Panel</h1>
            <p className="admin-login-sub">CAR CONCEPT control room</p>
          </div>
        </div>

        {error && (
          <div className="admin-alert admin-alert-error">
            <i className="bi bi-exclamation-triangle"></i>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label" htmlFor="admin-username">
              Username
            </label>
            <input
              id="admin-username"
              type="text"
              className="form-control"
              placeholder="superadmin"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              autoComplete="username"
              autoFocus
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label" htmlFor="admin-password">
              Password
            </label>
            <div className="position-relative">
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                className="form-control pe-5"
                placeholder="Your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="btn btn-link position-absolute top-50 end-0 translate-middle-y text-decoration-none"
                style={{ color: 'var(--muted)' }}
                onClick={() => setShowPassword((value) => !value)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                <i className={showPassword ? 'bi bi-eye-slash' : 'bi bi-eye'}></i>
              </button>
            </div>
          </div>

          <button type="submit" className="btn-gold w-100 justify-content-center" disabled={loading}>
            {loading ? 'Signing in…' : 'Sign In'}
            {!loading && <i className="bi bi-arrow-right"></i>}
          </button>
        </form>

        <p className="admin-login-hint">
          First run? Open <code>backend/install.php</code> in your browser to create the
          database. Default superadmin: <code>superadmin</code> / <code>Admin@123</code>.
          Change it after signing in.
        </p>

        <div className="mt-3">
          <Link to="/" className="admin-btn admin-btn-sm">
            <i className="bi bi-arrow-left"></i> Back to website
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Login
