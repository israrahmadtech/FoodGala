import React from 'react'

function TeamCard({ imageSrc, title }) {
    return (
        <div className="bg-beige-200 rounded-4xl py-3 shadow-md overflow-hidden flex items-center bg-[#dccdc4]">
            <img src={imageSrc} alt={title} className="w-30 h-30 m-5 object-cover rounded-full" />
            <div className="p-2 text-brown">
                <h3 className='text-xl'>Jhon Doe</h3>
                <p className='text-brown-300'>Kitchen Porter</p>
                <p className='mt-3 font-medium'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum consequuntur hic blanditiis atque debitis! Id?</p>
                <div className="text-end mt-5 mb-2 pe-3">
                    <button className="me-3 text-brown text-xl transition-colors duration-300">
                        <i className="fa-solid fa-arrow-left"></i>
                    </button>
                    <button className="text-brown text-xl transition-colors duration-300">
                        <i className="fa-solid fa-arrow-right"></i>
                    </button>
                </div>
            </div>
        </div>
    )
}

export default TeamCard