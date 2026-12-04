import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import cars from '../Data/cars'

const CartContext = createContext(null)
const STORAGE_KEY = 'car-concept-cart'

function readStoredCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    if (!Array.isArray(saved)) return []
    return saved.filter(
      (item) => item && cars.some((car) => car.id === item.id) && item.qty > 0,
    )
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readStoredCart)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const addToCart = (carId, qty = 1) => {
    setItems((current) => {
      const existing = current.find((item) => item.id === carId)
      if (existing) {
        return current.map((item) =>
          item.id === carId ? { ...item, qty: item.qty + qty } : item,
        )
      }
      return [...current, { id: carId, qty }]
    })
  }

  const removeFromCart = (carId) => {
    setItems((current) => current.filter((item) => item.id !== carId))
  }

  const updateQty = (carId, qty) => {
    if (qty < 1) {
      removeFromCart(carId)
      return
    }
    setItems((current) =>
      current.map((item) => (item.id === carId ? { ...item, qty } : item)),
    )
  }

  const clearCart = () => setItems([])

  const value = useMemo(() => {
    const lines = items
      .map((item) => {
        const car = cars.find((entry) => entry.id === item.id)
        return car ? { ...car, qty: item.qty } : null
      })
      .filter(Boolean)

    return {
      items,
      lines,
      count: lines.reduce((sum, line) => sum + line.qty, 0),
      total: lines.reduce((sum, line) => sum + line.price * line.qty, 0),
      addToCart,
      removeFromCart,
      updateQty,
      clearCart,
    }
  }, [items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used inside a CartProvider')
  }
  return context
}
