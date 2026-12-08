const ALL_IMAGES = [
  '/images/about.jpg',
  '/images/aero-electric.jpg',
  '/images/aura.jpeg',
  '/images/aura2.jpeg',
  '/images/avatar-aarav.jpg',
  '/images/avatar-ananya.jpg',
  '/images/avatar-meera.jpg',
  '/images/avatar-rohan.jpg',
  '/images/avatar-sara.jpg',
  '/images/avatar-vikram.jpg',
  '/images/BMW.jpeg',
  '/images/BMW1.jpeg',
  '/images/BMW3.jpeg',
  '/images/city-hatch.jpg',
  '/images/creata.jpeg',
  '/images/detail-headlight.jpg',
  '/images/elegance-sedan.jpg',
  '/images/hyundia.jpeg',
  '/images/hyundia2.jpeg',
  '/images/interior.jpg',
  '/images/phantom-sedan.jpg',
  '/images/RangeRover.jpeg',
  '/images/RollRolyal(3).jpeg',
  '/images/RollRoyal.jpeg',
  '/images/RollRoyal(1).jpeg',
  '/images/shift (1).jpeg',
  '/images/shift2.jpeg',
  '/images/shift3.jpeg',
  '/images/sport-gt.jpg',
  '/images/terra-suv.jpg',
  '/images/thunder-sports.jpg',
  '/images/urban-suv.jpg',
  '/images/volt-electric.jpg',
]

const FALLBACK_IMAGE = '/images/urban-suv.jpg'

const AVATAR_IMAGES = [
  '/images/avatar-aarav.jpg',
  '/images/avatar-ananya.jpg',
  '/images/avatar-meera.jpg',
  '/images/avatar-rohan.jpg',
  '/images/avatar-sara.jpg',
  '/images/avatar-vikram.jpg',
]

const BRAND_IMAGE_MAP = {
  'Maruti Suzuki Swift': '/images/shift2.jpeg',
  'Maruti Suzuki Baleno': '/images/city-hatch.jpg',
  'Maruti Suzuki Fronx': '/images/shift3.jpeg',
  'Maruti Suzuki Brezza': '/images/urban-suv.jpg',
  'Hyundai Creta': '/images/creata.jpeg',
  'Hyundai Venue': '/images/aero-electric.jpg',
  'Hyundai Verna': '/images/elegance-sedan.jpg',
  'Kia Carens': '/images/hyundia2.jpeg',
  'Mahindra Thar': '/images/RangeRover.jpeg',
  'Mahindra Scorpio-N': '/images/urban-suv.jpg',
  'Mahindra XUV700': '/images/terra-suv.jpg',
  'Toyota Fortuner': '/images/terra-suv.jpg',
  'MG Hector': '/images/urban-suv.jpg',
  'Honda City': '/images/elegance-sedan.jpg',
  'Honda Amaze': '/images/aura2.jpeg',
  'BMW 3 Series': '/images/BMW3.jpeg',
  'Mercedes-Benz S-Class': '/images/sport-gt.jpg',
  'Rolls-Royce Ghost': '/images/RollRoyal.jpeg',
  'Lamborghini Huracán': '/images/thunder-sports.jpg',
}

const CATEGORY_IMAGE_MAP = {
  Hatchback: '/images/city-hatch.jpg',
  SUV: '/images/urban-suv.jpg',
  Sedan: '/images/elegance-sedan.jpg',
  Electric: '/images/volt-electric.jpg',
  MPV: '/images/terra-suv.jpg',
  MUV: '/images/terra-suv.jpg',
  Luxury: '/images/RollRoyal.jpeg',
  Sports: '/images/thunder-sports.jpg',
}

const CATEGORY_BACKGROUND_MAP = {
  Hatchback: '/images/city-hatch.jpg',
  SUV: '/images/urban-suv.jpg',
  Sedan: '/images/elegance-sedan.jpg',
  Electric: '/images/aero-electric.jpg',
  MPV: '/images/terra-suv.jpg',
  MUV: '/images/terra-suv.jpg',
  Luxury: '/images/RollRoyal.jpeg',
  Sports: '/images/thunder-sports.jpg',
}

function getCarImage(brand, name, category) {
  const key = `${brand} ${name}`
  if (BRAND_IMAGE_MAP[key]) return BRAND_IMAGE_MAP[key]
  if (CATEGORY_IMAGE_MAP[category]) return CATEGORY_IMAGE_MAP[category]
  return FALLBACK_IMAGE
}

function getCategoryBackground(category) {
  return CATEGORY_BACKGROUND_MAP[category] || FALLBACK_IMAGE
}

function getAvatarImage(index) {
  return AVATAR_IMAGES[index % AVATAR_IMAGES.length]
}

function getUnusedImages(usedImages) {
  return ALL_IMAGES.filter((img) => !usedImages.includes(img))
}

function isValidImage(path) {
  return ALL_IMAGES.includes(path) || path.startsWith('/images/')
}

export {
  ALL_IMAGES,
  FALLBACK_IMAGE,
  AVATAR_IMAGES,
  BRAND_IMAGE_MAP,
  CATEGORY_IMAGE_MAP,
  CATEGORY_BACKGROUND_MAP,
  getCarImage,
  getCategoryBackground,
  getAvatarImage,
  getUnusedImages,
  isValidImage,
}
