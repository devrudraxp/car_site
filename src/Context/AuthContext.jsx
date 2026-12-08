import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { fetchMe, loginAdmin, logoutAdmin } from '../api/client'

const AuthContext = createContext(null)
const TOKEN_KEY = 'cc-admin-token'
const USER_KEY = 'cc-admin-user'

function readUser() {
  try {
    const parsed = JSON.parse(localStorage.getItem(USER_KEY) || 'null')
    return parsed && parsed.role ? parsed : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY) || '')
  const [user, setUser] = useState(readUser)
  const [checking, setChecking] = useState(Boolean(token))

  const clearSession = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
    setToken('')
    setUser(null)
  }, [])

  useEffect(() => {
    let alive = true
    if (!token) {
      setChecking(false)
      return () => {
        alive = false
      }
    }

    setChecking(true)
    fetchMe(token)
      .then((data) => {
        if (!alive || !data.user) return
        setUser(data.user)
        localStorage.setItem(USER_KEY, JSON.stringify(data.user))
      })
      .catch((error) => {
        // Only sign out when the token itself is rejected; keep the session
        // while the PHP server is simply offline.
        if (alive && (error.status === 401 || error.status === 403)) {
          clearSession()
        }
      })
      .finally(() => {
        if (alive) setChecking(false)
      })

    return () => {
      alive = false
    }
  }, [token, clearSession])

  const login = useCallback(async (username, password) => {
    const data = await loginAdmin(username, password)
    localStorage.setItem(TOKEN_KEY, data.token)
    localStorage.setItem(USER_KEY, JSON.stringify(data.user))
    setToken(data.token)
    setUser(data.user)
    return data.user
  }, [])

  const logout = useCallback(async () => {
    const current = token
    clearSession()
    if (current) {
      try {
        await logoutAdmin(current)
      } catch {
        // Offline logout is fine; the local token is already gone.
      }
    }
  }, [token, clearSession])

  const value = useMemo(
    () => ({
      token,
      user,
      checking,
      isAuthenticated: Boolean(token),
      isSuperadmin: user?.role === 'superadmin',
      login,
      logout,
      clearSession,
    }),
    [token, user, checking, login, logout, clearSession],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider')
  }
  return context
}
