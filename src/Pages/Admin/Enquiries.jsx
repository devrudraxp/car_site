import { useCallback, useEffect, useMemo, useState } from 'react'
import { adminApi } from '../../api/client'
import { useAuth } from '../../Context/AuthContext'
import { formatDate, formatPrice } from '../../utils/format'
import './admin.css'

const STATUSES = ['new', 'contacted', 'closed']

function Enquiries() {
  const { token, clearSession } = useAuth()
  const [enquiries, setEnquiries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [busyId, setBusyId] = useState(null)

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
      const data = await adminApi.enquiries(token)
      setEnquiries(Array.isArray(data.enquiries) ? data.enquiries : [])
    } catch (err) {
      if (!handleAuthError(err)) setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [token, handleAuthError])

  useEffect(() => {
    load()
  }, [load])

  const filtered = useMemo(
    () =>
      statusFilter === 'all'
        ? enquiries
        : enquiries.filter((enquiry) => enquiry.status === statusFilter),
    [enquiries, statusFilter],
  )

  const counts = useMemo(
    () => ({
      all: enquiries.length,
      new: enquiries.filter((item) => item.status === 'new').length,
      contacted: enquiries.filter((item) => item.status === 'contacted').length,
      closed: enquiries.filter((item) => item.status === 'closed').length,
    }),
    [enquiries],
  )

  const handleStatus = async (enquiry, status) => {
    setBusyId(enquiry.id)
    setError('')
    try {
      await adminApi.updateEnquiry(token, enquiry.id, status)
      setEnquiries((current) =>
        current.map((item) => (item.id === enquiry.id ? { ...item, status } : item)),
      )
      setNotice(`Enquiry ${enquiry.reference} marked ${status}.`)
    } catch (err) {
      if (!handleAuthError(err)) setError(err.message)
    } finally {
      setBusyId(null)
    }
  }

  const handleDelete = async (enquiry) => {
    if (!window.confirm(`Delete enquiry ${enquiry.reference}?`)) return
    setBusyId(enquiry.id)
    setError('')
    try {
      await adminApi.deleteEnquiry(token, enquiry.id)
      setEnquiries((current) => current.filter((item) => item.id !== enquiry.id))
      setNotice(`Enquiry ${enquiry.reference} deleted.`)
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
          <h1 className="admin-page-title">Enquiries</h1>
          <p className="admin-page-sub">
            Customer requests from the website, including cart shortlists.
          </p>
        </div>
        <button type="button" className="admin-btn" onClick={load} disabled={loading}>
          <i className="bi bi-arrow-clockwise"></i> Refresh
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

      <div className="admin-toolbar">
        <div className="filter-pills">
          {['all', ...STATUSES].map((status) => (
            <button
              key={status}
              type="button"
              className={statusFilter === status ? 'filter-pill active' : 'filter-pill'}
              onClick={() => setStatusFilter(status)}
            >
              {status === 'all' ? 'All' : status} ({counts[status]})
            </button>
          ))}
        </div>
        <span className="admin-toolbar-spacer"></span>
        <span style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
          {filtered.length} enquiries
        </span>
      </div>

      <div className="admin-card">
        {loading ? (
          <div className="admin-loading">
            <div className="admin-spinner"></div>
            <span>Loading enquiries…</span>
          </div>
        ) : filtered.length === 0 ? (
          <div className="admin-empty">
            <i className="bi bi-envelope-open"></i>
            No enquiries in this view yet.
          </div>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table" style={{ minWidth: 900 }}>
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Interest</th>
                  <th>Contact</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((enquiry) => (
                  <tr key={enquiry.id}>
                    <td>
                      <div className="admin-user-cell">
                        <strong>{enquiry.full_name}</strong>
                        <span>{enquiry.reference} · prefers {enquiry.preferred}</span>
                      </div>
                    </td>
                    <td>
                      {enquiry.car_name || (enquiry.cart_items?.length ? 'Cart enquiry' : '—')}
                      {enquiry.cart_items?.length > 0 && (
                        <details className="mt-1">
                          <summary style={{ cursor: 'pointer', fontSize: '0.76rem', color: 'var(--accent)' }}>
                            {enquiry.cart_items.length} cart item(s)
                          </summary>
                          <ul className="admin-cart-list">
                            {enquiry.cart_items.map((item, index) => (
                              <li key={`${item.id}-${index}`}>
                                {item.name} × {item.qty} — {formatPrice(item.price)}
                              </li>
                            ))}
                          </ul>
                        </details>
                      )}
                      {enquiry.message && (
                        <details className="mt-1">
                          <summary style={{ cursor: 'pointer', fontSize: '0.76rem', color: 'var(--accent)' }}>
                            Message
                          </summary>
                          <div className="admin-message">{enquiry.message}</div>
                        </details>
                      )}
                    </td>
                    <td>
                      <a href={`tel:${enquiry.phone}`} style={{ color: 'var(--ink-soft)', display: 'block', fontSize: '0.8rem' }}>
                        <i className="bi bi-telephone me-1"></i>{enquiry.phone}
                      </a>
                      <a href={`mailto:${enquiry.email}`} style={{ color: 'var(--muted)', fontSize: '0.76rem' }}>
                        <i className="bi bi-envelope me-1"></i>{enquiry.email}
                      </a>
                    </td>
                    <td>
                      <select
                        className="form-select"
                        style={{ minWidth: 118, fontSize: '0.78rem', padding: '6px 8px' }}
                        value={enquiry.status}
                        onChange={(event) => handleStatus(enquiry, event.target.value)}
                        disabled={busyId === enquiry.id}
                      >
                        {STATUSES.map((status) => (
                          <option key={status} value={status}>{status}</option>
                        ))}
                      </select>
                    </td>
                    <td>{formatDate(enquiry.created_at)}</td>
                    <td>
                      <div className="admin-table-actions">
                        <button
                          type="button"
                          className="admin-btn admin-btn-sm admin-btn-danger"
                          onClick={() => handleDelete(enquiry)}
                          disabled={busyId === enquiry.id}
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

export default Enquiries
