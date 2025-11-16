import { useState } from "react";
import { Mail, MessageCircle, Trash2, User } from "lucide-react";
import Pagination from "../../Components/Pagination/Pagination";

function AdminContacts() {
  const [contacts, setContacts] = useState([
    {
      id: 1,
      name: "Ahmad Khan",
      email: "ahmad.khan@example.com",
      subject: "Inquiry about table booking",
      message: "Hi, I’d like to book a table for 3 this weekend. Is it available?",
    },
    {
      id: 2,
      name: "Bilal Afridi",
      email: "bilal.afridi@example.com",
      subject: "Feedback",
      message:
        "Your burgers are amazing! Please open another branch in Islamabad.",
    },
    {
      id: 3,
      name: "Ali Rehman",
      email: "ali.rehman@example.com",
      subject: "Collaboration Offer",
      message:
        "I’d like to collaborate for your new restaurant website redesign.",
    },
    {
      id: 4,
      name: "Sami Ullah",
      email: "sami.ullah@example.com",
      subject: "Partnership Proposal",
      message:
        "We’re opening a new cafe in Lahore and would love to partner with you.",
    },
    {
      id: 5,
      name: "Zeeshan Khan",
      email: "zeeshan.k@example.com",
      subject: "Event Booking",
      message:
        "Can I book your restaurant for a small corporate dinner next Friday?",
    },
  ]);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  // ✅ Pagination logic
  const totalPages = Math.ceil(contacts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentContacts = contacts.slice(startIndex, startIndex + itemsPerPage);

  const handleReply = (email) => {
    alert(`Replying to ${email}`);
  };

  const handleDelete = (id) => {
    setContacts(contacts.filter((c) => c.id !== id));
  };

  return (
    <section
      id="admin-contacts"
      className="bg-white/40 backdrop-blur-md border border-white/30 shadow-md rounded-2xl p-6"
    >
      {/* Header */}
      <h2 className="text-xl font-semibold text-brown mb-6">Contacts</h2>

      {/* Contact List */}
      {currentContacts.length === 0 ? (
        <p className="text-center text-brown">No contact messages yet.</p>
      ) : (
        <>
          <div className="grid gap-6">
            {currentContacts.map((contact) => (
              <div
                key={contact.id}
                className="bg-[#ffebdfad] rounded-3xl p-5 shadow-md border border-white/40 backdrop-blur-sm hover:bg-white/70 transition-all"
              >
                <div className="flex items-start justify-between">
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

                {/* Buttons */}
                <div className="flex justify-end gap-2 mt-4">
                  <button
                    onClick={() => handleReply(contact.email)}
                    className="flex items-center gap-1 bg-green text-white px-4 py-2 rounded-full text-sm hover:opacity-90 transition-all"
                  >
                    <MessageCircle size={16} /> Reply
                  </button>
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

          {/* ✅ Pagination Component */}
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
