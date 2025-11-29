import { useEffect, useState } from "react";
import { Package, ShoppingBag, Users, ClipboardList, ArrowLeft } from "lucide-react";
import { supabase } from "../../supabase-client";
import AdminOrders from "./AdminOrders";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [ordersCount, setOrdersCount] = useState(0);
  const [bookingsCount, setBookingsCount] = useState(0);
  const [itemsCount, setItemsCount] = useState(0);
  const [usersCount, setUsersCount] = useState(0);

  async function fetchCounts() {
    // Orders count
    const { count: orders } = await supabase
      .from("orders")
      .select("*", { count: "exact", head: true });
    setOrdersCount(orders);

    // Bookings count
    const { count: bookings } = await supabase
      .from("bookings")
      .select("*", { count: "exact", head: true });
    setBookingsCount(bookings);

    // Items count
    const { count: items } = await supabase
      .from("dishes")
      .select("*", { count: "exact", head: true });
    setItemsCount(items);

    // Users count (only from profiles)
    const { count: users } = await supabase
      .from("profiles")
      .select("*", { count: "exact", head: true });
    setUsersCount(users);
  }

  useEffect(() => {
    fetchCounts(); // initial load

    const channel = supabase.channel("dashboard-realtime");

    channel.on(
      "postgres_changes",
      { event: "*", schema: "public", table: "orders" },
      () => fetchCounts()
    );
    channel.on(
      "postgres_changes",
      { event: "*", schema: "public", table: "bookings" },
      () => fetchCounts()
    );
    channel.on(
      "postgres_changes",
      { event: "*", schema: "public", table: "dishes" },
      () => fetchCounts()
    );
    channel.on(
      "postgres_changes",
      { event: "*", schema: "public", table: "profiles" },
      () => fetchCounts()
    );

    channel.subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);


  const stats = [
    { label: "Orders", value: ordersCount, icon: <ClipboardList className="w-6 h-6 text-white" />, color: "bg-green-600" },
    { label: "Bookings", value: bookingsCount, icon: <ShoppingBag className="w-6 h-6 text-white" />, color: "bg-yellow-500" },
    { label: "Items", value: itemsCount, icon: <Package className="w-6 h-6 text-white" />, color: "bg-blue-500" },
    { label: "Users", value: usersCount, icon: <Users className="w-6 h-6 text-white" />, color: "bg-purple-500" },
  ];

  return (
    <section id="dashboard" className="space-y-8 min-h-[91vh]">
      <div className="flex items-center gap-5">
        <Link to="/">
          <button className="text-green flex items-center">
            <ArrowLeft size={20} />
            Home
          </button>
        </Link>
        <h1 className="text-2xl font-bold text-gray-800">Dashboard Overview</h1>
      </div>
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
      <AdminOrders />
    </section>
  );
}
