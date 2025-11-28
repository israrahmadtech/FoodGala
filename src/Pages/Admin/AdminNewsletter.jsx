import { useState, useEffect } from "react";
import { Mail, Trash2, Download } from "lucide-react";
import Pagination from "../../Components/Pagination/Pagination";
import { supabase } from "../../supabase-client";
import toast from "react-hot-toast";

function AdminNewsletter() {
  const [subscribers, setSubscribers] = useState([]);
  const [loading, setLoading] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 24;

  const totalPages = Math.max(1, Math.ceil(subscribers.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentSubscribers = subscribers.slice(startIndex, startIndex + itemsPerPage);

  // Fetch subscribers from Supabase
  const fetchSubscribers = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("news-letters")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      toast.error("Failed to fetch subscribers: " + error.message);
    } else {
      setSubscribers(data);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchSubscribers();
  }, []);

  // 🗑️ Delete subscriber
  const handleDelete = async (id) => {
    const { error } = await supabase.from("news-letters").delete().eq("id", id);
    if (error) {
      toast.error("Delete failed: " + error.message);
    } else {
      toast.success("Subscriber deleted!");
    }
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

  // REAL TIME
  useEffect(() => {
    const channel = supabase
      .channel("orders-listener")
      .on("postgres_changes", { event: "*", schema: "public", table: "news-letters" },
        (payload) => {
          fetchSubscribers()
        }
      )
      .subscribe()

    return () => supabase.removeChannel(channel)
  }, [])

  return (
    <section
      id="admin-newsletter"
      className="min-h-[91vh] bg-white/40 backdrop-blur-md border border-white/30 shadow-md rounded-2xl p-6"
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
      {loading ? (
        <p className="text-center text-brown">Loading...</p>
      ) : subscribers.length === 0 ? (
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
