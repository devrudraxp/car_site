/**
 * API client for the PHP/MySQL backend.
 *
 * The app never hard-fails when XAMPP is off: public pages keep using the
 * bundled car catalogue. The base URL is discovered once per page load by
 * probing a few likely locations (Vite proxy, Apache sub-folder, PHP dev server).
 */

const EXPLICIT_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '')

const OFFLINE_MESSAGE =
  'The PHP/MySQL backend is not reachable. Start Apache and MySQL in XAMPP, or run the PHP API on port 8000, then try again.'

function buildCandidates() {
  const list = []
  if (EXPLICIT_BASE) list.push(EXPLICIT_BASE)

  if (import.meta.env.DEV) {
    list.push('/api', 'http://127.0.0.1:8000/api', 'http://localhost:8000/api')
  }

  // Built app served by Apache: backend copied next to index.html.
  list.push('/backend/api', '/api', 'http://127.0.0.1:8000/api', 'http://localhost:8000/api')

  // Also try a backend folder sitting beside the current page (sub-folder deploys).
  if (typeof window !== 'undefined') {
    const pageDir = window.location.pathname.replace(/\/[^/]*$/, '/')
    if (pageDir && pageDir !== '/') {
      list.push(pageDir + 'backend/api')
    }
  }

  return [...new Set(list.filter(Boolean))]
}

const CANDIDATES = buildCandidates()

let resolvedBase = null
let online = false
let basePromise = null

async function probe(base) {
  try {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 2500)
    const response = await fetch(base + '/health.php', {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
      cache: 'no-store',
    })
    clearTimeout(timer)
    if (!response.ok) return false
    const data = await response.json()
    return Boolean(data && data.ok === true)
  } catch {
    return false
  }
}

export function resetApiDetection() {
  basePromise = null
  resolvedBase = null
  online = false
}

function resolveBase() {
  if (basePromise) return basePromise

  basePromise = (async () => {
    if (EXPLICIT_BASE) {
      resolvedBase = EXPLICIT_BASE
      online = await probe(EXPLICIT_BASE)
      return resolvedBase
    }

    const results = await Promise.all(
      CANDIDATES.map(async (base) => ({ base, ok: await probe(base) })),
    )
    const working = results.find((result) => result.ok)

    resolvedBase = working ? working.base : CANDIDATES[0]
    online = Boolean(working)
    return resolvedBase
  })()

  return basePromise
}

export class ApiError extends Error {
  constructor(message, status = 0) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

export function isApiOnline() {
  return online
}

export function getApiBase() {
  return resolvedBase
}

async function apiFetch(path, options = {}) {
  const base = await resolveBase()
  const {
    method = 'GET',
    body,
    token,
    isForm = false,
    timeout = 10000,
  } = options

  const headers = { Accept: 'application/json' }
  if (token) headers.Authorization = `Bearer ${token}`
  if (body !== undefined && !isForm) headers['Content-Type'] = 'application/json'

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeout)

  let response
  try {
    response = await fetch(base + path, {
      method,
      headers,
      body: body === undefined ? undefined : isForm ? body : JSON.stringify(body),
      signal: controller.signal,
      cache: 'no-store',
    })
  } catch {
    resetApiDetection()
    online = false
    throw new ApiError(OFFLINE_MESSAGE, 0)
  } finally {
    clearTimeout(timer)
  }

  const raw = await response.text().catch(() => '')
  let data = null
  if (raw) {
    try {
      data = JSON.parse(raw)
    } catch {
      data = null
    }
  }

  if (!response.ok) {
    // Gateway/proxy failures (e.g. the Vite dev proxy when the PHP server is
    // down) come back as a bare 500 with no JSON body. Report the API as
    // offline instead of showing "Request failed (500)" to the user.
    if (!data && response.status >= 500) {
      resetApiDetection()
      online = false
      throw new ApiError(OFFLINE_MESSAGE, 0)
    }
    const message = (data && data.error) || `Request failed (${response.status}).`
    throw new ApiError(message, response.status)
  }

