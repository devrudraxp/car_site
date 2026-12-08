import { Link } from 'react-router-dom'
import CarCard from '../Components/CarCard'
import CTA from '../Components/CTA'
import HeroCarousel from '../Components/HeroCarousel'
import { useCars } from '../Context/CarsContext'

const whyChooseUs = [
  {
    icon: 'bi bi-patch-check',
    title: 'Curated Selection',
    text: 'Every car is inspected and chosen by our specialists before it reaches the showroom floor.',
  },
  {
    icon: 'bi bi-shield-check',
    title: 'Transparent Pricing',
    text: 'Clear pricing, documented history and no hidden charges. What you see is what you pay.',
  },
  {
    icon: 'bi bi-person-badge',
    title: 'Personal Advisors',
    text: 'One dedicated advisor guides you from the first question to the day you collect the keys.',
  },
  {
    icon: 'bi bi-tools',
    title: 'Lifetime Support',
    text: 'Servicing, insurance and paperwork stay in one place, long after the purchase is complete.',
  },
]

const servicesPreview = [
  {
    icon: 'bi bi-car-front',
    title: 'Car Buying Assistance',
    text: 'Impartial shortlisting and test drives tailored to your budget and lifestyle.',
  },
  {
    icon: 'bi bi-arrow-left-right',
    title: 'Car Selling Assistance',
    text: 'Fair valuations, professional photography and a buyer network that moves fast.',
  },
  {
    icon: 'bi bi-cash-coin',
    title: 'Finance Made Simple',
    text: 'Flexible loan options from leading lenders, explained without the jargon.',
  },
  {
    icon: 'bi bi-shield-plus',
    title: 'Insurance & Protection',
    text: 'Complete cover options and renewal reminders so nothing is ever missed.',
  },
]

function Home() {
  const { cars, categories } = useCars()

  // Top 4 by popularity for the featured grid.
  const featuredCars = [...cars]
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, 4)

  return (
    <>
      <HeroCarousel />

      <section className="section reveal">
        <div className="container">
          <div className="row align-items-end mb-5">
            <div className="col-lg-8">
              <span className="eyebrow">Featured Cars</span>
              <h2 className="section-title mb-0">Popular Right Now</h2>
            </div>
            <div className="col-lg-4 text-lg-end mt-4 mt-lg-0">
              <Link to="/products" className="link-arrow">
                View All Cars <i className="bi bi-arrow-right"></i>
              </Link>
            </div>
          </div>

          <div className="row g-4">
            {featuredCars.map((car, index) => (
              <div className={`col-lg-4 col-md-6 animate-fade-in-up stagger-${index + 1}`} key={car.id}>
                <CarCard car={car} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt reveal">
        <div className="container">
          <div className="section-head-center">
            <span className="eyebrow">Browse by Type</span>
            <h2 className="section-title">Find Your Category</h2>
            <p className="section-text">
              From daily hatchbacks to premium SUVs, every category in our showroom is
              chosen with the same eye for quality.
            </p>
          </div>

          <div className="row g-4 justify-content-center">
            {categories.map((category, index) => (
              <div className={`col-lg-4 col-md-6 animate-fade-in-up stagger-${(index % 4) + 1}`} key={category.name}>
                <Link
                  to={`/products?category=${encodeURIComponent(category.name)}`}
                  className="category-tile"
                >
                  <img
                    src={category.image}
                    alt={`${category.name} cars`}
                    loading="lazy"
                    onError={(event) => {
                      event.target.src = '/images/urban-suv.jpg'
                    }}
                  />
                  <div className="category-tile-content">
                    <span className="category-name">{category.name}</span>
                    <span className="category-count">
                      {category.count} {category.count === 1 ? 'car' : 'cars'}
                      <i className="bi bi-arrow-up-right ms-1"></i>
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section reveal">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <img
                src="/images/interior.jpg"
                alt="CAR CONCEPT showroom interior"
                className="w-100"
                style={{ border: '1px solid var(--border)' }}
                loading="lazy"
              />
            </div>

            <div className="col-lg-6">
              <span className="eyebrow">Why CAR CONCEPT</span>
              <h2 className="section-title">
                A Better Way
                <br />
                to Buy a Car
              </h2>
              <p className="section-text mb-4">
                We built CAR CONCEPT because buying a car should feel exciting, not
                exhausting. No pressure, no guesswork, just honest guidance.
              </p>

              <p className="section-text mb-4">
                Today our showroom houses a curated collection of SUVs, sedans, hatchbacks
                and electric vehicles from India's most trusted manufacturers.
                The collection has grown, but the idea has not changed. Every person who
                walks through our doors is treated like a guest, not a target.
              </p>

              <div className="row g-4">
                {whyChooseUs.map((item, index) => (
                  <div className={`col-sm-6 animate-fade-in-up stagger-${index + 1}`} key={item.title}>
                    <div className="icon-box">
                      <i className={item.icon}></i>
                    </div>
                    <h3 className="card-title">{item.title}</h3>
                    <p className="card-text">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-row reveal">
        <div className="container">
          <div className="row g-4 text-center">
            <div className="col-6 col-lg-3">
              <div className="stat-number">12+</div>
              <div className="stat-label">Years of Experience</div>
            </div>
            <div className="col-6 col-lg-3">
              <div className="stat-number">4,800+</div>
              <div className="stat-label">Happy Deliveries</div>
            </div>
            <div className="col-6 col-lg-3">
              <div className="stat-number">38</div>
              <div className="stat-label">Premium Brands</div>
            </div>
            <div className="col-6 col-lg-3">
              <div className="stat-number">96%</div>
              <div className="stat-label">Customer Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section reveal">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <span className="eyebrow">What We Offer</span>
              <h2 className="section-title mb-0">More Than a Showroom</h2>
            </div>
            <div className="col-lg-4 text-lg-end mt-4 mt-lg-0">
              <Link to="/services" className="link-arrow">
                All Services <i className="bi bi-arrow-right"></i>
              </Link>
            </div>
          </div>

          <div className="row g-4">
            {servicesPreview.map((service, index) => (
              <div className={`col-lg-3 col-md-6 animate-fade-in-up stagger-${index + 1}`} key={service.title}>
                <div className="glass-card">
                  <div className="icon-box">
                    <i className={service.icon}></i>
                  </div>
                  <h3 className="card-title">{service.title}</h3>
                  <p className="card-text">{service.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}

export default Home
