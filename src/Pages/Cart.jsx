import { Link } from 'react-router-dom'
import { useCart } from '../Context/CartContext'

function Cart() {
  const { lines, total, updateQty, removeFromCart, clearCart } = useCart()

  return (
    <section className="section cart-page animate-fade-in">
      <div className="container">
        <div className="breadcrumb-row">
          <Link to="/">Home</Link>
          <i className="bi bi-chevron-right"></i>
          <span className="current">Cart</span>
        </div>

        <h1 className="page-hero-title mb-2">Your Cart</h1>
        <p className="section-text mb-5">
          Review the cars you have selected, then send your enquiry to our team.
        </p>

        {lines.length === 0 ? (
          <div className="empty-state">
            <i className="bi bi-bag"></i>
            <h3 className="card-title">Your cart is empty</h3>
            <p className="card-text mb-4">
              Browse the collection and add the cars you would like to know more about.
            </p>
            <Link to="/products" className="btn-gold">
              Browse Cars <i className="bi bi-arrow-right"></i>
            </Link>
          </div>
        ) : (
          <div className="row g-4">
            <div className="col-lg-8">
              <div className="cart-list">
                {lines.map((car, index) => (
                  <div className={`cart-item animate-fade-in-up stagger-${(index % 4) + 1}`} key={car.id}>
                    <img
                      src={car.image}
                      alt={`${car.brand} ${car.name}`}
                      className="cart-item-img"
                    />

                    <div className="cart-item-info">
                      <div className="car-brand">{car.brand}</div>
                      <h3 className="car-name">{car.name}</h3>
                      <div className="car-price">
                        ₹ {car.price.toFixed(2)} Lakh
                      </div>

                      <div className="cart-qty">
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => updateQty(car.id, car.qty - 1)}
                          aria-label={`Remove one ${car.name}`}
                        >
                          <i className="bi bi-dash"></i>
                        </button>
                        <span>{car.qty}</span>
                        <button
                          type="button"
                          className="qty-btn"
                          onClick={() => updateQty(car.id, car.qty + 1)}
                          aria-label={`Add one more ${car.name}`}
                        >
                          <i className="bi bi-plus"></i>
                        </button>
                      </div>
                    </div>

                    <div className="cart-item-end">
                      <div className="cart-line-total">
                        ₹ {(car.price * car.qty).toFixed(2)} Lakh
                      </div>
                      <button
                        type="button"
                        className="cart-remove"
                        onClick={() => removeFromCart(car.id)}
                      >
                        <i className="bi bi-trash"></i> Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="d-flex flex-wrap justify-content-between gap-3 mt-4">
                <Link to="/products" className="btn-ghost">
                  <i className="bi bi-arrow-left"></i> Continue Shopping
                </Link>
                <button type="button" className="cart-clear" onClick={clearCart}>
                  Clear Cart
                </button>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="cart-summary">
                <h2 className="card-title mb-4">Order Summary</h2>

                <div className="summary-row">
                  <span>Cars</span>
                  <span>{lines.length}</span>
                </div>
                <div className="summary-row">
                  <span>Total vehicles</span>
                  <span>
                    {lines.reduce((sum, line) => sum + line.qty, 0)}
                  </span>
                </div>
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>₹ {total.toFixed(2)} Lakh</span>
                </div>

                <Link to="/enquiry" className="btn-gold w-100 mt-4">
                  Send Enquiry <i className="bi bi-arrow-right"></i>
                </Link>
                <p className="form-note mt-3 mb-0">
                  Prices are indicative. Our team will confirm availability and
                  final pricing before any payment.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default Cart