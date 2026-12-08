import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="section not-found-page">
      <div className="container text-center">
        <div className="not-found-orbit" aria-hidden="true">
          <span>404</span>
          <i className="bi bi-car-front-fill"></i>
        </div>

        <span className="eyebrow">Off the map</span>
        <h1 className="section-title">This road leads nowhere.</h1>
        <p className="section-text mx-auto">
          The page you are looking for has moved, been removed, or never existed.
          Let us get you back to the showroom.
        </p>

        <div className="not-found-actions">
          <Link to="/" className="btn-gold">
            <i className="bi bi-house-door"></i> Back to Home
          </Link>
          <Link to="/products" className="btn-ghost">
            <i className="bi bi-car-front"></i> Browse Cars
          </Link>
        </div>

        <div className="not-found-links">
          <Link to="/contact">
            Talk to an advisor <i className="bi bi-arrow-right"></i>
          </Link>
          <Link to="/faqs">
            Read FAQs <i className="bi bi-arrow-right"></i>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default NotFound
