import { useState } from "react";
import { Mail, Trash2, Download } from "lucide-react";
import Pagination from "../../Components/Pagination/Pagination";

function AdminNewsletter() {
  const [subscribers, setSubscribers] = useState([
    { id: 1, email: "user1@gmail.com" },
    { id: 2, email: "user2@yahoo.com" },
    { id: 3, email: "user3@outlook.com" },
    { id: 4, email: "user4@gmail.com" },
    { id: 5, email: "user5@gmail.com" },
    { id: 6, email: "user6@yahoo.com" },
    { id: 7, email: "user7@outlook.com" },
    { id: 8, email: "user8@gmail.com" },
    { id: 9, email: "user9@gmail.com" },
    { id: 10, email: "user10@yahoo.com" },
    { id: 11, email: "user11@outlook.com" },
    { id: 12, email: "user12@gmail.com" },
    { id: 13, email: "user13@gmail.com" },
    { id: 14, email: "user14@yahoo.com" },
    { id: 15, email: "user15@outlook.com" },
    { id: 16, email: "user16@gmail.com" },
    { id: 17, email: "user17@gmail.com" },
    { id: 18, email: "user18@yahoo.com" },
    { id: 19, email: "user19@outlook.com" },
    { id: 20, email: "user20@gmail.com" },
    { id: 21, email: "user21@gmail.com" },
    { id: 22, email: "user22@yahoo.com" },
    { id: 23, email: "user23@outlook.com" },
    { id: 24, email: "user24@gmail.com" },
    { id: 25, email: "user25@gmail.com" },
    { id: 26, email: "user26@yahoo.com" },
    { id: 27, email: "user27@outlook.com" },
    { id: 28, email: "user28@gmail.com" },
  ]);

  // 🧮 Pagination setup
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 24;
  const totalPages = Math.ceil(subscribers.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentSubscribers = subscribers.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  // 🗑️ Delete a subscriber
  const handleDelete = (id) => {
    setSubscribers(subscribers.filter((s) => s.id !== id));
  };

  // 📥 Export all emails
  const handleExport = () => {
    const emails = subscribers.map((s) => s.email).join("\n");
    const blob = new Blob([emails], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "subscribers.txt";
    link.click();
  };

  return (
    <section
      id="admin-newsletter"
      className="bg-white/40 backdrop-blur-md border border-white/30 shadow-md rounded-2xl p-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-brown">Newsletter Subscribers</h2>
        <button
          onClick={handleExport}
          className="flex items-center gap-2 bg-green text-white px-4 py-2 rounded-full text-sm hover:opacity-90 transition-all"
        >
          <Download size={16} /> Export Emails
        </button>
      </div>

      {/* Subscriber List */}
      {subscribers.length === 0 ? (
        <p className="text-center text-brown">No subscribers yet.</p>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
            {currentSubscribers.map((s, index) => (
              <div
                key={`${s.id}-${index}`} // unique key
                className="flex items-center justify-between bg-[#ffebdfad] border border-white/40 backdrop-blur-sm p-4 rounded-2xl shadow-sm hover:bg-white/70 transition-all"
              >
                <div className="flex items-center gap-2 text-brown">
                  <Mail size={18} />
                  <span>{s.email}</span>
                </div>
                <button
                  onClick={() => handleDelete(s.id)}
                  className="flex items-center gap-1 bg-brown text-white px-3 py-1.5 rounded-full text-sm hover:opacity-90 transition-all"
                >
                  <Trash2 size={16} /> Delete
                </button>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-8">
            <Pagination
              totalPages={totalPages}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
            />
          </div>
        </>
      )}
    </section>
  );
}

export default AdminNewsletter;
