import { useState, useEffect, useContext } from "react";
import toast from "react-hot-toast";
import MenuCard from "../../Components/MenuCard/MenuCard";
import { supabase } from "../../supabase-client";
import { AuthContext } from "../../Context/AuthenticationContext";

function Wishlist() {
    const { session, loading } = useContext(AuthContext);
    const userEmail = session?.user?.email;

    const [wishlistItems, setWishlistItems] = useState([]);
    const [fetching, setFetching] = useState(true);

    // Fetch wishlist from Supabase
    const fetchWishlist = async () => {
        try {
            if (!userEmail) throw new Error("User email not available");

            setFetching(true);

            const { data, error } = await supabase
                .from("wishlist")
                .select("*")
                .eq("email", userEmail)
                .order("created_at", { ascending: false });

            if (error) throw error;

            setWishlistItems(data || []);
        } catch (err) {
            toast.error(err.message || "Failed to fetch wishlist");
            console.error(err);
        } finally {
            setFetching(false);
        }
    };

    useEffect(() => {
        if (!userEmail) return;
        fetchWishlist();
    }, [userEmail]);


    // REAL TIME
    useEffect(() => {
        const channel = supabase
            .channel("wishlist-listener")
            .on("postgres_changes", { event: "*", schema: "public", table: "wishlist" },
                (payload) => {
                    fetchWishlist()
                }
            )
            .subscribe()

        return () => supabase.removeChannel(channel)
    }, [])

    if (loading || fetching) {
        return (
            <div className="text-center py-20 text-gray-500">
                Loading your wishlist...
            </div>
        );
    }

    return (
        <div id="wishlist" className="flex flex-col gap-4">
            <h1 className="text-2xl font-semibold text-brown">Your Wishlist</h1>

            {wishlistItems.length === 0 ? (
                <div className="col-span-full text-gray-500 text-center py-20">
                    Your wishlist items will appear here.
                </div>
            ) : (
                <div className="menu-cards-container flex flex-wrap justify-center gap-x-10 gap-y-30 mb-15 mt-25">
                    {wishlistItems.map((dish) => (
                        <MenuCard key={dish.id} dish={dish} />
                    ))}
                </div>
            )}
        </div>
    );
}

export default Wishlist;
