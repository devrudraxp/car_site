import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../Context/AuthContext'
import './admin.css'

const PAGE_TITLES = {
  '/admin': 'Dashboard',
  '/admin/cars': 'Manage Cars',
  '/admin/categories': 'Car Categories',
  '/admin/enquiries': 'Enquiries',
  '/admin/users': 'Admin Users',
  '/admin/account': 'My Account',
}

function AdminLayout() {
  const { user, logout, isSuperadmin } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  const title = PAGE_TITLES[location.pathname] || 'Admin'

  const handleLogout = async () => {
    await logout()
    navigate('/admin')
  }

  const initials = (user?.full_name || user?.username || 'A')
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className="admin-shell">
      <div
        className={menuOpen ? 'admin-overlay show' : 'admin-overlay'}
        onClick={() => setMenuOpen(false)}
      ></div>

      <aside className={menuOpen ? 'admin-sidebar open' : 'admin-sidebar'}>
        <Link to="/admin" className="admin-brand">
          <span className="logo-mark">CC</span>
          <span>
            <span className="admin-brand-title">CAR CONCEPT</span>
            <span className="admin-brand-sub">Control Panel</span>
          </span>
        </Link>

        <nav className="admin-nav">
          <span className="admin-nav-label">Showroom</span>
          <NavLink to="/admin" end className="admin-nav-link">
            <i className="bi bi-speedometer2"></i> Dashboard
          </NavLink>
          <NavLink to="/admin/cars" className="admin-nav-link">
            <i className="bi bi-car-front"></i> Cars
          </NavLink>
          <NavLink to="/admin/categories" className="admin-nav-link">
            <i className="bi bi-tags"></i> Categories
          </NavLink>
          <NavLink to="/admin/enquiries" className="admin-nav-link">
            <i className="bi bi-envelope-paper"></i> Enquiries
          </NavLink>

          <span className="admin-nav-label">System</span>
          {isSuperadmin && (
            <NavLink to="/admin/users" className="admin-nav-link">
              <i className="bi bi-people"></i> Admin Users
            </NavLink>
          )}
          <NavLink to="/admin/account" className="admin-nav-link">
            <i className="bi bi-person-gear"></i> My Account
          </NavLink>
          <Link to="/" className="admin-nav-link">
            <i className="bi bi-box-arrow-up-right"></i> View Website
          </Link>
        </nav>

        <div className="admin-sidebar-foot">
          <div className="admin-user">
            <span className="admin-user-avatar">{initials}</span>
            <span>
              <span className="admin-user-name">{user?.full_name || user?.username}</span>
              <span className="admin-user-role">{user?.role}</span>
            </span>
          </div>
          <div className="admin-sidebar-actions">
            <button type="button" className="admin-btn admin-btn-sm" onClick={handleLogout}>
              <i className="bi bi-box-arrow-right"></i> Sign out
            </button>
          </div>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <button
            type="button"
            className="admin-menu-toggle"
            aria-label="Toggle admin menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <i className={menuOpen ? 'bi bi-x-lg' : 'bi bi-list'}></i>
          </button>

          <div>
            <p className="admin-topbar-title">{title}</p>
            <p className="admin-topbar-sub">CAR CONCEPT · Superadmin dashboard</p>
          </div>

          <div className="admin-topbar-actions">
            <Link to="/" className="admin-btn admin-btn-sm">
              <i className="bi bi-globe2"></i> Website
            </Link>
            <Link to="/admin/cars" className="admin-btn admin-btn-primary admin-btn-sm">
              <i className="bi bi-plus-lg"></i> Add Car
            </Link>
          </div>
        </header>

        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AdminLayout
