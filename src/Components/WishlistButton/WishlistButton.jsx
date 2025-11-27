import { useState, useEffect, useContext } from "react";
import toast from "react-hot-toast";
import { AuthContext } from "../../Context/AuthenticationContext";
import { supabase } from "../../supabase-client";

function WishlistButton({ dish }) {
    const { session } = useContext(AuthContext);
    const userEmail = session?.user?.email;

    const [isWishlisted, setIsWishlisted] = useState(false);

    // Check if the dish is already in the wishlist
    useEffect(() => {
        if (!session || !userEmail) return;

        const checkWishlist = async () => {
            const { data, error } = await supabase
                .from("wishlist")
                .select("*")
                .eq("email", userEmail)
                .eq("id", dish.id)
                .maybeSingle();

            if (!error && data) {
                setIsWishlisted(true);
            } else {
                setIsWishlisted(false);
            }
        };

            checkWishlist();
    }, [userEmail, dish.id, session]);

    // Add/Remove wishlist item
    const handleWishlist = async () => {
        if (!userEmail) {
            toast.error("Please login first!");
            return;
        }

        if (isWishlisted) {
            // Remove from wishlist
            const { error } = await supabase
                .from("wishlist")
                .delete()
                .eq("email", userEmail)
                .eq("id", dish.id);

            if (error) {
                toast.error("Failed to remove from wishlist");
            } else {
                toast.success("Removed from wishlist!");
                setIsWishlisted(false);
            }
        } else {
            // Add to wishlist
            const { error } = await supabase
                .from("wishlist")
                .insert({
                    id: dish.id,
                    email: userEmail,
                    name: dish.name,
                    price: dish.price,
                    image: dish.image,
                    rating: dish.rating
                });

            if (error) {
                toast.error("Failed to add to wishlist");
            } else {
                toast.success("Added to wishlist!");
                setIsWishlisted(true);
            }
        }
    };

    return (
        <button className="wishlist" onClick={handleWishlist}>
            <i
                className={`text-xl text-brown fa-heart ${isWishlisted ? "fa-solid" : "fa-regular"
                    }`}
            ></i>
        </button>
    );
}

export default WishlistButton;
