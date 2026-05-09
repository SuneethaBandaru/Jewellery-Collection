import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { JewelleryProps } from '../types/jewellery'

interface WishlistContextInterface {
  wishlist: JewelleryProps[]
  handleToggleWishlist: (item: JewelleryProps) => void
  removeFromWishlist: (id: number) => void
  clearWishlist: () => void
  isWishlisted: (id: number) => boolean
}

const WishlistContext = createContext<WishlistContextInterface | null>(null)

const storedWishlist = (): JewelleryProps[] => {
  try {
    const stored = localStorage.getItem('gem-wishlist')
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

export const WishlistProvider = ({ children }: { children: ReactNode }) => {
  const [wishlist, setWishlist] = useState<JewelleryProps[]>(storedWishlist)

  useEffect(() => {
    localStorage.setItem('gem-wishlist', JSON.stringify(wishlist))
  }, [wishlist])

  const handleToggleWishlist = (item: JewelleryProps) => {
    setWishlist((prev) =>
      prev.find((w) => w.id === item.id)
        ? prev.filter((w) => w.id !== item.id)
        : [...prev, item]
    )
  }

  const removeFromWishlist = (id: number) => {
    setWishlist((prev) => prev.filter((w) => w.id !== id))
  }

  const clearWishlist = () => setWishlist([])

  const isWishlisted = (id: number) => wishlist.some((w) => w.id === id)

  return (
    <WishlistContext.Provider
      value={{ wishlist, handleToggleWishlist, removeFromWishlist, clearWishlist, isWishlisted }}
    >
      {children}
    </WishlistContext.Provider>
  )
}

export const useWishlist = () => {
  const ctx = useContext(WishlistContext)
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider')
  return ctx
}
