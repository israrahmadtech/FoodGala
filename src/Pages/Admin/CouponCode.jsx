import { useState, useEffect } from "react";
import { Edit3, Trash2, Plus, Tag } from "lucide-react";
import Pagination from "../../Components/Pagination/Pagination";
import toast from "react-hot-toast";
import { supabase } from "../../supabase-client";

function CouponCode() {
    const [coupons, setCoupons] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [editData, setEditData] = useState(null);
    const [loading, setLoading] = useState(true);

    // Load coupons from Supabase
    const fetchCoupons = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from("coupons")
            .select("*")
            .order("code", { ascending: false });

        if (error) {
            toast.error("Failed to fetch coupons");
            console.error(error);
        } else {
            setCoupons(data);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchCoupons();
    }, []);

    // Delete coupon
    const handleRemove = async (code) => {
        const { error } = await supabase.from("coupons").delete().eq("code", code);
        if (error) {
            toast.error("Failed to delete coupon");
            console.error(error);
        } else {
            toast.success("Coupon deleted!");
            setCoupons(coupons.filter((c) => c.code !== code));
        }
    };

    // Open edit modal
    const handleEdit = (coupon) => {
        setEditData(coupon);
        setShowModal(true);
    };

    // Open add modal
    const handleAddCoupon = () => {
        setEditData(null);
        setShowModal(true);
    };

    // Add or edit coupon
    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = e.target;

        const newData = {
            code: form.code.value.trim(),
            discount: parseInt(form.discount.value),
            description: form.description.value.trim(),
        };

        if (!newData.code || isNaN(newData.discount)) {
            toast.error("Please provide valid code and discount");
            return;
        }

        if (editData) {
            // Update existing coupon
            const { error } = await supabase
                .from("coupons")
                .update(newData)
                .eq("code", editData.code);

            if (error) {
                toast.error("Failed to update coupon");
                console.error(error);
            } else {
                toast.success("Coupon updated!");
            }
        } else {
            // Add new coupon
            const { error } = await supabase.from("coupons").insert(newData);
            if (error) {
                toast.error("Failed to add coupon");
                console.error(error);
            } else {
                toast.success("Coupon added!");
            }
        }

        setShowModal(false);
    };

    // REAL TIME
    useEffect(() => {
        const channel = supabase
            .channel("orders-listener")
            .on("postgres_changes", { event: "*", schema: "public", table: "coupons" },
                (payload) => {
                    fetchCoupons()
                }
            )
            .subscribe()

        return () => supabase.removeChannel(channel)
    }, [])

    // Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 6;

    const totalPages = Math.ceil(coupons.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedCoupons = coupons.slice(startIndex, startIndex + itemsPerPage);

    if (loading) {
        return <p className="text-center py-20 text-gray-500">Loading coupons...</p>;
    }

    return (
        <section className="bg-white/40 min-h-[91vh] backdrop-blur-md border border-white/30 shadow-md rounded-2xl p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-brown">Coupon Codes</h2>

                <button
                    onClick={handleAddCoupon}
                    className="bg-green text-white px-4 py-2 rounded-full shadow-md flex items-center gap-2 hover:opacity-90 transition-all"
                >
                    <Plus size={18} /> Add Coupon
                </button>
            </div>

            {coupons.length === 0 ? (
                <p className="text-brown text-center">No coupons available.</p>
            ) : (
                <>
                    {/* Coupon Grid */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8">
                        {paginatedCoupons.map((coupon, index) => (
                            <div
                                key={index + "_" + coupon.code}
                                className="bg-[#ffebdfad] hover:bg-white/70 transition-all rounded-4xl shadow-md p-7 flex flex-col items-center text-center"
                            >
                                <Tag size={34} className="text-brown" />

                                <h3 className="text-brown text-lg font-semibold mt-3">
                                    {coupon.code}
                                </h3>
                                <p className="text-brown/80 text-sm">{coupon.description}</p>

                                <p className="text-brown font-semibold mt-2">
                                    Discount: {coupon.discount}
                                </p>

                                <div className="flex justify-center gap-2 mt-5 w-full">
                                    <button
                                        onClick={() => handleEdit(coupon)}
                                        className="flex items-center justify-center gap-1 bg-green text-white px-4 py-2 rounded-full text-sm hover:opacity-90 transition-all w-[48%]"
                                    >
                                        <Edit3 size={16} /> Edit
                                    </button>

                                    <button
                                        onClick={() => handleRemove(coupon.code)}
                                        className="flex items-center justify-center gap-1 bg-brown text-white px-4 py-2 rounded-full text-sm hover:opacity-90 transition-all w-[48%]"
                                    >
                                        <Trash2 size={16} /> Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Pagination */}
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={(page) => setCurrentPage(page)}
                    />
                </>
            )}

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
                    <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl relative">
                        <h2 className="text-xl font-semibold text-brown mb-4">
                            {editData ? "Edit Coupon" : "Add Coupon"}
                        </h2>

                        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                            <input
                                name="code"
                                type="text"
                                placeholder="Coupon Code"
                                defaultValue={editData?.code || ""}
                                className="p-3 border rounded-lg outline-none focus:border-green-500"
                            />

                            <input
                                name="discount"
                                type="number"
                                placeholder="Discount (e.g. 20)"
                                defaultValue={editData?.discount || ""}
                                className="p-3 border rounded-lg outline-none focus:border-green-500"
                            />

                            <input
                                name="description"
                                type="text"
                                placeholder="Description"
                                defaultValue={editData?.description || ""}
                                className="p-3 border rounded-lg outline-none focus:border-green-500"
                            />

                            <div className="flex justify-end gap-3 mt-4">
                                <button
                                    type="button"
                                    className="px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400"
                                    onClick={() => setShowModal(false)}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="px-4 py-2 rounded-lg bg-green text-white hover:opacity-90"
                                >
                                    {editData ? "Save" : "Add"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </section>
    );
}

export default CouponCode;
