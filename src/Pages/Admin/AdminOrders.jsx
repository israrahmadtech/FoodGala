import { useState } from "react";
import Pagination from "../../Components/Pagination/Pagination";

function AdminOrders() {
  const orders = [
    {
      id: 1,
      name: "Ahmad Khan",
      email: "ahmad@example.com",
      mobile: "+92 312 4567890",
      address: "Peshawar, Pakistan",
      payment: "Cash on Delivery",
      items: [
        { name: "Chicken Burger", price: 450, qty: 2 },
        { name: "Zinger Wrap", price: 350, qty: 1 },
      ],
    },
    {
      id: 2,
      name: "Bilal Afridi",
      email: "bilal@example.com",
      mobile: "+92 333 9876543",
      address: "Islamabad, Pakistan",
      payment: "Bank Transfer",
      items: [
        { name: "Beef Burger", price: 500, qty: 1 },
        { name: "Cold Drink", price: 120, qty: 3 },
      ],
    },
    {
      id: 3,
      name: "Ali Rehman",
      email: "ali@example.com",
      mobile: "+92 310 5566778",
      address: "Karachi, Pakistan",
      payment: "Cash on Delivery",
      items: [
        { name: "Pizza Margherita", price: 900, qty: 1 },
        { name: "French Fries", price: 250, qty: 2 },
      ],
    },
    {
      id: 4,
      name: "Hassan Khan",
      email: "hassan@example.com",
      mobile: "+92 315 9988776",
      address: "Lahore, Pakistan",
      payment: "Bank Transfer",
      items: [
        { name: "Grilled Sandwich", price: 400, qty: 1 },
        { name: "Fresh Juice", price: 200, qty: 2 },
      ],
    },
  ];

  const [currentPage, setCurrentPage] = useState(1);
  const ordersPerPage = 2;

  // Calculate page indexes
  const indexOfLastOrder = currentPage * ordersPerPage;
  const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
  const currentOrders = orders.slice(indexOfFirstOrder, indexOfLastOrder);

  const totalPages = Math.ceil(orders.length / ordersPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  return (
    <section
      id="admin-orders"
      className="bg-white/40 backdrop-blur-md border border-white/30 shadow-md rounded-2xl p-6"
    >
      {/* Orders Section */}
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Recent Orders</h2>

      <div className="grid gap-6">
        {currentOrders.map((order) => (
          <div
            key={order.id}
            className="p-4 rounded-xl bg-white/60 shadow border border-white/40 backdrop-blur-sm"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-3">
              <div>
                <h3 className="text-lg font-semibold text-gray-800">{order.name}</h3>
                <p className="text-sm text-gray-600">{order.email}</p>
                <p className="text-sm text-gray-600">{order.mobile}</p>
              </div>
              <div className="mt-2 md:mt-0 text-sm text-gray-700">
                <p>{order.address}</p>
                <p className="font-medium">Payment: {order.payment}</p>
              </div>
            </div>

            {/* Cart Items */}
            <div className="mt-3">
              <h4 className="font-semibold mb-2 text-gray-700">Items:</h4>
              <div className="space-y-2">
                {order.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between bg-white/50 px-3 py-2 rounded-lg border border-white/40"
                  >
                    <span>{item.name}</span>
                    <span className="text-gray-700">
                      {item.qty} × Rs.{item.price} ={" "}
                      <span className="font-semibold">Rs.{item.qty * item.price}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </section>
  );
}

export default AdminOrders;
