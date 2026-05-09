import { type ReactNode } from 'react'

const Container = ({ children }: { children: ReactNode }) => (
  <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
    {children}
  </div>
)

export default Container
