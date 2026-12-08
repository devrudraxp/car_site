import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import localCars from '../Data/cars'
import { fetchCars, fetchCategories } from '../api/client'

const CarsContext = createContext(null)
const CACHE_KEY = 'car-concept-catalogue-v1'

const CATEGORY_IMAGES = {
  Hatchback: '/images/city-hatch.jpg',
  SUV: '/images/urban-suv.jpg',
  Sedan: '/images/elegance-sedan.jpg',
  MPV: '/images/terra-suv.jpg',
  Luxury: '/images/RollRoyal.jpeg',
  Sports: '/images/thunder-sports.jpg',
  Electric: '/images/volt-electric.jpg',
}

function normalizeCar(car) {
  return {
    ...car,
    price: Number(car.price) || 0,
    year: Number(car.year) || new Date().getFullYear(),
    rating: Number(car.rating) || 4.5,
    popularity: Number(car.popularity) || 0,
    seats: Number(car.seats) || 5,
    features: Array.isArray(car.features) ? car.features : [],
    gallery: Array.isArray(car.gallery) ? car.gallery : [],
    image: car.image || '/images/urban-suv.jpg',
  }
}

function categoriesFromCars(cars) {
  const names = [...new Set(cars.map((car) => car.category).filter(Boolean))]
  return names.map((name, index) => ({
    id: index + 1,
    name,
    slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    image: CATEGORY_IMAGES[name] || '/images/urban-suv.jpg',
    description: '',
    count: cars.filter((car) => car.category === name).length,
    sort_order: index + 1,
  }))
}

const fallbackCars = localCars.map(normalizeCar)
const fallbackCategories = categoriesFromCars(fallbackCars)

function readCache() {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const data = JSON.parse(raw)
    if (!Array.isArray(data.cars) || data.cars.length === 0) return null
    const cars = data.cars.map(normalizeCar)
    return {
      cars,
      categories:
        Array.isArray(data.categories) && data.categories.length > 0
          ? data.categories
          : categoriesFromCars(cars),
      savedAt: data.savedAt || null,
    }
  } catch {
    return null
  }
}

function writeCache(cars, categories) {
  if (typeof window === 'undefined') return null
  const savedAt = new Date().toISOString()
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify({ cars, categories, savedAt }))
    return savedAt
  } catch {
    return null
  }
}

export function CarsProvider({ children }) {
  const cached = useMemo(readCache, [])
  const [cars, setCars] = useState(cached?.cars || fallbackCars)
  const [categories, setCategories] = useState(cached?.categories || fallbackCategories)
  const [source, setSource] = useState(cached ? 'cache' : 'local')
  const [cachedAt, setCachedAt] = useState(cached?.savedAt || null)
  const [loading, setLoading] = useState(true)
  const [online, setOnline] = useState(false)
  const [checked, setChecked] = useState(false)

  const refresh = useCallback(async () => {
    setLoading(true)
    try {
      const [remoteCars, remoteCategories] = await Promise.all([
        fetchCars(),
        fetchCategories(),
      ])

      if (Array.isArray(remoteCars) && remoteCars.length > 0) {
        const normalized = remoteCars.map(normalizeCar)
        const nextCategories =
          remoteCategories && remoteCategories.length > 0
            ? remoteCategories
            : categoriesFromCars(normalized)

        setCars(normalized)
        setCategories(nextCategories)
        setSource('mysql')
        setCachedAt(writeCache(normalized, nextCategories))
      }
      setOnline(true)
    } catch {
      // XAMPP / MySQL offline: keep showing the last saved catalogue silently.
      setSource((current) => (current === 'mysql' ? 'cache' : current))
      setOnline(false)
    } finally {
      setChecked(true)
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  const value = useMemo(
    () => ({
      cars,
      categories,
      source,
      cachedAt,
      loading,
      online,
      offline: checked && !online,
      refresh,
      findCar: (id) => cars.find((car) => car.id === id),
    }),
    [cars, categories, source, cachedAt, loading, online, checked, refresh],
  )

  return <CarsContext.Provider value={value}>{children}</CarsContext.Provider>
}

export function useCars() {
  const context = useContext(CarsContext)
  if (!context) {
    throw new Error('useCars must be used inside a CarsProvider')
  }
  return context
}
