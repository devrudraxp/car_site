import { Link } from 'react-router-dom'
import { useCart } from '../Context/CartContext'

const monthlyRate = 0.085 / 12
const termMonths = 60

function estimateMonthly(price) {
  const loan = price * 0.8
  return Math.round((loan * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -termMonths)))
}

function CarCard({ car }) {
  const { addToCart } = useCart()

  const priceInLakh = car.price
  const priceDisplay = `${priceInLakh.toFixed(2)} Lakh`

  return (
    <article className="car-card">
      <div className="car-card-img">
        <img
          src={car.image}
          alt={`${car.brand} ${car.name} ${car.category}`}
          loading="lazy"
          width="400"
          height="260"
          onError={(event) => {
            event.target.src = '/images/urban-suv.jpg'
          }}
        />
        <span className="car-badge">{car.category}</span>
        <span className="car-rating">
          <i className="bi bi-star-fill"></i>{car.rating.toFixed(1)}
        </span>
      </div>

      <div className="car-card-body">
        <div className="car-brand">{car.brand}</div>
        <h3 className="car-name">{car.name}</h3>

        <div className="car-price-row">
          <div className="car-price">{car.price_currency} {priceDisplay}</div>
          <span className="car-emi">
            est. ₹{estimateMonthly(priceInLakh * 100000).toLocaleString('en-US')}/mo
          </span>
        </div>

        <div className="car-specs">
          <span>
            <i className="bi bi-fuel-pump"></i>{car.fuel}
          </span>
          <span>
            <i className="bi bi-people"></i>{car.seats} Seats
          </span>
          <span>
            <i className="bi bi-speedometer2"></i>{car.acceleration}
          </span>
        </div>

        <div className="car-card-footer">
          <Link to={`/cars/${car.id}`} className="link-arrow">
            View Details <i className="bi bi-arrow-right"></i>
          </Link>
          <button
            type="button"
            className="car-add-btn"
            onClick={() => addToCart(car.id)}
            title="Add to cart"
            aria-label={`Add ${car.name} to cart`}
          >
            <i className="bi bi-bag-plus"></i>
          </button>
        </div>
      </div>
    </article>
  )
}

export default CarCard
