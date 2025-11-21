import { useDispatch, useSelector } from 'react-redux';
import './MenuCard.css'
import { ShoppingCart, Star } from "lucide-react";
import { addToCart } from '../../RTK/cartSlice';

function MenuCard({ dish }) {
    const dispatch = useDispatch()
    return (
        <div className="menu-card bg-beige-200 rounded-4xl shadow-md p-7 flex flex-col w-[350px] bg-[#ffebdfad]">
            <div className="image w-full relative scale-110 top-[-20%] overflow-x">
                <img src={dish?.image} alt={dish?.name} className="w-full object-contain rounded-full relative scale-130"
                    style={{ filter: 'drop-shadow(0px 0px 5px rgba(0, 0, 0, 0.82))' }} />
            </div>
            <div className="content mt-[-30px]">
                <div className='flex justify-between gap-3'>
                    <h3 className='text-brown text-xl font-semibold'>{dish?.name}</h3>
                    <button className='wishlist'>
                        <i className="fa-regular fa-heart text-brown"></i>
                    </button>
                </div>
                <p className='text-brown text-xl font-semibold my-2'>Rs {dish?.price}</p>
                <div className='flex justify-between gap-3'>
                    <button onClick={() => dispatch(addToCart(dish))} className={`add-to-cart flex items-center gap-2 rounded-full py-2 px-6 text-[1vw] cursor-pointer bg-light text-brown`}>
                        Add To Cart <ShoppingCart size={18} />
                    </button>
                    <div className="flex items-center justify-center text-yellow-500 text-lg">
                        <Star size={18} fill="#ffc400ff" stroke="none" /> <span className="text-brown font-semibold">{dish?.rating}</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MenuCard