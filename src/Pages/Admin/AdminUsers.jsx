import { useState } from "react";
import { Edit3, Trash2, User } from "lucide-react";
import Pagination from "../../Components/Pagination/Pagination";

function AdminUsers() {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Ahmad Khan",
      email: "ahmad.khan@example.com",
      phone: "+92 312 4567890",
      role: "Admin",
      joined: "2025-08-15",
      image: "/images/user1.png",
    },
    {
      id: 2,
      name: "Bilal Afridi",
      email: "bilal.afridi@example.com",
      phone: "+92 333 9876543",
      role: "Customer",
      joined: "2025-09-20",
      image: "/images/user2.png",
    },
    {
      id: 3,
      name: "Ali Rehman",
      email: "ali.rehman@example.com",
      phone: "+92 310 5566778",
      role: "Customer",
      joined: "2025-10-02",
      image: "/images/user3.png",
    },
    {
      id: 4,
      name: "Zeeshan Khan",
      email: "zeeshan.k@example.com",
      phone: "+92 314 9998887",
      role: "Customer",
      joined: "2025-10-25",
      image: "/images/user4.png",
    },
    {
      id: 5,
      name: "Hamza Ali",
      email: "hamza.ali@example.com",
      phone: "+92 321 4455667",
      role: "Customer",
      joined: "2025-09-12",
      image: "/images/user5.png",
    },
    {
      id: 6,
      name: "Asad Mehmood",
      email: "asad.mehmood@example.com",
      phone: "+92 344 7788990",
      role: "Customer",
      joined: "2025-09-18",
      image: "/images/user6.png",
    },
    {
      id: 7,
      name: "Fahad Iqbal",
      email: "fahad.iqbal@example.com",
      phone: "+92 336 1234567",
      role: "Customer",
      joined: "2025-10-05",
      image: "/images/user7.png",
    },
    {
      id: 8,
      name: "Usman Tariq",
      email: "usman.tariq@example.com",
      phone: "+92 332 9988776",
      role: "Customer",
      joined: "2025-10-12",
      image: "/images/user8.png",
    },
    {
      id: 9,
      name: "Shoaib Khan",
      email: "shoaib.k@example.com",
      phone: "+92 333 6677889",
      role: "Customer",
      joined: "2025-10-25",
      image: "/images/user9.png",
    },
    {
      id: 10,
      name: "Zubair Ahmed",
      email: "zubair.ahmed@example.com",
      phone: "+92 315 5566778",
      role: "Customer",
      joined: "2025-11-01",
      image: "/images/user10.png",
    },
  ]);

  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 8;

  // ✅ Pagination logic
  const totalPages = Math.ceil(users.length / usersPerPage);
  const startIndex = (currentPage - 1) * usersPerPage;
  const currentUsers = users.slice(startIndex, startIndex + usersPerPage);

  const handleEdit = (id) => {
    alert(`Edit user with ID: ${id}`);
  };

  const handleRemove = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  return (
    <section
      id="admin-users"
      className="bg-white/40 backdrop-blur-md border border-white/30 shadow-md rounded-2xl p-6"
    >
      {/* Header */}
      <h2 className="text-xl font-semibold text-brown mb-6">Users</h2>

      {/* Users Grid */}
      {currentUsers.length === 0 ? (
        <p className="text-brown text-center">No users available.</p>
      ) : (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {currentUsers.map((user) => (
              <div
                key={user.id}
                className="bg-[#ffebdfad] hover:bg-white/70 transition-all rounded-4xl shadow-md p-6 flex flex-col items-center text-center relative overflow-hidden"
              >
                {user.image ? (
                  <img
                    src={user.image}
                    alt={user.name}
                    className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md mb-3"
                  />
                ) : (
                  <div className="w-24 h-24 rounded-full bg-brown/20 flex items-center justify-center mb-3">
                    <User size={40} className="text-brown" />
                  </div>
                )}

                <h3 className="text-brown text-lg font-semibold">{user.name}</h3>
                <p className="text-sm text-brown/80">{user.email}</p>
                <p className="text-sm text-brown/70">{user.phone}</p>
                <p
                  className={`mt-2 text-sm font-medium ${user.role === "Admin" ? "text-green" : "text-brown"
                    }`}
                >
                  {user.role}
                </p>
                <p className="text-xs text-brown/60 mt-1">
                  Joined: {user.joined}
                </p>

                <div className="flex justify-center gap-2 mt-5 w-full">
                  <button
                    onClick={() => handleEdit(user.id)}
                    className="flex items-center justify-center gap-1 bg-green text-white px-4 py-2 rounded-full text-sm hover:opacity-90 transition-all w-[48%]"
                  >
                    <Edit3 size={16} /> Edit
                  </button>
                  <button
                    onClick={() => handleRemove(user.id)}
                    className="flex items-center justify-center gap-1 bg-brown text-white px-4 py-2 rounded-full text-sm hover:opacity-90 transition-all w-[48%]"
                  >
                    <Trash2 size={16} /> Remove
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

export default AdminUsers;
