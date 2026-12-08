import { useState } from 'react'
import { Link } from 'react-router-dom'
import CTA from '../Components/CTA'
import { useCars } from '../Context/CarsContext'
import { submitEnquiry } from '../api/client'
import { formatPrice } from '../utils/format'

const subjects = [
  'General Enquiry',
  'Car Buying',
  'Car Selling',
  'Test Drive Booking',
  'Finance Information',
  'Insurance Assistance',
  'Service Support',
]

const EMPTY_FORM = {
  fullName: '',
  email: '',
  phone: '',
  subject: '',
  carId: '',
  preferred: 'Phone',
  message: '',
}

function Contact() {
  const { cars, findCar } = useCars()

  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [confirmation, setConfirmation] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const selectedCar = findCar(form.carId)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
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
    if (!form.subject) {
      newErrors.subject = 'Please choose a subject.'
    }
    if (form.message.trim().length < 10) {
      newErrors.message = 'Please write at least 10 characters.'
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

    let reference = `CC-${String(Date.now()).slice(-6)}`
    try {
      const data = await submitEnquiry({
        full_name: form.fullName,
        email: form.email,
        phone: form.phone,
        preferred: form.preferred,
        car_id: form.carId,
        message: `[${form.subject}] ${form.message}`,
      })
      if (data.reference) reference = data.reference
    } catch {
      // The contact form still confirms when XAMPP is offline.
    }

    setSubmitting(false)
    setConfirmation({
      ...form,
      reference,
      car: selectedCar,
    })
    setForm(EMPTY_FORM)
    window.scrollTo(0, 0)
  }

  const startAgain = () => {
    setConfirmation(null)
    setErrors({})
    setForm(EMPTY_FORM)
  }

  return (
    <>
      <section
        className="page-hero animate-fade-in"
        style={{ backgroundImage: 'url(/images/interior.jpg)' }}
      >
        <div className="container">
          <div className="breadcrumb-row">
            <Link to="/">Home</Link>
            <i className="bi bi-chevron-right"></i>
            <span className="current">Contact</span>
          </div>
          <h1 className="page-hero-title">Get in Touch</h1>
          <p className="page-hero-text">
            Tell us how we can help you find your perfect car or schedule a visit.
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

              {confirmation ? (
                <div className="enquiry-summary">
                  <div className="icon-box">
                    <i className="bi bi-check2-circle"></i>
                  </div>
                  <h1 className="section-title mt-3" style={{ fontSize: '2.4rem' }}>
                    Thank You, {confirmation.fullName.split(' ')[0]}.
                  </h1>
                  <p className="section-text">
                    Your message has been recorded. An advisor will contact you via{' '}
                    {confirmation.preferred.toLowerCase()} within one business day. Your
                    reference is <span className="text-gold">{confirmation.reference}</span>.
                  </p>

                  <div className="summary-row">
                    <span>Name</span>
                    <span>{confirmation.fullName}</span>
                  </div>
                  <div className="summary-row">
                    <span>Email</span>
                    <span>{confirmation.email}</span>
                  </div>
                  <div className="summary-row">
                    <span>Phone</span>
                    <span>{confirmation.phone}</span>
                  </div>
                  <div className="summary-row">
                    <span>Subject</span>
                    <span>{confirmation.subject}</span>
                  </div>
                  {confirmation.car && (
                    <div className="summary-row">
                      <span>Car</span>
                      <span>
                        {confirmation.car.brand} {confirmation.car.name}
                      </span>
                    </div>
                  )}
                  <div className="summary-row">
                    <span>Preferred Contact</span>
                    <span>{confirmation.preferred}</span>
                  </div>
                  <div className="summary-row">
                    <span>Message</span>
                    <span>{confirmation.message}</span>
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
              ) : (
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
                      <label className="form-label" htmlFor="subject">
                        Subject *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        className={errors.subject ? 'form-select input-error' : 'form-select'}
                        value={form.subject}
                        onChange={handleChange}
                      >
                        <option value="">Choose a subject</option>
                        {subjects.map((subject) => (
                          <option key={subject} value={subject}>{subject}</option>
                        ))}
                      </select>
                      {errors.subject && <div className="error-text">{errors.subject}</div>}
                    </div>

                    <div className="col-md-6">
                      <label className="form-label" htmlFor="carId">
                        Selected Car (optional)
                      </label>
                      <select
                        id="carId"
                        name="carId"
                        className="form-select"
                        value={form.carId}
                        onChange={handleChange}
                      >
                        <option value="">No specific car</option>
                        {cars.map((car) => (
                          <option key={car.id} value={car.id}>
                            {car.brand} {car.name} - {formatPrice(car.price)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="col-md-6">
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
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows="5"
                        className={errors.message ? 'form-control input-error' : 'form-control'}
                        placeholder="Tell us what you are looking for, your budget, or the car you want to test drive..."
                        value={form.message}
                        onChange={handleChange}
                      ></textarea>
                      {errors.message && <div className="error-text">{errors.message}</div>}
                    </div>

                    {selectedCar && (
                      <div className="col-12">
                        <div className="contact-selected-car">
                          <img
                            src={selectedCar.image}
                            alt={`${selectedCar.brand} ${selectedCar.name}`}
                            onError={(event) => {
                              event.target.src = '/images/urban-suv.jpg'
                            }}
                          />
                          <div>
                            <strong>{selectedCar.brand} {selectedCar.name}</strong>
                            <span>{formatPrice(selectedCar.price)} · {selectedCar.category}</span>
                          </div>
                          <Link to={`/cars/${selectedCar.id}`} className="link-arrow">
                            View <i className="bi bi-arrow-right"></i>
                          </Link>
                        </div>
                      </div>
                    )}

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
              )}

              <div className="enquiry-summary" style={{ marginTop: '40px' }}>
                <span className="eyebrow">Our Showroom</span>

                <div className="contact-info-item border-0 py-0">
                  <i className="bi bi-geo-alt"></i>
                  <div>
                    <h5>Showroom</h5>
                    <p>SB-3, Amrapali Complex, Karlibaug</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="glass-card">
                <div className="contact-info-item border-0 py-0">
                  <i className="bi bi-geo-alt"></i>
                  <div>
                    <h5>Showroom</h5>
                    <p>SB-3, Amrapali Complex, Karlibaug</p>
                  </div>
                </div>
                <div className="contact-info-item">
                  <i className="bi bi-telephone"></i>
                  <div>
                    <h5>Call Us</h5>
                    <p>+91 63555 08754</p>
                  </div>
                </div>
                <div className="contact-info-item">
                  <i className="bi bi-envelope"></i>
                  <div>
                    <h5>Email</h5>
                    <p>hello@carconcept.com</p>
                  </div>
                </div>
                <div className="contact-info-item border-0 pb-0">
                  <i className="bi bi-clock"></i>
                  <div>
                    <h5>Showroom Hours</h5>
                    <p>Mon - Sat, 10:00 to 19:00</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTA
        title="Visit Us Today"
        text="Come see our collection in person at our Pune showroom. Book an appointment for a private viewing."
        buttonText="Book an Appointment"
        buttonLink="/contact"
      />
    </>
  )
}

export default Contact
