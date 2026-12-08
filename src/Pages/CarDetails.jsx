import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import CarCard from '../Components/CarCard'
import CTA from '../Components/CTA'
import { useCart } from '../Context/CartContext'
import { useCars } from '../Context/CarsContext'
import { formatPrice } from '../utils/format'

function CarDetails() {
  const { id } = useParams()
  const { cars, findCar, loading, offline, refresh } = useCars()
  const { addToCart, qtyOf } = useCart()

  const car = findCar(id)
  const [activeImage, setActiveImage] = useState('')

  const gallery = useMemo(() => {
    if (!car) return []
    const list = [
      car.image,
      ...(car.gallery || []),
      '/images/interior.jpg',
      '/images/detail-headlight.jpg',
    ].filter(Boolean)
    return [...new Set(list)].slice(0, 4)
  }, [car])

  useEffect(() => {
    if (car) {
      setActiveImage(car.image)
    }
  }, [car?.id, car?.image])

  if (!car) {
    return (
      <section className="section not-found-state-page">
        <div className="container">
          <div className="not-found-state">
            <div className={`not-found-state-icon ${loading ? 'is-loading' : ''}`}>
              <i
                className={`bi ${
                  loading ? 'bi-arrow-repeat' : offline ? 'bi-cloud-slash' : 'bi-signpost-split'
                }`}
              ></i>
            </div>
            <span className="eyebrow">
              {loading ? 'Opening the showroom' : offline ? 'Saved catalogue' : 'Vehicle unavailable'}
            </span>
            <h1 className="section-title">
              {loading
                ? 'Opening the showroom…'
                : offline
                  ? "This car isn't in your saved collection."
                  : 'This car has left the showroom.'}
            </h1>
            <p className="section-text mx-auto">
              {loading
                ? 'Fetching the latest catalogue from the showroom.'
                : offline
                  ? 'The live showroom is offline right now. You can browse the cars saved on this device, or reconnect to pull the latest stock.'
                  : 'It may have been sold or removed from the collection. Explore the current showroom for something similar.'}
            </p>

            {!loading && (
              <div className="not-found-actions">
                <Link to="/products" className="btn-gold">
                  <i className="bi bi-car-front"></i>{' '}
                  {offline ? 'Browse saved cars' : 'Browse the collection'}
                </Link>
                {offline ? (
                  <button type="button" className="btn-ghost" onClick={refresh}>
                    <i className="bi bi-arrow-clockwise"></i> Reconnect
                  </button>
                ) : (
                  <Link to="/contact" className="btn-ghost">
                    <i className="bi bi-chat-dots"></i> Talk to an advisor
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    )
  }

  const specItems = [
    { label: 'Engine', value: car.engine || '—' },
    { label: 'Power', value: car.power || '—' },
    { label: '0-100 km/h', value: car.acceleration || '—' },
    { label: 'Top Speed', value: car.topSpeed || '—' },
    { label: 'Fuel Type', value: car.fuel || '—' },
    { label: 'Transmission', value: car.transmission || '—' },
    { label: 'Seating', value: `${car.seats} Seats` },
    { label: 'Model Year', value: car.year },
    { label: 'Mileage', value: car.mileage || '—' },
  ]

  let relatedCars = cars.filter(
    (item) => item.category === car.category && item.id !== car.id,
  )
  if (relatedCars.length === 0) {
    relatedCars = cars.filter((item) => item.id !== car.id)
  }
  relatedCars = relatedCars.slice(0, 3)

  const inCart = qtyOf(car.id)

  return (
    <>
      <section className="section pt-5 animate-fade-in">
        <div className="container">
          <div className="breadcrumb-row">
            <Link to="/">Home</Link>
            <i className="bi bi-chevron-right"></i>
            <Link to="/products">Cars</Link>
            <i className="bi bi-chevron-right"></i>
            <span className="current">{car.name}</span>
          </div>

          <div className="row g-5">
            <div className="col-lg-7">
              <img
                src={activeImage || car.image}
                alt={`${car.brand} ${car.name} main view`}
                className="detail-main-img animate-float"
                loading="eager"
                width="800"
                height="533"
                onError={(event) => {
                  event.target.src = '/images/urban-suv.jpg'
                }}
              />

              <div className="gallery-thumbs">
                {gallery.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    className={`gallery-thumb ${activeImage === image ? 'active' : ''} animate-fade-in-up stagger-${(index % 4) + 1}`}
                    onClick={() => setActiveImage(image)}
                  >
                    <img
                      src={image}
                      alt={`${car.name} view ${index + 1}`}
                      loading="lazy"
                      width="100"
                      height="75"
                      onError={(event) => {
                        event.target.src = '/images/urban-suv.jpg'
                      }}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="col-lg-5">
              <span className="eyebrow">{car.category}</span>
              <div className="car-brand mb-1">
                {car.brand} &middot; {car.year}
              </div>
              <h1 className="page-hero-title mb-2">{car.name}</h1>

              <div className="stars mb-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <i
                    key={star}
                    className={star <= Math.round(car.rating) ? 'bi bi-star-fill' : 'bi bi-star'}
                  ></i>
                ))}
                <span className="ms-2 text-muted-light" style={{ fontSize: '0.78rem' }}>
                  {car.rating} / 5
                </span>
              </div>

              <p className="section-text">{car.description}</p>

              <div className="d-flex align-items-center justify-content-between border-top border-bottom py-3 my-4" style={{ borderColor: 'var(--border)' }}>
                <span className="small-caps text-muted-light">Starting At</span>
                <span className="detail-price">{formatPrice(car.price)}</span>
              </div>

              <div className="d-flex flex-column flex-sm-row gap-3">
                <button
                  type="button"
                  className="btn-gold"
                  onClick={() => addToCart(car.id)}
                >
                  <i className="bi bi-bag-plus"></i>
                  {inCart > 0 ? `In Cart (${inCart})` : 'Add to Cart'}
                </button>
                <Link to={`/enquiry?car=${car.id}`} className="btn-ghost">
                  Contact for Enquiry
                </Link>
              </div>

              <Link to="/cart" className="link-arrow d-inline-flex mt-3">
                View Cart <i className="bi bi-arrow-right"></i>
              </Link>

              <div className="mt-4 pt-2">
                <div className="spec-grid">
                  <div className="spec-item">
                    <div className="spec-label">Engine</div>
                    <div className="spec-value">{car.engine || '—'}</div>
                  </div>
                  <div className="spec-item">
                    <div className="spec-label">Power</div>
                    <div className="spec-value">{car.power || '—'}</div>
                  </div>
                  <div className="spec-item">
                    <div className="spec-label">0-100 km/h</div>
                    <div className="spec-value">{car.acceleration || '—'}</div>
                  </div>
                  <div className="spec-item">
                    <div className="spec-label">Drivetrain</div>
                    <div className="spec-value">{car.drive || 'Not specified'}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-6">
              <span className="eyebrow">Key Specifications</span>
              <h2 className="section-title">Under the Skin</h2>
              <p className="section-text mb-4">
                The numbers behind the {car.name}. Full technical documentation is
                shared with every enquiry.
              </p>

              <div className="spec-grid">
                {specItems.map((item) => (
                  <div className="spec-item" key={item.label}>
                    <div className="spec-label">{item.label}</div>
                    <div className="spec-value">{item.value}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-lg-6">
              <span className="eyebrow">Feature Highlights</span>
              <h2 className="section-title">Made to Impress</h2>
              <p className="section-text mb-4">{car.tagline}</p>

              <ul className="feature-list">
                {(car.features || []).map((feature) => (
                  <li key={feature}>
                    <i className="bi bi-check2-circle"></i>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="glass-card mt-4">
                <div className="d-flex align-items-start gap-3">
                  <div className="icon-box mb-0">
                    <i className="bi bi-calendar-check"></i>
                  </div>
                  <div>
                    <h3 className="card-title">Book a Private Test Drive</h3>
                    <p className="card-text mb-3">
                      Available Monday to Saturday, 10:00 to 19:00 at our Pune showroom.
                    </p>
                    <Link to={`/enquiry?car=${car.id}`} className="link-arrow">
                      Reserve a Slot <i className="bi bi-arrow-right"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="row align-items-end mb-5">
            <div className="col-lg-8">
              <span className="eyebrow">You May Also Like</span>
              <h2 className="section-title mb-0">Related Vehicles</h2>
            </div>
            <div className="col-lg-4 text-lg-end mt-4 mt-lg-0">
              <Link to="/products" className="link-arrow">
                Full Collection <i className="bi bi-arrow-right"></i>
              </Link>
            </div>
          </div>

          <div className="row g-4">
            {relatedCars.map((item, index) => (
              <div className={`col-lg-4 col-md-6 animate-fade-in-up stagger-${(index % 4) + 1}`} key={item.id}>
                <CarCard car={item} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}

export default CarDetails
