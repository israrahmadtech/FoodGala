import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../Components/Navbar/Navbar'
import './Layout.css'
import Footer from '../Components/Footer/Footer'

function Layout() {
  const location = useLocation()
  const isAdminRoute = location.pathname.startsWith('/admin')
  const isProfileRoute = location.pathname.startsWith('/profile')
  console.log(isAdminRoute, isProfileRoute);
  

  return (
    <div
      className='layout-container w-[100%] mx-auto min-h-screen 
                 bg-white/10 backdrop-blur-lg border border-white/20 shadow-lg'
      style={{ backgroundColor: '#ffad768c' }}
    >
      { !isProfileRoute && !isAdminRoute && <Navbar />}
      <main>
        <Outlet />
      </main>
      { !isProfileRoute && !isAdminRoute && <Footer />}
    </div>
  )
}

export default Layout
