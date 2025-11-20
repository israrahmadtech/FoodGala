import { Package, ShoppingBag, Users, ClipboardList } from "lucide-react";
import AdminOrders from "./AdminOrders";

export default function Dashboard() {
  const orders = JSON.parse(localStorage.getItem('orders')) || []
  const bookings = JSON.parse(localStorage.getItem('bookings')) || []
  const items = JSON.parse(localStorage.getItem('items')) || []
  const users = JSON.parse(localStorage.getItem('allUsers')) || []

  const stats = [
    { label: "Orders", value: orders?.length, icon: <ClipboardList className="w-6 h-6 text-white" />, color: "bg-green-600" },
    { label: "Bookings", value: bookings?.length, icon: <ShoppingBag className="w-6 h-6 text-white" />, color: "bg-yellow-500" },
    { label: "Items", value: items?.length, icon: <Package className="w-6 h-6 text-white" />, color: "bg-blue-500" },
    { label: "Users", value: users?.length, icon: <Users className="w-6 h-6 text-white" />, color: "bg-purple-500" },
  ];

  return (
    <section id="dashboard" className="space-y-8">
      {/* Heading */}
      <h1 className="text-2xl font-bold text-gray-800">Dashboard Overview</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <div
            key={i}
            className={`${s.color} text-white p-5 rounded-2xl shadow-md flex items-center gap-4 hover:scale-[1.02] transition-transform duration-200`}
          >
            <div className="p-3 bg-white/20 rounded-xl">{s.icon}</div>
            <div>
              <h2 className="text-lg font-semibold">{s.value}</h2>
              <p className="text-sm opacity-90">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      <AdminOrders/>
    </section>
  );
}
