import { useState } from "react";
import { Mail, Trash2, Download } from "lucide-react";
import Pagination from "../../Components/Pagination/Pagination";

function AdminNewsletter() {
  const [subscribers, setSubscribers] = useState(
    JSON.parse(localStorage.getItem("subscribers")) || []
  );

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 24;

  const totalPages = Math.max(1, Math.ceil(subscribers.length / itemsPerPage));

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentSubscribers = subscribers.slice(startIndex, startIndex + itemsPerPage);

  // 🗑️ Delete subscriber
  const handleDelete = (id) => {
    const updated = subscribers.filter((s) => s.id !== id);
    setSubscribers(updated);
    localStorage.setItem("subscribers", JSON.stringify(updated));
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

        {subscribers.length > 0 && (
          <button
            onClick={handleExport}
            className="flex items-center gap-2 bg-green text-white px-4 py-2 rounded-full text-sm hover:opacity-90 transition-all"
          >
            <Download size={16} /> Export Emails
          </button>
        )}
      </div>

      {/* Subscriber List */}
      {subscribers.length === 0 ? (
        <p className="text-center text-brown">No subscribers yet.</p>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
            {currentSubscribers.map((s) => (
              <div
                key={s.id}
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
