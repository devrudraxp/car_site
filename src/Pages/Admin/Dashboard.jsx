import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { adminApi } from '../../api/client'
import { useAuth } from '../../Context/AuthContext'
import { formatDate, formatPrice } from '../../utils/format'
import './admin.css'

function Dashboard() {
  const { token, user, clearSession } = useAuth()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const result = await adminApi.stats(token)
      setData(result)
    } catch (err) {
      if (err.status === 401 || err.status === 403) {
        clearSession()
        return
      }
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [token, clearSession])

  useEffect(() => {
    load()
  }, [load])

  const stats = data?.stats

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">Dashboard</h1>
          <p className="admin-page-sub">
            Welcome back, {user?.full_name || user?.username}. Here is the showroom at a glance.
          </p>
        </div>
        <button type="button" className="admin-btn" onClick={load} disabled={loading}>
          <i className="bi bi-arrow-clockwise"></i> Refresh
        </button>
      </div>

      {error && (
        <div className="admin-offline">
          <i className="bi bi-plug"></i>
          <div>
            <strong>Could not load dashboard data</strong>
            {error}
            <div className="mt-2">
              Make sure <strong>Apache</strong> and <strong>MySQL</strong> are running in
              XAMPP, then open <code>backend/install.php</code> once. 
            </div>
            <button type="button" className="admin-btn admin-btn-sm mt-2" onClick={load}>
              <i className="bi bi-arrow-clockwise"></i> Retry
            </button>
          </div>
        </div>
      )}

      {loading && !data ? (
        <div className="admin-loading">
          <div className="admin-spinner"></div>
          <span>Loading showroom data…</span>
        </div>
      ) : (
        <>
          <div className="admin-stat-grid">
            <div className="admin-stat">
              <div className="admin-stat-top"><span>Total cars</span><i className="bi bi-car-front"></i></div>
              <div className="admin-stat-value">{stats?.cars ?? '—'}</div>
              <div className="admin-stat-note">{stats?.active_cars ?? 0} active · {stats?.draft_cars ?? 0} draft</div>
            </div>
            <div className="admin-stat">
              <div className="admin-stat-top"><span>Categories</span><i className="bi bi-tags"></i></div>
              <div className="admin-stat-value">{stats?.categories ?? '—'}</div>
              <div className="admin-stat-note">Body styles and collections</div>
            </div>
            <div className="admin-stat">
              <div className="admin-stat-top"><span>Enquiries</span><i className="bi bi-envelope-paper"></i></div>
              <div className="admin-stat-value">{stats?.enquiries ?? '—'}</div>
              <div className="admin-stat-note">{stats?.new_enquiries ?? 0} awaiting response</div>
            </div>
            <div className="admin-stat">
              <div className="admin-stat-top"><span>Admin users</span><i className="bi bi-people"></i></div>
              <div className="admin-stat-value">{stats?.users ?? '—'}</div>
              <div className="admin-stat-note">Superadmins and showroom staff</div>
            </div>
          </div>

          <div className="admin-grid-2">
            <div className="admin-card">
              <div className="admin-card-head">
                <h2 className="admin-card-title">Recent Enquiries</h2>
                <Link to="/admin/enquiries" className="admin-btn admin-btn-sm">
                  View all <i className="bi bi-arrow-right"></i>
                </Link>
              </div>

              {data?.recent_enquiries?.length ? (
                <div className="admin-table-wrap">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>Customer</th>
                        <th>Car</th>
                        <th>Status</th>
                        <th>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.recent_enquiries.map((enquiry) => (
                        <tr key={enquiry.id}>
                          <td>
                            <strong style={{ color: 'var(--ink)' }}>{enquiry.full_name}</strong>
                            <div style={{ fontSize: '0.74rem', color: 'var(--muted)' }}>
                              {enquiry.reference} · {enquiry.phone}
                            </div>
                          </td>
                          <td>{enquiry.car_name || '—'}</td>
                          <td>
                            <span className={`admin-badge admin-badge-${enquiry.status}`}>
                              {enquiry.status}
                            </span>
                          </td>
                          <td>{formatDate(enquiry.created_at)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="admin-empty">
                  <i className="bi bi-envelope-open"></i>
                  No enquiries yet. They will appear here as customers submit them.
                </div>
              )}
            </div>

            <div className="admin-card">
              <div className="admin-card-head">
                <h2 className="admin-card-title">Top 5 Popular Cars</h2>
                <Link to="/admin/cars" className="admin-btn admin-btn-sm">Manage</Link>
              </div>
              <div className="admin-card-body" style={{ paddingTop: 10 }}>
                {(data?.top_cars || []).map((car, index) => (
                  <div
                    key={car.id}
                    className="d-flex align-items-center gap-3 py-2"
                    style={{ borderBottom: index < (data?.top_cars?.length || 0) - 1 ? '1px solid var(--border)' : 'none' }}
                  >
                    <span className="admin-badge">{index + 1}</span>
                    <img
                      src={car.image}
                      alt=""
                      style={{ width: 54, height: 38, objectFit: 'cover', borderRadius: 6, border: '1px solid var(--border)' }}
                      onError={(event) => { event.target.src = '/images/urban-suv.jpg' }}
                    />
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <strong style={{ display: 'block', color: 'var(--ink)', fontSize: '0.86rem' }}>
                        {car.brand} {car.name}
                      </strong>
                      <span style={{ fontSize: '0.74rem', color: 'var(--muted)' }}>
                        {car.category} · popularity {car.popularity}
                      </span>
                    </div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--ink-soft)' }}>
                      {formatPrice(car.price)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </>
  )
}

export default Dashboard
