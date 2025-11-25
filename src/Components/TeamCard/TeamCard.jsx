function TeamCard({ chef, scrollRight, scrollLeft }) {
    const { imageSrc, name, role, description } = chef
    return (
        <div className="min-w-full snap-start bg-[#ffebdfad] rounded-4xl py-3 shadow-md flex items-center relative">

            {/* IMAGE: mobile pe choti */}
            <img
                src={imageSrc}
                alt={name}
                className="w-20 h-20 sm:w-30 sm:h-30 m-3 object-cover rounded-full"
            />

            {/* TEXT AREA: mobile pe font choti */}
            <div className="p-2 text-brown">
                <h3 className='text-lg sm:text-xl'>{name}</h3>
                <p className='text-brown-300 text-sm sm:text-base'>{role}</p>
                <p className='mt-3 mb-0 md:mb-10 font-medium text-sm sm:text-base'>
                    {description?.slice(0, 86)}...
                </p>
            </div>

            {/* BUTTONS: mobile pe thore chote */}
            <div className="flex justify-end gap-2 sm:gap-3 mb-4 pe-3 absolute right-3 sm:right-5 bottom-0 hidden md:block">
                <button onClick={scrollLeft} className="text-white text-xl sm:text-2xl">
                    <i className="fa-solid fa-arrow-left"></i>
                </button>
                <button onClick={scrollRight} className="text-white text-xl sm:text-2xl">
                    <i className="fa-solid fa-arrow-right"></i>
                </button>
            </div>
        </div>
    )
}

export default TeamCard;
