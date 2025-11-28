import { useState, useEffect } from "react";
import { supabase } from "../../supabase-client";
import Pagination from "../../Components/Pagination/Pagination";
import toast from "react-hot-toast";
import { Trash2 } from "lucide-react";

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const ordersPerPage = 2;

  // Fetch orders from Supabase
  const fetchOrders = async () => {
    const { data, error } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false }); // newest first
    if (error) {
      console.error(error);
      toast.error("Failed to fetch orders");
    } else {
      setOrders(data);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Pagination Logic
  const indexOfLastOrder = currentPage * ordersPerPage;
  const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
  const currentOrders = orders?.slice(indexOfFirstOrder, indexOfLastOrder);
  const totalPages = Math.ceil(orders?.length / ordersPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  // Delete order
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this order?")) return;

    const { error } = await supabase.from("orders").delete().eq("id", id);
    if (error) {
      console.error(error);
      toast.error("Failed to delete order");
    } else {
      toast.success("Order deleted successfully");
    }
  };

  // REAL TIME
  useEffect(() => {
    const channel = supabase
      .channel("orders-listener")
      .on("postgres_changes", { event: "*", schema: "public", table: "orders" },
        (payload) => {
          fetchOrders()
        }
      )
      .subscribe()

    return () => supabase.removeChannel(channel)
  }, [])

  return (
    <section
      id="admin-orders"
      className="min-h-[91vh] bg-white/40 backdrop-blur-md border border-white/30 shadow-md rounded-2xl p-6"
    > <h2 className="text-xl font-semibold mb-4 text-gray-800">Recent Orders</h2>

      <div className="grid gap-6">
        {currentOrders?.length === 0 ? (
          <p className="text-brown text-center">No orders available.</p>
        ) : (
          currentOrders?.map((order) => {
            const items = order?.items ? JSON.parse(order.items) : [];
            const appliedCoupon = order?.applied_coupon ? JSON.parse(order.applied_coupon) : null;
            const deliveryCharge = order?.delivery_charge || 0;
            const discountAmount = order?.discount || 0;
            const finalTotal = order?.total;

            return (
              <div
                key={order?.id}
                className="p-4 rounded-xl bg-white/60 shadow border border-white/40 backdrop-blur-sm"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">
                      {order?.customer_name}
                    </h3>
                    <p className="text-sm text-gray-600">{order?.customer_email}</p>
                    <p className="text-sm text-gray-600">{order?.customer_phone}</p>
                    <p className="text-sm text-gray-600 mt-1">
                      <span className="font-medium">Date:</span>{" "}
                      {new Date(order?.created_at).toLocaleString()}
                    </p>
                  </div>

                  <div className="mt-2 md:mt-0 text-sm text-gray-700">
                    <p>{order?.customer_address}</p>
                    <p className="font-medium">
                      Payment: {order?.payment_method === "cod" ? "Cash on delivery" : order?.payment_method}
                    </p>

                    {appliedCoupon && (
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Coupon:</span> {appliedCoupon.code} ({appliedCoupon.discount}%)
                      </p>
                    )}

                    {discountAmount > 0 && (
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Discount:</span> Rs.{discountAmount}
                      </p>
                    )}

                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Delivery:</span> Rs.{deliveryCharge}
                    </p>

                    <p className="mt-1 font-semibold text-gray-800">Total: Rs.{finalTotal}</p>

                    <button
                      onClick={() => handleDelete(order.id)}
                      className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-full text-sm hover:opacity-90 transition-all mt-2"
                    >
                      <Trash2 size={16} /> Delete
                    </button>
                  </div>
                </div>

                <div className="mt-3">
                  <h4 className="font-semibold mb-2 text-gray-700">Items:</h4>
                  <div className="space-y-2">
                    {items?.map((item) => (
                      <div
                        key={item?.id}
                        className="flex justify-between bg-white/50 px-3 py-2 rounded-lg border border-white/40"
                      >
                        <span>{item?.name}</span>
                        <span className="text-gray-700">
                          {item?.quantity} × Rs.{item?.price} ={" "}
                          <span className="font-semibold">Rs.{item?.quantity * item?.price}</span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {currentOrders?.length !== 0 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}
    </section>

  );
}

export default AdminOrders;