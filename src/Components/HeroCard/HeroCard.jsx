import { ShoppingCart, Star } from "lucide-react"
import { useDispatch } from "react-redux"
import { addToCart } from "../../RTK/cartSlice"

function HeroCard({dish}) {
    const { name, rating, price, image } = dish
    const dispatch = useDispatch()
    return (
        <div className="bg-beige-200 rounded-4xl shadow-md overflow-hidden flex items-center w-[350px] bg-[#dccdc4]">
            <img src={image} alt={name} className="w-40 object-contain rounded-full" />
            <div className="text-center p-3 ps-0 w-full">
                <div className="flex items-center justify-center text-yellow-500 text-lg">
                    <Star size={18} fill="#ffc400ff" stroke="none" /> <span className="text-brown font-semibold">{rating}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800">{name}</h3>
                <div className="flex justify-between items-center mt-2">
                    <p className="text-green text-lg font-medium">Rs {price}</p>
                    <button className="mt-2 bg-yellow-500 text-brown rounded-full p-2 flex items-center hover:bg-yellow-500 transition duration-300 rounded-br-lg">
                        <ShoppingCart onClick={() => dispatch(addToCart(dish))} className="me-2" size={20} />
                    </button>
                </div>
            </div>
        </div>
    )
}

export default HeroCard