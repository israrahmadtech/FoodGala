import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Mail, Phone } from "lucide-react";
import { clearCart } from "../../RTK/cartSlice";

function BankDetails() {
    const { items } = useSelector(state => state.cartSystem)
    const navigate = useNavigate();

    const dispatch = useDispatch()

    return (
        <div className="max-w-3xl mx-auto p-6">

            {/* Header */}
            <h1 className="text-3xl font-semibold text-brown mb-6 text-center">
                Bank Transfer Instructions
            </h1>

            {/* Instruction Box */}
            <div className="bg-[#ffebdfad] p-6 rounded-3xl shadow mb-8 border">
                <p className="text-brown text-lg font-medium">
                    Thank you for placing your order! 🎉
                </p>
                <p className="text-brown mt-2">
                    Since you selected <strong>Bank Transfer</strong>, please send the
                    payment to any of the accounts below. After payment, kindly send
                    a <strong>screenshot</strong> of the successful transaction to our
                    WhatsApp or Email.
                </p>

                <div className="mt-4 space-y-2">
                    <a
                        href="https://wa.me/923001234567"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brown flex items-center gap-2"
                    >
                        <Phone size={18} />
                        <span className="text-green">
                            <strong className="text-brown">WhatsApp:</strong> +92 300 1234567
                        </span>
                    </a>
                    <a
                        href="mailto:foodgala@gmail.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brown flex items-center gap-2"
                    >
                        <Mail size={18} />
                        <span className="text-green">
                            <strong className="text-brown">Email:</strong> foodgala@gmail.com
                        </span>
                    </a>
                </div>

            </div>

            {/* Bank Accounts */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">

                {/* Meezan Bank */}
                <div className="bg-[#ffebdfad] p-6 rounded-3xl shadow border">
                    <h2 className="text-xl font-semibold text-brown mb-3">Meezan Bank</h2>
                    <p className="text-brown"><strong>Account Title:</strong> Israr Ahmad</p>
                    <p className="text-brown"><strong>Account Number:</strong> 0123456789</p>
                    <p className="text-brown"><strong>IBAN:</strong> PK00MEZN0000000000</p>
                </div>

                {/* Easypaisa */}
                <div className="bg-[#ffebdfad] p-6 rounded-3xl shadow border border-brown/20">
                    <h2 className="text-xl font-semibold text-brown mb-3">Easypaisa</h2>
                    <p className="text-brown"><strong>Account Title:</strong> Israr Ahmad</p>
                    <p className="text-brown"><strong>Wallet Number:</strong> 0300-1234567</p>
                </div>

            </div>

            {/* Cart Products */}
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
                onClick={() => {dispatch(clearCart()); navigate("/")}}
                className="bg-green text-white px-4 py-2 rounded-full text-sm hover:opacity-90 transition-all"
            >
                Back to Home
            </button>

        </div>
    );
}

export default BankDetails;
