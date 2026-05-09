import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { JewelleryProps } from '../types/jewellery'

export interface CartItem extends JewelleryProps {
  quantity: number
}

interface CartContextInterface {
  cart: CartItem[]
  addToCart: (item: JewelleryProps) => void
  removeFromCart: (id: number) => void
  clearCart: () => void
  isInCart: (id: number) => boolean
  totalItems: number
  totalPrice: number
}

const CartContext = createContext<CartContextInterface | null>(null)

const storedCart = (): CartItem[] => {
  try {
    const stored = localStorage.getItem('gem-cart')
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>(storedCart)

  useEffect(() => {
    localStorage.setItem('gem-cart', JSON.stringify(cart))
  }, [cart])

  const addToCart = (item: JewelleryProps) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id)
      if (existing) return prev.map((c) => c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c)
      return [...prev, { ...item, quantity: 1 }]
    })
  }

  const removeFromCart = (id: number) => setCart((prev) => prev.filter((c) => c.id !== id))
  const clearCart = () => setCart([])
  const isInCart = (id: number) => cart.some((c) => c.id === id)
  const totalItems = cart.reduce((s, i) => s + i.quantity, 0)
  const totalPrice = cart.reduce((s, i) => s + i.price * i.quantity, 0)

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, isInCart, totalItems, totalPrice }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
