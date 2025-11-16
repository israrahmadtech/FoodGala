import { useState } from "react";
import { Edit3, Trash2, Plus } from "lucide-react";
import dish3 from "../../assets/dish3.png";
import dish4 from "../../assets/dish4.png";
import dish5 from "../../assets/dish5.png";
import dish10 from "../../assets/dish10.png";
import Pagination from "../../Components/Pagination/Pagination";

function AdminItems() {
  const [items, setItems] = useState([
    {
      id: 1,
      name: "Beef Burger",
      category: "Fast Food",
      price: 550,
      rating: 4.7,
      image: dish3,
    },
    {
      id: 2,
      name: "Chicken Pizza",
      category: "Italian",
      price: 950,
      rating: 4.9,
      image: dish4,
    },
    {
      id: 3,
      name: "Pasta Alfredo",
      category: "Italian",
      price: 650,
      rating: 4.6,
      image: dish5,
    },
    {
      id: 4,
      name: "Zinger Roll",
      category: "Snacks",
      price: 300,
      rating: 4.4,
      image: dish10,
    },
    {
      id: 5,
      name: "Beef Steak",
      category: "Western",
      price: 1200,
      rating: 4.8,
      image: dish3,
    },
    {
      id: 6,
      name: "Chicken Biryani",
      category: "Desi",
      price: 350,
      rating: 4.5,
      image: dish4,
    },
    {
      id: 7,
      name: "Club Sandwich",
      category: "Fast Food",
      price: 400,
      rating: 4.2,
      image: dish5,
    },
    {
      id: 8,
      name: "Shawarma",
      category: "Snacks",
      price: 280,
      rating: 4.3,
      image: dish10,
    },
    {
      id: 9,
      name: "Tandoori Chicken",
      category: "BBQ",
      price: 800,
      rating: 4.6,
      image: dish4,
    },
    {
      id: 10,
      name: "French Fries",
      category: "Fast Food",
      price: 250,
      rating: 4.4,
      image: dish5,
    },
  ]);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Pagination Logic
  const totalPages = Math.ceil(items.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = items.slice(startIndex, startIndex + itemsPerPage);

  const handleRemove = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const handleEdit = (id) => {
    alert(`Edit item with ID: ${id}`);
  };

  const handleAddItem = () => {
    alert("Add Item button clicked!");
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <section
      id="admin-items"
      className="bg-white/40 backdrop-blur-md border border-white/30 shadow-md rounded-2xl p-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-brown">Items</h2>
        <button
          onClick={handleAddItem}
          className="bg-green text-white px-4 py-2 rounded-full shadow-md flex items-center gap-2 hover:opacity-90 transition-all"
        >
          <Plus size={18} /> Add Item
        </button>
      </div>

      {/* Items Grid */}
      {currentItems.length === 0 ? (
        <p className="text-brown text-center">No items available.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {currentItems.map((item) => (
            <div
              key={item.id}
              className="bg-[#ffebdfad] hover:bg-white/70 transition-all rounded-4xl shadow-md p-7 flex flex-col items-center text-center relative overflow-hidden"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-30 h-30 object-contain rounded-full"
                style={{
                  filter: "drop-shadow(0px 0px 8px rgba(0,0,0,0.6))",
                }}
              />
              <h3 className="text-brown text-lg font-semibold mt-2">
                {item.name}
              </h3>
              <p className="text-sm text-brown/80">{item.category}</p>
              <p className="text-brown font-semibold mt-2">Rs {item.price}</p>

              <div className="flex justify-center gap-2 mt-5 w-full">
                <button
                  onClick={() => handleEdit(item.id)}
                  className="flex items-center justify-center gap-1 bg-green text-white px-4 py-2 rounded-full text-sm hover:opacity-90 transition-all w-[48%]"
                >
                  <Edit3 size={16} /> Edit
                </button>
                <button
                  onClick={() => handleRemove(item.id)}
                  className="flex items-center justify-center gap-1 bg-brown text-white px-4 py-2 rounded-full text-sm hover:opacity-90 transition-all w-[48%]"
                >
                  <Trash2 size={16} /> Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </section>
  );
}

export default AdminItems;
