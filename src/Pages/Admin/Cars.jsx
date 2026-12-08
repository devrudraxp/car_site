import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { adminApi } from '../../api/client'
import { useAuth } from '../../Context/AuthContext'
import { ALL_IMAGES } from '../../utils/images'
import { formatPrice } from '../../utils/format'
import './admin.css'

const EMPTY_FORM = {
  name: '',
  brand: '',
  slug: '',
  category_id: '',
  price: '',
  year: 2025,
  image: '/images/urban-suv.jpg',
  gallery: '',
  tagline: '',
  description: '',
  engine: '',
  power: '',
  acceleration: '',
  topSpeed: '',
  fuel: 'Petrol',
  transmission: 'Manual',
  seats: 5,
  mileage: '',
  drive: '',
  rating: 4.5,
  popularity: 50,
  features: '',
  is_featured: false,
  status: 'active',
}

const splitLines = (value) =>
  String(value || '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)

function carToForm(car) {
  return {
    name: car.name || '',
    brand: car.brand || '',
    slug: car.id || '',
    category_id: car.category_id ? String(car.category_id) : '',
    price: car.price ?? '',
    year: car.year ?? 2025,
    image: car.image || '/images/urban-suv.jpg',
    gallery: (car.gallery || []).join('\n'),
    tagline: car.tagline || '',
    description: car.description || '',
    engine: car.engine || '',
    power: car.power || '',
    acceleration: car.acceleration || '',
    topSpeed: car.topSpeed || '',
    fuel: car.fuel || 'Petrol',
    transmission: car.transmission || 'Manual',
    seats: car.seats ?? 5,
    mileage: car.mileage || '',
    drive: car.drive || '',
    rating: car.rating ?? 4.5,
    popularity: car.popularity ?? 50,
    features: (car.features || []).join('\n'),
    is_featured: Boolean(car.is_featured),
    status: car.status || 'active',
  }
}

function Cars() {
  const { token, clearSession } = useAuth()
  const [cars, setCars] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const [search, setSearch] = useState('')
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState('')
  const [uploading, setUploading] = useState(false)
  const [deletingId, setDeletingId] = useState(null)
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
      const [carData, categoryData] = await Promise.all([
        adminApi.cars(token),
        adminApi.categories(token),
      ])
      setCars(Array.isArray(carData.cars) ? carData.cars : [])
      setCategories(Array.isArray(categoryData.categories) ? categoryData.categories : [])
    } catch (err) {
      if (!handleAuthError(err)) setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [token, handleAuthError])

  useEffect(() => {
    load()
  }, [load])

  const filteredCars = useMemo(() => {
    const term = search.trim().toLowerCase()
    if (!term) return cars
    return cars.filter(
      (car) =>
        car.name.toLowerCase().includes(term) ||
        car.brand.toLowerCase().includes(term) ||
        car.category.toLowerCase().includes(term),
    )
  }, [cars, search])

  const openNew = () => {
    setEditing('new')
    setForm(EMPTY_FORM)
    setFormError('')
    setNotice('')
    setTimeout(() => panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0)
  }

  const openEdit = (car) => {
    setEditing(car)
    setForm(carToForm(car))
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

  const handleUpload = async (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    setUploading(true)
    setFormError('')
    try {
      const data = await adminApi.uploadImage(token, file)
      setForm((current) => ({ ...current, image: data.path }))
    } catch (err) {
      if (!handleAuthError(err)) setFormError(err.message)
    } finally {
      setUploading(false)
    }
  }

  const handleSave = async (event) => {
    event.preventDefault()
    setSaving(true)
    setFormError('')
    setNotice('')

    const payload = {
      ...form,
      slug: form.slug.trim(),
      category_id: form.category_id ? Number(form.category_id) : null,
      price: Number(form.price) || 0,
      year: Number(form.year) || new Date().getFullYear(),
      seats: Number(form.seats) || 5,
      rating: Number(form.rating) || 4.5,
      popularity: Number(form.popularity) || 0,
      features: splitLines(form.features),
      gallery: splitLines(form.gallery),
      is_featured: form.is_featured ? 1 : 0,
    }

    try {
      const isNew = editing === 'new'
      await adminApi.saveCar(token, isNew ? null : editing.db_id, payload)
      setNotice(isNew ? 'Car added to the catalogue.' : 'Car updated.')
      closePanel()
      await load()
    } catch (err) {
      if (!handleAuthError(err)) setFormError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (car) => {
    if (!window.confirm(`Delete ${car.brand} ${car.name}? This cannot be undone.`)) return

    setDeletingId(car.db_id)
    setError('')
    setNotice('')
    try {
      await adminApi.deleteCar(token, car.db_id)
      setNotice(`${car.brand} ${car.name} was deleted.`)
      if (editing !== 'new' && editing?.db_id === car.db_id) closePanel()
      await load()
    } catch (err) {
      if (!handleAuthError(err)) setError(err.message)
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1 className="admin-page-title">Manage Cars</h1>
          <p className="admin-page-sub">
            Add vehicles, update specs, prices, images and visibility.
          </p>
        </div>
        <button type="button" className="admin-btn admin-btn-primary" onClick={openNew}>
          <i className="bi bi-plus-lg"></i> Add Car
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
              {editing === 'new' ? 'Add a new car' : `Edit ${editing.brand} ${editing.name}`}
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
                <label className="form-label" htmlFor="car-brand">Brand *</label>
                <input id="car-brand" name="brand" className="form-control" value={form.brand} onChange={updateField} placeholder="Maruti Suzuki" required />
              </div>
              <div>
                <label className="form-label" htmlFor="car-name">Model name *</label>
                <input id="car-name" name="name" className="form-control" value={form.name} onChange={updateField} placeholder="Swift" required />
              </div>

              <div>
                <label className="form-label" htmlFor="car-category">Category</label>
                <select id="car-category" name="category_id" className="form-select" value={form.category_id} onChange={updateField}>
                  <option value="">No category</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>{category.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="form-label" htmlFor="car-status">Visibility</label>
                <select id="car-status" name="status" className="form-select" value={form.status} onChange={updateField}>
                  <option value="active">Active (shown on site)</option>
                  <option value="draft">Draft (hidden)</option>
                </select>
              </div>

              <div>
                <label className="form-label" htmlFor="car-price">Price (₹ Lakh) *</label>
                <input id="car-price" name="price" type="number" min="0" step="0.01" className="form-control" value={form.price} onChange={updateField} required />
              </div>
              <div>
                <label className="form-label" htmlFor="car-year">Model year</label>
                <input id="car-year" name="year" type="number" min="1990" max="2100" className="form-control" value={form.year} onChange={updateField} />
              </div>

              <div className="span-2">
                <label className="form-label" htmlFor="car-image">Main image</label>
                <div className="row g-3 align-items-start">
                  <div className="col-md-7">
                    <input id="car-image" name="image" className="form-control" value={form.image} onChange={updateField} placeholder="/images/urban-suv.jpg" />
                    <div className="d-flex flex-wrap gap-2 mt-2">
                      <select
                        className="form-select"
                        style={{ maxWidth: 220 }}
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

                      <label className="admin-btn admin-btn-sm mb-0">
                        <i className={uploading ? 'bi bi-arrow-repeat' : 'bi bi-upload'}></i>
                        {uploading ? 'Uploading…' : 'Upload image'}
                        <input type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={handleUpload} disabled={uploading} />
                      </label>
                    </div>
                    <div className="admin-help">Paste a path, pick a showroom photo, or upload a new file (max 5 MB).</div>
                  </div>
                  <div className="col-md-5">
                    <img
                      src={form.image || '/images/urban-suv.jpg'}
                      alt="Car preview"
                      className="admin-image-preview"
                      onError={(event) => { event.target.src = '/images/urban-suv.jpg' }}
                    />
                  </div>
                </div>
              </div>

              <div className="span-2">
                <label className="form-label" htmlFor="car-tagline">Tagline</label>
                <input id="car-tagline" name="tagline" className="form-control" value={form.tagline} onChange={updateField} placeholder="Small car, big personality." />
              </div>

              <div className="span-2">
                <label className="form-label" htmlFor="car-description">Description</label>
                <textarea id="car-description" name="description" className="form-control" value={form.description} onChange={updateField} rows="3" />
              </div>

              <div>
                <label className="form-label" htmlFor="car-engine">Engine</label>
                <input id="car-engine" name="engine" className="form-control" value={form.engine} onChange={updateField} placeholder="1.2L DualJet Petrol" />
              </div>
              <div>
                <label className="form-label" htmlFor="car-power">Power</label>
                <input id="car-power" name="power" className="form-control" value={form.power} onChange={updateField} placeholder="83 ps" />
              </div>

              <div>
                <label className="form-label" htmlFor="car-acceleration">0-100 km/h</label>
                <input id="car-acceleration" name="acceleration" className="form-control" value={form.acceleration} onChange={updateField} placeholder="9.5 s" />
              </div>
              <div>
                <label className="form-label" htmlFor="car-topSpeed">Top speed</label>
                <input id="car-topSpeed" name="topSpeed" className="form-control" value={form.topSpeed} onChange={updateField} placeholder="140 km/h" />
              </div>

              <div>
                <label className="form-label" htmlFor="car-fuel">Fuel</label>
                <input id="car-fuel" name="fuel" className="form-control" value={form.fuel} onChange={updateField} placeholder="Petrol" />
              </div>
              <div>
                <label className="form-label" htmlFor="car-transmission">Transmission</label>
                <input id="car-transmission" name="transmission" className="form-control" value={form.transmission} onChange={updateField} placeholder="Manual" />
              </div>

              <div>
                <label className="form-label" htmlFor="car-seats">Seats</label>
                <input id="car-seats" name="seats" type="number" min="1" max="12" className="form-control" value={form.seats} onChange={updateField} />
              </div>
              <div>
                <label className="form-label" htmlFor="car-mileage">Mileage</label>
                <input id="car-mileage" name="mileage" className="form-control" value={form.mileage} onChange={updateField} placeholder="23.2 km/l" />
              </div>

              <div>
                <label className="form-label" htmlFor="car-drive">Drivetrain</label>
                <input id="car-drive" name="drive" className="form-control" value={form.drive} onChange={updateField} placeholder="FWD / RWD / AWD" />
              </div>
              <div>
                <label className="form-label" htmlFor="car-rating">Rating (0-5)</label>
                <input id="car-rating" name="rating" type="number" min="0" max="5" step="0.1" className="form-control" value={form.rating} onChange={updateField} />
              </div>

              <div>
                <label className="form-label" htmlFor="car-popularity">Popularity score</label>
                <input id="car-popularity" name="popularity" type="number" min="0" max="100" className="form-control" value={form.popularity} onChange={updateField} />
                <div className="admin-help">Higher scores appear first and feed the home-page hero.</div>
              </div>
              <div>
                <label className="form-label" htmlFor="car-slug">URL slug</label>
                <input id="car-slug" name="slug" className="form-control" value={form.slug} onChange={updateField} placeholder="auto-generated" />
              </div>

              <div className="span-2">
                <label className="form-label" htmlFor="car-features">Features (one per line)</label>
                <textarea id="car-features" name="features" className="form-control" value={form.features} onChange={updateField} rows="4" placeholder={'6 airbags\nSunroof\nWireless charging'} />
              </div>

              <div className="span-2">
                <label className="form-label" htmlFor="car-gallery">Gallery images (one path per line)</label>
                <textarea id="car-gallery" name="gallery" className="form-control" value={form.gallery} onChange={updateField} rows="3" placeholder={'/images/interior.jpg\n/images/detail-headlight.jpg'} />
              </div>

              <div className="span-2">
                <label className="admin-check">
                  <input type="checkbox" name="is_featured" checked={form.is_featured} onChange={updateField} />
                  Feature this car in the showroom highlights
                </label>
              </div>
            </div>

            <div className="admin-form-actions">
              <button type="button" className="admin-btn" onClick={closePanel}>Cancel</button>
              <button type="submit" className="admin-btn admin-btn-primary" disabled={saving}>
                <i className={saving ? 'bi bi-arrow-repeat' : 'bi bi-check2'}></i>
                {saving ? 'Saving…' : editing === 'new' ? 'Add Car' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="admin-toolbar">
        <input
          type="search"
          className="form-control"
          placeholder="Search cars by name, brand or category…"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <span className="admin-toolbar-spacer"></span>
        <span style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
          {filteredCars.length} of {cars.length} cars
        </span>
      </div>

      <div className="admin-card">
        {loading ? (
          <div className="admin-loading">
            <div className="admin-spinner"></div>
            <span>Loading cars…</span>
          </div>
        ) : filteredCars.length === 0 ? (
          <div className="admin-empty">
            <i className="bi bi-car-front"></i>
            {cars.length === 0
              ? 'No cars yet. Add your first car or run backend/install.php to seed the catalogue.'
              : 'No cars match that search.'}
          </div>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Car</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Popularity</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCars.map((car) => (
                  <tr key={car.db_id}>
                    <td>
                      <div className="admin-table-car">
                        <img
                          src={car.image}
                          alt=""
                          onError={(event) => { event.target.src = '/images/urban-suv.jpg' }}
                        />
                        <div>
                          <strong>{car.brand} {car.name}</strong>
                          <span>{car.year} · {car.fuel} · {car.seats} seats</span>
                        </div>
                      </div>
                    </td>
                    <td>{car.category}</td>
                    <td>{formatPrice(car.price)}</td>
                    <td>
                      <span className={`admin-badge admin-badge-${car.status}`}>
                        {car.status}
                      </span>
                      {car.is_featured && (
                        <span className="admin-badge admin-badge-featured ms-1">
                          <i className="bi bi-star-fill"></i> featured
                        </span>
                      )}
                    </td>
                    <td>{car.popularity}</td>
                    <td>
                      <div className="admin-table-actions">
                        <button type="button" className="admin-btn admin-btn-sm" onClick={() => openEdit(car)}>
                          <i className="bi bi-pencil"></i> Edit
                        </button>
                        <button
                          type="button"
                          className="admin-btn admin-btn-sm admin-btn-danger"
                          onClick={() => handleDelete(car)}
                          disabled={deletingId === car.db_id}
                        >
                          <i className={deletingId === car.db_id ? 'bi bi-arrow-repeat' : 'bi bi-trash'}></i>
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

export default Cars
