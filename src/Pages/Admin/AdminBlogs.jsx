import { useState } from "react";
import { Plus, Edit, Trash2, Calendar, User } from "lucide-react";
import Pagination from "../../Components/Pagination/Pagination";

function AdminBlogs() {
  const [blogs, setBlogs] = useState([
    {
      id: 1,
      title: "10 Homemade Recipes to Try This Weekend",
      desc: "Discover simple yet delicious homemade recipes that bring comfort and flavor to your table.",
      author: "Chef Adeel",
      date: "Nov 1, 2025",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
    },
    {
      id: 2,
      title: "How to Make the Perfect Burger at Home",
      desc: "Learn the secrets behind juicy, flavorful burgers with crispy buns and homemade sauces.",
      author: "Chef Bilal",
      date: "Oct 28, 2025",
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349",
    },
    {
      id: 3,
      title: "Top 5 Pasta Dishes to Cook Like a Pro",
      desc: "A curated list of creamy and spicy pasta dishes every food lover must try.",
      author: "Chef Hina",
      date: "Oct 22, 2025",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
    },
    {
      id: 4,
      title: "Healthy Breakfast Ideas for Busy Mornings",
      desc: "Kickstart your day with nutritious yet quick breakfast options.",
      author: "Chef Zara",
      date: "Oct 10, 2025",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
    },
    {
      id: 5,
      title: "5 Creative Ways to Use Leftover Food",
      desc: "Turn leftovers into delicious new meals with these clever ideas.",
      author: "Chef Danish",
      date: "Sep 29, 2025",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
    },
    {
      id: 6,
      title: "How to Bake Perfect Cookies Every Time",
      desc: "Master the art of baking soft, chewy cookies that melt in your mouth.",
      author: "Chef Adeel",
      date: "Sep 14, 2025",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
    },
    {
      id: 7,
      title: "Exploring the World of Spices",
      desc: "Uncover the flavors and health benefits of spices from around the globe.",
      author: "Chef Bilal",
      date: "Aug 30, 2025",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
    },
    {
      id: 8,
      title: "Exploring the World of Spices",
      desc: "Uncover the flavors and health benefits of spices from around the globe.",
      author: "Chef Bilal",
      date: "Aug 30, 2025",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
    },
  ]);

  // Pagination setup
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  const totalPages = Math.ceil(blogs.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentBlogs = blogs.slice(startIndex, startIndex + itemsPerPage);

  // Handlers
  const handleEdit = (id) => alert(`Editing blog ID: ${id}`);
  const handleDelete = (id) => setBlogs(blogs.filter((b) => b.id !== id));
  const handleAdd = () => alert("Add new blog");

  return (
    <section
      id="admin-blogs"
      className="bg-white/40 backdrop-blur-md border border-white/30 shadow-md rounded-2xl p-6"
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
                    onClick={() => handleEdit(blog.id)}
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
    </section>
  );
}

export default AdminBlogs;
