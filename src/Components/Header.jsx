import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useCart } from '../Context/CartContext'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Products', path: '/products' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'FAQs', path: '/faqs' },
  { name: 'Contact', path: '/contact' },
  { name: 'Testimonials', path: '/testimonials' },
  { name: 'Gallery', path: '/gallery' },
]

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const { count } = useCart()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <header className={scrolled ? 'site-header scrolled' : 'site-header'}>

      <div className="container">
        <div className="nav-inner">
          <Link to="/" className="logo">
            <span className="logo-mark">CAR</span>
            <span className="logo-text">
              <span className="logo-title">CAR CONCEPT</span>
              <span className="logo-sub">Premium Indian Automobiles</span>
            </span>
          </Link>

          <nav className="main-nav">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <Link to="/cart" className="cart-link" aria-label="Open cart">
              <i className="bi bi-bag"></i>
              {count > 0 && <span className="cart-count">{count}</span>}
            </Link>

            <Link to="/products" className="btn-gold btn-sm-gold d-none d-lg-inline-flex">
              Browse Cars
            </Link>

            <Link to="/enquiry" className="btn-gold btn-sm-gold d-none d-lg-inline-flex header-cta">
              Book Enquiry <i className="bi bi-calendar-check"></i>
            </Link>

            <button
              type="button"
              className="menu-toggle d-lg-none"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
            >
              <i className={menuOpen ? 'bi bi-x-lg' : 'bi bi-list'}></i>
            </button>
          </div>
        </div>

        <div className={menuOpen ? 'mobile-menu open d-lg-none' : 'mobile-menu d-lg-none'}>
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) => isActive ? 'mobile-link active' : 'mobile-link'}
            >
              {link.name}
            </NavLink>
          ))}
          <Link to="/cart" className="mobile-link">
            Cart {count > 0 ? `(${count})` : ''}
          </Link>
          <Link to="/products" className="btn-gold mt-3">
            Browse Cars <i className="bi bi-arrow-right"></i>
          </Link>
        </div>
      </div>
    </header>
  )
}

export default Header