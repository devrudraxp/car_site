import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import cars from '../Data/cars'
import CarCard from '../Components/CarCard'
import CTA from '../Components/CTA'
import { useCart } from '../Context/CartContext'

function CarDetails() {
  const { id } = useParams()
  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)

  const car = cars.find((item) => item.id === id)

  const [activeImage, setActiveImage] = useState(car ? car.image : '')

  if (!car) {
    return (
      <section className="section">
        <div className="container text-center">
          <i className="bi bi-exclamation-circle text-gold" style={{ fontSize: '2.5rem' }}></i>
          <h1 className="section-title mt-3">Car Not Found</h1>
          <p className="section-text mx-auto">
            The vehicle you are looking for is no longer listed. Browse the full
            collection to find your next car.
          </p>
          <Link to="/products" className="btn-gold mt-3">
            Back to Collection <i className="bi bi-arrow-right"></i>
          </Link>
        </div>
      </section>
    )
  }

  const gallery = [
    car.image,
    '/images/detail-headlight.jpg',
    '/images/interior.jpg',
  ]

  const specItems = [
    { label: 'Engine', value: car.engine },
    { label: 'Power', value: car.power },
    { label: '0-100 km/h', value: car.acceleration },
    { label: 'Top Speed', value: car.topSpeed },
    { label: 'Fuel Type', value: car.fuel },
    { label: 'Transmission', value: car.transmission },
    { label: 'Seating', value: `${car.seats} Seats` },
    { label: 'Drive', value: car.drive || 'Not specified' },
    { label: 'Model Year', value: car.year },
    { label: 'Mileage', value: `${car.mileage} km/l` },
  ]

  let relatedCars = cars.filter(
    (item) => item.category === car.category && item.id !== car.id,
  )
  if (relatedCars.length === 0) {
    relatedCars = cars.filter((item) => item.id !== car.id).slice(0, 3)
  }
  relatedCars = relatedCars.slice(0, 3)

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
                  src={activeImage}
                  alt={`${car.brand} ${car.name} main view`}
                  className="detail-main-img animate-float"
                  loading="eager"
                  width="800"
                  height="533"
                />

              <div className="gallery-thumbs">
                {gallery.map((image, index) => (
                  <button
                    key={index}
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
                <span className="detail-price">₹ {car.price.toFixed(2)} Lakh</span>
              </div>

              <div className="d-flex flex-column flex-sm-row gap-3">
                <button
                  type="button"
                  className="btn-gold"
                  onClick={() => {
                    addToCart(car.id)
                    setAdded(true)
                  }}
                >
                  <i className={added ? 'bi bi-check2' : 'bi bi-bag-plus'}></i>
                  {added ? 'Added to Cart' : 'Add to Cart'}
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
                    <div className="spec-value">{car.engine}</div>
                  </div>
                  <div className="spec-item">
                    <div className="spec-label">Power</div>
                    <div className="spec-value">{car.power}</div>
                  </div>
                  <div className="spec-item">
                    <div className="spec-label">0-100 km/h</div>
                    <div className="spec-value">{car.acceleration}</div>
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
                {car.features.map((feature) => (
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