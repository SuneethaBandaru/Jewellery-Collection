import { useState } from 'react'
import Wrapper from '../../components/UI/Wrapper'
import { useCart } from '../../contexts/CartContext'
import Modal from '../../components/UI/Modal'
import Button from '../../components/UI/Button'
import { ShoppingBag, Trash, ArrowRight } from '@phosphor-icons/react'
import { formatPrice } from '../../utils/priceFormatter'

const Cart = () => {
  const { cart, removeFromCart, clearCart, totalPrice, totalItems } = useCart()
  const [confirmClear, setConfirmClear] = useState(false)

  const shipping = 0
  const tax = Math.round(totalPrice * 0.25)

  return (
    <Wrapper>
      <div className='flex items-center justify-between mb-8'>
        <div>
          <h2 className='font-serif text-3xl font-bold text-ink'>Your Cart</h2>
          <p className='text-ink-light text-sm font-sans mt-1'>
            {totalItems} {totalItems === 1 ? 'item' : 'items'}
          </p>
        </div>
        {cart.length > 0 && (
          <Button buttonText='Clear Cart' variant='danger' onClick={() => setConfirmClear(true)} />
        )}
      </div>

      {cart.length === 0 ? (
        <div className='flex flex-col items-center justify-center py-32 gap-4'>
          <div className='w-20 h-20 rounded-full bg-gem-light flex items-center justify-center'>
            <ShoppingBag size={36} className='text-gem' weight='thin' />
          </div>
          <h3 className='font-serif text-2xl text-ink'>Cart is empty</h3>
          <p className='text-ink-light text-sm font-sans text-center max-w-xs'>
            Click on any piece in the collection to open its details and add it to your cart.
          </p>
        </div>
      ) : (
        <div className='flex flex-col lg:flex-row gap-8 items-start'>

          {/* Items */}
          <div className='flex-1 flex flex-col gap-3'>
            {cart.map((item) => (
              <div
                key={item.id}
                className='bg-surface rounded-2xl shadow-card p-4 flex items-center gap-4 animate-slideUp'
              >
                <div className='w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-canvas'>
                  <img
                    src={item.image}
                    alt={item.name}
                    className='w-full h-full object-cover'
                    onError={(e) => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&q=80' }}
                  />
                </div>

                <div className='flex-1 min-w-0'>
                  <h3 className='font-serif text-base font-bold text-ink leading-tight'>{item.name}</h3>
                  <p className='text-ink-light text-xs font-sans mt-0.5'>{item.category} · {item.origin}</p>
                  <div className='flex items-center gap-3 mt-2'>
                    <span className='font-serif text-base font-bold text-gem'>{formatPrice(item.price)}</span>
                    <span className='text-ink-light text-xs font-sans bg-canvas px-2 py-0.5 rounded-full'>
                      qty: {item.quantity}
                    </span>
                    {item.quantity > 1 && (
                      <span className='text-ink text-sm font-sans font-medium'>
                        = {formatPrice(item.price * item.quantity)}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className='p-2 rounded-xl text-ink-light hover:text-red-500 hover:bg-red-50 transition-all duration-200 flex-shrink-0'
                  aria-label='Remove'
                >
                  <Trash size={16} />
                </button>
              </div>
            ))}
          </div>

          {/* Order summary */}
          <div className='lg:w-80 flex-shrink-0 w-full'>
            <div className='bg-surface rounded-2xl shadow-card p-6 sticky top-24'>
              <h3 className='font-serif text-xl font-bold text-ink mb-5'>Order Summary</h3>

              <div className='flex flex-col gap-3 text-sm font-sans mb-5'>
                <div className='flex justify-between'>
                  <span className='text-ink-light'>Subtotal ({totalItems} items)</span>
                  <span className='text-ink font-medium'>{formatPrice(totalPrice)}</span>
                </div>
                <div className='flex justify-between'>
                  <span className='text-ink-light'>Shipping</span>
                  <span className='text-emerald-600 font-medium'>Free</span>
                </div>
                <div className='flex justify-between'>
                  <span className='text-ink-light'>VAT (25%)</span>
                  <span className='text-ink font-medium'>{formatPrice(tax)}</span>
                </div>
              </div>

              <div className='border-t border-divider pt-4 flex justify-between items-center mb-5'>
                <span className='font-serif text-base font-bold text-ink'>Total</span>
                <span className='font-serif text-2xl font-bold text-gem'>{formatPrice(totalPrice + shipping)}</span>
              </div>

              <button className='w-full bg-gem hover:bg-gem-dark text-white font-sans font-medium text-sm py-3.5 px-5 rounded-xl flex items-center justify-center gap-2 transition-all duration-200'>
                Proceed to Checkout
                <ArrowRight size={16} />
              </button>

              <p className='text-ink-light text-[11px] font-sans text-center mt-3'>
                Secure checkout · All items authenticated
              </p>
            </div>
          </div>
        </div>
      )}

      <Modal open={confirmClear} onClose={() => setConfirmClear(false)} title='Clear Cart?'>
        <p className='text-ink-light text-sm font-sans mb-6'>
          This will remove all {totalItems} items from your cart.
        </p>
        <div className='flex justify-end gap-3'>
          <Button buttonText='Cancel' variant='ghost' onClick={() => setConfirmClear(false)} />
          <Button
            buttonText='Clear Cart'
            variant='danger'
            onClick={() => { clearCart(); setConfirmClear(false) }}
          />
        </div>
      </Modal>
    </Wrapper>
  )
}

export default Cart
