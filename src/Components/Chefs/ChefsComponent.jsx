import TeamCard from '../TeamCard/TeamCard'
import chefs from '../../assets/chefs.jpg'
import chef1 from '../../assets/chef2.jpg'
import chef2 from '../../assets/chef3.avif'
import chef3 from '../../assets/chef4.jpg'
import './ChefsComponent.css'

function ChefsComponent() {

    const scrollLeft = () => {
        document.getElementById("chefSlider").scrollBy({
            left: -300,
            behavior: "smooth"
        });
    };

    const scrollRight = () => {
        document.getElementById("chefSlider").scrollBy({
            left: 300,
            behavior: "smooth"
        });
    };

    const members = [
        { name: "Israr Afridi", imageSrc: chef1, role: "manager", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus cumque autem rem earum" },
        { name: "Abuzar Afridi", imageSrc: chef2, role: "manager", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus cumque autem rem earum" },
        { name: "Salman Khan", imageSrc: chef3, role: "manager", description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus cumque autem rem earum" },
    ];    

    return (
        <section id='chefs' className='container flex py-15'>
            <div className="content bg-brown-200 p-8 ps-0 w-full">
                
                {/* Heading */}
                <div className='flex items-center pb-1'>
                    <div className='w-10 h-[3px] bg-green me-2'></div>
                    <span className='text-light text-2xl font-semibold'>Our Chefs</span>
                </div>
                <h2 className="font-bold text-white mt-4 mb-10 leading-tight" style={{ textShadow: '0 0 5px #000' }}>
                    They're Waiting for you
                </h2>

                {/* Slider Section */}
                <div
                    className="w-full max-w-[600px] team-cards flex flex-col md:flex-row gap-5 overflow-x-auto snap-x snap-mandatory scrollbar-hide scroll-smooth"
                    id="chefSlider"
                >
                    {members.map((chef, i) => (
                        <TeamCard key={i} chef={chef} scrollLeft={scrollLeft} scrollRight={scrollRight} />
                    ))}
                </div>

            </div>

            <div className='image w-full h-[420px]'>
                <img src={chefs} alt="" className='rounded-4xl w-full h-full object-cover' />
            </div>
        </section>
    )
}

export default ChefsComponent