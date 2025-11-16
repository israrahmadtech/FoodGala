import './Cart.css'
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import CartCard from "../../Components/CartCard/CartCard";
import { clearCart } from '../../RTK/cartSlice';

function Cart() {
  const { totalPrice, totalQuantity, items } = useSelector((state) => state.cartSystem)
  const dispatch = useDispatch() 

  return (
    <section id="cart" className="w-full flex flex-col items-center py-16 px-4 md:px-8">
      <h1 className="text-4xl font-bold text-white mb-10 drop-shadow-lg">
        Your Cart
      </h1>

      {/* Cart Items */}
      <div className="w-full max-w-5xl flex flex-col gap-6">
        {items?.map((item) => (
          <CartCard key={item?.id} item={item} />
        ))}
      </div>

      {/* Checkout Section */}
      <div className="w-full max-w-5xl mt-10 p-6 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md shadow-lg text-white flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex flex-col items-start">
          <p className="text-lg font-medium">Total Items: {totalQuantity}</p>
          <p className="text-xl font-bold">Total: Rs {totalPrice.toFixed(2)}</p>
        </div>

        <div className='flex gap-3 flex-wrap justify-center'>
          <button onClick={() => dispatch(clearCart())} className="px-8 py-3 bg-brown rounded-full text-white font-semibold shadow-md transition">
            Clear Cart
          </button>
          <Link to='/checkout'>
            <button className="px-8 py-3 bg-green-600 hover:bg-green-700 rounded-full text-white font-semibold shadow-md transition">
              Proceed to Checkout
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Cart;
