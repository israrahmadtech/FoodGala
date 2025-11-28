import { useEffect, useState, useContext } from "react";
import { CreditCard, Truck } from "lucide-react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import CouponCodeForm from "../../Components/CouponCodeForm/CouponCodeForm";
import toast from "react-hot-toast";
import { supabase } from "../../supabase-client";
import { AuthContext } from "../../Context/AuthenticationContext";

export default function Checkout() {
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const navigate = useNavigate();
  const { items, totalPrice, totalQuantity } = useSelector(state => state.cartSystem);
  const { session } = useContext(AuthContext);
  const userEmail = session?.user?.email;

  useEffect(() => {
    if (totalQuantity === 0) navigate('/cart');
  }, [totalQuantity]);

  const [paymentMethod, setPaymentMethod] = useState("bank");
  const delivery = 90;

  const handleOrder = async (e) => {
    e.preventDefault();

    try {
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

      const finalTotal = totalPrice + delivery - discountValue;

      // Prepare order for Supabase
      const newOrder = {
        customer_name: fullName,
        customer_email: email,
        customer_phone: phone,
        customer_address: address,
        items: JSON.stringify(items),
        payment_method: paymentMethod,
        applied_coupon: appliedCoupon ? JSON.stringify(appliedCoupon) : null,
        delivery_charge: delivery,
        discount: discountValue,
        total: finalTotal
      };

      // Insert into Supabase
      const { data, error } = await supabase
        .from("orders")
        .insert([newOrder]);

      if (error) throw error;

      toast.success("Order placed successfully!");

      // Redirect based on payment method
      if (paymentMethod === "bank") navigate('/bank-details');
      else navigate('/order-success');

    } catch (err) {
      toast.error(err?.message || "Order placement failed");
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row justify-center items-start gap-6 lg:gap-8 py-10 px-4 sm:px-6 w-full overflow-x-hidden">

      {/* Checkout Form */}
      <form
        onSubmit={handleOrder}
        className="w-full max-w-md sm:max-w-lg bg-[#ffebdfad] p-5 sm:p-8 rounded-3xl shadow-md flex-1"
      >
        <h1 className="text-2xl sm:text-3xl font-semibold text-brown mb-6 sm:mb-8 text-center">
          Checkout
        </h1>

        {/* Customer Info */}
        <div className="mb-5">
          <label className="block text-brown font-semibold mb-2">Full Name</label>
          <input
            type="text"
            name="fullName"
            placeholder="Enter your name"
            defaultValue={session?.user?.user_metadata?.fullName || ""}
            className="w-full p-3 rounded-xl border border-brown/30 text-brown outline-none focus:border-green-500 placeholder:text-gray-500 text-sm sm:text-base"
          />
        </div>

        <div className="mb-5">
          <label className="block text-brown font-semibold mb-2">Email</label>
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            defaultValue={userEmail || ""}
            className="w-full p-3 rounded-xl border border-brown/30 text-brown outline-none focus:border-green-500 placeholder:text-gray-500 text-sm sm:text-base"
          />
        </div>

        <div className="mb-5">
          <label className="block text-brown font-semibold mb-2">Mobile Number</label>
          <input
            type="tel"
            name="phone"
            placeholder="+92 3XX XXXXXXX"
            className="w-full p-3 rounded-xl border border-brown/30 text-brown outline-none focus:border-green-500 placeholder:text-gray-500 text-sm sm:text-base"
          />
        </div>

        <div className="mb-5">
          <label className="block text-brown font-semibold mb-2">Address</label>
          <textarea
            name="address"
            placeholder="Delivery address"
            rows={3}
            className="w-full resize-none p-3 rounded-xl border border-brown/30 text-brown outline-none focus:border-green-500 placeholder:text-gray-500 text-sm sm:text-base"
          ></textarea>
        </div>

        {/* Payment Method */}
        <div className="mb-5">
          <label className="block text-brown font-semibold mb-3">Payment Method</label>
          <div className="flex flex-col sm:flex-row gap-3">
            <label className="flex items-center w-full gap-3 cursor-pointer bg-white/40 rounded-xl p-3 hover:bg-white/70 transition">
              <input
                type="radio"
                name="payment"
                value="bank"
                checked={paymentMethod === "bank"}
                onChange={() => setPaymentMethod("bank")}
                className="accent-brown"
              />
              <CreditCard size={18} className="text-brown" />
              <span className="text-brown font-medium text-sm sm:text-base">Bank Transfer</span>
            </label>

            <label className="flex items-center w-full gap-3 cursor-pointer bg-white/40 rounded-xl p-3 hover:bg-white/70 transition">
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={paymentMethod === "cod"}
                onChange={() => setPaymentMethod("cod")}
                className="accent-brown"
              />
              <Truck size={18} className="text-brown" />
              <span className="text-brown font-medium text-sm sm:text-base">Cash on Delivery</span>
            </label>
          </div>
        </div>

        <CouponCodeForm onApply={(coupon) => setAppliedCoupon(coupon)} />

        <button
          type="submit"
          className="w-full py-3 mt-4 bg-brown text-white font-semibold rounded-full hover:bg-brown/90 transition text-sm sm:text-base"
        >
          Confirm Order
        </button>
      </form>

      {/* Order Summary */}
      <div className="w-full max-w-sm sm:max-w-md bg-[#ffebdfad] p-6 sm:p-8 rounded-3xl shadow-md flex-1">
        <h2 className="text-xl sm:text-2xl font-semibold text-brown mb-6 text-center">
          Order Summary
        </h2>

        <div className="flex flex-col gap-4 sm:gap-5">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between bg-white/40 p-3 rounded-xl"
            >
              <div className="flex items-center gap-3 sm:gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-10 h-10 sm:w-14 sm:h-14 object-contain rounded-full"
                  style={{ filter: 'drop-shadow(0px 0px 5px rgba(0,0,0,0.3))' }}
                />
                <div>
                  <h3 className="text-brown font-semibold text-sm sm:text-base">
                    {item.name}
                  </h3>
                  <p className="text-brown text-xs sm:text-sm">Qty: {item.quantity}</p>
                </div>
              </div>

              <p className="text-brown font-semibold text-sm sm:text-base">
                Rs {item.price * item.quantity}
              </p>
            </div>
          ))}
        </div>

        {/* Summary Totals */}
        <div className="border-t border-brown/20 mt-5 pt-4 text-brown text-sm sm:text-base">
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

          <div className="flex justify-between font-semibold text-lg sm:text-xl">
            <span>Total:</span>
            <span>
              Rs{' '}
              {appliedCoupon
                ? totalPrice + delivery - (totalPrice * appliedCoupon.discount) / 100
                : totalPrice + delivery}
            </span>
          </div>
        </div>
      </div>
    </div>

  );
}
