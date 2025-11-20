import Button from '../Button/Button'
import dish from '../../assets/dish.png'
import mint from '../../assets/mint.png'
import mints3 from '../../assets/mints3.png'
import HeroCard from '../HeroCard/HeroCard'
import './Hero.css'
import { items } from '../../data'
import { useEffect } from 'react'

function Hero() {
    useEffect(() => {
        localStorage.setItem('items', JSON.stringify(items))
    }, [items])

    const dishes = JSON.parse(localStorage.getItem('items')) || []

    return (
        <section id='hero' className='container mx-auto px-4 py-12 bg-brown-200'>
            <div className='flex items-center justify-between h-[45vw]'>
                <div className='content flex-1 relative w-full'>
                    <img src={mint} alt="" className='absolute top-[-20%] left-[-10%] w-[7vw]' style={{ filter: 'drop-shadow(10px 15px 5px rgba(0, 0, 0, 0.73))' }} />
                    <h2 className='text-[4vw] font-bold leading-tight text-white' style={{ textShadow: '0 0 5px #000' }}>
                        Where <span className='text-yellow-300'>Every<br /></span> Meal Feels Like <br /><span className='text-yellow-300'>Home</span>
                    </h2>
                    <p className='text-white mt-4 text-[1.8vw]'>Serving delicious homemade-style meals for your loved ones.</p>
                    <div className='mt-6 flex space-x-4'>
                        <a href="#menu">
                            <Button styles={{ bg: 'bg-green', border: '' }}>
                                View Menu
                            </Button>
                        </a>
                        <a href="#booking">
                            <Button styles={{ bg: '', border: 'border-1 border-white' }}>
                                Reserve a Table
                            </Button>
                        </a>
                    </div>
                </div>
                <div className='image flex-1 flex justify-center w-full'>
                    <div className='relative w-full'>
                        <img src={mints3} alt="" className='absolute top-0 left-0 z-[-1]' />
                        <img
                            src={dish}
                            alt="Falafel Dish"
                            className='w-full rounded-full'
                        />
                    </div>
                </div>
            </div>
            <div className="flex gap-5 flex-wrap justify-center">
                {
                    dishes?.slice(0, 4)?.map(dish => (<HeroCard key={dish?.id} dish={dish} />))
                }
            </div>
        </section>
    )
}

export default Hero