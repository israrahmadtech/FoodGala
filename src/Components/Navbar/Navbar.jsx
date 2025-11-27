import { useContext, useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import './Navbar.css'
import { useSelector } from 'react-redux'
import { ShoppingCart } from 'lucide-react'
import { AuthContext } from '../../Context/AuthenticationContext'
import { supabase } from '../../supabase-client'
import toast from 'react-hot-toast'

function Navbar() {
    const { session } = useContext(AuthContext)
    const [showMenu, setShowMenu] = useState(false)
    const [currentUser, setCurrentUser] = useState(null)

    const { items } = useSelector(state => state.cartSystem)

    const links = [
        { path: "/", label: 'Home' },
        { path: "/menu", label: 'Menu' },
        { path: "/about", label: 'About' },
        { path: "/blogs", label: 'Blogs' },
        { path: "/contact", label: 'Contact' },
    ];

    async function getProfileImage() {
        const { data, error } = await supabase.from('profiles').select("*").eq('email', session?.user.email).single()

        if (error) {
            toast.error("Profile image not found")
            return
        }
        setCurrentUser(data)
    }
    useEffect(() => {
        if (session) {
            getProfileImage()
        }
    }, [session])

    return (
        <header id='header' className='w-full sticky top-0 z-10000 py-5 bg-[#bb7244] backdrop-blur-[20px] border border-white/20'>
            <div className="container flex justify-between items-center  ">
                <div className="logo">
                    <Link to='/'><h1 className='text-2xl font-bold'>Food <span className='text-brown'>Gala</span></h1></Link>
                </div>
                <nav className={showMenu ? 'showMenu' : ''}>
                    <ul className='flex gap-10 text-xl items-center'>
                        {
                            links?.map(({ path, label }, index) => (
                                <li key={"list-" + index}>
                                    <NavLink onClick={() => setShowMenu(false)} to={path}>{label}</NavLink>
                                </li>
                            ))
                        }
                    </ul>
                    <button onClick={() => setShowMenu(false)} className='hidden absolute top-5 left-5 text-lg px-1 cursor-pointer rounded-md border-1'>
                        <i className="fa-solid fa-xmark"></i>
                    </button>
                </nav>
                <div className='buttons-container flex gap-5 items-center'>
                    {
                        session ?
                            <NavLink to='/profile'>
                                <button className='flex items-center justify-center w-10 h-10 rounded-full bg-green overflow-hidden border-2 border-white'>
                                    {
                                        currentUser?.profile_img_url ?
                                            <img
                                                src={currentUser?.profile_img_url}
                                                alt='Profile'
                                                className='w-full h-full object-cover'
                                            /> :
                                            <h3 className='text-lg font-bold'>{currentUser?.name[0]}</h3>
                                    }
                                </button>
                            </NavLink> :
                            <NavLink onClick={() => setShowMenu(false)} to='/register'>Login/Register</NavLink>
                    }
                    <NavLink to='/cart'>
                        <button className='flex items-center gap-2 cart-btn cursor-pointer bg-green py-1 px-3 rounded-full text-xl'>
                            <ShoppingCart size={20} />
                            <span className='text-yellow-300 text-lg'>{items?.length}</span>
                        </button>
                    </NavLink>
                    <button onClick={() => setShowMenu(true)} className='menu-btn px-1 cursor-pointer rounded-md border-1 hidden'>
                        <i className="fa-solid fa-bars"></i>
                    </button>
                </div>
                {showMenu && <div className="fixed inset-0 h-screen bg-black/40 z-40" onClick={() => setShowMenu(false)}></div>}
            </div>
        </header>
    )
}

export default Navbar