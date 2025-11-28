import { useState, useEffect } from "react";
import { Mail, Trash2, User } from "lucide-react";
import Pagination from "../../Components/Pagination/Pagination";
import { supabase } from "../../supabase-client";
import toast from "react-hot-toast";

function AdminContacts() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 3;

  // Fetch contacts from Supabase
  async function fetchContacts() {
    setLoading(true);

    const { data, error } = await supabase
      .from("contacts")
      .select("*")
      .order("id", { ascending: false });

    if (error) {
      console.error(error);
      toast.error("Failed to load contacts");
      setLoading(false);
      return;
    }

    setContacts(data);
    setLoading(false);
  }

  // Delete one contact
  async function handleDelete(id) {
    if (!confirm("Are you sure you want to delete this message?")) return;

    const { error } = await supabase
      .from("contacts")
      .delete()
      .eq("id", id);

    if (error) {
      console.error(error);
      toast.error("Failed to delete");
      return;
    }

    toast.success("Contact deleted!");
  }

  useEffect(() => {
    fetchContacts();
  }, []);

  // REAL TIME
  useEffect(() => {
    const channel = supabase
      .channel("orders-listener")
      .on("postgres_changes", { event: "*", schema: "public", table: "contacts" },
        (payload) => {
          fetchContacts()
        }
      )
      .subscribe()

    return () => supabase.removeChannel(channel)
  }, [])

  // Pagination logic
  const totalPages = Math.ceil(contacts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentContacts = contacts.slice(startIndex, startIndex + itemsPerPage);

  return (
    <section
      id="admin-contacts"
      className="min-h-[91vh] bg-white/40 backdrop-blur-md border border-white/30 shadow-md rounded-2xl p-6"
    >
      <h2 className="text-xl font-semibold text-brown mb-6">Contacts</h2>

      {/* Loading State */}
      {loading && (
        <p className="text-center text-brown">Loading messages...</p>
      )}

      {/* No Messages */}
      {!loading && currentContacts.length === 0 && (
        <p className="text-center text-brown">No contact messages yet.</p>
      )}

      {/* Messages List */}
      {!loading && currentContacts.length > 0 && (
        <>
          <div className="grid gap-6">
            {currentContacts.map((contact) => (
              <div
                key={contact.id}
                className="bg-[#ffebdfad] rounded-3xl p-5 shadow-md border border-white/40"
              >
                {/* User Info */}
                <div className="flex items-start gap-3">
                  <div className="bg-brown/20 rounded-full p-2">
                    <User size={22} className="text-brown" />
                  </div>
                  <div>
                    <h3 className="text-brown font-semibold text-lg">
                      {contact.name}
                    </h3>
                    <p className="text-sm text-brown/80 flex items-center gap-1">
                      <Mail size={14} /> {contact.email}
                    </p>
                  </div>
                </div>

                {/* Subject + Message */}
                <div className="mt-3 text-sm text-brown/80">
                  <p>
                    <span className="font-medium text-brown">Subject:</span>{" "}
                    {contact.subject}
                  </p>
                  <p className="mt-2 italic text-brown/70">
                    “{contact.message}”
                  </p>
                </div>

                {/* Delete Button */}
                <div className="mt-4 flex justify-end">
                  <button
                    onClick={() => handleDelete(contact.id)}
                    className="flex items-center gap-1 bg-brown text-white px-4 py-2 rounded-full text-sm hover:opacity-90 transition-all"
                  >
                    <Trash2 size={16} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => setCurrentPage(page)}
          />
        </>
      )}
    </section>
  );
}

export default AdminContacts;
