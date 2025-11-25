import { useState, useEffect } from "react";
import MenuCard from "../../Components/MenuCard/MenuCard";

function Wishlist() {
    const [wishlistItems, setWishlistItems] = useState([]);
    const email = localStorage.getItem("emailToken");

    useEffect(() => {
        if (!email) return;

        // Get wishlist from localStorage
        const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

        // Find wishlist of current user
        const currentUserWishlist = wishlist.find(user => user.email === email);

        // Set items or empty array
        setWishlistItems(currentUserWishlist?.items || []);
    }, [email]);

    return (
        <div className="flex flex-col gap-4">
            <h1 className="text-2xl font-semibold text-brown">Your Wishlist</h1>

            {wishlistItems.length === 0 ? (
                <div className="col-span-full text-gray-500 text-center py-20">
                    Your wishlist items will appear here.
                </div>
            ) : (
                <div className="flex flex-wrap justify-center gap-x-10 gap-y-30 mb-15 mt-25">
                    {wishlistItems.map((dish) => (
                        <MenuCard key={dish.id} dish={dish} />
                    ))}
                </div>
            )}
        </div>
    );
}

export default Wishlist;
