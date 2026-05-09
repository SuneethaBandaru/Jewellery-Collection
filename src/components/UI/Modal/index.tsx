import { useEffect, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { X } from '@phosphor-icons/react'

interface ModalPropsObj {
  children: ReactNode
  open: boolean
  onClose?: () => void
  title?: string
  maxWidth?: string
}

const Modal = ({ children, open, onClose, title, maxWidth = 'max-w-lg' }: ModalPropsObj) => {
  const dialog = useRef<HTMLDialogElement | null>(null)

  useEffect(() => {
    const modal = dialog.current
    if (!modal) return
    if (open) modal.showModal()
    else modal.close()
  }, [open])

  return createPortal(
    <dialog
      className={`rounded-2xl shadow-modal ${maxWidth} w-[94%] m-auto animate-scaleIn`}
      ref={dialog}
      onClose={onClose}
    >
      <div className='p-6 md:p-8'>
        {(title || onClose) && (
          <div className='flex items-center justify-between mb-6'>
            {title && <h3 className='font-serif text-xl font-bold text-ink'>{title}</h3>}
            {onClose && (
              <button
                onClick={onClose}
                className='ml-auto p-1.5 rounded-lg text-ink-light hover:text-ink hover:bg-canvas transition-colors'
                aria-label='Close'
              >
                <X size={18} />
              </button>
            )}
          </div>
        )}
        {children}
      </div>
    </dialog>,
    document.querySelector('#modal') as HTMLElement,
  )
}

export default Modal
