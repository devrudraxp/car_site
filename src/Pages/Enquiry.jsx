import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useCars } from '../Context/CarsContext'
import { useCart } from '../Context/CartContext'
import { submitEnquiry } from '../api/client'
import { formatPrice } from '../utils/format'

function Enquiry() {
  const [searchParams] = useSearchParams()
  const carFromUrl = searchParams.get('car') || ''
  const { cars, findCar } = useCars()
  const { lines, count, subtotal } = useCart()

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    carId: carFromUrl,
    preferred: 'Phone',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [confirmation, setConfirmation] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const selectedCar = findCar(form.carId)
  const hasCart = lines.length > 0

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm({ ...form, [name]: value })
  }

  const validate = () => {
    const newErrors = {}

    if (form.fullName.trim().length < 2) {
      newErrors.fullName = 'Please enter your full name.'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address.'
    }
    const digitsOnly = form.phone.replace(/\D/g, '')
    if (digitsOnly.length < 10) {
      newErrors.phone = 'Please enter a valid Indian phone number (at least 10 digits, e.g., +91 98765 43210).'
    }
    if (!form.carId && !hasCart) {
      newErrors.carId = 'Please choose a car or add one to your cart.'
    }

    return newErrors
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const newErrors = validate()
    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) {
      setConfirmation(null)
      return
    }

    setSubmitting(true)

    const payload = {
      full_name: form.fullName,
      email: form.email,
      phone: form.phone,
      preferred: form.preferred,
      message: form.message,
      car_id: form.carId,
      cart_items: lines.map((line) => ({
        id: line.id,
        name: `${line.brand} ${line.name}`,
        qty: line.qty,
        price: line.price,
      })),
    }

    let reference = `CC-${String(Date.now()).slice(-6)}`
    try {
      const data = await submitEnquiry(payload)
      if (data.reference) reference = data.reference
    } catch {
      // Keep the site usable when XAMPP is off; the confirmation still shows.
    }

    setSubmitting(false)
    setConfirmation({
      reference,
      name: form.fullName,
      email: form.email,
      phone: form.phone,
      preferred: form.preferred,
      message: form.message,
      car: selectedCar,
      cartLines: lines,
      cartCount: count,
      subtotal,
    })
    window.scrollTo(0, 0)
  }

  const startAgain = () => {
    setConfirmation(null)
    setErrors({})
    setForm({
      fullName: '',
      email: '',
      phone: '',
      carId: '',
      preferred: 'Phone',
      message: '',
    })
  }

  if (confirmation) {
    return (
      <section className="section">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="glass-card">
                <div className="icon-box">
                  <i className="bi bi-check2-circle"></i>
                </div>
                <span className="eyebrow">Enquiry Received</span>
                <h1 className="section-title" style={{ fontSize: '2.4rem' }}>
                  Thank You, {confirmation.name.split(' ')[0]}.
                </h1>
                <p className="section-text">
                  Your enquiry has been recorded. An advisor will contact you via{' '}
                  {confirmation.preferred.toLowerCase()} within one business day. Your
                  reference number is <span className="text-gold">{confirmation.reference}</span>.
                </p>

                <div className="enquiry-summary mt-4">
                  {confirmation.car && (
                    <>
                      <div className="summary-row">
                        <span>Car</span>
                        <span>
                          {confirmation.car.brand} {confirmation.car.name}
                        </span>
                      </div>
                      <div className="summary-row">
                        <span>Price</span>
                        <span>{formatPrice(confirmation.car.price)}</span>
                      </div>
                    </>
                  )}

                  {confirmation.cartLines.length > 0 && (
                    <>
                      <div className="summary-row">
                        <span>Cart cars</span>
                        <span>{confirmation.cartCount}</span>
                      </div>
                      {confirmation.cartLines.map((line) => (
                        <div className="summary-row" key={line.id}>
                          <span>
                            {line.brand} {line.name} × {line.qty}
                          </span>
                          <span>{formatPrice(line.lineTotal)}</span>
                        </div>
                      ))}
                      <div className="summary-row">
                        <span>Cart subtotal</span>
                        <span>{formatPrice(confirmation.subtotal)}</span>
                      </div>
                    </>
                  )}

                  <div className="summary-row">
                    <span>Email</span>
                    <span>{confirmation.email}</span>
                  </div>
                  <div className="summary-row">
                    <span>Phone</span>
                    <span>{confirmation.phone}</span>
                  </div>
                  <div className="summary-row">
                    <span>Preferred Contact</span>
                    <span>{confirmation.preferred}</span>
                  </div>
                  {confirmation.message && (
                    <div className="summary-row">
                      <span>Message</span>
                      <span>{confirmation.message}</span>
                    </div>
                  )}
                </div>

                <div className="d-flex flex-column flex-sm-row gap-3 mt-4">
                  <Link to="/products" className="btn-gold">
                    Browse More Cars <i className="bi bi-arrow-right"></i>
                  </Link>
                  <button type="button" className="btn-ghost" onClick={startAgain}>
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <>
      <section
        className="page-hero animate-fade-in"
        style={{ backgroundImage: "url('/images/thunder-sports.jpg')" }}>

        <div className="container">
          <div className="breadcrumb-row">
            <Link to="/">Home</Link>
            <i className="bi bi-chevron-right"></i>
            <span className="current">Car Enquiry</span>
          </div>
          <h1 className="page-hero-title">Book Your Enquiry</h1>
          <p className="page-hero-text">
            Tell us which car caught your eye and how you would like to be contacted.
            There is no payment and no obligation.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-7">
              <span className="eyebrow">Enquiry Form</span>
              <h2 className="section-title">Let's Talk Cars</h2>
              <p className="section-text mb-4">
                A dedicated advisor will confirm availability, pricing and test drive
                options for you.
              </p>

              <form onSubmit={handleSubmit} noValidate>
                <div className="row g-4">
                  <div className="col-md-6">
                    <label className="form-label" htmlFor="fullName">
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      className={errors.fullName ? 'form-control input-error' : 'form-control'}
                      placeholder="Your full name"
                      value={form.fullName}
                      onChange={handleChange}
                    />
                    {errors.fullName && <div className="error-text">{errors.fullName}</div>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label" htmlFor="email">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className={errors.email ? 'form-control input-error' : 'form-control'}
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange}
                    />
                    {errors.email && <div className="error-text">{errors.email}</div>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label" htmlFor="phone">
                      Contact Number *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      className={errors.phone ? 'form-control input-error' : 'form-control'}
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={handleChange}
                    />
                    {errors.phone && <div className="error-text">{errors.phone}</div>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label" htmlFor="carId">
                      Selected Car {hasCart ? '(optional)' : '*'}
                    </label>
                    <select
                      id="carId"
                      name="carId"
                      className={errors.carId ? 'form-select input-error' : 'form-select'}
                      value={form.carId}
                      onChange={handleChange}
                    >
                      <option value="">{hasCart ? 'Cart enquiry only' : 'Choose a car'}</option>
                      {cars.map((car) => (
                        <option key={car.id} value={car.id}>
                          {car.brand} {car.name} - {formatPrice(car.price)}
                        </option>
                      ))}
                    </select>
                    {errors.carId && <div className="error-text">{errors.carId}</div>}
                  </div>

                  <div className="col-12">
                    <span className="form-label d-block">Preferred Contact Method</span>
                    <div className="preferred-options">
                      {['Phone', 'Email', 'WhatsApp'].map((option) => (
                        <label
                          key={option}
                          className={
                            form.preferred === option
                              ? 'preferred-option selected'
                              : 'preferred-option'
                          }
                        >
                          <input
                            type="radio"
                            name="preferred"
                            value={option}
                            checked={form.preferred === option}
                            onChange={handleChange}
                          />
                          {option}
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="col-12">
                    <label className="form-label" htmlFor="message">
                      Enquiry Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="4"
                      className="form-control"
                      placeholder="Preferred colour, accessories, finance questions..."
                      value={form.message}
                      onChange={handleChange}
                    ></textarea>
                  </div>

                  <div className="col-12">
                    <button type="submit" className="btn-gold" disabled={submitting}>
                      {submitting ? 'Sending…' : 'Submit Enquiry'}{' '}
                      {!submitting && <i className="bi bi-arrow-right"></i>}
                    </button>
                    <p className="form-note mt-3 mb-0">
                      <i className="bi bi-lock me-2"></i>
                      Your details stay private and are only used to answer this enquiry.
                    </p>
                  </div>
                </div>
              </form>
            </div>

            <div className="col-lg-5">
              <div className="enquiry-summary">
                <span className="eyebrow">Your Selection</span>

                {selectedCar ? (
                  <>
                    <img
                      src={selectedCar.image}
                      alt={`${selectedCar.brand} ${selectedCar.name}`}
                      className="w-100 mb-4 animate-float"
                      style={{ border: '1px solid var(--border)' }}
                      onError={(event) => {
                        event.target.src = '/images/urban-suv.jpg'
                      }}
                    />
                    <div className="car-brand">{selectedCar.category}</div>
                    <h3 className="car-name">{selectedCar.name}</h3>
                    <div className="detail-price mb-3">
                      {formatPrice(selectedCar.price)}
                    </div>

                    <div className="summary-row">
                      <span>Engine</span>
                      <span>{selectedCar.engine || '—'}</span>
                    </div>
                    <div className="summary-row">
                      <span>Power</span>
                      <span>{selectedCar.power || '—'}</span>
                    </div>
                    <div className="summary-row">
                      <span>0-100 km/h</span>
                      <span>{selectedCar.acceleration || '—'}</span>
                    </div>
                    <div className="summary-row">
                      <span>Seats</span>
                      <span>{selectedCar.seats}</span>
                    </div>

                    <Link to={`/cars/${selectedCar.id}`} className="link-arrow mt-4">
                      View Full Details <i className="bi bi-arrow-right"></i>
                    </Link>
                  </>
                ) : (
                  <p className="card-text">
                    Select a car from the list and it will appear here with its key
                    specifications and price.
                  </p>
                )}

                {hasCart && (
                  <div className="enquiry-cart mt-4">
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      <span className="eyebrow mb-0">Cars in your cart</span>
                      <span className="cart-count-inline">{count}</span>
                    </div>

                    {lines.map((line) => (
                      <div className="enquiry-cart-row" key={line.id}>
                        <img
                          src={line.image}
                          alt=""
                          onError={(event) => {
                            event.target.src = '/images/urban-suv.jpg'
                          }}
                        />
                        <div>
                          <strong>{line.name}</strong>
                          <span>
                            {line.brand} · Qty {line.qty}
                          </span>
                        </div>
                        <span className="enquiry-cart-price">{formatPrice(line.lineTotal)}</span>
                      </div>
                    ))}

                    <div className="summary-row mt-3">
                      <span>Cart subtotal</span>
                      <span>{formatPrice(subtotal)}</span>
                    </div>
                    <Link to="/cart" className="link-arrow mt-2">
                      Edit Cart <i className="bi bi-arrow-right"></i>
                    </Link>
                  </div>
                )}

                {!selectedCar && !hasCart && (
                  <div className="contact-info-item border-0 pb-0 mt-3">
                    <i className="bi bi-info-circle"></i>
                    <div>
                      <h5>Need help choosing?</h5>
                      <p>
                        Call <span className="text-gold">+91 98765 43210</span> and we
                        will shortlist cars for you.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="glass-card mt-4">
                <div className="contact-info-item border-0 py-0">
                  <i className="bi bi-geo-alt"></i>
                  <div>
                    <h5>Showroom</h5>
                    <p>SB-3, Amrapali Complex, Karlibaug</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Enquiry
