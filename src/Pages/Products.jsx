import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import cars from '../Data/cars'
import CarCard from '../Components/CarCard'
import CTA from '../Components/CTA'

const categoryOptions = ['All', 'Hatchback', 'SUV', 'Sedan', 'Electric', 'MPV']

function Products() {
  const [searchParams] = useSearchParams()
  const startingCategory = searchParams.get('category') || 'All'

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState(startingCategory)
  const [maxPrice, setMaxPrice] = useState(35)
  const [sortBy, setSortBy] = useState('popular')

  const filteredCars = cars
    .filter((car) => {
      const matchesSearch =
        car.name.toLowerCase().includes(search.toLowerCase()) ||
        car.brand.toLowerCase().includes(search.toLowerCase())
      const matchesCategory = category === 'All' || car.category === category
      const matchesPrice = car.price <= maxPrice
      return matchesSearch && matchesCategory && matchesPrice
    })
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price
      if (sortBy === 'price-high') return b.price - a.price
      if (sortBy === 'newest') return b.year - a.year
      return b.popularity - a.popularity
    })

  const resetFilters = () => {
    setSearch('')
    setCategory('All')
    setMaxPrice(35)
    setSortBy('popular')
  }

  return (
    <>
      <section
        className="page-hero animate-fade-in"
        style={{ backgroundImage: "url('/images/terra-suv.jpg')" }}>

        <div className="container">
          <div className="breadcrumb-row">
            <Link to="/">Home</Link>
            <i className="bi bi-chevron-right"></i>
            <span className="current">Cars Collection</span>
          </div>
          <h1 className="page-hero-title">The Collection</h1>
          <p className="page-hero-text">
            Explore our full range of premium Indian cars. Use the filters to narrow
            the list by body style, budget or name.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filter-bar mb-4">
            <div className="row g-4">
              <div className="col-lg-5">
                <label className="form-label" htmlFor="car-search">
                  Search Cars
                </label>
                <div className="position-relative">
                  <input
                    id="car-search"
                    type="text"
                    className="form-control"
                    placeholder="Search by name or brand..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                  />
                </div>
              </div>

              <div className="col-lg-4">
                <label className="form-label" htmlFor="price-range">
                  Maximum Price: ₹{maxPrice.toFixed(2)} Lakh
                </label>
                <input
                  id="price-range"
                  type="range"
                  min="5"
                  max="50"
                  step="1"
                  value={maxPrice}
                  onChange={(event) => setMaxPrice(Number(event.target.value))}
                />
                <div className="d-flex justify-content-between form-note">
                  <span>₹5 Lakh</span>
                  <span>₹50 Lakh</span>
                </div>
              </div>

              <div className="col-lg-3">
                <label className="form-label" htmlFor="sort-by">Sort By</label>
                <select
                  id="sort-by"
                  className="form-select"
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                >
                  <option value="popular">Most Popular</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="newest">Newest First</option>
                </select>
              </div>

              <div className="col-12">
                <label className="form-label">Category</label>
                <div className="filter-pills">
                  {categoryOptions.map((option) => (
                    <button
                      key={option}
                      type="button"
                      className={category === option ? 'filter-pill active' : 'filter-pill'}
                      onClick={() => setCategory(option)}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mt-4">
              <span className="result-count">
                Showing {filteredCars.length} of {cars.length} cars
              </span>
              <button type="button" className="btn-ghost btn-sm-gold" onClick={resetFilters}>
                Reset Filters
              </button>
            </div>
          </div>

          {filteredCars.length > 0 ? (
            <div className="row g-4">
              {filteredCars.map((car, index) => (
                <div className={`col-lg-4 col-md-6 animate-fade-in-up stagger-${(index % 4) + 1}`} key={car.id}>
                  <CarCard car={car} />
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <i className="bi bi-search"></i>
              <h3 className="card-title">No cars match your filters</h3>
              <p className="card-text mb-4">
                Try a higher budget, a different category, or clear the search box.
              </p>
              <button type="button" className="btn-gold" onClick={resetFilters}>
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head-center">
            <span className="eyebrow">Featured Brands</span>
            <h2 className="section-title">Premium Selections</h2>
            <p className="section-text">
              Explore our curated collection of luxury and premium vehicles from
              top Indian and international brands.
            </p>
          </div>

          <div className="row g-4 justify-content-center">
            <div className={`col-lg-4 col-md-6 animate-fade-in-up stagger-1`}>
              <Link to="/products?category=Sedan" className="brand-tile">
                <div className="brand-image-wrapper">
                  <img
                    src="/images/RollRoyal.jpeg"
                    alt="Rolls-Royce Phantom"
                    loading="lazy"
                    width="400"
                    height="300"
                    onError={(event) => {
                      event.target.src = '/images/urban-suv.jpg'
                    }}
                  />
                  <div className="brand-overlay">
                    <span className="brand-name">Rolls-Royce</span>
                    <span className="brand-model">Phantom</span>
                  </div>
                </div>
              </Link>
            </div>

            <div className={`col-lg-4 col-md-6 animate-fade-in-up stagger-2`}>
              <Link to="/products?category=SUV" className="brand-tile">
                <div className="brand-image-wrapper">
                  <img
                    src="/images/hyundia.jpeg"
                    alt="Hyundai Venue"
                    loading="lazy"
                    width="400"
                    height="300"
                    onError={(event) => {
                      event.target.src = '/images/urban-suv.jpg'
                    }}
                  />
                  <div className="brand-overlay">
                    <span className="brand-name">Hyundai</span>
                    <span className="brand-model">Venue</span>
                  </div>
                </div>
              </Link>
            </div>

            <div className={`col-lg-4 col-md-6 animate-fade-in-up stagger-3`}>
              <Link to="/products?category=SUV" className="brand-tile">
                <div className="brand-image-wrapper">
                  <img
                    src="/images/creata.jpeg"
                    alt="Hyundai Creta"
                    loading="lazy"
                    width="400"
                    height="300"
                    onError={(event) => {
                      event.target.src = '/images/urban-suv.jpg'
                    }}
                  />
                  <div className="brand-overlay">
                    <span className="brand-name">Hyundai</span>
                    <span className="brand-model">Creta</span>
                  </div>
                </div>
              </Link>
            </div>

            <div className={`col-lg-4 col-md-6 animate-fade-in-up stagger-4`}>
              <Link to="/products?category=SUV" className="brand-tile">
                <div className="brand-image-wrapper">
                  <img
                    src="/images/RangeRover.jpeg"
                    alt="Range Rover"
                    loading="lazy"
                    width="400"
                    height="300"
                    onError={(event) => {
                      event.target.src = '/images/urban-suv.jpg'
                    }}
                  />
                  <div className="brand-overlay">
                    <span className="brand-name">Range Rover</span>
                    <span className="brand-model">Luxury SUV</span>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTA
        title="Cannot Decide? Let Us Help."
        text="Tell us how you drive and what matters most. Our advisors will shortlist three cars that fit you perfectly."
        buttonText="Talk to an Advisor"
        buttonLink="/contact"
      />
    </>
  )
}

export default Products