import { Link } from 'react-router-dom'
import CTA from '../Components/CTA'

const services = [
  {
    icon: 'bi bi-car-front',
    title: 'Car Buying Assistance',
    text: 'Tell us your budget, usage and preferences. We shortlist the right cars, arrange test drives and negotiate on your behalf.',
  },
  {
    icon: 'bi bi-arrow-left-right',
    title: 'Car Selling Assistance',
    text: 'Get a fair market valuation, professional photography and access to our buyer network for a quick, clean sale.',
  },
  {
    icon: 'bi bi-check2-square',
    title: 'Used Car Assistance',
    text: 'Every pre-owned car is inspected across 120 checkpoints and comes with a verified history and mileage report.',
  },
  {
    icon: 'bi bi-chat-square-text',
    title: 'Vehicle Consultation',
    text: 'Not sure which engine, trim or body style suits you? Book a free 30-minute consultation with a specialist.',
  },
  {
    icon: 'bi bi-cash-coin',
    title: 'Car Financing Information',
    text: 'Compare loan options from leading lenders with clear EMI examples, tenures and zero hidden charges. Starting at 8.5% APR.',
  },
  {
    icon: 'bi bi-shield-check',
    title: 'Insurance Assistance',
    text: 'Comprehensive cover, zero-depreciation add-ons and renewal reminders handled by our in-house team. Compare quotes from four major providers.',
  },
  {
    icon: 'bi bi-headset',
    title: 'Premium Customer Support',
    text: 'A dedicated advisor stays with you after delivery for servicing, paperwork and any question that comes up.',
  },
  {
    icon: 'bi bi-file-earmark-text',
    title: 'Vehicle Information Services',
    text: 'Registration, transfer, RTO paperwork and ownership history checks completed quickly and correctly. All RTO procedures handled for you.',
  },
]

const steps = [
  { number: '01', title: 'Tell Us What You Need', text: 'Share your budget, lifestyle and the cars you like over a call or showroom visit.' },
  { number: '02', title: 'We Curate a Shortlist', text: 'Our advisors prepare a focused list with pricing, history and honest comparisons.' },
  { number: '03', title: 'Drive and Decide', text: 'Book private test drives at the showroom or at your home, with no pressure.' },
  { number: '04', title: 'Paperwork and Delivery', text: 'Finance, insurance and registration are completed for you, right up to handover.' },
]

function Services() {
  return (
    < >
      <section
        className="page-hero animate-fade-in"
        style={{ backgroundImage: 'url(/images/thunder-sports.jpg)' }}
      >

        <div className="container">
          <div className="breadcrumb-row">
            <Link to="/">Home</Link>
            <i className="bi bi-chevron-right"></i>
            <span className="current">Services</span>
          </div>
          <h1 className="page-hero-title">Our Services</h1>
          <p className="page-hero-text">
            Everything around your car, handled by one team. From the first enquiry to
            every service after delivery.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head-center">
            <span className="eyebrow">Full Service</span>
            <h2 className="section-title">Support at Every Step</h2>
            <p className="section-text">
              Choose a single service or let us manage the whole journey. Either way,
              you get the same straightforward advice.
            </p>
          </div>

          <div className="row g-4">
            {services.map((service, index) => (
              <div className={`col-lg-3 col-md-6 animate-fade-in-up stagger-${(index % 4) + 1}`} key={service.title}>
                <div className="glass-card d-flex flex-column">
                  <div className="icon-box">
                    <i className={service.icon}></i>
                  </div>
                  <h3 className="card-title">{service.title}</h3>
                  <p className="card-text flex-grow-1">{service.text}</p>
                  <Link to="/contact" className="link-arrow mt-4">
                    Learn More <i className="bi bi-arrow-right"></i>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="row g-4 mb-5">
            <div className="col-lg-7">
              <span className="eyebrow">How It Works</span>
              <h2 className="section-title mb-0">Four Steps. Zero Stress.</h2>
            </div>
            <div className="col-lg-5 d-flex align-items-lg-end">
              <p className="section-text mb-0">
                A clear process designed to keep you informed at every stage, without
                the showroom pressure.
              </p>
            </div>
          </div>

          <div className="row g-4">
            {steps.map((step, index) => (
              <div className={`col-lg-3 col-md-6 animate-fade-in-up stagger-${(index % 4) + 1}`} key={step.number}>
                <div className="glass-card">
                  <div className="stat-number mb-3">{step.number}</div>
                  <h3 className="card-title">{step.title}</h3>
                  <p className="card-text">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <span className="eyebrow">Finance & Insurance</span>
              <h2 className="section-title">Numbers You Can Understand</h2>
              <p className="section-text">
                Car finance does not need to be confusing. Our team sits with you and
                explains every figure: the deposit, the monthly payment, the total cost
                and what happens if you want to settle early.
              </p>
              <ul className="feature-list mt-4" style={{ gridTemplateColumns: '1fr' }}>
                <li>
                  <i className="bi bi-check2-circle"></i>
                  <span>Loans from 8.5% APR with flexible tenures (1-7 years)</span>
                </li>
                <li>
                  <i className="bi bi-check2-circle"></i>
                  <span>Insurance quotes from four major providers</span>
                </li>
                <li>
                  <i className="bi bi-check2-circle"></i>
                  <span>Exchange value calculated on the spot for your old car</span>
                </li>
              </ul>
              <Link to="/contact" className="btn-gold mt-4">
                Request a Quote <i className="bi bi-arrow-right"></i>
              </Link>
            </div>

            <div className="col-lg-6">
              <div className="glass-card">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className="small-caps text-muted-light">Example Finance Plan</span>
                  <span className="car-badge" style={{ position: 'static' }}>
                    Illustrative
                  </span>
                </div>
                <div className="summary-row">
                  <span>Car price</span>
                  <span>₹ 15.00 Lakh</span>
                </div>
                <div className="summary-row">
                  <span>Deposit (20%)</span>
                  <span>₹ 3.00 Lakh</span>
                </div>
                <div className="summary-row">
                  <span>Loan term</span>
                  <span>60 months</span>
                </div>
                <div className="summary-row">
                  <span>Interest rate</span>
                  <span>8.5% APR</span>
                </div>
                <div className="summary-row">
                  <span>Estimated monthly payment</span>
                  <span className="text-gold">₹ 24,500</span>
                </div>
                <p className="form-note mt-3 mb-0">
                  Sample figures for illustration only. Your final quote depends on the
                  lender, profile and vehicle.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTA
        title="Let Us Handle the Details"
        text="Financing, insurance, paperwork or simply choosing the right car. Start with a conversation."
        buttonText="Speak to Our Team"
        buttonLink="/contact"
      />
    </ >
  )
}

export default Services