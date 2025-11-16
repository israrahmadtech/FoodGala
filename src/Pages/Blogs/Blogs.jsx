import blog1 from '../../assets/blog1.jpg'
import blog2 from '../../assets/blog2.jpg'
import blog3 from '../../assets/blog3.jpg'

function Blogs() {
  const blogs = [
    {
      id: 1,
      title: "10 Homemade Recipes to Try This Weekend",
      desc: "Discover simple yet delicious homemade recipes that bring comfort and flavor to your table.",
      author: "Chef Adeel",
      date: "Nov 1, 2025",
      image: blog1,
    },
    {
      id: 2,
      title: "Healthy Eating Made Simple",
      desc: "Learn how to make healthy meals that are both nutritious and easy to prepare for your busy lifestyle.",
      author: "Chef Bilal",
      date: "Oct 27, 2025",
      image: blog2,
    },
    {
      id: 3,
      title: "The Art of Food Presentation",
      desc: "Presentation is everything! Here’s how you can make your dishes look restaurant-worthy at home.",
      author: "Chef Ahsan",
      date: "Oct 15, 2025",
      image: blog3,
    },
  ]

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
            <div className="p-6 flex flex-col justify-between h-[280px]">
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {blog.title}
                </h3>
                <p className="text-gray-700 text-sm mb-4 leading-relaxed">
                  {blog.desc}
                </p>
              </div>
              <div className="flex items-center justify-between text-sm text-gray-600">
                <span>👨‍🍳 {blog.author}</span>
                <span>📅 {blog.date}</span>
              </div>
              <div className="mt-4 text-center">
                <button className="bg-green transition-all duration-300 text-white font-semibold py-2 px-6 rounded-full shadow-md">
                  Read More
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Blogs
