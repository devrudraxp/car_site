import { useCallback, useEffect, useRef, useState } from 'react'
import { adminApi } from '../../api/client'
import { useAuth } from '../../Context/AuthContext'
import { formatDate } from '../../utils/format'
import './admin.css'

const EMPTY_FORM = {
  username: '',
  full_name: '',
  email: '',
  password: '',
  role: 'admin',
  is_active: true,
}

function Users() {
  const { token, user, clearSession, isSuperadmin } = useAuth()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState('')
  const [busyId, setBusyId] = useState(null)
  const panelRef = useRef(null)

  const handleAuthError = useCallback(
    (err) => {
      if (err.status === 401 || err.status === 403) {
        clearSession()
        return true
      }
      return false
    },
    [clearSession],
  )

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await adminApi.users(token)
      setUsers(Array.isArray(data.users) ? data.users : [])
    } catch (err) {
      if (!handleAuthError(err)) setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [token, handleAuthError])

  useEffect(() => {
    if (isSuperadmin) load()
    else setLoading(false)
  }, [load, isSuperadmin])

  if (!isSuperadmin) {
    return (
      <div className="admin-empty">
        <i className="bi bi-shield-lock"></i>
        Only a superadmin can manage admin accounts.
      </div>
    )
  }

  const openNew = () => {
    setEditing('new')
    setForm(EMPTY_FORM)
    setFormError('')
    setNotice('')
    setTimeout(() => panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0)
  }

  const openEdit = (account) => {
    setEditing(account)
    setForm({
      username: account.username,
      full_name: account.full_name || '',
      email: account.email || '',
      password: '',
      role: account.role,
      is_active: Boolean(account.is_active),
    })
    setFormError('')
    setNotice('')
    setTimeout(() => panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0)
  }

  const closePanel = () => {
    setEditing(null)
    setFormError('')
  }

  const updateField = (event) => {
    const { name, value, type, checked } = event.target
    setForm((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSave = async (event) => {
    event.preventDefault()
    setSaving(true)
    setFormError('')
    setNotice('')

    const payload = {
      username: form.username.trim().toLowerCase(),
      full_name: form.full_name.trim(),
      email: form.email.trim(),
      role: form.role,
      is_active: form.is_active ? 1 : 0,
    }
    if (form.password) payload.password = form.password

    try {
      if (editing === 'new') {
        await adminApi.createUser(token, payload)
        setNotice('Admin user created.')
      } else {
        await adminApi.updateUser(token, editing.id, payload)
        setNotice('Admin user updated.')
      }
      closePanel()
      await load()
    } catch (err) {
      if (!handleAuthError(err)) setFormError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (account) => {
    if (!window.confirm(`Delete the admin account "${account.username}"?`)) return
    setBusyId(account.id)
    setError('')
    try {
      await adminApi.deleteUser(token, account.id)
      setNotice(`${account.username} was deleted.`)
      await load()
    } catch (err) {
      if (!handleAuthError(err)) setError(err.message)
    } finally {
      setBusyId(null)
    }
  }

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">Admin Users</h1>
          <p className="admin-page-sub">
            Superadmins control everything; admins manage cars, categories and enquiries.
          </p>
        </div>
        <button type="button" className="admin-btn admin-btn-primary" onClick={openNew}>
          <i className="bi bi-person-plus"></i> Add User
        </button>
      </div>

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

      {editing && (
        <div className="admin-panel" ref={panelRef}>
          <div className="admin-panel-head">
            <h2 className="admin-panel-title">
              {editing === 'new' ? 'Add an admin user' : `Edit ${editing.username}`}
            </h2>
            <button type="button" className="admin-btn admin-btn-sm" onClick={closePanel}>
              <i className="bi bi-x-lg"></i> Close
            </button>
          </div>

          {formError && (
            <div className="admin-alert admin-alert-error">
              <i className="bi bi-exclamation-triangle"></i>
              <span>{formError}</span>
            </div>
          )}

          <form onSubmit={handleSave}>
            <div className="admin-form-grid">
              <div>
                <label className="form-label" htmlFor="user-username">Username *</label>
                <input
                  id="user-username"
                  name="username"
                  className="form-control"
                  value={form.username}
                  onChange={updateField}
                  disabled={editing !== 'new'}
                  placeholder="showroom.manager"
                  required
                />
                {editing !== 'new' && <div className="admin-help">Usernames cannot be changed.</div>}
              </div>
              <div>
                <label className="form-label" htmlFor="user-role">Role</label>
                <select id="user-role" name="role" className="form-select" value={form.role} onChange={updateField}>
                  <option value="admin">Admin — cars, categories, enquiries</option>
                  <option value="superadmin">Superadmin — full control</option>
                </select>
              </div>

              <div>
                <label className="form-label" htmlFor="user-fullname">Full name</label>
                <input id="user-fullname" name="full_name" className="form-control" value={form.full_name} onChange={updateField} placeholder="Showroom Manager" />
              </div>
              <div>
                <label className="form-label" htmlFor="user-email">Email</label>
                <input id="user-email" name="email" type="email" className="form-control" value={form.email} onChange={updateField} placeholder="manager@carconcept.com" />
              </div>

              <div>
                <label className="form-label" htmlFor="user-password">
                  {editing === 'new' ? 'Password *' : 'New password (optional)'}
                </label>
                <input
                  id="user-password"
                  name="password"
                  type="password"
                  className="form-control"
                  value={form.password}
                  onChange={updateField}
                  placeholder={editing === 'new' ? 'At least 6 characters' : 'Leave blank to keep current'}
                  autoComplete="new-password"
                  required={editing === 'new'}
                />
                {editing !== 'new' && (
                  <div className="admin-help">Changing a password signs that user out everywhere.</div>
                )}
              </div>

              <div>
                <span className="form-label d-block">Account status</span>
                <label className="admin-check mt-2">
                  <input type="checkbox" name="is_active" checked={form.is_active} onChange={updateField} />
                  Account is active and can sign in
                </label>
              </div>
            </div>

            <div className="admin-form-actions">
              <button type="button" className="admin-btn" onClick={closePanel}>Cancel</button>
              <button type="submit" className="admin-btn admin-btn-primary" disabled={saving}>
                <i className={saving ? 'bi bi-arrow-repeat' : 'bi bi-check2'}></i>
                {saving ? 'Saving…' : editing === 'new' ? 'Create User' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="admin-card">
        {loading ? (
          <div className="admin-loading">
            <div className="admin-spinner"></div>
            <span>Loading users…</span>
          </div>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Created</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((account) => (
                  <tr key={account.id}>
                    <td>
                      <div className="admin-user-cell">
                        <strong>{account.full_name || account.username}</strong>
                        <span>@{account.username}{account.email ? ` · ${account.email}` : ''}</span>
                      </div>
                    </td>
                    <td>
                      <span className={`admin-badge ${account.role === 'superadmin' ? 'admin-badge-featured' : ''}`}>
                        {account.role}
                      </span>
                    </td>
                    <td>
                      <span className={`admin-badge ${account.is_active ? 'admin-badge-active' : 'admin-badge-closed'}`}>
                        {account.is_active ? 'active' : 'disabled'}
                      </span>
                    </td>
                    <td>{formatDate(account.created_at)}</td>
                    <td>
                      <div className="admin-table-actions">
                        <button type="button" className="admin-btn admin-btn-sm" onClick={() => openEdit(account)}>
                          <i className="bi bi-pencil"></i> Edit
                        </button>
                        <button
                          type="button"
                          className="admin-btn admin-btn-sm admin-btn-danger"
                          onClick={() => handleDelete(account)}
                          disabled={busyId === account.id || account.id === user?.id}
                          title={account.id === user?.id ? 'You cannot delete your own account' : 'Delete user'}
                        >
                          <i className="bi bi-trash"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  )
}

export default Users
