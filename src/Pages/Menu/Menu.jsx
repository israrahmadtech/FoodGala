import MenuCard from '../../Components/MenuCard/MenuCard'
import Button from '../../Components/Button/Button'
import { Link, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { supabase } from '../../supabase-client'
import './Menu.css'

function Menu() {
  const location = useLocation();
  const [dishes, setDishes] = useState([])

  // Fetch dishes from Supabase
  const fetchDishes = async () => {
    const { data, error } = await supabase
      .from('dishes')
      .select('*')
      .order('created_at', { ascending: false })  // newest first

    if (error) {
      console.log('Error fetching dishes:', error)
    } else {
      setDishes(data)
    }
  }

  useEffect(() => {
    fetchDishes()
  }, [])

  // REAL TIME
  useEffect(() => {
    const channel = supabase
      .channel("wishlist-listener")
      .on("postgres_changes", { event: "*", schema: "public", table: "dishes" },
        (payload) => {
          fetchDishes()
        }
      )
      .subscribe()

    return () => supabase.removeChannel(channel)
  }, [])

  return (
    <section id='menu' className='container py-15 overflow-x-hidden'>
      <div className='text-center'>
        <div className='flex items-center justify-center pb-1'>
          <div className='w-10 h-[3px] bg-green me-2'></div>
          <span className='text-light text-2xl font-semibold'>Our Menu</span>
        </div>
        <h2 className="font-bold text-white mt-4 leading-tight" style={{ textShadow: '0 0 5px #000' }}>Our Special Dishes</h2>
      </div>

      <div className="menu-cards-container flex flex-wrap justify-center gap-x-10 gap-y-30 mb-15 mt-25">
        {
          location?.pathname?.includes('menu') ?
            dishes?.map(dish => (
              <MenuCard key={dish?.id} dish={dish} />
            )) : dishes?.slice(0, 4)?.map(dish => (
              <MenuCard key={dish?.id} dish={dish} />
            ))
        }
      </div>

      <div className='text-center'>
        {location.pathname !== '/menu' && (
          <Link to="/menu">
            <Button styles={{ bg: 'bg-green', border: '' }}>
              View All
              <i className="fa-solid fa-arrow-up-right-from-square ms-2 text-[15px] relative top-[-3px]"></i>
            </Button>
          </Link>
        )}
      </div>
    </section>
  )
}

export default Menu
