import { useState, useEffect } from "react";
import { Edit3, Trash2, Plus, Tag } from "lucide-react";
import Pagination from "../../Components/Pagination/Pagination";

function CouponCode() {
    const [coupons, setCoupons] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [editData, setEditData] = useState(null);

    // Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 6;

    // Load coupons once
    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem("coupons")) || [];
        setCoupons(saved);
    }, []);

    // Save only when coupons has real data (not empty array on first render)
    useEffect(() => {
        if (coupons.length > 0) {
            localStorage.setItem("coupons", JSON.stringify(coupons));
        }
    }, [coupons]);

    const handleRemove = (id) => {
        const updated = coupons.filter((c) => c.id !== id);
        setCoupons(updated);
    };

    const handleEdit = (coupon) => {
        setEditData(coupon);
        setShowModal(true);
    };

    const handleAddCoupon = () => {
        setEditData(null);
        setShowModal(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const form = e.target;

        const newData = {
            id: editData ? editData.id : Date.now(),
            code: form.code.value,
            discount: form.discount.value,
            description: form.description.value,
        };

        if (editData) {
            // Edit Mode
            const updated = coupons.map((c) =>
                c.id === editData.id ? newData : c
            );
            setCoupons(updated);
        } else {
            // Add Mode
            setCoupons([...coupons, newData]);
        }

        setShowModal(false);
    };

    // Pagination Logic
    const totalPages = Math.ceil(coupons.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedCoupons = coupons.slice(startIndex, startIndex + itemsPerPage);

    return (
        <section className="bg-white/40 min-h-[70vh] backdrop-blur-md border border-white/30 shadow-md rounded-2xl p-6">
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
                        {paginatedCoupons.map((coupon) => (
                            <div
                                key={coupon.id}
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
                                        onClick={() => handleRemove(coupon.id)}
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

                        {/* Coupon Form */}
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
                                type="text"
                                placeholder="Discount (e.g. 20%)"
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
