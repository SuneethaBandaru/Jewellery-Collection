export interface JewelleryProps {
  id: number
  name: string
  description: string
  price: number
  image: string
  material: string
  gemstone: string
  category: string
  origin: string
  rarity: 'Common' | 'Rare' | 'Ultra Rare'
  inStock: boolean
  rating: number
}
