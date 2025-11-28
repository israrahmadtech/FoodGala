import { useEffect, useState } from "react";
import { supabase } from "../../supabase-client";
import spinner from '../../assets/spinner.gif'

function Blogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch blogs from Supabase
  const fetchBlogs = async () => {
    try {
      const { data, error } = await supabase
        .from("blogs")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      setBlogs(data);
    } catch (err) {
      toast.error(err?.message || "Failed to fetch blogs");
    }
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await fetchBlogs();
      setLoading(false);
    };
    loadData();
  }, []);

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
    <section className="w-full min-h-screen py-20 px-6 md:px-16 lg:px-24 flex flex-col items-center">
      {/* Header */}
      <div className="text-center mb-14">
        <h2 className="text-4xl font-bold text-brown mb-2">
          Our <span className="text-green">Blogs</span>
        </h2>
        <p className="text-gray-700 max-w-2xl mx-auto">
          Explore our latest articles, recipes, and food stories curated by our chefs to inspire your next meal.
        </p>
      </div>

      {loading &&
        <div>
          <img className='w-15 h-15 mx-auto my-10' src={spinner} alt="loading spinner" />
        </div>
      }
      {/* Blogs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 w-full max-w-6xl">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            className="bg-white/70 backdrop-blur-md border border-white/20 rounded-3xl overflow-hidden shadow-lg transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl"
          >
            <div className="w-full h-52 overflow-hidden">
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>

            <div className="p-6 flex flex-col justify-between h-[250px]">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {blog.title}
                </h3>
                <p className="text-gray-700 text-sm mb-4 leading-relaxed">
                  {blog.description}
                </p>
              </div>

              <div className="flex items-center justify-between text-sm text-gray-600">
                <span>👨‍🍳 {blog.author}</span>

                {/* formatted date */}
                <span>
                  📅{" "}
                  {new Date(blog.created_at).toLocaleDateString("en-US", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Blogs;
