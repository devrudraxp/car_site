import { useCallback, useEffect, useRef, useState } from 'react'
import { adminApi } from '../../api/client'
import { useAuth } from '../../Context/AuthContext'
import { ALL_IMAGES } from '../../utils/images'
import './admin.css'

const EMPTY_FORM = {
  name: '',
  slug: '',
  image: '/images/urban-suv.jpg',
  description: '',
  sort_order: 0,
}

function Categories() {
  const { token, clearSession } = useAuth()
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState('')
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
      const data = await adminApi.categories(token)
      setCategories(Array.isArray(data.categories) ? data.categories : [])
    } catch (err) {
      if (!handleAuthError(err)) setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [token, handleAuthError])

  useEffect(() => {
    load()
  }, [load])

  const openNew = () => {
    setEditing('new')
    setForm(EMPTY_FORM)
    setFormError('')
    setNotice('')
    setTimeout(() => panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0)
  }

  const openEdit = (category) => {
    setEditing(category)
    setForm({
      name: category.name,
      slug: category.slug,
      image: category.image || '/images/urban-suv.jpg',
      description: category.description || '',
      sort_order: category.sort_order || 0,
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
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSave = async (event) => {
    event.preventDefault()
    setSaving(true)
    setFormError('')
    setNotice('')

    try {
      await adminApi.saveCategory(
        token,
        editing === 'new' ? null : editing.id,
        {
          ...form,
          sort_order: Number(form.sort_order) || 0,
        },
      )
      setNotice(editing === 'new' ? 'Category added.' : 'Category updated.')
      closePanel()
      await load()
    } catch (err) {
      if (!handleAuthError(err)) setFormError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (category) => {
    if (!window.confirm(`Delete the "${category.name}" category?`)) return
    setError('')
    setNotice('')
    try {
      await adminApi.deleteCategory(token, category.id)
      setNotice(`${category.name} was deleted.`)
      if (editing !== 'new' && editing?.id === category.id) closePanel()
      await load()
    } catch (err) {
      if (!handleAuthError(err)) setError(err.message)
    }
  }

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">Car Categories</h1>
          <p className="admin-page-sub">
            Body styles and collections used by filters, tiles and the car form.
          </p>
        </div>
        <button type="button" className="admin-btn admin-btn-primary" onClick={openNew}>
          <i className="bi bi-plus-lg"></i> Add Category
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
              {editing === 'new' ? 'Add a category' : `Edit ${editing.name}`}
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
                <label className="form-label" htmlFor="category-name">Name *</label>
                <input id="category-name" name="name" className="form-control" value={form.name} onChange={updateField} placeholder="SUV" required />
              </div>
              <div>
                <label className="form-label" htmlFor="category-slug">URL slug</label>
                <input id="category-slug" name="slug" className="form-control" value={form.slug} onChange={updateField} placeholder="auto-generated" />
              </div>

              <div className="span-2">
                <label className="form-label" htmlFor="category-image">Image</label>
                <div className="row g-3 align-items-start">
                  <div className="col-md-7">
                    <input id="category-image" name="image" className="form-control" value={form.image} onChange={updateField} />
                    <div className="d-flex flex-wrap gap-2 mt-2">
                      <select
                        className="form-select"
                        style={{ maxWidth: 240 }}
                        value=""
                        onChange={(event) => {
                          if (event.target.value) {
                            setForm((current) => ({ ...current, image: event.target.value }))
                          }
                        }}
                      >
                        <option value="">Choose from library…</option>
                        {ALL_IMAGES.map((image) => (
                          <option key={image} value={image}>{image.replace('/images/', '')}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="col-md-5">
                    <img
                      src={form.image || '/images/urban-suv.jpg'}
                      alt="Category preview"
                      className="admin-image-preview"
                      onError={(event) => { event.target.src = '/images/urban-suv.jpg' }}
                    />
                  </div>
                </div>
              </div>

              <div className="span-2">
                <label className="form-label" htmlFor="category-description">Short description</label>
                <input id="category-description" name="description" className="form-control" value={form.description} onChange={updateField} placeholder="Space, presence and capability." />
              </div>

              <div>
                <label className="form-label" htmlFor="category-order">Sort order</label>
                <input id="category-order" name="sort_order" type="number" className="form-control" value={form.sort_order} onChange={updateField} />
                <div className="admin-help">Lower numbers appear first.</div>
              </div>
            </div>

            <div className="admin-form-actions">
              <button type="button" className="admin-btn" onClick={closePanel}>Cancel</button>
              <button type="submit" className="admin-btn admin-btn-primary" disabled={saving}>
                <i className={saving ? 'bi bi-arrow-repeat' : 'bi bi-check2'}></i>
                {saving ? 'Saving…' : editing === 'new' ? 'Add Category' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="admin-card">
        {loading ? (
          <div className="admin-loading">
            <div className="admin-spinner"></div>
            <span>Loading categories…</span>
          </div>
        ) : categories.length === 0 ? (
          <div className="admin-empty">
            <i className="bi bi-tags"></i>
            No categories yet. Add the first one.
          </div>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Cars</th>
                  <th>Order</th>
                  <th>Slug</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((category) => (
                  <tr key={category.id}>
                    <td>
                      <div className="admin-table-car">
                        <img
                          src={category.image}
                          alt=""
                          onError={(event) => { event.target.src = '/images/urban-suv.jpg' }}
                        />
                        <div>
                          <strong>{category.name}</strong>
                          <span>{category.description || 'No description'}</span>
                        </div>
                      </div>
                    </td>
                    <td>{category.count}</td>
                    <td>{category.sort_order}</td>
                    <td><code style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{category.slug}</code></td>
                    <td>
                      <div className="admin-table-actions">
                        <button type="button" className="admin-btn admin-btn-sm" onClick={() => openEdit(category)}>
                          <i className="bi bi-pencil"></i> Edit
                        </button>
                        <button type="button" className="admin-btn admin-btn-sm admin-btn-danger" onClick={() => handleDelete(category)}>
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

export default Categories
