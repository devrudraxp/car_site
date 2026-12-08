import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import CarCard from '../Components/CarCard'
import CTA from '../Components/CTA'
import { useCars } from '../Context/CarsContext'
import { formatPrice } from '../utils/format'

function Products() {
  const { cars, categories } = useCars()
  const [searchParams] = useSearchParams()

  const categoryOptions = useMemo(
    () => ['All', ...categories.map((category) => category.name)],
    [categories],
  )

  const priceCeiling = useMemo(() => {
    const highest = cars.reduce((max, car) => Math.max(max, car.price), 0)
    return Math.max(50, Math.ceil(highest / 10) * 10)
  }, [cars])

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [maxPrice, setMaxPrice] = useState(priceCeiling)
  const [sortBy, setSortBy] = useState('popular')

  // Keep the slider ceiling in sync when the MySQL catalogue arrives.
  useEffect(() => {
    setMaxPrice(priceCeiling)
  }, [priceCeiling])

  // Read ?category=SUV (name or slug) from links on the home page.
  useEffect(() => {
    const raw = searchParams.get('category')
    if (!raw) {
      setCategory('All')
      return
    }
    const match = categoryOptions.find(
      (option) =>
        option.toLowerCase() === raw.toLowerCase() ||
        option.toLowerCase().replace(/[^a-z0-9]+/g, '-') === raw.toLowerCase(),
    )
    setCategory(match || 'All')
  }, [searchParams, categoryOptions])

  const filteredCars = useMemo(
    () =>
      cars
        .filter((car) => {
          const term = search.trim().toLowerCase()
          const matchesSearch =
            term === '' ||
            car.name.toLowerCase().includes(term) ||
            car.brand.toLowerCase().includes(term)
          const matchesCategory = category === 'All' || car.category === category
          const matchesPrice = car.price <= maxPrice
          return matchesSearch && matchesCategory && matchesPrice
        })
        .sort((a, b) => {
          if (sortBy === 'price-low') return a.price - b.price
          if (sortBy === 'price-high') return b.price - a.price
          if (sortBy === 'newest') return b.year - a.year
          return b.popularity - a.popularity
        }),
    [cars, search, category, maxPrice, sortBy],
  )

  const premiumCars = useMemo(() => {
    const premium = cars.filter(
      (car) => car.category === 'Luxury' || car.category === 'Sports',
    )
    return (premium.length > 0 ? premium : [...cars].sort((a, b) => b.price - a.price)).slice(0, 4)
  }, [cars])

  const resetFilters = () => {
    setSearch('')
    setCategory('All')
    setMaxPrice(priceCeiling)
    setSortBy('popular')
  }

  return (
    <div>
      <section
        className="page-hero animate-fade-in"
        style={{ backgroundImage: 'url(/images/terra-suv.jpg)' }}
      >
        <div className="container">
          <div className="breadcrumb-row">
            <Link to="/">Home</Link>
            <i className="bi bi-chevron-right"></i>
            <span className="current">Cars Collection</span>
          </div>
          <h1 className="page-hero-title">The Collection</h1>
          <p className="page-hero-text">
            Explore our full range of premium cars. Use the filters to narrow the list
            by body style, budget or name.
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
                  Maximum Price: {formatPrice(maxPrice)}
                </label>
                <input
                  id="price-range"
                  type="range"
                  min="5"
                  max={priceCeiling}
                  step="5"
                  value={maxPrice}
                  onChange={(event) => setMaxPrice(Number(event.target.value))}
                />
                <div className="d-flex justify-content-between form-note">
                  <span>{formatPrice(5)}</span>
                  <span>{formatPrice(priceCeiling)}</span>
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

          {filteredCars.length > 0 ? (
            <div className="row g-4">
              {filteredCars.map((car, index) => (
                <div
                  className={`col-lg-4 col-md-6 animate-fade-in-up stagger-${(index % 4) + 1}`}
                  key={car.id}
                >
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

          {premiumCars.length > 0 && (
            <section className="section section-alt">
              <div className="container">
                <div className="section-head-center">
                  <span className="eyebrow">Featured Brands</span>
                  <h2 className="section-title">Premium Selections</h2>
                  <p className="section-text">
                    Explore our curated collection of luxury and performance vehicles
                    alongside India&apos;s most trusted brands.
                  </p>
                </div>

                <div className="row g-4 justify-content-center">
                  {premiumCars.map((car, index) => (
                    <div
                      className={`col-lg-4 col-md-6 animate-fade-in-up stagger-${(index % 4) + 1}`}
                      key={car.id}
                    >
                      <Link to={`/cars/${car.id}`} className="brand-tile">
                        <div className="brand-image-wrapper">
                          <img
                            src={car.image}
                            alt={`${car.brand} ${car.name}`}
                            loading="lazy"
                            width="400"
                            height="300"
                            onError={(event) => {
                              event.target.src = '/images/urban-suv.jpg'
                            }}
                          />
                          <div className="brand-overlay">
                            <span className="brand-name">{car.brand}</span>
                            <span className="brand-model">{car.name}</span>
                          </div>
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          <div className="container mt-5">
            <CTA
              title="Cannot Decide? Let Us Help."
              text="Tell us how you drive and what matters most. Our advisors will shortlist three cars that fit you perfectly."
              buttonText="Talk to an Advisor"
              buttonLink="/contact"
            />
          </div>
        </div>
      </section>
    </div>
  )
}

export default Products
