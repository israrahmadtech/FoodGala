import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { clearCart } from "../../RTK/cartSlice";

function OrderSuccess() {
    const { items } = useSelector(state => state.cartSystem);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    return (
        <div className="max-w-3xl mx-auto p-6">

            {/* Header */}
            <h1 className="text-3xl font-semibold text-brown mb-6 text-center">
                Order Placed Successfully 🎉
            </h1>

            {/* Success Box */}
            <div className="bg-[#ffebdfad] p-6 rounded-3xl shadow mb-8 border">
                <p className="text-brown text-lg font-medium">
                    Thank you for your order! 🙌
                </p>

                <p className="text-brown mt-2">
                    You selected <strong>Cash on Delivery</strong>.
                    Our team is preparing your delicious food 🍽️
                    Your order will be delivered shortly.
                </p>

                <p className="text-brown mt-2">
                    If needed, our team may contact you for confirmation.
                </p>
            </div>

            {/* Cart Items */}
            <div className="bg-[#ffebdfad] p-6 rounded-3xl shadow mb-8 border border-brown/20">
                <h2 className="text-xl font-semibold text-brown mb-4">Your Ordered Items</h2>

                {items.length === 0 ? (
                    <p className="text-brown">No items found.</p>
                ) : (
                    <div className="space-y-4">
                        {items.map((item) => (
                            <div
                                key={item.id}
                                className="flex items-center justify-between bg-[#ffebdfad] p-4 rounded-xl"
                            >
                                <div>
                                    <p className="text-brown font-semibold">{item.name}</p>
                                    <p className="text-brown text-sm">Qty: {item.quantity}</p>
                                </div>
                                <p className="text-brown font-semibold">Rs {item.price}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Back Button */}
            <button
                onClick={() => { dispatch(clearCart()); navigate("/") }}
                className="bg-green text-white px-4 py-2 rounded-full text-sm hover:opacity-90 transition-all"
            >
                Back to Home
            </button>

        </div>
    );
}

export default OrderSuccess;
