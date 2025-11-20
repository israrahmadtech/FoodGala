import { useEffect, useState } from "react";
import { CreditCard, Truck } from "lucide-react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import CouponCodeForm from "../../Components/CouponCodeForm/CouponCodeForm";
import toast from "react-hot-toast";

export default function Checkout() {
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const navigate = useNavigate()
  const { items, totalPrice, totalQuantity } = useSelector(state => state.cartSystem)

  useEffect(() => {
    if (totalQuantity === 0) navigate('/cart')
  }, [totalQuantity])

  const [paymentMethod, setPaymentMethod] = useState("bank");

  const delivery = 90;
  // let total = totalPrice + delivery;

  const handleOrder = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const fullName = formData.get("fullName");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const address = formData.get("address");

    if (!fullName || !email || !phone || !address) {
      toast.error("Please fill all fields!");
      return;
    }

    // Discount calculation
    let discountValue = 0;
    if (appliedCoupon) {
      const discountNumber = parseInt(appliedCoupon.discount);
      discountValue = (totalPrice * discountNumber) / 100;
    }

    const delivery = 90;
    const finalTotal = totalPrice + delivery - discountValue;

    // Order object
    const newOrder = {
      id: Date.now(),
      customer: {
        fullName,
        email,
        phone,
        address,
      },
      items,
      paymentMethod,
      appliedCoupon,
      deliveryCharge: delivery,
      discount: discountValue,
      total: finalTotal,
      date: new Date().toLocaleString(),
    };

    // Save to LocalStorage
    const prevOrders = JSON.parse(localStorage.getItem("orders")) || [];
    prevOrders.unshift(newOrder);

    localStorage.setItem("orders", JSON.stringify(prevOrders));

    toast.success("Order placed successfully!");

    // navigate to success page
    if(paymentMethod === "bank") navigate('/bank-details')
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row justify-center items-start gap-8 py-16 px-6">
      {/* Checkout Form */}
      <form onSubmit={handleOrder} className="w-full max-w-lg bg-[#ffebdfad] p-8 rounded-3xl shadow-md flex-1">
        <h1 className="text-3xl font-semibold text-brown mb-8 text-center">Checkout</h1>

        {/* Customer Info */}
        <div className="mb-6">
          <label className="block text-brown font-semibold mb-2">Full Name</label>
          <input
            type="text"
            name="fullName"
            placeholder="Enter your name"
            className="w-full p-3 rounded-xl border border-brown/30 text-brown outline-none focus:border-green-500 placeholder:text-gray-500"
          />
        </div>

        <div className="mb-6">
          <label className="block text-brown font-semibold mb-2">Email</label>
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            className="w-full p-3 rounded-xl border border-brown/30 text-brown outline-none focus:border-green-500 placeholder:text-gray-500"
          />
        </div>

        <div className="mb-6">
          <label className="block text-brown font-semibold mb-2">Mobile Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="+92 3XX XXXXXXX"
            className="w-full p-3 rounded-xl border border-brown/30 text-brown outline-none focus:border-green-500 placeholder:text-gray-500"
          />
        </div>

        <div className="mb-6">
          <label className="block text-brown font-semibold mb-2">Address</label>
          <textarea
            name="address"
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

        <CouponCodeForm onApply={(coupon) => setAppliedCoupon(coupon)} />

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

          {appliedCoupon && (
            <div className="flex justify-between mb-2 text-green-600 font-semibold">
              <span>Discount ({appliedCoupon.discount}%):</span>
              <span>- Rs {(totalPrice * appliedCoupon.discount) / 100}</span>
            </div>
          )}

          <div className="flex justify-between mb-2">
            <span>Delivery:</span>
            <span>Rs {delivery}</span>
          </div>

          <div className="flex justify-between font-semibold text-lg">
            <span>Total:</span>
            <span>
              Rs {
                appliedCoupon
                  ? totalPrice + delivery - ((totalPrice * appliedCoupon.discount) / 100)
                  : totalPrice + delivery
              }
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
