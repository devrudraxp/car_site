import { Link } from 'react-router-dom'
import { useCart } from '../Context/CartContext'
import { formatPrice } from '../utils/format'

const monthlyRate = 0.085 / 12
const termMonths = 60

function estimateMonthly(price) {
  const loan = price * 0.8
  return Math.round((loan * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -termMonths)))
}

function CarCard({ car }) {
  const { addToCart, qtyOf } = useCart()
  const inCart = qtyOf(car.id)

  return (
    <article className="car-card">
      <div className="car-card-img">
        <img
          src={car.image}
          alt={`${car.brand} ${car.name} ${car.category}`}
          loading="lazy"
          width="100%"
          height="220"
          onError={(event) => {
            event.target.src = '/images/urban-suv.jpg'
          }}
        />
        <span className="car-badge-category">{car.category}</span>
      </div>

      <div className="car-card-body">
        <div className="car-brand-name">
          <span className="car-brand">{car.brand}</span>
          <h3 className="car-model">{car.name}</h3>
        </div>

        <div className="car-details-row">
          <div className="car-detail-item">
            <span className="car-detail-label">Fuel</span>
            <span className="car-detail-value">{car.fuel || '—'}</span>
          </div>
          <div className="car-detail-item">
            <span className="car-detail-label">Trans.</span>
            <span className="car-detail-value">{car.transmission || '—'}</span>
          </div>
          <div className="car-detail-item">
            <span className="car-detail-label">Mileage</span>
            <span className="car-detail-value">{car.mileage || '—'}</span>
          </div>
        </div>

        <div className="car-specs-row">
          <span>
            <i className="bi bi-calendar-year me-1"></i>{car.year}
          </span>
          <span>
            <i className="bi bi-person me-1"></i>{car.seats} Seats
          </span>
        </div>

        <div className="car-price-section">
          <span className="car-price₹">{formatPrice(car.price)}</span>
          <div className="car-emi-estimate">
            est. ₹{estimateMonthly(car.price * 100000).toLocaleString('en-IN')}/mo
          </div>
        </div>

        <div className="car-action-row">
          <Link
            to={`/cars/${car.id}`}
            className="car-view-details-btn"
          >
            View Details
            <i className="bi bi-arrow-right ms-2"></i>
          </Link>
          <button
            type="button"
            className="car-add-cart-btn"
            onClick={() => addToCart(car.id)}
            title={`Add ${car.name} to cart`}
            aria-label={`Add ${car.name} to cart`}
          >
            <i className={inCart ? 'bi bi-bag-check' : 'bi bi-bag-plus'}></i>
            {inCart > 0 && <span className="car-add-count">{inCart}</span>}
          </button>
        </div>
      </div>
    </article>
  )
}

export default CarCard
