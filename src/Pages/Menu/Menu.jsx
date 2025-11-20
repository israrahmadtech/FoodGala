import MenuCard from '../../Components/MenuCard/MenuCard'
import Button from '../../Components/Button/Button'
import { Link, useLocation } from 'react-router-dom'
import './Menu.css'
import { items } from '../../data'
import { useEffect } from 'react'

function Menu() {
  const location = useLocation();
  useEffect(() => {
    localStorage.setItem('items', JSON.stringify(items))
  }, [items])

  const dishes = JSON.parse(localStorage.getItem('items'))
  
  return (
    <section id='menu' className='container py-15 overflow-x-hidden'>
      <div className='text-center'>
        <div className='flex items-center justify-center pb-1'>
          <div className='w-10 h-[3px] bg-green me-2'></div>
          <span className='text-light text-2xl font-semibold'>Our Menu</span>
        </div>
        <h2 className="font-bold text-white mt-4 leading-tight" style={{ textShadow: '0 0 5px #000' }}>Our Special Dishes</h2>
      </div>
      <div className="flex flex-wrap justify-center gap-x-10 gap-y-30 mb-15 mt-25">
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
        {location.pathname != '/menu' && <Link to="/menu">
          <Button styles={{ bg: 'bg-green', border: '' }}>View All
            <i className="fa-solid fa-arrow-up-right-from-square ms-2 text-[15px] relative top-[-3px]"></i>
          </Button>
        </Link>}
      </div>
    </section>
  )
}

export default Menu