import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { type JewelleryProps } from '../types/jewellery'
import { jewelleryItems as initialValues } from '../data/jewellery'

interface JewelleryContextInterface {
  items: JewelleryProps[]
  addItem: (item: JewelleryProps) => void
  deleteItem: (id: number) => void
  filterCategory: string
  setFilterCategory: (cat: string) => void
  filteredItems: JewelleryProps[]
}

const JewelleryContext = createContext<JewelleryContextInterface | null>(null)

const storedItems = (): JewelleryProps[] => {
  try {
    const stored = localStorage.getItem('gem-collection')
    return stored ? (JSON.parse(stored) as JewelleryProps[]) : initialValues
  } catch {
    return initialValues
  }
}

export const JewelleryProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<JewelleryProps[]>(storedItems)
  const [filterCategory, setFilterCategory] = useState<string>('All')

  useEffect(() => {
    localStorage.setItem('gem-collection', JSON.stringify(items))
  }, [items])

  const addItem = (newItem: JewelleryProps) => {
    setItems((prev) => {
      const exists = prev.find((i) => i.id === newItem.id)
      if (exists) return prev.map((i) => (i.id === newItem.id ? newItem : i))
      return [...prev, newItem]
    })
  }

  const deleteItem = (id: number) => {
    setItems((prev) => prev.filter((i) => i.id !== id))
  }

  const filteredItems =
    filterCategory === 'All'
      ? items
      : items.filter((i) => i.category === filterCategory)

  return (
    <JewelleryContext.Provider
      value={{ items, addItem, deleteItem, filterCategory, setFilterCategory, filteredItems }}
    >
      {children}
    </JewelleryContext.Provider>
  )
}

export const useJewellery = () => {
  const ctx = useContext(JewelleryContext)
  if (!ctx) throw new Error('useJewellery must be used within JewelleryProvider')
  return ctx
}
