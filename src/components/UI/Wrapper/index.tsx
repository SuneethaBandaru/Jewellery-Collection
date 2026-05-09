import { type ReactNode } from 'react'

const Wrapper = ({ children }: { children: ReactNode }) => (
  <div className='max-w-7xl mx-auto w-full px-6 md:px-12 py-10'>
    {children}
  </div>
)

export default Wrapper
