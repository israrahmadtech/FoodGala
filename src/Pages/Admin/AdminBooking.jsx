import { useState } from "react";
import Pagination from "../../Components/Pagination/Pagination";

function AdminBooking() {
  const bookings = [
    {
      id: 1,
      name: "Ahmad Khan",
      phone: "+92 312 4567890",
      persons: "2 Persons",
      date: "2025-11-05",
      time: "19:30",
      request: "Window side table please",
    },
    {
      id: 2,
      name: "Bilal Afridi",
      phone: "+92 333 9876543",
      persons: "4 Persons",
      date: "2025-11-06",
      time: "20:00",
      request: "Birthday dinner setup",
    },
    {
      id: 3,
      name: "Ali Rehman",
      phone: "+92 310 5566778",
      persons: "3 Persons",
      date: "2025-11-07",
      time: "21:15",
      request: "Quiet corner if possible",
    },
    {
      id: 4,
      name: "Sami Ullah",
      phone: "+92 300 1234567",
      persons: "5 Persons",
      date: "2025-11-08",
      time: "18:45",
      request: "Anniversary dinner setup",
    },
    {
      id: 5,
      name: "Zeeshan Khan",
      phone: "+92 321 7654321",
      persons: "2 Persons",
      date: "2025-11-09",
      time: "21:00",
      request: "",
    },
  ];

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  // Pagination logic
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentBookings = bookings.slice(startIndex, startIndex + itemsPerPage);
  const totalPages = Math.ceil(bookings.length / itemsPerPage);

  // 🔹 Pagination handler function
  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <section
      id="admin-bookings"
      className="bg-white/40 backdrop-blur-md border border-white/30 shadow-md rounded-2xl p-6"
    >
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Recent Bookings</h2>

      {bookings.length === 0 ? (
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

                <div className="text-sm text-gray-700">
                  <p>
                    <span className="font-medium">Guests:</span> {booking.persons}
                  </p>
                  {booking.request && (
                    <p className="mt-1 italic text-gray-600">“{booking.request}”</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* 🔹 Reusable Pagination Component */}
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
