import { Route, Routes } from 'react-router-dom'
import Layout from './Layout/Layout'
import Home from './Pages/Home/Home'
import './App.css'
import Menu from './Pages/Menu/Menu'
import About from './Pages/About/About'
import Blogs from './Pages/Blogs/Blogs'
import Contact from './Pages/Contact/Contact'
import Cart from './Pages/Cart/Cart'
import Checkout from './Pages/Checkout/Checkout'
import AdminPannel from './Pages/Admin/AdminPannel'
import Dashboard from './Pages/Admin/Dashboard'
import AdminBooking from './Pages/Admin/AdminBooking'
import AdminItems from './Pages/Admin/AdminItems'
import AdminUsers from './Pages/Admin/AdminUsers'
import AdminContacts from './Pages/Admin/AdminContacts'
import AdminBlogs from './Pages/Admin/AdminBlogs'
import AdminNewsletter from './Pages/Admin/AdminNewsletter'
import AdminLogin from './Pages/Admin/AdminLogin'
import Register from './Pages/Register/Register'
import Login from './Pages/Login/Login'
import NotFound from './Pages/NotFound/NotFound'
import RedirectIfAuthenticated from './RedirectIfAuthenticated/RedirectIfAuthenticated'
import { Toaster } from 'react-hot-toast'
import Profile from './Pages/Profile/Profile'
import ProfileInfo from './Pages/Profile/ProfileInfo'
import Wishlist from './Pages/Profile/Wishlist'
import Settings from './Pages/Profile/Settings'
import CouponCode from './Pages/Admin/CouponCode'
import BankDetails from './Pages/BankDetails/BankDetails'
import OrderSuccess from './Pages/OrderSuccess/OrderSuccess'
import { items } from './data'
import { blogs } from './blogs'
import ProtectProfile from './Pages/Profile/ProtectProfile'

function App() {
  localStorage.setItem('items', JSON.stringify(items))
  localStorage.setItem('blogs', JSON.stringify(blogs))
  
  return (
    <>
      <Toaster position="top-right" reverseOrder={false} containerStyle={{ zIndex: 10000000 }} />
      <Routes>
        <Route element={<Layout />}>
          <Route path='/' element={<Home />} />
          <Route path='/menu' element={<Menu />} />
          <Route path='/about' element={<About />} />
          <Route path='/blogs' element={<Blogs />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/checkout' element={<Checkout />} />
          <Route path='bank-details' element={<BankDetails />} />
          <Route path='order-success' element={<OrderSuccess />} />
          <Route path='/admin' element={<AdminPannel />}>
            <Route index element={<AdminLogin />} />
            <Route path='dashboard' element={<Dashboard />} />
            <Route path='booking' element={<AdminBooking />} />
            <Route path='items' element={<AdminItems />} />
            <Route path='users' element={<AdminUsers />} />
            <Route path='contacts' element={<AdminContacts />} />
            <Route path='blogs' element={<AdminBlogs />} />
            <Route path='newsletter' element={<AdminNewsletter />} />
            <Route path='coupons' element={<CouponCode />} />
          </Route>
          <Route element={<ProtectProfile />}>
            <Route path='/profile' element={<Profile />}>
              <Route index element={<ProfileInfo />} />
              <Route path='wishlist' element={<Wishlist />} />
              <Route path='settings' element={<Settings />} />
            </Route>
          </Route>
        </Route>
        <Route element={<RedirectIfAuthenticated />}>
          <Route path='/register' element={<Register />} />
          <Route path='/login' element={<Login />} />
        </Route>
        <Route path='*' element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App