import { useEffect, useState } from "react";
import { Edit3, Trash2, User } from "lucide-react";
import Pagination from "../../Components/Pagination/Pagination";

function AdminUsers() {
  const [users, setUsers] = useState(() => {
    const saved = JSON.parse(localStorage.getItem("allUsers")) || [];
    return saved.map((u) => ({
      id: u.id || crypto.randomUUID(),
      name: u.name,
      email: u.email,
      password: u.password,
      image: u.image || null,
    }));
  });

  useEffect(() => {
    localStorage.setItem("allUsers", JSON.stringify(users));
  }, [users]);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 8;
  const totalPages = Math.ceil(users.length / usersPerPage);
  const startIndex = (currentPage - 1) * usersPerPage;
  const currentUsers = users.slice(startIndex, startIndex + usersPerPage);

  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState(null);

  const handleEdit = (id) => {
    const userToEdit = users.find((u) => u.id === id);
    setEditData(userToEdit);
    setShowModal(true);
  };

  const handleRemove = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const password = form.password.value.trim();

    const updatedUser = {
      ...editData,
      name,
      email,
      password,
    };

    setUsers(users.map((u) => (u.id === editData.id ? updatedUser : u)));

    setShowModal(false);
    setEditData(null);
  };


  return (
    <section className="bg-white/40 backdrop-blur-md border border-white/30 shadow-md rounded-2xl p-6">
      <h2 className="text-xl font-semibold text-brown mb-6">Users</h2>

      {currentUsers.length === 0 ? (
        <p className="text-brown text-center">No users available.</p>
      ) : (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {currentUsers.map((user) => (
              <div
                key={user.id}
                className="bg-[#ffebdfad] hover:bg-white/70 transition-all rounded-4xl shadow-md p-6 flex flex-col items-center text-center"
              >
                {/* Profile Image OR Default Icon */}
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

                <h3 className="text-brown text-lg font-semibold">{user?.name}</h3>
                <p className="text-sm text-brown/80">{user?.email}</p>
                <p className="text-sm text-brown/80">{user?.password}</p>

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

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => setCurrentPage(page)}
          />
        </>
      )}

      {/* ================== Modal =================== */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl relative">
            <h2 className="text-xl font-semibold text-brown mb-4">
              Edit User
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input
                name="name"
                type="text"
                placeholder="Full Name"
                defaultValue={editData?.name || ""}
                className="p-3 border rounded-lg outline-none focus:border-green-500"
                required
              />

              <input
                name="email"
                type="email"
                placeholder="Email"
                defaultValue={editData?.email || ""}
                className="p-3 border rounded-lg outline-none focus:border-green-500"
                required
              />

              {/* 🔐 PASSWORD FIELD */}
              <input
                name="password"
                type="text"
                placeholder="Password"
                defaultValue={editData?.password || ""}
                className="p-3 border rounded-lg outline-none focus:border-green-500"
                required
              />

              <div className="flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  className="px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-green text-white hover:opacity-90"
                >
                  Save
                </button>
              </div>
            </form>

          </div>
        </div>
      )}
      {/* ============================================ */}
    </section>
  );
}

export default AdminUsers;
