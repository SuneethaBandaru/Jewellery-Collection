import { useState } from 'react'
import { createPortal } from 'react-dom'
import { type JewelleryProps } from '../../../types/jewellery'
import {
  Heart, ShoppingBag, Trash, Star,
  X, MapPin, Diamond, Globe,
} from '@phosphor-icons/react'
import { formatPrice } from '../../../utils/priceFormatter'
import { useJewellery } from '../../../contexts/JewelleryContext'
import { useWishlist } from '../../../contexts/WishlistContext'
import { useCart } from '../../../contexts/CartContext'

// Rarity badge
const RarityBadge = ({ rarity }: { rarity: JewelleryProps['rarity'] }) => {
  if (rarity === 'Ultra Rare') {
    return (
      <span className='inline-flex items-center gap-1 text-[10px] font-sans font-semibold px-2 py-0.5 rounded-full bg-violet-100'>
        <span className='rarity-ultra-shimmer'>✦ Ultra Rare</span>
      </span>
    )
  }
  if (rarity === 'Rare') {
    return (
      <span className='inline-flex items-center gap-1 text-[10px] font-sans font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-600'>
        ◈ Rare
      </span>
    )
  }
  return (
    <span className='inline-flex items-center gap-1 text-[10px] font-sans font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600'>
      Common
    </span>
  )
}

// Stars
const Stars = ({ rating }: { rating: number }) => (
  <div className='flex items-center gap-0.5'>
    {Array.from({ length: 5 }).map((_, i) => (
      <Star key={i} size={11} weight={i < rating ? 'fill' : 'regular'} className={i < rating ? 'text-amber' : 'text-divider'} />
    ))}
  </div>
)

