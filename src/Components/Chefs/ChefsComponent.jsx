import aboutImg from '../../assets/about.jpg'
import TeamCard from '../TeamCard/TeamCard'
import chefs from '../../assets/chefs.jpg'
import chef1 from '../../assets/chef2.jpg'
import './ChefsComponent.css'

function ChefsComponent() {
    return (
        <section id='chefs' className='container flex py-15'>
            <div className="content bg-brown-200 p-8 ps-0 w-full">
                <div className='flex items-center pb-1'>
                    <div className='w-10 h-[3px] bg-green me-2'></div>
                    <span className='text-light text-2xl font-semibold'>Our Chefs</span>
                </div>
                <h2 className="font-bold text-white mt-4 mb-10 leading-tight" style={{ textShadow: '0 0 5px #000' }}>
                    They're Waiting for you
                </h2>
                <TeamCard imageSrc={chef1} title={'Potato Salad'} price={20} rating={4.5}/>
            </div>
            <div className='image w-full h-[420px]'>
                <img src={chefs} alt="" className='rounded-4xl w-full h-full object-cover' />
            </div>
        </section>
    )
}

export default ChefsComponent