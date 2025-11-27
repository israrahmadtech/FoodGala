import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { supabase } from '../../supabase-client';

function CouponCodeForm({ onApply }) {
    const [input, setInput] = useState("");
    const [availableCoupons, setAvailableCoupons] = useState([]);

    // Fetch coupons from Supabase on mount
    useEffect(() => {
        const fetchCoupons = async () => {
            const { data, error } = await supabase
                .from('coupons')
                .select('*');
            if (error) {
                console.error(error);
                toast.error("Failed to fetch coupons");
            } else {
                setAvailableCoupons(data);
            }
        };
        fetchCoupons();
    }, []);

    const handleApply = () => {
        const code = input.trim().toLowerCase();
        if (!code) {
            toast.error("Please insert coupon code!");
            return;
        }

        const coupon = availableCoupons.find(c => c.code.toLowerCase() === code);

        if (!coupon) {
            toast.error("Invalid coupon code!");
            onApply(null);
            return;
        }

        toast.success(`Coupon Applied: ${coupon.discount}% OFF`);
        onApply(coupon); // return coupon to Checkout

    };

    return (<div className="mb-6"> <label className="block text-brown font-semibold mb-2">Coupon Code</label> <div className="flex gap-3">
        <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter coupon code"
            className="w-full p-3 rounded-xl border border-brown/30 text-brown outline-none focus:border-green-500 placeholder:text-gray-500"
        /> <button
            type='button'
            onClick={handleApply}
            className="px-5 py-3 bg-green text-white rounded-xl shadow"
        >
            Apply </button> </div> </div>
    );
}

export default CouponCodeForm;
