import { useState } from 'react'
import JewelleryList from '../../components/JewelleryComponents/JewelleryList'
import AddJewellery from '../../components/JewelleryComponents/AddJewellery'
import Wrapper from '../../components/UI/Wrapper'
import { useJewellery } from '../../contexts/JewelleryContext'
import { Plus, ArrowCounterClockwise } from '@phosphor-icons/react'

const Home = () => {
  const [open, setOpen] = useState(false)
  const { addItem, items } = useJewellery()

  const resetCollection = () => {
    if (window.confirm('Reset the collection to the default 12 pieces?')) {
      localStorage.removeItem('gem-collection')
      window.location.reload()
    }
  }

  return (
    <Wrapper>
      {/* Page header */}
      <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8'>
        <div>
          <h2 className='font-serif text-3xl font-bold text-ink'>The Collection</h2>
          <p className='text-ink-light text-sm font-sans mt-1'>
            {items.length} authenticated pieces — click any card to explore &amp; purchase
          </p>
        </div>
        <div className='flex items-center gap-2'>
          <button
            onClick={resetCollection}
            className='flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-sans font-medium text-ink-light border border-divider hover:border-ink hover:text-ink transition-all duration-200 bg-surface'
          >
            <ArrowCounterClockwise size={14} />
            Reset
          </button>
          <button
            onClick={() => setOpen(true)}
            className='flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-sans font-medium bg-gem text-white hover:bg-gem-dark transition-all duration-200'
          >
            <Plus size={16} />
            Add Piece
          </button>
        </div>
      </div>

      {open && <AddJewellery open={open} handleClose={setOpen} onAdd={addItem} />}
      <JewelleryList />
    </Wrapper>
  )
}

export default Home
