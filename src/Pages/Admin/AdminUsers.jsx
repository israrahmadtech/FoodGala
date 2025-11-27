import { useEffect, useState } from "react";
import { Edit3, Trash2, User } from "lucide-react";
import Pagination from "../../Components/Pagination/Pagination";
import { supabase } from "../../supabase-client";
import toast from "react-hot-toast";
import UserImage from "./UserImage";

function AdminUsers() {
  const [users, setUsers] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [editForm, setEditForm] = useState({ name: "", role: "", email: "" })

  async function fetchProfiles() {
    const { data, error } = await supabase.from("profiles").select("*")
    if (error) {
      toast.error(error.message)
    }
    setUsers(data)
  }

  useEffect(() => {
    fetchProfiles()
  }, [])

  async function handleEdit(user) {
    setShowModal(true)
    setEditForm({ name: user?.name, role: user?.role, email: user?.email })
  }

  function handleChange(e) {
    setEditForm({ ...editForm, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    // update name
    if (editForm.name) {
      const { error } = await supabase.from("profiles").update({ name: editForm.name }).eq("email", editForm.email)
      if (error) {
        toast.error(error.message)
        return
      }
    }

    // update role
    if (editForm.role) {
      const { error } = await supabase.from("profiles").update({ role: editForm.role }).eq("email", editForm.email)
      if (error) {
        toast.error(error.message)
        return
      }
    }

    toast.success("Updated Successfully!")
    setShowModal(false)
    fetchProfiles()
  }

  async function handleRemoveByEmail(email) {
    if (!confirm("Are you sure you want to remove this user?")) return;

    const { data: authData, error: fetchError } = await supabase
      .from('auth.users')
      .select('id')
      .eq('email', email)
      .single();

    if (fetchError || !authData) {
      console.error(fetchError);
      toast.error("Failed to find auth user");
      return;
    }

    const authId = authData.id;

    const { error: profileError } = await supabase
      .from('profiles')
      .delete()
      .eq('email', email);

    if (profileError) {
      console.error(profileError);
      toast.error("Failed to remove profile");
      return;
    }

    const { error: authError } = await supabase.auth.admin.deleteUser(authId);

    if (authError) {
      console.error(authError);
      toast.error("Profile deleted but failed to remove auth user");
      return;
    }

    toast.success("User removed successfully!");
    fetchProfiles(); // refresh list
  }


  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 8;
  const totalPages = Math.ceil(users?.length / usersPerPage);
  const startIndex = (currentPage - 1) * usersPerPage;
  const currentUsers = users?.slice(startIndex, startIndex + usersPerPage);

  return (

    <section className="bg-white/40 backdrop-blur-md border border-white/30 shadow-md rounded-2xl p-6">
      <h2 className="text-xl font-semibold text-brown mb-6">Users</h2>

      {currentUsers?.length === 0 ? (
        <p className="text-brown text-center">No users available.</p>
      ) : (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {currentUsers?.map((user) => (
              <div
                key={user?.id}
                className="relative bg-[#ffebdfad] hover:bg-white/70 transition-all rounded-4xl shadow-md p-6 flex flex-col items-center text-center"
              >
                {/* Profile Image OR Default Icon */}
                {user?.profile_img_url ? (
                  <UserImage
                    userInfo={user}
                    fetchProfiles={fetchProfiles}
                  />
                ) : (
                  <div className="w-24 h-24 rounded-full bg-brown/20 flex items-center justify-center mb-3">
                    <User size={40} className="text-brown" />
                  </div>
                )}

                <button className="absolute top-3 right-3 gap-1 text-white text-sm">
                  <span className={`capitalize px-2 rounded-full ${user?.role == "admin" ? "bg-brown" : "bg-green"}`}>{user?.role}</span>
                </button>
                <h3 className="text-brown text-lg font-semibold">{user?.name}</h3>
                <p className="text-sm text-brown/80">{user?.email}</p>
                <p className="text-sm text-brown/80">{user?.created_at && new Date(user?.created_at).toLocaleDateString()}</p>

                <div className="flex justify-center gap-2 mt-5 w-full">
                  <button type="button"
                    onClick={() => handleEdit(user)}
                    className="flex items-center justify-center gap-1 bg-green text-white px-4 py-2 rounded-full text-sm hover:opacity-90 transition-all w-[48%]"
                  >
                    <Edit3 size={16} /> Edit
                  </button>

                  <button
                    onClick={() => handleRemoveByEmail(user?.email)}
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
                value={editForm.name || ""}
                onChange={handleChange}
                type="text"
                placeholder="Full Name"
                className="p-3 border rounded-lg outline-none focus:border-green-500"
                required
              />

              <input
                name="role"
                value={editForm.role || ""}
                onChange={handleChange}
                type="text"
                placeholder="Role"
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
