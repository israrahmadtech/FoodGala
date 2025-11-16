import { useDispatch } from "react-redux"
import { decreaseQty, increaseQty, removeFromCart } from "../../RTK/cartSlice"
import { Plus, Minus, Trash2 } from "lucide-react";

function CartCard({item}) {
    const dispatch = useDispatch()
    return <div
        className="w-full flex items-center bg-white/10 border border-white/20 rounded-2xl shadow-lg backdrop-blur-md hover:scale-[1.01] transition-transform duration-200"
    >
        {/* Image */}
        <div className="image w-25 h-25 flex-shrink-0 rounded-xl overflow-hidden">
            <img
                src={item?.image}
                alt={item?.name}
                className="w-full h-full object-cover"
            />
        </div>

        <div className="content flex-wrap p-4 flex-1 gap-5 flex justify-between items-center">
            {/* Details */}
            <div className="flex flex-col flex-grow text-white">
                <h2 className="text-lg font-semibold">{item?.name}</h2>
                <p className="text-sm opacity-80">Price: Rs {item?.price}</p>
            </div>

            {/* Quantity Controls */}
            <div className="flex items-center gap-3 text-white">
                <button onClick={() => dispatch(decreaseQty(item?.id))} className="p-2 bg-white/10 border border-white/20 rounded-md hover:bg-white/20 transition">
                    <Minus size={14} />
                </button>
                <span className="px-2 text-lg">{item?.quantity}</span>
                <button onClick={() => dispatch(increaseQty(item?.id))} className="p-2 bg-white/10 border border-white/20 rounded-md hover:bg-white/20 transition">
                    <Plus size={14} />
                </button>
            </div>

            {/* Total Price */}
            <div className="text-white font-semibold">
                Rs {item?.totalPrice}
            </div>

            {/* Remove */}
            <button onClick={() => dispatch(removeFromCart(item?.id))} className="text-red-400 hover:text-red-500 transition ml-auto">
                <Trash2 size={18} />
            </button>
        </div>
    </div>
}

export default CartCard