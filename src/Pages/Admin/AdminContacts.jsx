import { useState, useEffect } from "react";
import { Mail, Trash2, User } from "lucide-react";
import Pagination from "../../Components/Pagination/Pagination";

function AdminContacts() {

  // Load from localStorage into state
  const [contacts, setContacts] = useState(
    JSON.parse(localStorage.getItem("contacts")) || []
  );

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  // Update localStorage whenever contacts change
  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  // Pagination logic
  const totalPages = Math.ceil(contacts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentContacts = contacts.slice(startIndex, startIndex + itemsPerPage);

  // Delete contact
  const handleDelete = (id) => {
    const updated = contacts.filter((c) => c.id !== id);
    setContacts(updated); // update state
  };

  return (
    <section
      id="admin-contacts"
      className="bg-white/40 backdrop-blur-md border border-white/30 shadow-md rounded-2xl p-6"
    >
      <h2 className="text-xl font-semibold text-brown mb-6">Contacts</h2>

      {currentContacts.length === 0 ? (
        <p className="text-center text-brown">No contact messages yet.</p>
      ) : (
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
                    <h3 className="text-brown font-semibold text-lg">{contact.name}</h3>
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
                  <p className="mt-2 italic text-brown/70">“{contact.message}”</p>
                </div>

                {/* Delete Button */}
                <div className="mt-4">
                  <button
                    onClick={() => handleDelete(contact.id)}
                    className="flex items-center gap-1 bg-brown text-white px-4 py-2 rounded-full text-sm hover:opacity-90 transition-all ms-auto"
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
