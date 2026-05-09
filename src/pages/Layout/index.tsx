import { Outlet } from 'react-router-dom'
import Header from '../../components/Layout/Header'
import Footer from '../../components/Layout/Footer'
import NavBar from '../../components/Layout/Navigation'

const Layout = () => {
  return (
    <>
      <Header />
      <NavBar />
      <main className='flex-1 bg-canvas'>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default Layout
