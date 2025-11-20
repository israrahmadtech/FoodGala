import { useEffect, useState } from "react";
import { Edit3, Trash2, Plus } from "lucide-react";
import Pagination from "../../Components/Pagination/Pagination";

function AdminItems() {
  const [items, setItems] = useState(JSON.parse(localStorage.getItem("items")) || []);

  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState(null);

  // Save items to localStorage whenever updated
  useEffect(() => {
    localStorage.setItem("items", JSON.stringify(items));
  }, [items]);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const totalPages = Math.ceil(items.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = items.slice(startIndex, startIndex + itemsPerPage);

  // Handle Add Button
  const handleAddItem = () => {
    setEditData(null); // form empty hoga
    setShowModal(true);
  };

  // Handle Edit Button
  const handleEdit = (id) => {
    const selected = items.find((i) => i.id === id);
    setEditData(selected);
    setShowModal(true);
  };

  // Handle Delete Button
  const handleRemove = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  // Modal Submit (Add + Edit)
  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;

    const newItem = {
      id: editData ? editData.id : crypto.randomUUID(),
      name: form.name.value,
      category: form.category.value,
      price: Number(form.price.value),
      image: form.image.value,
      description: form.description.value,
      isPopular: form.isPopular.checked,
      rating: Number(form.rating.value),
    };

    if (editData) {
      // Update existing item
      const updated = items.map((i) => (i.id === editData.id ? newItem : i));
      setItems(updated);
    } else {
      // Add new item
      setItems([newItem, ...items]);
    }

    setShowModal(false);
  };

  const handlePageChange = (page) => setCurrentPage(page);

  return (
    <section className="bg-white/40 backdrop-blur-md border border-white/30 shadow-md rounded-2xl p-6">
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
              className="bg-[#ffebdfad] hover:bg-white/70 transition-all rounded-4xl shadow-md p-7 flex flex-col items-center text-center"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-30 h-30 object-contain rounded-full"
                style={{
                  filter: "drop-shadow(0px 0px 8px rgba(0,0,0,0.6))",
                }}
              />

              <h3 className="text-brown text-lg font-semibold mt-2">{item.name}</h3>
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
      { currentItems?.length === 0 || <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl relative">
            <h2 className="text-xl font-semibold text-brown mb-4">
              {editData ? "Edit Item" : "Add Item"}
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input
                name="name"
                type="text"
                placeholder="Item Name"
                defaultValue={editData?.name || ""}
                className="p-3 border rounded-lg outline-none"
                required
              />

              <input
                name="category"
                type="text"
                placeholder="Category"
                defaultValue={editData?.category || ""}
                className="p-3 border rounded-lg outline-none"
                required
              />

              <input
                name="price"
                type="number"
                placeholder="Price"
                defaultValue={editData?.price || ""}
                className="p-3 border rounded-lg outline-none"
                required
              />

              <input
                name="image"
                type="text"
                placeholder="Image URL (or local path)"
                defaultValue={editData?.image || ""}
                className="p-3 border rounded-lg outline-none"
                required
              />

              <textarea
                name="description"
                placeholder="Description"
                defaultValue={editData?.description || ""}
                className="p-3 border rounded-lg outline-none"
                required
              />

              <div className="flex items-center gap-2">
                <input type="checkbox" name="isPopular" defaultChecked={editData?.isPopular || false} />
                <label>Popular Item</label>
              </div>

              <input
                name="rating"
                type="number"
                step="0.1"
                placeholder="Rating (e.g. 4.5)"
                defaultValue={editData?.rating || ""}
                className="p-3 border rounded-lg outline-none"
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

                <button type="submit" className="px-4 py-2 rounded-lg bg-green text-white hover:opacity-90">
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

export default AdminItems;
