import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import Pagination from "../../Components/Pagination/Pagination";
import { supabase } from "../../supabase-client";
import spinner from "../../assets/spinner.gif"

function AdminBooking() {
  const [bookings, setBookings] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 4;

  // Fetch Bookings (Admin Only)
  const fetchBookings = async () => {
    try {

      const { data, error } = await supabase
        .from("bookings")
        .select("*")
        .order("id", { ascending: false });

      if (error) throw new Error("Failed to load bookings");

      setBookings(data);
    } catch (err) {
      toast.error(err.message || "Something went wrong while loading bookings");
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  // Delete Booking
  const handleDelete = async (id) => {
    try {
      const { error } = await supabase
        .from("bookings")
        .delete()
        .eq("id", id);

      if (error) throw new Error("Unable to delete booking");

      toast.success("Booking deleted!");
    } catch (err) {
      toast.error(err.message || "Failed to delete booking");
    } finally{
    }
  };

  // REAL TIME
  useEffect(() => {
    const channel = supabase
      .channel("bookings-listener")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "bookings" },
        () => fetchBookings()
      )
      .subscribe();

    return () => supabase.removeChannel(channel);
  }, []);


  // Pagination Logic
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentBookings = bookings.slice(startIndex, startIndex + itemsPerPage);
  const totalPages = Math.ceil(bookings.length / itemsPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <section
      id="admin-bookings"
      className="min-h-[91vh] bg-white/40 backdrop-blur-md border border-white/30 shadow-md rounded-2xl p-6"
    >
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Recent Bookings</h2>

      { bookings.length === 0 ? (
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
