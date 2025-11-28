import { useState, useEffect } from "react";
import { Mail, Trash2, Download } from "lucide-react";
import Pagination from "../../Components/Pagination/Pagination";
import { supabase } from "../../supabase-client";
import toast from "react-hot-toast";

function AdminNewsletter() {
  const [subscribers, setSubscribers] = useState([]);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 24;

  // Fetch subscribers from Supabase
  const fetchSubscribers = async () => {
    try {

      const { data, error } = await supabase
        .from("news-letters")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw new Error("Failed to fetch subscribers");

      setSubscribers(data);
    } catch (err) {
      toast.error(err.message || "Unable to load subscribers");
    }
  };

  useEffect(() => {
    fetchSubscribers();
  }, []);

  // Delete subscriber
  const handleDelete = async (id) => {
    try {
      const { error } = await supabase
        .from("news-letters")
        .delete()
        .eq("id", id);

      if (error) throw new Error("Failed to delete subscriber");

      toast.success("Subscriber deleted!");
    } catch (err) {
      toast.error(err.message || "Delete failed");
    }
  };

  // Export all emails
  const handleExport = () => {
    try {
      const emails = subscribers.map((s) => s.email).join("\n");
      const blob = new Blob([emails], { type: "text/plain" });

      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "subscribers.txt";
      link.click();
    } catch (err) {
      toast.error("Export failed");
    }
  };

  // REAL TIME
  useEffect(() => {
    const channel = supabase
      .channel("news-letters-listener")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "news-letters" },
        () => fetchSubscribers()
      )
      .subscribe();

    return () => supabase.removeChannel(channel);
  }, []);

  const totalPages = Math.max(1, Math.ceil(subscribers.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentSubscribers = subscribers.slice(startIndex, startIndex + itemsPerPage);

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
      { subscribers.length === 0 ? (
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
