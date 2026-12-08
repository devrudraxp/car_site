import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { useCars } from './CarsContext'

const CartContext = createContext(null)
const STORAGE_KEY = 'car-concept-cart'

function readStoredCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    if (!Array.isArray(saved)) return []
    return saved
      .filter((item) => item && typeof item.id === 'string' && Number(item.qty) > 0)
      .map((item) => ({ id: item.id, qty: Math.max(1, Math.floor(Number(item.qty))) }))
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const { cars } = useCars()
  const [items, setItems] = useState(readStoredCart)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // Private browsing / storage full: the cart still works for this session.
    }
  }, [items])

  const addToCart = (carId, qty = 1) => {
    const amount = Math.max(1, Math.floor(Number(qty) || 1))
    setItems((current) => {
      const existing = current.find((item) => item.id === carId)
      if (existing) {
        return current.map((item) =>
          item.id === carId ? { ...item, qty: item.qty + amount } : item,
        )
      }
      return [...current, { id: carId, qty: amount }]
    })
  }

  const removeFromCart = (carId) => {
    setItems((current) => current.filter((item) => item.id !== carId))
  }

  const updateQty = (carId, qty) => {
    const next = Math.floor(Number(qty))
    if (!Number.isFinite(next) || next < 1) {
      removeFromCart(carId)
      return
    }
    setItems((current) =>
      current.map((item) => (item.id === carId ? { ...item, qty: next } : item)),
    )
  }

  const clearCart = () => setItems([])

  const value = useMemo(() => {
    const lines = items
      .map((item) => {
        const car = cars.find((entry) => entry.id === item.id)
        if (!car) return null
        return { ...car, qty: item.qty, lineTotal: car.price * item.qty }
      })
      .filter(Boolean)

    const count = lines.reduce((sum, line) => sum + line.qty, 0)
    const subtotal = lines.reduce((sum, line) => sum + line.lineTotal, 0)

    return {
      items,
      lines,
      count,
      subtotal,
      total: subtotal,
      addToCart,
      removeFromCart,
      updateQty,
      clearCart,
      qtyOf: (id) => items.find((item) => item.id === id)?.qty || 0,
    }
  }, [items, cars])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used inside a CartProvider')
  }
  return context
}
