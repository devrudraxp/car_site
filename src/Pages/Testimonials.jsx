import { Link } from 'react-router-dom'

const testimonials = [
  {
    name: 'Rajesh Kumar',
    city: 'Pune',
    car: 'Maruti Suzuki Swift',
    rating: 5,
    text: 'Best experience buying my first car. The team was professional, transparent, and never pressured me. The paperwork was completed in a single day.'
  },
  {
    name: 'Priya Sharma',
    city: 'Mumbai',
    car: 'Tata Safari',
    rating: 5,
    text: 'Finally, a car dealer who respects your time. The consultation was honest, the car was exactly as described, and the financing was straightforward.'
  },
  {
    name: 'Vikrant Singh',
    city: 'Bangalore',
    car: 'Mahindra XUV700',
    rating: 4,
    text: 'Great collection of Indian premium cars. My XUV700 was inspected thoroughly and delivered on time. Highly recommended for anyone in Bangalore.'
  },
  {
    name: 'Anita Patel',
    city: 'Delhi',
    car: 'Hyundai Creta',
    rating: 5,
    text: 'Purchased the Creta last month and the after-sales service has been excellent. My advisor calls regularly to check on things.'
  },
  {
    name: 'Sanjiv Menon',
    city: 'Chennai',
    car: 'Toyota Fortuner',
    rating: 5,
    text: 'The Fortuner I bought last year is still running like new. The lifetime support promise is not just marketing — the team actually delivers on it.'
  },
]

function Testimonials() {
  return (
    <section className="section section-alt" style={{ backgroundColor: '#0f0f14' }}>
      <div className="container">
        <div className="text-center mb-5">
          <span className="eyebrow">Customer Stories</span>
          <h2 className="section-title">What Our Customers Say</h2>
          <p className="section-text">Join thousands of satisfied customers who've found their perfect Indian automobile at CAR CONCEPT.</p>
        </div>

        <div className="row g-4">
          {testimonials.map((item) => (
            <div className="col-lg-10 mx-auto col-md-12">
              <div className="glass-card p-4 mb-4">
                <div className="d-flex align-items-start gap-3">
                  <div className="testimonial-icon flex-shrink-0">
                    <i className="bi bi-quote me-2"></i>
                    <div style={{ fontSize: '2rem', opacity: 0.3 }}>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
                  </div>
                  <div className="flex-grow-1">
                    <p className="card-text testimonial-text">
                      {item.text}
                    </p>
                    <div className="d-flex justify-content-between align-items-center mt-3">
                      <div className="d-flex align-items-center gap-2">
                        <span className="text-gold">{'★'.repeat(item.rating)}{'☆'.repeat(5 - item.rating)}</span>
                      </div>
                      <span className="small-caps text-muted-light">{item.city}</span>
                    </div>
                    <div className="mt-2">
                      <span className="fw-bold">{item.name}</span>
                      <span>{item.car}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials