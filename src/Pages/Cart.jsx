import { Link } from 'react-router-dom'
import CTA from '../Components/CTA'
import { useCart } from '../Context/CartContext'
import { formatPrice } from '../utils/format'

function Cart() {
  const { lines, count, subtotal, updateQty, removeFromCart, clearCart } = useCart()

  return (
    <div>
      <section className="page-hero animate-fade-in" style={{ backgroundImage: 'url(/images/interior.jpg)' }}>
        <div className="container">
          <div className="breadcrumb-row">
            <Link to="/">Home</Link>
            <i className="bi bi-chevron-right"></i>
            <span className="current">Cart</span>
          </div>
          <h1 className="page-hero-title">Your Cart</h1>
          <p className="page-hero-text">
            Review the cars you have shortlisted, then send them to an advisor in one
            enquiry. No payment is taken online.
          </p>
        </div>
      </section>

      <section className="section cart-page">
        <div className="container">
          {lines.length === 0 ? (
            <div className="empty-state">
              <i className="bi bi-bag"></i>
              <h3 className="card-title">Your cart is empty</h3>
              <p className="card-text mb-4">
                Add a car from the collection and it will appear here, ready for an
                enquiry.
              </p>
              <Link to="/products" className="btn-gold">
                Browse Cars <i className="bi bi-arrow-right"></i>
              </Link>
            </div>
          ) : (
            <div className="row g-5">
              <div className="col-lg-8">
                <div className="d-flex align-items-center justify-content-between mb-4">
                  <h2 className="section-title mb-0" style={{ fontSize: '1.6rem' }}>
                    {count} {count === 1 ? 'car' : 'cars'} selected
                  </h2>
                  <button type="button" className="cart-clear" onClick={clearCart}>
                    <i className="bi bi-trash me-1"></i> Clear cart
                  </button>
                </div>

                <div className="cart-list">
                  {lines.map((line) => (
                    <div className="cart-item" key={line.id}>
                      <img
                        src={line.image}
                        alt={`${line.brand} ${line.name}`}
                        className="cart-item-img"
                        onError={(event) => {
                          event.target.src = '/images/urban-suv.jpg'
                        }}
                      />

                      <div className="cart-item-info">
                        <div className="car-brand">{line.brand}</div>
                        <div className="car-name">
                          <Link to={`/cars/${line.id}`}>{line.name}</Link>
                        </div>
                        <div className="car-price">{formatPrice(line.price)}</div>
                        <span className="cart-item-category">{line.category}</span>
                      </div>

                      <div className="cart-item-end">
                        <div className="cart-qty">
                          <button
                            type="button"
                            className="qty-btn"
                            aria-label={`Decrease ${line.name} quantity`}
                            onClick={() => updateQty(line.id, line.qty - 1)}
                          >
                            <i className="bi bi-dash"></i>
                          </button>
                          <span>{line.qty}</span>
                          <button
                            type="button"
                            className="qty-btn"
                            aria-label={`Increase ${line.name} quantity`}
                            onClick={() => updateQty(line.id, line.qty + 1)}
                          >
                            <i className="bi bi-plus"></i>
                          </button>
                        </div>

                        <div className="cart-line-total">{formatPrice(line.lineTotal)}</div>

                        <button
                          type="button"
                          className="cart-remove"
                          onClick={() => removeFromCart(line.id)}
                        >
                          <i className="bi bi-x-lg me-1"></i> Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <Link to="/products" className="link-arrow d-inline-flex mt-4">
                  <i className="bi bi-arrow-left me-2"></i> Continue shopping
                </Link>
              </div>

              <div className="col-lg-4">
                <div className="cart-summary">
                  <span className="eyebrow">Order Summary</span>
                  <h2 className="card-title">Your Selection</h2>

                  <div className="summary-row">
                    <span>Cars</span>
                    <span>{count}</span>
                  </div>
                  <div className="summary-row">
                    <span>Ex-showroom subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="summary-row">
                    <span>RTO, insurance & handling</span>
                    <span>At enquiry</span>
                  </div>

                  <div className="d-flex align-items-center justify-content-between border-top pt-3 mt-3" style={{ borderColor: 'var(--border)' }}>
                    <span className="cart-line-total">Total</span>
                    <span className="cart-total-amount">{formatPrice(subtotal)}</span>
                  </div>

                  <Link to="/enquiry?cart=1" className="btn-gold w-100 mt-4 justify-content-center">
                    Proceed to Enquiry <i className="bi bi-arrow-right ms-2"></i>
                  </Link>

                  <p className="form-note mt-3 mb-0">
                    <i className="bi bi-shield-check me-2"></i>
                    No payment online. An advisor confirms the final on-road price,
                    availability and test drive with you.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <CTA
        title="Ready for Your New Car?"
        text="Send your shortlist to our team and we will confirm availability, pricing and a test drive."
        buttonText="Book an Enquiry"
        buttonLink="/enquiry"
      />
    </div>
  )
}

export default Cart
