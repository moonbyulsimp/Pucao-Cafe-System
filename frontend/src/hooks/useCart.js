import { useMemo, useState } from 'react'

export function useCart() {
  const [cart, setCart] = useState([])

  const cartCount = useMemo(() => cart.reduce((total, item) => total + item.quantity, 0), [cart])
  const addItem = (item) => setCart((prev) => [...prev, item])
  const clearCart = () => setCart([])

  return { cart, setCart, cartCount, addItem, clearCart }
}
