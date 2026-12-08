import { Route, Routes } from 'react-router-dom'
import { useAuth } from '../../Context/AuthContext'
import AdminLayout from './AdminLayout'
import Login from './Login'
import Dashboard from './Dashboard'
import Cars from './Cars'
import Categories from './Categories'
import Enquiries from './Enquiries'
import Users from './Users'
import Account from './Account'
import './admin.css'

function AdminApp() {
  const { isAuthenticated, checking } = useAuth()

  if (checking) {
    return (
      <div className="admin-login">
        <div className="admin-loading">
          <div className="admin-spinner"></div>
          <span>Checking your admin session…</span>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Login />
  }

  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="cars" element={<Cars />} />
        <Route path="categories" element={<Categories />} />
        <Route path="enquiries" element={<Enquiries />} />
        <Route path="users" element={<Users />} />
        <Route path="account" element={<Account />} />
        <Route path="*" element={<Dashboard />} />
      </Route>
    </Routes>
  )
}

export default AdminApp
