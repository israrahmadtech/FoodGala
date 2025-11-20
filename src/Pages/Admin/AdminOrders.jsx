import { useState } from "react";
import Pagination from "../../Components/Pagination/Pagination";

function AdminOrders() {
  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  const [currentPage, setCurrentPage] = useState(1);
  const ordersPerPage = 2;

  // Pagination Logic
  const indexOfLastOrder = currentPage * ordersPerPage;
  const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
  const currentOrders = orders?.slice(indexOfFirstOrder, indexOfLastOrder);

  const totalPages = Math.ceil(orders?.length / ordersPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  return (
    <section
      id="admin-orders"
      className="bg-white/40 backdrop-blur-md border border-white/30 shadow-md rounded-2xl p-6"
    >
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Recent Orders</h2>

      <div className="grid gap-6">
        {currentOrders?.length === 0 ? <p className="text-brown text-center">No users available.</p> :
          currentOrders?.map((order) => {
            // Recalculate totals
            const deliveryCharge = order?.deliveryCharge || 0;

            const discountAmount = order?.discount || 0;

            const finalTotal = order?.total + deliveryCharge - discountAmount;

            return (
              <div
                key={order?.date}
                className="p-4 rounded-xl bg-white/60 shadow border border-white/40 backdrop-blur-sm"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">
                      {order?.customer?.fullName}
                    </h3>

                    <p className="text-sm text-gray-600">
                      {order?.customer?.email}
                    </p>
                    <p className="text-sm text-gray-600">
                      {order?.customer?.phone}
                    </p>

                    {/* Date */}
                    <p className="text-sm text-gray-600 mt-1">
                      <span className="font-medium">Date:</span> {order?.date}
                    </p>
                  </div>

                  <div className="mt-2 md:mt-0 text-sm text-gray-700">
                    <p>{order?.customer?.address}</p>

                    <p className="font-medium">
                      Payment:{" "}
                      {order?.paymentMethod === "cod"
                        ? "Cash on delivery"
                        : order?.paymentMethod}
                    </p>

                    {/* Coupon Code */}
                    {order?.appliedCoupon && (
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Coupon:</span>{" "}
                        {order?.appliedCoupon?.code} (
                        {order?.appliedCoupon?.discount}%)
                      </p>
                    )}

                    {/* Discount */}
                    {discountAmount > 0 && (
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Discount:</span> Rs.
                        {discountAmount}
                      </p>
                    )}

                    {/* Delivery Charge */}
                    <p className="text-sm text-gray-600">
                      <span className="font-medium">Delivery:</span> Rs.
                      {deliveryCharge}
                    </p>

                    {/* Final Total */}
                    <p className="mt-1 font-semibold text-gray-800">
                      Total: Rs.{finalTotal}
                    </p>
                  </div>
                </div>

                {/* Items */}
                <div className="mt-3">
                  <h4 className="font-semibold mb-2 text-gray-700">Items:</h4>
                  <div className="space-y-2">
                    {order?.items?.map((item) => (
                      <div
                        key={item?.id}
                        className="flex justify-between bg-white/50 px-3 py-2 rounded-lg border border-white/40"
                      >
                        <span>{item?.name}</span>
                        <span className="text-gray-700">
                          {item?.quantity} × Rs.{item?.price} ={" "}
                          <span className="font-semibold">
                            Rs.{item?.quantity * item?.price}
                          </span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
      </div>

      {/* Pagination */}
      {
      currentOrders?.length === 0 || <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
      }
    </section>
  );
}

export default AdminOrders;
