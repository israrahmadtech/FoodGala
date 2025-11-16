import aboutImg from '../../assets/about.jpg'
import './AboutSection.css'
function AboutSection() {
    return (
        <section id='about' className='container flex py-15 items-center'>
            <div className='image w-full'>
                <img src={aboutImg} alt="" className='rounded-4xl w-full object-cover' />
            </div>
            <div className="content bg-brown-200 p-8 w-full">
                <div className='flex items-center pb-1'>
                    <div className='w-10 h-[3px] bg-green me-2'></div>
                    <span className='text-light text-2xl font-semibold'>About Us</span>
                </div>
                <h2 className="font-bold text-white mt-4 leading-tight" style={{ textShadow: '0 0 5px #000' }}>
                    We invite you to <br /> visit our restaurant
                </h2>
                <p className="text-white mt-6 max-w-2xl leading-relaxed">
                    Welcome to Our Restaurant, where every dish tells a story and every moment is crafted with care. We are passionate about creating memorable dining experiences through exceptional food, warm hospitality, and a cozy ambience that makes you feel right at home.
                </p>
            </div>
        </section>
    )
}

export default AboutSection