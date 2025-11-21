import { useState, useEffect } from "react";
import { Plus, Edit, Trash2, Calendar, User } from "lucide-react";
import Pagination from "../../Components/Pagination/Pagination";

function AdminBlogs() {
  const [blogs, setBlogs] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("blogs")) || [];
    setBlogs(saved);
  }, []);

  // Pagination setup
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  const totalPages = Math.ceil(blogs.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentBlogs = blogs.slice(startIndex, startIndex + itemsPerPage);

  // Open Add Popup
  const handleAdd = () => {
    setEditData(null);
    setShowModal(true);
  };

  // Open Edit Popup
  const handleEdit = (blog) => {
    setEditData(blog);
    setShowModal(true);
  };

  // Delete Blog
  const handleDelete = (id) => {
    const filtered = blogs.filter((b) => b.id !== id);
    setBlogs(filtered);
    localStorage.setItem("blogs", JSON.stringify(filtered));
  };

  // Submit Add / Edit
  const handleSubmit = (e) => {
    e.preventDefault();

    const form = new FormData(e.target);
    const newBlog = {
      id: editData ? editData.id : Date.now(),
      title: form.get("title"),
      image: form.get("image"),
      desc: form.get("desc"),
      author: form.get("author"),
      date: form.get("date"),
    };

    let updatedBlogs;

    if (editData) {
      updatedBlogs = blogs.map((b) => (b.id === editData.id ? newBlog : b));
    } else {
      updatedBlogs = [newBlog, ...blogs];
    }

    setBlogs(updatedBlogs);
    localStorage.setItem("blogs", JSON.stringify(updatedBlogs));

    setShowModal(false);
    setEditData(null);
  };

  return (
    <section
      id="admin-blogs"
      className="bg-white/40 min-h-[70vh] backdrop-blur-md border border-white/30 shadow-md rounded-2xl p-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-brown">Blogs</h2>
        <button
          onClick={handleAdd}
          className="flex items-center gap-2 bg-green text-white px-4 py-2 rounded-full text-sm hover:opacity-90 transition-all"
        >
          <Plus size={16} /> Add Blog
        </button>
      </div>

      {/* Blog Cards */}
      {blogs.length === 0 ? (
        <p className="text-center text-brown">No blogs available.</p>
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
            {currentBlogs.map((blog) => (
              <div
                key={blog.id}
                className="bg-[#ffebdfad] rounded-3xl p-4 shadow-md border border-white/40 backdrop-blur-sm hover:bg-white/70 transition-all flex flex-col"
              >
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-44 object-cover rounded-2xl mb-4 shadow"
                />

                <h3 className="text-brown font-semibold text-lg mb-1">
                  {blog.title}
                </h3>
                <p className="text-brown/80 text-sm mb-3 line-clamp-3">
                  {blog.desc}
                </p>

                <div className="flex justify-between text-sm text-brown/70 mb-4">
                  <span className="flex items-center gap-1">
                    <User size={14} /> {blog.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={14} /> {blog.date}
                  </span>
                </div>

                <div className="flex justify-end gap-2 mt-auto">
                  <button
                    onClick={() => handleEdit(blog)}
                    className="flex items-center gap-1 bg-green text-white px-4 py-2 rounded-full text-sm hover:opacity-90 transition-all"
                  >
                    <Edit size={16} /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(blog.id)}
                    className="flex items-center gap-1 bg-brown text-white px-4 py-2 rounded-full text-sm hover:opacity-90 transition-all"
                  >
                    <Trash2 size={16} /> Delete
                  </button>
                </div>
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

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl relative">
            <h2 className="text-xl font-semibold text-brown mb-4">
              {editData ? "Edit Blog" : "Add Blog"}
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input
                name="title"
                type="text"
                placeholder="Blog Title"
                defaultValue={editData?.title || ""}
                className="p-3 border rounded-lg outline-none focus:border-green-500"
                required
              />

              <input
                name="image"
                type="text"
                placeholder="Image URL"
                defaultValue={editData?.image || ""}
                className="p-3 border rounded-lg outline-none focus:border-green-500"
                required
              />

              <textarea
                name="desc"
                placeholder="Blog Description"
                defaultValue={editData?.desc || ""}
                className="p-3 border rounded-lg outline-none focus:border-green-500 h-24"
                required
              />

              <input
                name="author"
                type="text"
                placeholder="Author"
                defaultValue={editData?.author || ""}
                className="p-3 border rounded-lg outline-none focus:border-green-500"
                required
              />

              <input
                name="date"
                type="date"
                defaultValue={editData?.date || ""}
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
                  {editData ? "Save" : "Add"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

export default AdminBlogs;