  if (!data) {
    // A non-JSON 200 means something else answered (SPA fallback, wrong base).
    resetApiDetection()
    online = false
    throw new ApiError(OFFLINE_MESSAGE, 0)
  }

  if (data.ok !== true) {
    throw new ApiError(data.error || `Request failed (${response.status}).`, response.status)
  }

  online = true
  return data
}

/* ------------------------------------------------------------------ */
/* Public storefront                                                   */
/* ------------------------------------------------------------------ */

export async function fetchCars() {
  const data = await apiFetch('/cars.php')
  return Array.isArray(data.cars) ? data.cars : []
}

export async function fetchCategories() {
  const data = await apiFetch('/categories.php')
  return Array.isArray(data.categories) ? data.categories : []
}

export async function submitEnquiry(payload) {
  return apiFetch('/enquiries.php', { method: 'POST', body: payload })
}

/* ------------------------------------------------------------------ */
/* Admin authentication                                                */
/* ------------------------------------------------------------------ */

export async function loginAdmin(username, password) {
  return apiFetch('/auth.php?action=login', {
    method: 'POST',
    body: { username, password },
  })
}

export async function fetchMe(token) {
  return apiFetch('/auth.php?action=me', { token })
}

export async function logoutAdmin(token) {
  return apiFetch('/auth.php?action=logout', { method: 'POST', token })
}

export async function changePassword(token, currentPassword, newPassword) {
  return apiFetch('/auth.php?action=change-password', {
    method: 'POST',
    token,
    body: { current_password: currentPassword, new_password: newPassword },
  })
}

/* ------------------------------------------------------------------ */
/* Admin data                                                          */
/* ------------------------------------------------------------------ */

export const adminApi = {
  stats: (token) => apiFetch('/admin/stats.php', { token }),

  cars: (token) => apiFetch('/admin/cars.php', { token }),
  saveCar: (token, id, car) =>
    apiFetch(id ? `/admin/cars.php?id=${id}` : '/admin/cars.php', {
      method: id ? 'PUT' : 'POST',
      token,
      body: car,
    }),
  deleteCar: (token, id) =>
    apiFetch(`/admin/cars.php?id=${id}`, { method: 'DELETE', token }),

  categories: (token) => apiFetch('/admin/categories.php', { token }),
  saveCategory: (token, id, category) =>
    apiFetch(id ? `/admin/categories.php?id=${id}` : '/admin/categories.php', {
      method: id ? 'PUT' : 'POST',
      token,
      body: category,
    }),
  deleteCategory: (token, id) =>
    apiFetch(`/admin/categories.php?id=${id}`, { method: 'DELETE', token }),

  enquiries: (token) => apiFetch('/admin/enquiries.php', { token }),
  updateEnquiry: (token, id, status) =>
    apiFetch(`/admin/enquiries.php?id=${id}`, {
      method: 'PATCH',
      token,
      body: { status },
    }),
  deleteEnquiry: (token, id) =>
    apiFetch(`/admin/enquiries.php?id=${id}`, { method: 'DELETE', token }),

  users: (token) => apiFetch('/admin/users.php', { token }),
  createUser: (token, user) =>
    apiFetch('/admin/users.php', { method: 'POST', token, body: user }),
  updateUser: (token, id, user) =>
    apiFetch(`/admin/users.php?id=${id}`, { method: 'PUT', token, body: user }),
  deleteUser: (token, id) =>
    apiFetch(`/admin/users.php?id=${id}`, { method: 'DELETE', token }),

  uploadImage: (token, file) => {
    const form = new FormData()
    form.append('image', file)
    return apiFetch('/admin/upload.php', {
      method: 'POST',
      token,
      body: form,
      isForm: true,
      timeout: 30000,
    })
  },
}
