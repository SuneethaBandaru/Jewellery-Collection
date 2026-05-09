import { NavLink } from 'react-router-dom'
import { Heart, ShoppingBag, Diamond } from '@phosphor-icons/react'
import { useWishlist } from '../../../contexts/WishlistContext'
import { useCart } from '../../../contexts/CartContext'

const NavBar = () => {
  const { wishlist } = useWishlist()
  const { totalItems } = useCart()

  return (
    <nav className='sticky top-0 z-50 bg-surface border-b border-divider shadow-nav'>
      <div className='max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-14'>

        {/* Logo */}
        <div className='flex items-center gap-2'>
          <Diamond size={18} className='text-gem' weight='fill' />
          <span className='font-serif font-bold text-ink text-lg tracking-tight'>
            Sun<span className='text-gem italic'>Jewellery</span>
          </span>
        </div>

        {/* Right nav */}
        <div className='flex items-center gap-1'>
          <NavLink
            to='/'
            className={({ isActive }) =>
              `px-4 py-1.5 text-sm font-sans font-medium rounded-full transition-all duration-200 ${
                isActive
                  ? 'bg-gem text-white'
                  : 'text-ink-light hover:text-ink hover:bg-canvas'
              }`
            }
          >
            Collection
          </NavLink>

          <NavLink
            to='/wishlist'
            className={({ isActive }) =>
              `relative flex items-center gap-1.5 px-4 py-1.5 text-sm font-sans font-medium rounded-full transition-all duration-200 ${
                isActive
                  ? 'bg-gem text-white'
                  : 'text-ink-light hover:text-ink hover:bg-canvas'
              }`
            }
          >
            <Heart size={15} weight={wishlist.length > 0 ? 'fill' : 'regular'} />
            <span className='hidden sm:inline'>Wishlist</span>
            {wishlist.length > 0 && (
              <span className='absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[9px] font-mono flex items-center justify-center animate-badgePop'>
                {wishlist.length}
              </span>
            )}
          </NavLink>

          <NavLink
            to='/cart'
            className={({ isActive }) =>
              `relative flex items-center gap-1.5 px-4 py-1.5 text-sm font-sans font-medium rounded-full transition-all duration-200 ${
                isActive
                  ? 'bg-gem text-white'
                  : 'text-ink-light hover:text-ink hover:bg-canvas'
              }`
            }
          >
            <ShoppingBag size={15} weight={totalItems > 0 ? 'fill' : 'regular'} />
            <span className='hidden sm:inline'>Cart</span>
            {totalItems > 0 && (
              <span className='absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber text-white text-[9px] font-mono flex items-center justify-center animate-badgePop'>
                {totalItems}
              </span>
            )}
          </NavLink>
        </div>
      </div>
    </nav>
  )
}

export default NavBar
