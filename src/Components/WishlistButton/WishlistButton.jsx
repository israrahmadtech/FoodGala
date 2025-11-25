import { useState, useEffect } from "react";
import toast from "react-hot-toast";

function WishlistButton({ dish }) {
    const email = localStorage.getItem("emailToken");

    // Initialize state based on localStorage
    const [isWishlisted, setIsWishlisted] = useState(false);

    useEffect(() => {
        if (!email) return;
        const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
        const userWishlist = wishlist.find(u => u.email === email);
        const exists = userWishlist?.items?.some(item => item.id === dish.id);
        setIsWishlisted(exists || false);
    }, [email, dish.id]);

    const handleWishlist = () => {
        if (!email) {
            toast.error("Please login first!");
            return;
        }

        let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
        let userWishlist = wishlist.find(u => u.email === email);

        if (!userWishlist) {
            // First-time wishlist for this user
            wishlist.push({ email, items: [dish] });
            setIsWishlisted(true);
            toast.success("Added to wishlist!");
        } else {
            const isInWishlist = userWishlist.items.some(item => item.id === dish.id);

            if (isInWishlist) {
                // Remove from wishlist
                userWishlist.items = userWishlist.items.filter(item => item.id !== dish.id);
                setIsWishlisted(false);
                toast.error("Removed from wishlist!");
            } else {
                // Add to wishlist
                userWishlist.items.push(dish);
                setIsWishlisted(true);
                toast.success("Added to wishlist!");
            }
        }

        localStorage.setItem("wishlist", JSON.stringify(wishlist));
    };

    return (
        <button className="wishlist" onClick={handleWishlist}>
            <i className={`text-xl text-brown fa-heart ${isWishlisted ? "fa-solid" : "fa-regular"}`}></i>
        </button>
    );
}

export default WishlistButton;
