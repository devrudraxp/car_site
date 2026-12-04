import { useState } from 'react'
import { Link } from 'react-router-dom'
import CTA from '../Components/CTA'

const subjects = [
  'General Enquiry',
  'Car Buying',
  'Car Selling',
  'Test Drive Booking',
  'Finance Information',
  'Insurance Assistance',
  'Service Support',
]

function Contact() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [sentName, setSentName] = useState('')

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
    if (!form.subject) {
      newErrors.subject = 'Please choose a subject.'
    }
    if (form.message.trim().length < 10) {
      newErrors.message = 'Please write at least 10 characters.'
    }

    return newErrors
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const newErrors = validate()
    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) {
      setSubmitted(false)
      return
    }

    setSentName(form.fullName)
    setSubmitted(true)
    setForm({ fullName: '', email: '', phone: '', subject: '', message: '' })
  }

  return (
    <>
      <section
        className="page-hero animate-fade-in"
        style={{ backgroundImage: "url('/images/about.jpg')" }}
      >
        <div className="container">
          <div className="breadcrumb-row">
            <Link to="/">Home</Link>
            <i className="bi bi-chevron-right"></i>
            <span className="current">Contact</span>
          </div>
          <h1 className="page-hero-title">Get in Touch</h1>
          <p className="page-hero-text">
            Questions about a car, finance or your current vehicle? Our team replies
            within one business day.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-7">
              <span className="eyebrow">Send a Message</span>
              <h2 className="section-title">How Can We Help?</h2>
              <p className="section-text mb-4">
                Fill in the form and the right specialist will get back to you. Fields
                marked with * are required.
              </p>

              {submitted && (
                <div className="alert-success-custom mb-4">
                  <i className="bi bi-check-circle me-2"></i>
                  Thank you, {sentName}! Your message has been sent. We will reply
                  within one business day.
                </div>
              )}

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
                        <option key={subject} value={subject}>
                          {subject}
                        </option>
                      ))}
                    </select>
                    {errors.subject && <div className="error-text">{errors.subject}</div>}
                  </div>

                  <div className="col-12">
                    <label className="form-label d-block">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="4"
                      className="form-control"
                      placeholder="Write your message here..."
                      value={form.message}
                      onChange={handleChange}
                    ></textarea>
                    {errors.message && <div className="error-text">{errors.message}</div>}
                  </div>

                  <div className="col-12">
                    <button type="submit" className="btn-gold">
                      Submit Enquiry <i className="bi bi-arrow-right"></i>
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
              <div className="glass-card">
                <div className="contact-info-item">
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
                    <p>+91 98765 43210</p>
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

              <Link to="/services" className="btn-gold w-100 mt-3">
                View Our Services <i className="bi bi-arrow-right"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTA
        title="Visit Us Today"
        text="Come experience premium Indian automobiles at our Pune showroom. Book a private viewing with our advisors."
        buttonText="Book a Visit"
        buttonLink="/contact"
      />
    </>
  )
}

export default Contact