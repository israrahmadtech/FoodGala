import { useState } from "react";
import { CreditCard, Truck } from "lucide-react";
import { useSelector } from "react-redux";

export default function Checkout() {
  const [paymentMethod, setPaymentMethod] = useState("bank");
  const {items, totalPrice} = useSelector(state => state.cartSystem)

  const delivery = 90;
  const total = totalPrice + delivery;

  return (
    <div className="min-h-screen flex flex-col lg:flex-row justify-center items-start gap-8 py-16 px-6">
      {/* Checkout Form */}
      <form className="w-full max-w-lg bg-[#ffebdfad] p-8 rounded-3xl shadow-md flex-1">
        <h1 className="text-3xl font-semibold text-brown mb-8 text-center">Checkout</h1>

        {/* Customer Info */}
        <div className="mb-6">
          <label className="block text-brown font-semibold mb-2">Full Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            className="w-full p-3 rounded-xl border border-brown/30 text-brown outline-none focus:border-green-500 placeholder:text-gray-500"
          />
        </div>

        <div className="mb-6">
          <label className="block text-brown font-semibold mb-2">Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            className="w-full p-3 rounded-xl border border-brown/30 text-brown outline-none focus:border-green-500 placeholder:text-gray-500"
          />
        </div>

        <div className="mb-6">
          <label className="block text-brown font-semibold mb-2">Mobile Number</label>
          <input
            type="tel"
            placeholder="+92 3XX XXXXXXX"
            className="w-full p-3 rounded-xl border border-brown/30 text-brown outline-none focus:border-green-500 placeholder:text-gray-500"
          />
        </div>

        <div className="mb-6">
          <label className="block text-brown font-semibold mb-2">Address</label>
          <textarea
            placeholder="Delivery address"
            rows={3}
            className="w-full resize-none p-3 rounded-xl border border-brown/30 text-brown outline-none focus:border-green-500 placeholder:text-gray-500"
          ></textarea>
        </div>

        {/* Payment Method */}
        <div className="mb-6">
          <label className="block text-brown font-semibold mb-3">Payment Method</label>
          <div className="flex gap-3">
            <label className="flex items-center w-full gap-3 cursor-pointer bg-white/40 rounded-xl p-3 hover:bg-white/70 transition">
              <input
                type="radio"
                name="payment"
                value="bank"
                checked={paymentMethod === "bank"}
                onChange={() => setPaymentMethod("bank")}
                className="accent-brown"
              />
              <CreditCard size={20} className="text-brown" />
              <span className="text-brown font-medium">Bank Transfer</span>
            </label>

            <label className="flex w-full items-center gap-3 cursor-pointer bg-white/40 rounded-xl p-3 hover:bg-white/70 transition">
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={paymentMethod === "cod"}
                onChange={() => setPaymentMethod("cod")}
                className="accent-brown"
              />
              <Truck size={20} className="text-brown" />
              <span className="text-brown font-medium">Cash on Delivery</span>
            </label>
          </div>
        </div>

        {/* Confirm Button */}
        <button
          type="submit"
          className="w-full py-3 mt-4 bg-brown text-white font-semibold rounded-full hover:bg-brown/90 transition"
        >
          Confirm Order
        </button>
      </form>

      {/* Order Summary */}
      <div className="w-full max-w-md bg-[#ffebdfad] p-8 rounded-3xl shadow-md flex-1">
        <h2 className="text-2xl font-semibold text-brown mb-6 text-center">Order Summary</h2>

        <div className="flex flex-col gap-5">
          {items.map((item) => (
            <div key={item.id} className="flex items-center justify-between bg-white/40 p-3 rounded-xl">
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 text-brown text-xs h-14 object-contain rounded-full"
                  style={{ filter: "drop-shadow(0px 0px 5px rgba(0,0,0,0.3))" }}
                />
                <div>
                  <h3 className="text-brown font-semibold">{item.name}</h3>
                  <p className="text-brown text-sm">Qty: {item.quantity}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <p className="text-brown font-semibold">Rs {item.price * item.quantity}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Totals */}
        <div className="border-t border-brown/20 mt-6 pt-4 text-brown">
          <div className="flex justify-between mb-2">
            <span>Subtotal:</span>
            <span>Rs {totalPrice}</span>
          </div>
          <div className="flex justify-between mb-2">
            <span>Delivery:</span>
            <span>Rs {delivery}</span>
          </div>
          <div className="flex justify-between font-semibold text-lg">
            <span>Total:</span>
            <span>Rs {total}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
