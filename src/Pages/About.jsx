import { Link } from 'react-router-dom'
import CTA from '../Components/CTA'

const values = [
  {
    icon: 'bi bi-gem',
    title: 'Craftsmanship',
    text: 'We respect great engineering and only list cars that meet our standards for condition and history.',
  },
  {
    icon: 'bi bi-hand-thumbs-up',
    title: 'Honesty',
    text: 'Every inspection report and price is shared openly. If a car is not right for you, we say so.',
  },
  {
    icon: 'bi bi-people',
    title: 'People First',
    text: 'Our advisors are paid to advise, not to sell. Your confidence matters more than a single deal.',
  },
]

const achievements = [
  { year: '2012', title: 'The First Showroom', text: 'CAR CONCEPT opens a small 6-car studio in Pune with a simple promise: no pressure.' },
  { year: '2016', title: '4,800 Deliveries', text: 'We cross our first major milestone and expand into pre-owned premium cars.' },
  { year: '2020', title: 'Electric Begins', text: 'Our dedicated EV division launches with charging support for every customer.' },
  { year: '2023', title: 'National Recognition', text: 'Named among India\'s top independent luxury car retailers.' },
  { year: '2025', title: 'The Concept Experience', text: 'A new flagship showroom opens with private viewing lounges and delivery bays.' },
]

const whyUs = [
  'Every vehicle is inspected on 120 checkpoints',
  'Transparent, documented pricing on every car',
  'Dedicated advisor from enquiry to delivery',
  'Finance, insurance and registration under one roof',
  'Complimentary first-year servicing package',
  'Lifetime support from our service team',
]

function About() {
  return (
    <>
      <section
        className="page-hero animate-fade-in"
        style={{ backgroundImage: "url('/images/terra-suv.jpg')" }}
      >
        <div className="container">
          <div className="breadcrumb-row">
            <Link to="/">Home</Link>
            <i className="bi bi-chevron-right"></i>
            <span className="current">About Us</span>
          </div>
          <h1 className="page-hero-title">About CAR CONCEPT</h1>
          <p className="page-hero-text">
            A premium automobile house built on one belief: buying a car should feel
            as good as driving it.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
                <img
                  src="/images/interior.jpg"
                  alt="Luxury car interior at CAR CONCEPT"
                  className="w-100 animate-float"
                  style={{ border: '1px solid var(--border)' }}
                  loading="lazy"
                />
            </div>

            <div className="col-lg-6">
              <span className="eyebrow">Our Story</span>
              <h2 className="section-title">
                Built by Drivers,
                <br />
                for Drivers
              </h2>
              <p className="section-text">
                CAR CONCEPT began in 2012 in a small Pune studio with six cars and a
                radical idea: let the customer lead. No pressured scripts, no hidden
                fees, just beautiful cars and honest advice.
              </p>
              <p className="section-text">
                Today our showroom houses a curated collection of SUVs, sedans, hatchbacks
                and electric vehicles from India's most trusted manufacturers.
                The collection has grown, but the idea has not changed. Every person who
                walks through our doors is treated like a guest, not a target.
              </p>
              <p className="section-text mb-4">
                We are drivers, engineers and enthusiasts first. That is why we still
                test every car ourselves before it earns a place in the showroom.
              </p>
              <Link to="/products" className="btn-gold">
                View the Collection <i className="bi bi-arrow-right"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-6">
              <div className="glass-card h-100">
                <div className="icon-box">
                  <i className="bi bi-bullseye"></i>
                </div>
                <span className="eyebrow mb-2">Our Mission</span>
                <h2 className="section-title" style={{ fontSize: '2rem' }}>
                  Make Premium Motoring Simple
                </h2>
                <p className="card-text">
                  To make the finest cars accessible through a transparent,
                  pressure-free buying experience. We simplify finance, insurance and
                  documentation so our customers can focus on the part that matters
                  most: the drive.
                </p>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="glass-card h-100">
                <div className="icon-box">
                  <i className="bi bi-binoculars"></i>
                </div>
                <span className="eyebrow mb-2">Our Vision</span>
                <h2 className="section-title" style={{ fontSize: '2rem' }}>
                  India's Most Trusted Car House
                </h2>
                <p className="card-text">
                  To be the first name people think of when they picture a premium car
                  purchase, recognised not for the size of our showroom but for the
                  quality of our advice and the loyalty of our customers.
                </p>
              </div>
            </div>
          </div>

          <div className="row g-4 mt-1">
            {values.map((value, index) => (
              <div className={`col-lg-4 col-md-6 animate-fade-in-up stagger-${(index % 4) + 1}`} key={value.title}>
                <div className="glass-card">
                  <div className="icon-box">
                    <i className={value.icon}></i>
                  </div>
                  <h3 className="card-title">{value.title}</h3>
                  <p className="card-text">{value.text}</p>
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
              <span className="eyebrow">Why Choose Us</span>
              <h2 className="section-title">
                The CAR CONCEPT
                <br />
                Standard
              </h2>
              <p className="section-text mb-4">
                Anyone can list a car online. We take responsibility for the entire
                journey, from the first phone call to the first service.
              </p>

              <ul className="feature-list" style={{ gridTemplateColumns: '1fr' }}>
                {whyUs.map((item) => (
                  <li key={item}>
                    <i className="bi bi-check2-circle"></i>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-lg-6">
              <div className="row g-4">
                <div className="col-6">
                  <div className="glass-card text-center">
                    <div className="stat-number">12+</div>
                    <div className="stat-label">Years Delivering</div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="glass-card text-center">
                    <div className="stat-number">38</div>
                    <div className="stat-label">Premium Brands</div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="glass-card text-center">
                    <div className="stat-number">96%</div>
                    <div className="stat-label">Satisfaction Rate</div>
                  </div>
                </div>
                <div className="col-6">
                  <div className="glass-card text-center">
                    <div className="stat-number">120</div>
                    <div className="stat-label">Inspection Points</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-5">
              <span className="eyebrow">Our Journey</span>
              <h2 className="section-title">Milestones That Shaped Us</h2>
              <p className="section-text">
                From a six-car studio to a flagship showroom, every year has been built
                on the trust of our customers.
              </p>
                <img
                  src="/images/interior.jpg"
                  alt="Luxury car headlight detail"
                  className="w-100 mt-3"
                  style={{ border: '1px solid var(--border)' }}
                  loading="lazy"
                />
            </div>

            <div className="col-lg-7">
              <div className="timeline mt-3">
                {achievements.map((item) => (
                  <div className="timeline-item" key={item.year}>
                    <div className="timeline-year">{item.year}</div>
                    <h3 className="card-title">{item.title}</h3>
                    <p className="card-text">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTA
        title="Come and See It for Yourself"
        text="A showroom visit tells you more than any website. Join us for a coffee and a closer look at the collection."
        buttonText="Plan Your Visit"
        buttonLink="/contact"
      />
    </>
  )
}

export default About