import { useState } from 'react'
import Wrapper from '../../components/UI/Wrapper'
import { useWishlist } from '../../contexts/WishlistContext'
import { useCart } from '../../contexts/CartContext'
import Modal from '../../components/UI/Modal'
import Button from '../../components/UI/Button'
import {
  Heart, Trash, ShoppingBag,
  Star, MapPin,
} from '@phosphor-icons/react'
import { formatPrice } from '../../utils/priceFormatter'

const Stars = ({ rating }: { rating: number }) => (
  <div className='flex items-center gap-0.5'>
    {Array.from({ length: 5 }).map((_, i) => (
      <Star key={i} size={10} weight={i < rating ? 'fill' : 'regular'} className={i < rating ? 'text-amber' : 'text-divider'} />
    ))}
  </div>
)

const Wishlist = () => {
  const { wishlist, removeFromWishlist, clearWishlist } = useWishlist()
  const { addToCart, isInCart } = useCart()
  const [confirmClear, setConfirmClear] = useState(false)

  return (
    <Wrapper>
      <div className='flex items-center justify-between mb-8'>
        <div>
          <h2 className='font-serif text-3xl font-bold text-ink'>Wishlist</h2>
          <p className='text-ink-light text-sm font-sans mt-1'>
            {wishlist.length} {wishlist.length === 1 ? 'piece' : 'pieces'} saved
          </p>
        </div>
        {wishlist.length > 0 && (
          <Button buttonText='Clear All' variant='danger' onClick={() => setConfirmClear(true)} />
        )}
      </div>

      {wishlist.length === 0 ? (
        <div className='flex flex-col items-center justify-center py-32 gap-4'>
          <div className='w-20 h-20 rounded-full bg-gem-light flex items-center justify-center'>
            <Heart size={36} className='text-gem' weight='thin' />
          </div>
          <h3 className='font-serif text-2xl text-ink'>Nothing saved yet</h3>
          <p className='text-ink-light text-sm font-sans text-center max-w-xs'>
            Browse the collection and click the heart icon on any piece to save it here.
          </p>
        </div>
      ) : (
        <div className='flex flex-col gap-3'>
          {wishlist.map((item) => {
            const inCart = isInCart(item.id)
            return (
              <div
                key={item.id}
                className='bg-surface rounded-2xl shadow-card p-4 flex items-center gap-4 hover:shadow-card-hover transition-shadow duration-300 animate-slideUp'
              >
                {/* Thumbnail */}
                <div className='w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-canvas'>
                  <img
                    src={item.image}
                    alt={item.name}
                    className='w-full h-full object-cover'
                    onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&q=80' }}
                  />
                </div>

                {/* Info */}
                <div className='flex-1 min-w-0'>
                  <div className='flex items-center gap-2 mb-0.5'>
                    <span className='text-[10px] font-sans font-semibold bg-gem-light text-gem px-2 py-0.5 rounded-full'>
                      {item.category}
                    </span>
                    <Stars rating={item.rating} />
                  </div>
                  <h3 className='font-serif text-base font-bold text-ink truncate'>{item.name}</h3>
                  <div className='flex items-center gap-1.5 mt-0.5'>
                    <MapPin size={10} className='text-ink-light' />
                    <span className='text-ink-light text-xs font-sans'>{item.origin}</span>
                    <span className='text-divider mx-1'>·</span>
                    <span className='text-ink-light text-xs font-sans'>{item.gemstone}</span>
                  </div>
                  <div className='font-serif text-lg font-bold text-gem mt-1'>{formatPrice(item.price)}</div>
                </div>

                {/* Actions */}
                <div className='flex items-center gap-2 flex-shrink-0'>
                  <button
                    onClick={() => addToCart(item)}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-sans font-medium transition-all duration-200 ${
                      inCart
                        ? 'bg-amber text-white'
                        : 'bg-gem text-white hover:bg-gem-dark'
                    }`}
                  >
                    <ShoppingBag size={13} />
                    <span className='hidden sm:inline'>{inCart ? 'In Cart' : 'Add to Cart'}</span>
                  </button>

                  <button
                    onClick={() => removeFromWishlist(item.id)}
                    className='p-2 rounded-xl text-ink-light hover:text-red-500 hover:bg-red-50 transition-all duration-200'
                    aria-label='Remove from wishlist'
                  >
                    <Trash size={16} />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      <Modal open={confirmClear} onClose={() => setConfirmClear(false)} title='Clear Wishlist?'>
        <p className='text-ink-light text-sm font-sans mb-6'>
          This will permanently remove all {wishlist.length} saved items from your wishlist.
        </p>
        <div className='flex justify-end gap-3'>
          <Button buttonText='Cancel' variant='ghost' onClick={() => setConfirmClear(false)} />
          <Button
            buttonText='Clear All'
            variant='danger'
            onClick={() => { clearWishlist(); setConfirmClear(false) }}
          />
        </div>
      </Modal>
    </Wrapper>
  )
}

export default Wishlist
