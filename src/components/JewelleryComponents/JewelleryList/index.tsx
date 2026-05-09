import { useMemo } from 'react'
import JewelleryItem from '../JewelleryItem'
import Container from '../../UI/Grid-Container'
import { useJewellery } from '../../../contexts/JewelleryContext'

const CATEGORIES = ['All', 'Rings', 'Necklaces', 'Earrings', 'Bracelets', 'Brooches']

const JewelleryList = () => {
  const { filteredItems, items, filterCategory, setFilterCategory } = useJewellery()

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: items.length }
    items.forEach((i) => { c[i.category] = (c[i.category] ?? 0) + 1 })
    return c
  }, [items])

  return (
    <div>
      {/* Filter bar */}
      <div className='flex flex-wrap gap-2 mb-8'>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-sans font-medium transition-all duration-200 ${
              filterCategory === cat
                ? 'bg-gem text-white shadow-card'
                : 'bg-surface text-ink-light border border-divider hover:border-gem hover:text-gem'
            }`}
          >
            {cat}
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${filterCategory === cat ? 'bg-white/20' : 'bg-canvas'}`}>
              {counts[cat] ?? 0}
            </span>
          </button>
        ))}
      </div>

      {filteredItems.length === 0 ? (
        <div className='py-24 text-center'>
          <p className='font-serif text-2xl text-ink-light mb-2'>No pieces found</p>
          <p className='text-ink-light text-sm font-sans'>Try a different category filter</p>
        </div>
      ) : (
        <Container>
          {filteredItems.map((item) => (
            <JewelleryItem key={item.id} {...item} />
          ))}
        </Container>
      )}
    </div>
  )
}

export default JewelleryList