// Detail Modal
const DetailModal = ({ item, onClose }: { item: JewelleryProps; onClose: () => void }) => {
  const { isWishlisted, handleToggleWishlist } = useWishlist()
  const { addToCart, isInCart } = useCart()
  const [justAdded, setJustAdded] = useState(false)

  const wishlisted = isWishlisted(item.id)
  const inCart = isInCart(item.id)

  const handleAdd = () => {
    addToCart(item)
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 1800)
  }

  return createPortal(
    <div
      className='fixed inset-0 z-50 flex items-center justify-center p-4'
      style={{ background: 'rgba(26,26,26,0.65)', backdropFilter: 'blur(10px)' }}
      onClick={onClose}
    >
      <div
        className='bg-surface rounded-2xl shadow-modal w-full max-w-2xl max-h-[92vh] overflow-y-auto animate-scaleIn'
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top image strip */}
        <div className='relative h-64 md:h-72 overflow-hidden rounded-t-2xl bg-canvas'>
          <img
            src={item.image}
            alt={item.name}
            className='w-full h-full object-cover'
            onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80' }}
          />
          {/* Overlay badges */}
          <div className='absolute top-4 left-4 flex flex-col gap-2'>
            <span className='bg-white/90 backdrop-blur-sm text-ink text-xs font-sans font-medium px-2.5 py-1 rounded-full'>
              {item.category}
            </span>
            <RarityBadge rarity={item.rarity} />
          </div>
          {/* Close */}
          <button
            onClick={onClose}
            className='absolute top-4 right-4 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-ink hover:bg-white transition-colors'
          >
            <X size={16} />
          </button>
          {/* Out of stock overlay */}
          {!item.inStock && (
            <div className='absolute inset-0 bg-ink/40 flex items-center justify-center rounded-t-2xl'>
              <span className='bg-white text-ink text-sm font-sans font-semibold px-4 py-2 rounded-full'>
                Out of Stock
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className='p-6 md:p-8'>
          <div className='flex items-start justify-between gap-4 mb-3'>
            <div>
              <h2 className='font-serif text-2xl font-bold text-ink leading-tight mb-1'>{item.name}</h2>
              <div className='flex items-center gap-3'>
                <Stars rating={item.rating} />
                <span className='text-ink-light text-xs font-sans'>{item.gemstone}</span>
              </div>
            </div>
            <div className='text-right flex-shrink-0'>
              <div className='font-serif text-2xl font-bold text-gem'>{formatPrice(item.price)}</div>
              {item.inStock ? (
                <span className='text-emerald-600 text-xs font-sans'>In Stock</span>
              ) : (
                <span className='text-red-500 text-xs font-sans'>Out of Stock</span>
              )}
            </div>
          </div>

          <p className='text-ink-light text-sm font-sans leading-relaxed mb-6'>{item.description}</p>

          {/* Specs grid */}
          <div className='grid grid-cols-2 gap-3 mb-6'>
            {[
              { icon: Diamond, label: 'Material', value: item.material },
              { icon: MapPin, label: 'Origin', value: item.origin },
              { icon: Globe, label: 'Category', value: item.category },
              { icon: Star, label: 'Rarity', value: item.rarity },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className='bg-canvas rounded-xl p-3 flex items-center gap-3'>
                <div className='w-8 h-8 rounded-lg bg-gem-light flex items-center justify-center flex-shrink-0'>
                  <Icon size={14} className='text-gem' />
                </div>
                <div>
                  <div className='text-ink-light text-[10px] font-sans uppercase tracking-wider'>{label}</div>
                  <div className='text-ink text-sm font-sans font-medium'>{value}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className='flex flex-col sm:flex-row gap-3'>
            <button
              onClick={handleAdd}
              disabled={!item.inStock}
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-5 rounded-xl text-sm font-sans font-medium transition-all duration-200 ${
                justAdded
                  ? 'bg-emerald-500 text-white'
                  : inCart
                  ? 'bg-amber text-white hover:bg-amber/90'
                  : 'bg-gem text-white hover:bg-gem-dark'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              <ShoppingBag size={16} />
              {justAdded ? '✓ Added to Cart!' : inCart ? 'Add One More' : 'Add to Cart'}
            </button>

            <button
              onClick={() => handleToggleWishlist(item)}
              className={`flex items-center justify-center gap-2 py-3 px-5 rounded-xl text-sm font-sans font-medium border transition-all duration-200 ${
                wishlisted
                  ? 'bg-red-50 border-red-200 text-red-500 hover:bg-red-100'
                  : 'bg-canvas border-divider text-ink-light hover:text-ink hover:border-ink'
              }`}
            >
              <Heart size={16} weight={wishlisted ? 'fill' : 'regular'} />
              {wishlisted ? 'Saved' : 'Save'}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.querySelector('#modal') as HTMLElement,
  )
}

// Card
const JewelleryItem = (item: JewelleryProps) => {
  const { deleteItem } = useJewellery()
  const { isWishlisted, handleToggleWishlist } = useWishlist()
  const { isInCart } = useCart()
  const [showDetail, setShowDetail] = useState(false)

  const wishlisted = isWishlisted(item.id)
  const inCart = isInCart(item.id)

  return (
    <>
      <div className='group bg-surface rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col animate-slideUp cursor-pointer'>
        {/* Image */}
        <div
          className='relative overflow-hidden'
          style={{ height: '220px' }}
          onClick={() => setShowDetail(true)}
        >
          <img
            src={item.image}
            alt={item.name}
            className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
            onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80' }}
          />

          {/* Top row — category + wishlist */}
          <div className='absolute top-3 left-3 right-3 flex items-start justify-between'>
            <span className='text-[10px] font-sans font-semibold bg-white/90 backdrop-blur-sm text-ink px-2.5 py-1 rounded-full'>
              {item.category}
            </span>
            <button
              onClick={(e) => { e.stopPropagation(); handleToggleWishlist(item) }}
              className={`w-7 h-7 rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-200 ${
                wishlisted ? 'bg-red-500 text-white' : 'bg-white/90 text-ink-light hover:text-red-500'
              }`}
              aria-label='Toggle wishlist'
            >
              <Heart size={13} weight={wishlisted ? 'fill' : 'regular'} />
            </button>
          </div>

          {/* Bottom — rarity */}
          <div className='absolute bottom-3 left-3'>
            <RarityBadge rarity={item.rarity} />
          </div>

          {/* Out of stock dim */}
          {!item.inStock && (
            <div className='absolute inset-0 bg-white/60 flex items-center justify-center'>
              <span className='bg-ink text-white text-[10px] font-sans font-semibold px-3 py-1.5 rounded-full tracking-wide uppercase'>
                Out of Stock
              </span>
            </div>
          )}

          {/* Hover — view prompt */}
          <div className='absolute inset-0 bg-ink/0 group-hover:bg-ink/20 transition-colors duration-300 flex items-center justify-center'>
            <span className='opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white text-ink text-xs font-sans font-semibold px-4 py-2 rounded-full shadow-card'>
              View Details
            </span>
          </div>

          {/* Cart indicator */}
          {inCart && (
            <div className='absolute top-3 left-1/2 -translate-x-1/2'>
              <span className='bg-amber text-white text-[9px] font-sans font-semibold px-2 py-0.5 rounded-full'>
                In Cart
              </span>
            </div>
          )}
        </div>

        {/* Card body */}
        <div className='flex flex-col flex-1 p-4'>
          <Stars rating={item.rating} />

          <h3
            className='font-serif text-base font-bold text-ink mt-1 mb-1 leading-snug line-clamp-2 hover:text-gem transition-colors cursor-pointer'
            onClick={() => setShowDetail(true)}
          >
            {item.name}
          </h3>

          <p className='text-ink-light text-xs font-sans leading-relaxed line-clamp-2 flex-1'>
            {item.description}
          </p>

          <div className='flex items-center gap-1.5 mt-2 mb-3'>
            <MapPin size={11} className='text-ink-light flex-shrink-0' />
            <span className='text-ink-light text-[11px] font-sans'>{item.origin}</span>
            <span className='text-divider mx-1'>·</span>
            <span className='text-ink-light text-[11px] font-sans'>{item.material}</span>
          </div>

          <div className='flex items-center justify-between pt-3 border-t border-divider'>
            <span className='font-serif text-lg font-bold text-gem'>{formatPrice(item.price)}</span>
            <div className='flex items-center gap-1'>
              <button
                onClick={() => setShowDetail(true)}
                className='p-2 rounded-lg bg-gem text-white hover:bg-gem-dark transition-colors duration-200'
                aria-label='Add to cart'
              >
                <ShoppingBag size={14} />
              </button>
              <button
                onClick={() => deleteItem(item.id)}
                className='p-2 rounded-lg text-ink-light hover:text-red-500 hover:bg-red-50 transition-colors duration-200'
                aria-label='Delete'
              >
                <Trash size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {showDetail && <DetailModal item={item} onClose={() => setShowDetail(false)} />}
    </>
  )
}

export default JewelleryItem
