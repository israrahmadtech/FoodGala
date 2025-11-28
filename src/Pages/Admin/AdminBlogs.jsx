import { useState, useEffect } from "react";
import { Plus, Edit, Trash2, Calendar, User } from "lucide-react";
import Pagination from "../../Components/Pagination/Pagination";
import { supabase } from "../../supabase-client";
import toast from "react-hot-toast";

function AdminBlogs() {
  const [blogs, setBlogs] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState(null);
  const [form, setForm] = useState({ title: "", desc: "", author: "", imageFile: null });

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Fetch blogs from Supabase
  const fetchBlogs = async () => {
    try {
      const { data, error } = await supabase
        .from("blogs")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw new Error("Failed to fetch blogs");

      setBlogs(data);
    } catch (err) {
      toast.error(err.message || "Something went wrong while fetching blogs");
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const totalPages = Math.ceil(blogs.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentBlogs = blogs.slice(startIndex, startIndex + itemsPerPage);

  const handleAdd = () => {
    setEditData(null);
    setForm({ title: "", desc: "", author: "", imageFile: null });
    setShowModal(true);
  };

  const handleEdit = (blog) => {
    setEditData(blog);
    setForm({ title: blog.title, desc: blog.description, author: blog.author, imageFile: null });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    try {
      const { error } = await supabase
        .from("blogs")
        .delete()
        .eq("id", id);

      if (error) throw new Error("Unable to delete blog");

      toast.success("Blog deleted successfully");
    } catch (err) {
      toast.error(err.message);
    } 
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) setForm({ ...form, imageFile: files[0] });
    else setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let image_url = editData?.image || null;

      // Upload image
      if (form.imageFile) {
        const fileExt = form.imageFile.name.split(".").pop();
        const fileName = `${Date.now()}.${fileExt}`;

        const { error: uploadErr } = await supabase
          .storage
          .from("blog-images")
          .upload(fileName, form.imageFile);

        if (uploadErr) throw new Error("Image upload failed");

        const { data: urlData } = supabase
          .storage
          .from("blog-images")
          .getPublicUrl(fileName);

        image_url = urlData.publicUrl;
      }

      const blogPayload = {
        title: form.title,
        description: form.desc,
        author: form.author,
        image: image_url,
      };

      // UPDATE
      if (editData) {
        const { error } = await supabase
          .from("blogs")
          .update(blogPayload)
          .eq("id", editData.id);

        if (error) throw new Error("Failed to update blog");

        toast.success("Blog updated successfully");
      }

      // INSERT
      else {
        const { error } = await supabase
          .from("blogs")
          .insert(blogPayload);

        if (error) throw new Error("Failed to add new blog");

        toast.success("Blog added successfully");
      }

      setShowModal(false);
      setEditData(null);
      setForm({ title: "", desc: "", author: "", imageFile: null });

    } catch (err) {
      toast.error(err.message || "Something went wrong");
    }
  };

  // REAL TIME
  useEffect(() => {
    const channel = supabase
      .channel("blogs-listener")
      .on("postgres_changes", { event: "*", schema: "public", table: "blogs" },
        (payload) => {
          fetchBlogs()
        }
      )
      .subscribe()

    return () => supabase.removeChannel(channel)
  }, [])

  return (
    <section className="bg-white/40 min-h-[91vh] backdrop-blur-md border border-white/30 shadow-md rounded-2xl p-6">
      {/* Header */} <div className="flex items-center justify-between mb-6"> <h2 className="text-xl font-semibold text-brown">Blogs</h2> <button
        onClick={handleAdd}
        className="flex items-center gap-2 bg-green text-white px-4 py-2 rounded-full text-sm hover:opacity-90 transition-all"
      > <Plus size={16} /> Add Blog </button> </div>

      {/* Blog Cards */}
      { blogs.length === 0 ? (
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
                <h3 className="text-brown font-semibold text-lg mb-1">{blog.title}</h3>
                <p className="text-brown/80 text-sm mb-3 line-clamp-3">{blog.description}</p>
                <div className="flex justify-between text-sm text-brown/70 mb-4">
                  <span className="flex items-center gap-1">
                    <User size={14} /> {blog.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={14} /> {blog.created_at && new Date(blog.created_at).toLocaleDateString()}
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

          <div className="mt-8">
            <Pagination totalPages={totalPages} currentPage={currentPage} onPageChange={setCurrentPage} />
          </div>
        </>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl relative">
            <h2 className="text-xl font-semibold text-brown mb-4">{editData ? "Edit Blog" : "Add Blog"}</h2>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input
                name="title"
                type="text"
                placeholder="Blog Title"
                value={form.title}
                onChange={handleChange}
                className="p-3 border rounded-lg outline-none focus:border-green-500"
                required
              />
              <input
                name="imageFile"
                type="file"
                accept="image/*"
                onChange={handleChange}
                className="p-3 border rounded-lg outline-none focus:border-green-500"
              />
              <textarea
                name="desc"
                placeholder="Blog Description"
                value={form.desc}
                onChange={handleChange}
                className="p-3 border rounded-lg outline-none focus:border-green-500 h-24"
                required
              />
              <input
                name="author"
                type="text"
                placeholder="Author"
                value={form.author}
                onChange={handleChange}
                className="p-3 border rounded-lg outline-none focus:border-green-500"
                required
              />
              <div className="flex justify-end gap-3 mt-4">
                <button type="button" className="px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="px-4 py-2 rounded-lg bg-green text-white hover:opacity-90">{editData ? "Save" : "Add"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>

  );
}

export default AdminBlogs;
