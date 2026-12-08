import { useState } from 'react'
import { changePassword } from '../../api/client'
import { useAuth } from '../../Context/AuthContext'
import './admin.css'

function Account() {
  const { token, user } = useAuth()
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [saving, setSaving] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setNotice('')

    if (newPassword.length < 6) {
      setError('The new password must be at least 6 characters.')
      return
    }
    if (newPassword !== confirmPassword) {
      setError('The new password and confirmation do not match.')
      return
    }

    setSaving(true)
    try {
      await changePassword(token, currentPassword, newPassword)
      setNotice('Password updated successfully.')
      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">My Account</h1>
          <p className="admin-page-sub">Your sign-in details and password.</p>
        </div>
      </div>

      <div className="admin-grid-2">
        <div className="admin-card">
          <div className="admin-card-head">
            <h2 className="admin-card-title">Change Password</h2>
          </div>
          <div className="admin-card-body">
            {error && (
              <div className="admin-alert admin-alert-error">
                <i className="bi bi-exclamation-triangle"></i>
                <span>{error}</span>
              </div>
            )}
            {notice && (
              <div className="admin-alert admin-alert-success">
                <i className="bi bi-check-circle"></i>
                <span>{notice}</span>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label" htmlFor="current-password">Current password</label>
                <input
                  id="current-password"
                  type="password"
                  className="form-control"
                  value={currentPassword}
                  onChange={(event) => setCurrentPassword(event.target.value)}
                  autoComplete="current-password"
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label" htmlFor="new-password">New password</label>
                <input
                  id="new-password"
                  type="password"
                  className="form-control"
                  value={newPassword}
                  onChange={(event) => setNewPassword(event.target.value)}
                  autoComplete="new-password"
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label" htmlFor="confirm-password">Confirm new password</label>
                <input
                  id="confirm-password"
                  type="password"
                  className="form-control"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  autoComplete="new-password"
                  required
                />
              </div>
              <button type="submit" className="admin-btn admin-btn-primary" disabled={saving}>
                <i className={saving ? 'bi bi-arrow-repeat' : 'bi bi-shield-check'}></i>
                {saving ? 'Updating…' : 'Update Password'}
              </button>
            </form>
          </div>
        </div>

        <div className="admin-card">
          <div className="admin-card-head">
            <h2 className="admin-card-title">Profile</h2>
          </div>
          <div className="admin-card-body">
            <div className="summary-row">
              <span>Name</span>
              <span>{user?.full_name || '—'}</span>
            </div>
            <div className="summary-row">
              <span>Username</span>
              <span>@{user?.username}</span>
            </div>
            <div className="summary-row">
              <span>Email</span>
              <span>{user?.email || '—'}</span>
            </div>
            <div className="summary-row">
              <span>Role</span>
              <span style={{ textTransform: 'capitalize' }}>{user?.role}</span>
            </div>

            <p className="admin-help mt-3 mb-0">
              {user?.role === 'superadmin'
                ? 'Superadmins can manage cars, categories, enquiries and admin accounts.'
                : 'Admins can manage cars, categories and enquiries.'}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

export default Account
