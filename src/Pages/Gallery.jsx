import { Link } from 'react-router-dom'
import CTA from '../Components/CTA'
import { ALL_IMAGES, AVATAR_IMAGES, FALLBACK_IMAGE } from '../utils/images'

const CAR_MODEL_IMAGES = [
  '/images/phantom-sedan.jpg',
  '/images/RollRoyal.jpeg',
  '/images/RollRoyal(1).jpeg',
  '/images/RollRolyal(3).jpeg',
  '/images/shift (1).jpeg',
  '/images/shift2.jpeg',
  '/images/shift3.jpeg',
  '/images/creata.jpeg',
  '/images/hyundia.jpeg',
  '/images/hyundia2.jpeg',
  '/images/RangeRover.jpeg',
  '/images/sport-gt.jpg',
  '/images/aura.jpeg',
  '/images/aura2.jpeg',
]

const CATEGORY_IMAGES = [
  '/images/city-hatch.jpg',
  '/images/urban-suv.jpg',
  '/images/elegance-sedan.jpg',
  '/images/terra-suv.jpg',
  '/images/thunder-sports.jpg',
  '/images/aero-electric.jpg',
  '/images/volt-electric.jpg',
]

const DETAIL_IMAGES = [
  '/images/about.jpg',
  '/images/interior.jpg',
  '/images/detail-headlight.jpg',
]

function formatImageName(path) {
  return path
    .replace('/images/', '')
    .replace(/\.(jpg|jpeg)$/, '')
    .replace(/([A-Z])/g, ' $1')
    .replace(/([a-z])([0-9])/g, '$1 $2')
    .trim()
}

function imageGroup(title, images, subtitle) {
  return (
    <section key={title} className="section section-alt">
      <div className="container">
        <div className="section-head-center">
          <span className="eyebrow">Image Gallery</span>
          <h2 className="section-title">{title}</h2>
          {subtitle && <p className="section-text">{subtitle}</p>}
        </div>

        <div className="row g-4 justify-content-center">
          {images.map((image, index) => (
            <div
              className={`col-lg-3 col-md-4 col-6 animate-fade-in-up stagger-${(index % 4) + 1}`}
              key={image}
            >
              <div className="gallery-card">
                <div className="gallery-image-wrapper">
                  <img
                    src={image}
                    alt={formatImageName(image)}
                    loading="lazy"
                    width="300"
                    height="200"
                    onError={(event) => {
                      event.target.src = FALLBACK_IMAGE
                    }}
                  />
                  <div className="gallery-overlay">
                    <span className="gallery-name">{formatImageName(image)}</span>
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

function Gallery() {
  return (
    <>
      <section
        className="page-hero animate-fade-in"
        style={{ backgroundImage: "url('/images/detail-headlight.jpg')" }}
      >
        <div className="container">
          <div className="breadcrumb-row">
            <Link to="/">Home</Link>
            <i className="bi bi-chevron-right"></i>
            <span className="current">Image Gallery</span>
          </div>
          <h1 className="page-hero-title">Image Gallery</h1>
          <p className="page-hero-text">
            Browse the complete image library used across CAR CONCEPT.
          </p>
        </div>
      </section>

      {imageGroup(
        'Car Model Images',
        CAR_MODEL_IMAGES,
        'Dedicated images for specific car models and brands.'
      )}

      {imageGroup(
        'Category Images',
        CATEGORY_IMAGES,
        'Representative images for each vehicle category.'
      )}

      {imageGroup(
        'Detail & Atmosphere',
        DETAIL_IMAGES,
        'Showroom interiors, detail shots, and atmospheric photography.'
      )}

      {imageGroup(
        'Customer Avatars',
        AVATAR_IMAGES,
        'Customer profile images used in testimonials and reviews.'
      )}

      <CTA
        title="Explore the Collection"
        text="Ready to see these cars in person? Visit our Pune showroom or browse the full collection online."
        buttonText="Browse Cars"
        buttonLink="/products"
      />
    </>
  )
}

export default Gallery
