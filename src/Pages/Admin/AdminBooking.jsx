import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import Pagination from "../../Components/Pagination/Pagination";
import { supabase } from "../../supabase-client";

function AdminBooking() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 4;

  // Fetch Bookings (Admin Only)
  const fetchBookings = async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from("bookings")
      .select("*")
      .order("id", { ascending: false });

    if (error) {
      toast.error("Failed to load bookings");
      console.error(error);
    } else {
      setBookings(data);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  // Delete Booking
  const handleDelete = async (id) => {
    const { error } = await supabase
      .from("bookings")
      .delete()
      .eq("id", id);

    if (error) {
      toast.error("Failed to delete booking");
      console.error(error);
      return;
    }

    toast.success("Booking deleted!");
  };

  // Pagination Logic
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentBookings = bookings.slice(startIndex, startIndex + itemsPerPage);
  const totalPages = Math.ceil(bookings.length / itemsPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // REAL TIME
  useEffect(() => {
    const channel = supabase
      .channel("orders-listener")
      .on("postgres_changes", { event: "*", schema: "public", table: "bookings" },
        (payload) => {
          fetchBookings()
        }
      )
      .subscribe()

    return () => supabase.removeChannel(channel)
  }, [])

  return (
    <section
      id="admin-bookings"
      className="min-h-[91vh] bg-white/40 backdrop-blur-md border border-white/30 shadow-md rounded-2xl p-6"
    >
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Recent Bookings</h2>

      {loading ? (
        <p className="text-gray-700 text-center">Loading bookings...</p>
      ) : bookings.length === 0 ? (
        <p className="text-gray-700 text-center">No bookings available.</p>
      ) : (
        <>
          <div className="grid gap-6">
            {currentBookings.map((booking) => (
              <div
                key={booking.id}
                className="p-4 rounded-xl bg-white/60 shadow border border-white/40 backdrop-blur-sm hover:bg-white/70 transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">{booking.name}</h3>
                    <p className="text-sm text-gray-600">{booking.phone}</p>
                  </div>

                  <div className="mt-2 md:mt-0 text-sm text-gray-700">
                    <p>
                      <span className="font-medium">Date:</span> {booking.date}
                    </p>
                    <p>
                      <span className="font-medium">Time:</span> {booking.time}
                    </p>
                  </div>
                </div>

                <div className="text-sm text-gray-700 mb-2">
                  <p>
                    <span className="font-medium">Guests:</span> {booking.persons}
                  </p>
                  {booking.message && (
                    <p className="mt-1 italic text-gray-600">
                      “{booking.message}”
                    </p>
                  )}
                </div>

                {/* DELETE BUTTON */}
                <button
                  onClick={() => handleDelete(booking?.id)}
                  className="flex items-center gap-1 bg-brown text-white px-4 py-2 rounded-full text-sm hover:opacity-90 transition-all"
                >
                  <Trash2 size={16} /> Delete
                </button>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </section>
  );
}

export default AdminBooking;
