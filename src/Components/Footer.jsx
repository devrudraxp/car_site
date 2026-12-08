import { useState } from 'react'
import { Link } from 'react-router-dom'

function Footer() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const handleSubscribe = (event) => {
    event.preventDefault()

    if (!email.includes('@')) {
      setMessage('Please enter a valid email address.')
      return
    }

    setMessage('Thank you! You are now subscribed to CAR CONCEPT updates.')
    setEmail('')
  }

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-4 col-md-6">
            <Link to="/" className="logo mb-4">
              <span className="logo-mark">CC</span>
              <span className="logo-text">
                <span className="logo-title">CAR CONCEPT</span>
                <span className="logo-sub">Premium Automobiles</span>
              </span>
            </Link>
            <p className="footer-text">
              A curated collection of the world&apos;s finest automobiles, backed by
              honest advice and a service experience built around you.
            </p>
            <div className="social-links mt-4">
              <a href="https://instagram.com" className="social-link" aria-label="Instagram">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="https://facebook.com" className="social-link" aria-label="Facebook">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="https://youtube.com" className="social-link" aria-label="YouTube">
                <i className="bi bi-youtube"></i>
              </a>
              <a href="https://linkedin.com" className="social-link" aria-label="LinkedIn">
                <i className="bi bi-linkedin"></i>
              </a>
            </div>
          </div>

          <div className="col-lg-2 col-md-6 col-6">
            <h5 className="footer-heading">Quick Links</h5>
            <Link to="/" className="footer-link">Home</Link>
            <Link to="/products" className="footer-link">Cars Collection</Link>
            <Link to="/about" className="footer-link">About Us</Link>
            <Link to="/faqs" className="footer-link">FAQs</Link>
            <Link to="/contact" className="footer-link">Contact</Link>
            <Link to="/testimonials" className="footer-link">Testimonials</Link>
          </div>

          <div className="col-lg-2 col-md-6 col-6">
            <h5 className="footer-heading">Our Services</h5>
            <Link to="/services" className="footer-link">Car Buying</Link>
            <Link to="/services" className="footer-link">Car Selling</Link>
            <Link to="/services" className="footer-link">Used Cars</Link>
            <Link to="/services" className="footer-link">Financing</Link>
            <Link to="/services" className="footer-link">Insurance</Link>
            <Link to="/enquiry" className="footer-link">Book Enquiry</Link>
          </div>

          <div className="col-lg-4 col-md-6">
            <h5 className="footer-heading">Stay in Touch</h5>
            <div className="footer-contact">
              <i className="bi bi-geo-alt"></i>
              <span>SB-3, Amrapali Complex, Karlibaug</span>
            </div>
            <div className="footer-contact">
              <i className="bi bi-telephone"></i>
              <span>+91 63555 08754</span>
            </div>
            <div className="footer-contact">
              <i className="bi bi-envelope"></i>
              <span>hello@carconcept.com</span>
            </div>

            <p className="form-note mt-4">Subscribe for new arrivals and private previews.</p>
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-label="Email address"
              />
              <button type="submit" aria-label="Subscribe">
                <i className="bi bi-arrow-right"></i>
              </button>
            </form>
            {message && <p className="form-note mt-2">{message}</p>}
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} CAR CONCEPT. All rights reserved.</span>
          <span>Mon – Sat, 10:00 – 19:00 · Pune, India</span>
          <Link to="/admin" className="footer-admin-link">Admin Panel</Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer