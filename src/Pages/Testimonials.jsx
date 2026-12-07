import { Link } from 'react-router-dom'
import CTA from '../Components/CTA'

const testimonials = [
  {
    name: 'Rajesh Kumar',
    city: 'Pune',
    car: 'Maruti Suzuki Swift',
    rating: 5,
    avatar: '/images/avatar-aarav.jpg',
    text: 'Best experience buying my first car. The team was professional, transparent, and never pressured me. The paperwork was completed in a single day.',
  },
  {
    name: 'Priya Sharma',
    city: 'Mumbai',
    car: 'Tata Safari',
    rating: 5,
    avatar: '/images/avatar-sara.jpg',
    text: 'Finally, a car dealer who respects your time. The consultation was honest, the car was exactly as described, and the financing was straightforward.',
  },
  {
    name: 'Vikrant Singh',
    city: 'Bangalore',
    car: 'Mahindra XUV700',
    rating: 4,
    avatar: '/images/avatar-vikram.jpg',
    text: 'Great collection of Indian premium cars. My XUV700 was inspected thoroughly and delivered on time. Highly recommended for anyone in Bangalore.',
  },
  {
    name: 'Anita Patel',
    city: 'Delhi',
    car: 'Hyundai Creta',
    rating: 5,
    avatar: '/images/avatar-ananya.jpg',
    text: 'Purchased the Creta last month and the after-sales service has been excellent. My advisor calls regularly to check on things.',
  },
  {
    name: 'Sanjiv Menon',
    city: 'Chennai',
    car: 'Toyota Fortuner',
    rating: 5,
    avatar: '/images/avatar-meera.jpg',
    text: 'The Fortuner I bought last year is still running like new. The lifetime support promise is not just marketing — the team actually delivers on it.',
  },
]

function Testimonials() {
  return (
    <>
      <section
        className="page-hero animate-fade-in"
        style={{ backgroundImage: "url('/images/aero-electric.jpg')" }}
      >
        <div className="container">
          <div className="breadcrumb-row">
            <Link to="/">Home</Link>
            <i className="bi bi-chevron-right"></i>
            <span className="current">Testimonials</span>
          </div>
          <h1 className="page-hero-title">Customer Stories</h1>
          <p className="page-hero-text">
            Hear from the people who found their perfect car with CAR CONCEPT.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="row g-4">
            {testimonials.map((item, index) => (
              <div
                className={`col-lg-6 animate-fade-in-up stagger-${(index % 4) + 1}`}
                key={item.name}
              >
                <div className="glass-card h-100">
                  <div className="d-flex align-items-start gap-3 mb-3">
                    <div
                      className="icon-box mb-0 flex-shrink-0"
                      style={{ width: 44, height: 44, fontSize: '1.1rem' }}
                    >
                      <i className="bi bi-quote"></i>
                    </div>
                    <div>
                      <div className="stars mb-0">
                        {'★'.repeat(item.rating)}
                        {'☆'.repeat(5 - item.rating)}
                      </div>
                      <div className="small-caps text-muted-light mt-1">{item.city}</div>
                    </div>
                  </div>

                  <p className="card-text mb-4" style={{ fontSize: '1.02rem' }}>
                    "{item.text}"
                  </p>

                  <div className="d-flex align-items-center gap-3 mt-auto pt-3 border-top" style={{ borderColor: 'var(--border)' }}>
                    <img
                      src={item.avatar}
                      alt={`${item.name} avatar`}
                      className="rounded-circle"
                      style={{
                        width: 44,
                        height: 44,
                        objectFit: 'cover',
                        border: '1px solid rgba(59,130,246,0.3)',
                      }}
                      loading="lazy"
                    />
                    <div>
                      <div className="fw-bold" style={{ color: 'var(--ink)' }}>
                        {item.name}
                      </div>
                      <div className="small-caps text-muted-light">{item.car}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Ready to Write Your Own Story?"
        text="Join thousands of satisfied customers who found their perfect car at CAR CONCEPT."
        buttonText="Book an Enquiry"
        buttonLink="/enquiry"
      />
    </>
  )
}

export default Testimonials
