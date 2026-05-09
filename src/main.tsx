import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { JewelleryProvider } from './contexts/JewelleryContext.tsx'
import { WishlistProvider } from './contexts/WishlistContext.tsx'
import { CartProvider } from './contexts/CartContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CartProvider>
      <WishlistProvider>
        <JewelleryProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </JewelleryProvider>
      </WishlistProvider>
    </CartProvider>
  </StrictMode>,
)
