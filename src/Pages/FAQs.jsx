import { useState } from 'react'
import { Link } from 'react-router-dom'
import CTA from '../Components/CTA'

const faqs = [
  {
    category: 'Buying',
    question: 'Can I book a test drive before buying?',
    answer:
      'Yes. Test drives are free and can be booked online or by phone. We offer showroom drives Monday to Saturday, and home test drives within Pune for confirmed enquiries.',
  },
  {
    category: 'Buying',
    question: 'Are the listed prices negotiable?',
    answer:
      'Our prices are set as fairly as possible based on condition, mileage and market demand. Small adjustments may be possible depending on the payment method and exchange, and your advisor will always be transparent about the final figure.',
  },
  {
    category: 'Buying',
    question: 'Can I exchange my current car?',
    answer:
      'Absolutely. We evaluate your car on the spot, usually in under an hour, and the value is adjusted against your new purchase. Bring the registration certificate, insurance and service history if available.',
  },
  {
    category: 'Selling',
    question: 'How do I sell my car through CAR CONCEPT?',
    answer:
      'Submit your car details through the contact page. We arrange an inspection, share a written valuation and, once you accept, handle the buyer, paperwork and payment. Most sales complete within seven days.',
  },
  {
    category: 'Selling',
    question: 'Do you buy cars with accident history?',
    answer:
      'Yes, provided the repairs are documented and the car is roadworthy. The valuation takes the history into account, and we disclose it to any future buyer.',
  },
  {
    category: 'Specifications',
    question: 'Where can I find the full specifications of a car?',
    answer:
      'Each car page lists engine, power, acceleration, top speed, transmission, seating and efficiency. For deeper technical documents such as service records and inspection reports, contact the showroom and we will share them by email.',
  },
  {
    category: 'Specifications',
    question: 'Are the images on the website of the actual car?',
    answer:
      'For new cars, images are representative of the model and trim. For pre-owned cars, we photograph the exact vehicle you will receive, including any visible wear.',
  },
  {
    category: 'Financing',
    question: 'What documents do I need for a car loan?',
    answer:
      'Typically proof of identity, proof of address, income documents such as salary slips or tax returns, and bank statements for the last six months. Our finance team will give you a precise checklist for your chosen lender.',
  },
  {
    category: 'Financing',
    question: 'Can I repay my loan early?',
    answer:
      'Most of our lending partners allow early repayment or part-payment with a small foreclosure charge. We will confirm the exact terms with your lender before you sign.',
  },
  {
    category: 'Insurance',
    question: 'Is insurance included in the car price?',
    answer:
      'Insurance is quoted separately unless a package is explicitly mentioned. We help you compare comprehensive plans and can arrange cover before delivery so you drive away fully protected.',
  },
  {
    category: 'Booking',
    question: 'How long does delivery take?',
    answer:
      'In-stock cars are usually delivered within three to five working days of payment and paperwork. Custom orders depend on the manufacturer; your advisor will give you a committed date in writing.',
  },
  {
    category: 'Booking',
    question: 'Can I reserve a car before visiting?',
    answer:
      'Yes. Submit an enquiry with the car name and we can hold it for up to 48 hours while you arrange your visit. A refundable reservation deposit may be requested for high-demand vehicles.',
  },
]

const categories = ['All', 'Buying', 'Selling', 'Specifications', 'Financing', 'Insurance', 'Booking']

function FAQs() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [openIndex, setOpenIndex] = useState(0)

  const visibleFaqs = faqs.filter(
    (faq) => activeCategory === 'All' || faq.category === activeCategory,
  )

  const changeCategory = (category) => {
    setActiveCategory(category)
    setOpenIndex(0)
  }

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? -1 : index)
  }

  return (
    < >
      <section className="page-hero animate-fade-in"
        style={{ backgroundImage: 'url(/images/elegance-sedan.jpg)' }}
      >
        <div className="container">
          <div className="breadcrumb-row">
            <Link to="/">Home</Link>
            <i className="bi bi-chevron-right"></i>
            <span className="current">FAQs</span>
          </div>
          <h1 className="page-hero-title">Questions & Answers</h1>
          <p className="page-hero-text">
            Everything you might want to know about buying, selling, financing and
            owning a car with CAR CONCEPT.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-8">
              <div className="filter-pills mb-4">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    className={activeCategory === category ? 'filter-pill active' : 'filter-pill'}
                    onClick={() => changeCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <div>
                {visibleFaqs.map((faq, index) => (
                  <div
                    className={`faq-item animate-fade-in-up stagger-${(index % 4) + 1}`}
                    key={faq.question}
                  >
                    <button
                      type="button"
                      className={openIndex === index ? 'faq-question open' : 'faq-question'}
                      onClick={() => toggleFaq(index)}
                      aria-expanded={openIndex === index}
                    >
                      <span>
                        <span className="small-caps text-gold me-2">{faq.category}</span>
                        <br />
                        {faq.question}
                      </span>
                      <i
                        className={
                          openIndex === index
                            ? 'bi bi-plus-lg faq-icon rotate'
                            : 'bi bi-plus-lg faq-icon'
                        }
                      ></i>
                    </button>

                    <div className={openIndex === index ? 'faq-answer open' : 'faq-answer'}>
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-lg-4">
              <div className="glass-card">
                <div className="icon-box">
                  <i className="bi bi-headset"></i>
                </div>
                <h3 className="card-title">Still Have a Question?</h3>
                <p className="card-text mb-4">
                  Our advisors are happy to help with anything not covered here. Call
                  us, send an email, or drop into the showroom.
                </p>

                <div className="contact-info-item">
                  <i className="bi bi-telephone"></i>
                  <div>
                    <h5>Call Us</h5>
                    <p>+91 98765 43210</p>
                  </div>
                </div>
                <div className="contact-info-item">
                  <i className="bi bi-envelope"></i>
                  <div>
                    <h5>Email</h5>
                    <p>hello@carconcept.com</p>
                  </div>
                </div>
                <div className="contact-info-item border-0 pb-0">
                  <i className="bi bi-clock"></i>
                  <div>
                    <h5>Showroom Hours</h5>
                    <p>Mon - Sat, 10:00 to 19:00</p>
                  </div>
                </div>

                <Link to="/contact" className="btn-gold w-100 mt-4">
                  Contact Us <i className="bi bi-arrow-right"></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTA
        title="Prefer to Ask in Person?"
        text="Book a showroom appointment and bring every question with you. There is no obligation and no pressure."
        buttonText="Book an Appointment"
        buttonLink="/contact"
      />
    </ >
  )
}

export default FAQs