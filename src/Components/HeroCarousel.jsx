import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCars } from '../Context/CarsContext'
import { useCart } from '../Context/CartContext'
import { formatPrice } from '../utils/format'

const AUTOPLAY_MS = 6000

function HeroCarousel() {
  const { cars } = useCars()
  const { addToCart } = useCart()
  const navigate = useNavigate()

  const slides = useMemo(
    () => [...cars].sort((a, b) => b.popularity - a.popularity).slice(0, 5),
    [cars],
  )

  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const railRef = useRef(null)

  useEffect(() => {
    if (slides.length < 2 || paused) return undefined

    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return undefined

    const timer = setInterval(() => {
      setActive((current) => (current + 1) % slides.length)
    }, AUTOPLAY_MS)

    return () => clearInterval(timer)
  }, [slides.length, paused, active])

  useEffect(() => {
    if (active >= slides.length) setActive(0)
  }, [slides.length, active])

  useEffect(() => {
    const rail = railRef.current
    const card = rail?.children?.[active]
    if (!rail || !card) return

    const target = card.offsetLeft - rail.clientWidth / 2 + card.clientWidth / 2
    rail.scrollTo({ left: Math.max(0, target), behavior: 'smooth' })
  }, [active])

  if (slides.length === 0) return null

  const current = slides[active] || slides[0]
  const pad = (value) => String(value).padStart(2, '0')

  const buyNow = () => {
    addToCart(current.id)
    navigate('/cart')
  }

  const step = (direction) => {
    setActive((value) => (value + direction + slides.length) % slides.length)
  }

  return (
    <section
      className={paused ? 'hero-stream paused' : 'hero-stream'}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Top five most popular cars"
    >
      <div className="hero-stream-ambient" aria-hidden="true">
        {slides.map((car, index) => (
          <img
            key={car.id}
            src={car.image}
            alt=""
            className={index === active ? 'active' : ''}
            onError={(event) => {
              event.target.src = '/images/urban-suv.jpg'
            }}
          />
        ))}
        <div className="hero-stream-ambient-shade"></div>
      </div>

      <div className="container hero-stream-inner">
        <div className="hero-stream-grid">
          <div className="hero-stream-copy" key={current.id}>
            <span className="hero-stream-kicker">
              <span className="hero-stream-live"></span>
              Top 5 · Trending this week
            </span>

            <div className="hero-stream-brand">
              {current.brand}
              <span>·</span>
              {current.category}
            </div>

            <h1 className="hero-stream-title">{current.name}</h1>

            <div className="hero-stream-meta">
              <span className="hero-stream-match">
                {Math.round((current.rating / 5) * 100)}% match
              </span>
              <span>{current.year}</span>
              <span>{current.seats} seats</span>
              <span>{current.fuel}</span>
              <span className="hero-stream-rating">
                <i className="bi bi-star-fill"></i> {current.rating.toFixed(1)}
              </span>
              <span className="hero-stream-price">{formatPrice(current.price)}</span>
            </div>

            <p className="hero-stream-desc">{current.tagline || current.description}</p>

            <div className="hero-stream-actions">
              <button type="button" className="btn-gold" onClick={buyNow}>
                <i className="bi bi-bag-plus"></i> Buy Now
              </button>
              <Link to={`/cars/${current.id}`} className="btn-ghost">
                <i className="bi bi-info-circle"></i> More Info
              </Link>
              <Link to="/products" className="hero-stream-browse">
                Browse all cars <i className="bi bi-arrow-right"></i>
              </Link>
            </div>

            <div className="hero-stream-progress" role="tablist" aria-label="Featured cars">
              {slides.map((car, index) => (
                <button
                  key={car.id}
                  type="button"
                  role="tab"
                  aria-selected={index === active}
                  aria-label={`Show ${car.brand} ${car.name}`}
                  className={index === active ? 'hero-stream-bar active' : 'hero-stream-bar'}
                  onClick={() => setActive(index)}
                >
                  <span></span>
                </button>
              ))}
            </div>
          </div>

          <div className="hero-stream-stage">
            <div className="hero-stream-poster">
              {slides.map((car, index) => (
                <img
                  key={car.id}
                  src={car.image}
                  alt={`${car.brand} ${car.name}`}
                  className={index === active ? 'active' : ''}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  onError={(event) => {
                    event.target.src = '/images/urban-suv.jpg'
                  }}
                />
              ))}

              <div className="hero-stream-poster-shade"></div>
              <span className="hero-stream-poster-rank">{pad(active + 1)}</span>
              <span className="hero-stream-poster-tag">{current.category}</span>

              <div className="hero-stream-poster-foot">
                <div>
                  <span>{current.brand}</span>
                  <strong>{current.name}</strong>
                </div>
                <span className="hero-stream-poster-price">{formatPrice(current.price)}</span>
              </div>
            </div>

            <div className="hero-stream-arrows">
              <button type="button" aria-label="Previous car" onClick={() => step(-1)}>
                <i className="bi bi-arrow-left"></i>
              </button>
              <span className="hero-stream-count">
                {pad(active + 1)} <em>/ {pad(slides.length)}</em>
              </span>
              <button type="button" aria-label="Next car" onClick={() => step(1)}>
                <i className="bi bi-arrow-right"></i>
              </button>
            </div>
          </div>
        </div>

        <div className="hero-stream-rail-wrap">
          <div className="hero-stream-rail-head">
            <h2>
              <i className="bi bi-collection-play"></i> Top 5 in the showroom
            </h2>
            <Link to="/products" className="hero-stream-rail-link">
              View all cars <i className="bi bi-arrow-right"></i>
            </Link>
          </div>

          <div className="hero-netflix-rail" ref={railRef}>
            {slides.map((car, index) => (
              <button
                key={car.id}
                type="button"
                className={index === active ? 'hero-netflix-card active' : 'hero-netflix-card'}
                onClick={() => setActive(index)}
                aria-label={`Feature ${car.brand} ${car.name}`}
              >
                <img
                  src={car.image}
                  alt={`${car.brand} ${car.name}`}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  onError={(event) => {
                    event.target.src = '/images/urban-suv.jpg'
                  }}
                />
                <span className="hero-netflix-rank">{index + 1}</span>
                <span className="hero-netflix-card-body">
                  <strong>{car.name}</strong>
                  <span>{formatPrice(car.price)}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroCarousel
