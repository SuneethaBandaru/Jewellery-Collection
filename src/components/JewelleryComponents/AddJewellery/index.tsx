import { useRef, type FormEvent } from 'react'
import Button from '../../UI/Button'
import Modal from '../../UI/Modal'
import { type JewelleryProps } from '../../../types/jewellery'

interface AddJewelleryPropsObj {
  open: boolean
  handleClose: (value: boolean) => void
  onAdd: (item: JewelleryProps) => void
}

const field =
  'w-full bg-canvas border border-divider rounded-xl px-4 py-2.5 text-sm font-sans text-ink placeholder:text-ink-light/50 focus:outline-none focus:border-gem focus:ring-2 focus:ring-gem/10 transition-all duration-200'

const label = 'block text-xs font-sans font-medium text-ink-light uppercase tracking-wider mb-1.5'

const AddJewellery = ({ open, handleClose, onAdd }: AddJewelleryPropsObj) => {
  const nameRef = useRef<HTMLInputElement>(null)
  const categoryRef = useRef<HTMLSelectElement>(null)
  const materialRef = useRef<HTMLInputElement>(null)
  const gemstoneRef = useRef<HTMLInputElement>(null)
  const originRef = useRef<HTMLInputElement>(null)
  const priceRef = useRef<HTMLInputElement>(null)
  const descriptionRef = useRef<HTMLTextAreaElement>(null)
  const rarityRef = useRef<HTMLSelectElement>(null)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const name = nameRef.current?.value.trim() ?? ''
    const category = categoryRef.current?.value ?? ''
    const material = materialRef.current?.value.trim() ?? ''
    const gemstone = gemstoneRef.current?.value.trim() ?? ''
    const origin = originRef.current?.value.trim() ?? ''
    const price = Number(priceRef.current?.value)
    const description = descriptionRef.current?.value.trim() ?? ''
    const rarity = (rarityRef.current?.value ?? 'Common') as JewelleryProps['rarity']

    if (!name || !category || !origin || price <= 0) {
      alert('Please fill in Name, Category, Origin and a valid Price.')
      return
    }

    onAdd({
      id: Date.now(),
      name,
      category,
      material,
      gemstone,
      origin,
      price,
      description,
      rarity,
      inStock: true,
      rating: 4,
      image: 'https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=600&q=80',
    })

    handleClose(false)
  }

  return (
    <Modal open={open} onClose={() => handleClose(false)} title='Add New Piece' maxWidth='max-w-xl'>
      <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
        {/* Name */}
        <div>
          <label className={label}>Name *</label>
          <input type='text' ref={nameRef} className={field} placeholder='e.g. Paraíba Tourmaline Ring' required />
        </div>

        <div className='grid grid-cols-2 gap-3'>
          {/* Category */}
          <div>
            <label className={label}>Category *</label>
            <select ref={categoryRef} className={field} defaultValue='Rings'>
              {['Rings', 'Necklaces', 'Earrings', 'Bracelets', 'Brooches'].map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          {/* Rarity */}
          <div>
            <label className={label}>Rarity</label>
            <select ref={rarityRef} className={field} defaultValue='Rare'>
              {['Common', 'Rare', 'Ultra Rare'].map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>
        </div>

        <div className='grid grid-cols-2 gap-3'>
          <div>
            <label className={label}>Material</label>
            <input type='text' ref={materialRef} className={field} placeholder='e.g. 18k White Gold' />
          </div>
          <div>
            <label className={label}>Gemstone</label>
            <input type='text' ref={gemstoneRef} className={field} placeholder='e.g. Sapphire' />
          </div>
        </div>

        <div className='grid grid-cols-2 gap-3'>
          <div>
            <label className={label}>Origin *</label>
            <input type='text' ref={originRef} className={field} placeholder='e.g. Sri Lanka' required />
          </div>
          <div>
            <label className={label}>Price (SEK) *</label>
            <input type='number' ref={priceRef} className={field} placeholder='e.g. 45000' required min='1' />
          </div>
        </div>

        <div>
          <label className={label}>Description</label>
          <textarea
            ref={descriptionRef}
            className={`${field} resize-none`}
            placeholder='Describe the piece, its provenance and unique characteristics…'
            rows={3}
          />
        </div>

        <div className='flex justify-end gap-3 pt-2 border-t border-divider'>
          <Button type='button' buttonText='Cancel' variant='ghost' onClick={() => handleClose(false)} />
          <Button type='submit' buttonText='Add to Collection' variant='primary' />
        </div>
      </form>
    </Modal>
  )
}

export default AddJewellery
