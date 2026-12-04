import { Link } from 'react-router-dom'

function CTA({
  title = 'Ready to Meet Your Next Car?',
  text = 'Book a private viewing at the CAR CONCEPT showroom and let our specialists guide you to the right machine.',
  buttonText = 'Book an Enquiry',
  buttonLink = '/enquiry',
}) {
  return (
    <section className="cta-band">
      <div className="container">
        <span className="eyebrow d-inline-flex">Private Viewings</span>
        <h2 className="cta-title">{title}</h2>
        <p className="cta-text">{text}</p>
        <Link to={buttonLink} className="btn-gold">
          {buttonText} <i className="bi bi-arrow-right"></i>
        </Link>
      </div>
    </section>
  )
}

export default CTA
