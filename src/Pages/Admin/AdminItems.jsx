import { useEffect, useState } from "react";
import { Edit3, Trash2, Plus } from "lucide-react";
import Pagination from "../../Components/Pagination/Pagination";
import { supabase } from "../../supabase-client";
import toast from "react-hot-toast";

export default function AdminItems() {
  const [items, setItems] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    price: "",
    rating: "",
    image: "",
    imageFile: null,
  });

  // Handle input
  function handleChange(e) {
    const { name, value, files } = e.target;
    if (files) {
      setForm({ ...form, imageFile: files[0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  }

  // Fetch dishes
  const fetchItems = async () => {
    try {
      const { data, error } = await supabase
        .from("dishes")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw new Error("Failed to load dishes");

      setItems(data);
    } catch (err) {
      toast.error(err.message || "Something went wrong while fetching dishes");
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // Upload image
  const uploadImage = async (file) => {
    try {
      const fileName = `${Date.now()}-${file.name}`;

      const { error: uploadErr } = await supabase.storage
        .from("dish-images")
        .upload(fileName, file);

      if (uploadErr) throw new Error("Image upload failed");

      const { data: urlData } = supabase.storage
        .from("dish-images")
        .getPublicUrl(fileName);

      return urlData.publicUrl;

    } catch (err) {
      toast.error(err.message || "Image upload error");
      return null;
    }
  };

  // Add or Edit Dish
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let imageURL = form.image;

      // Upload new image if selected
      if (form.imageFile) {
        imageURL = await uploadImage(form.imageFile);
        if (!imageURL) return;
      }

      const dish = {
        name: form.name,
        price: Number(form.price),
        rating: Number(form.rating),
        image: imageURL,
      };

      if (editId) {
        const { error } = await supabase
          .from("dishes")
          .update(dish)
          .eq("id", editId);

        if (error) throw new Error("Failed to update dish");

        toast.success("Dish updated successfully");
      } else {
        const { error } = await supabase.from("dishes").insert(dish);

        if (error) throw new Error("Failed to add dish");

        toast.success("Dish added successfully");
      }

      setShowModal(false);
      setEditId(null);
      setForm({ name: "", price: "", rating: "", image: "", imageFile: null });

    } catch (err) {
      toast.error(err.message || "Something went wrong");
    }
  };

  // Open add modal
  const handleAdd = () => {
    setEditId(null);
    setForm({ name: "", price: "", rating: "", image: "", imageFile: null });
    setShowModal(true);
  };

  // Edit modal
  const handleEdit = (item) => {
    setEditId(item.id);
    setForm({
      name: item.name,
      price: item.price,
      rating: item.rating,
      image: item.image,
      imageFile: null,
    });
    setShowModal(true);
  };

  // Delete dish
  const handleRemove = async (id) => {
    try {
      const { error } = await supabase
        .from("dishes")
        .delete()
        .eq("id", id);

      if (error) throw new Error("Failed to delete dish");

      toast.success("Dish removed");
    } catch (err) {
      toast.error(err.message || "Delete operation failed");
    }
  };

  // REAL-TIME listener
  useEffect(() => {
    const channel = supabase
      .channel("dishes-listener")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "dishes" },
        () => fetchItems()
      )
      .subscribe();

    return () => supabase.removeChannel(channel);
  }, []);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const totalPages = Math.ceil(items.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = items.slice(startIndex, startIndex + itemsPerPage);

  return (
    <section className="min-h-[91vh] bg-white/40 backdrop-blur-md border border-white/30 shadow-md rounded-2xl p-6">

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-brown">Items</h2>

        <button
          onClick={handleAdd}
          className="bg-green text-white px-4 py-2 rounded-full shadow-md flex items-center gap-2 hover:opacity-90 transition-all"
        >
          <Plus size={18} /> Add Item
        </button>
      </div>

      {/* Items Grid */}
      { currentItems.length === 0 ? (
        <p className="text-brown text-center">No items available.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {currentItems.map((item) => (
            <div key={item.id} className="bg-[#ffebdfad] hover:bg-white/70 transition-all rounded-4xl shadow-md p-7 flex flex-col items-center text-center">

              <img
                src={item.image}
                alt={item.name}
                className="w-30 h-30 object-contain rounded-full"
                style={{
                  filter: "drop-shadow(0px 0px 8px rgba(0,0,0,0.6))",
                }}
              />

              <h3 className="text-brown text-lg font-semibold mt-2">{item.name}</h3>
              <p className="text-brown font-semibold mt-2">Rs {item.price}</p>

              <div className="flex justify-center gap-2 mt-5 w-full">
                <button
                  onClick={() => handleEdit(item)}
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
      {currentItems.length !== 0 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl relative">

            <h2 className="text-xl font-semibold text-brown mb-4">
              {editId ? "Edit Item" : "Add Item"}
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">

              <input
                name="name"
                value={form.name}
                placeholder="Item Name"
                onChange={handleChange}
                className="p-3 border rounded-lg outline-none"
                required
              />

              <input
                name="price"
                type="number"
                value={form.price}
                placeholder="Price"
                onChange={handleChange}
                className="p-3 border rounded-lg outline-none"
                required
              />

              <input
                name="rating"
                type="number"
                step="0.1"
                value={form.rating}
                placeholder="Rating (e.g. 4.5)"
                onChange={handleChange}
                className="p-3 border rounded-lg outline-none"
                required
              />

              {/* Image File */}
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setForm({ ...form, imageFile: e.target.files[0] })}
                className="p-3 border rounded-lg outline-none"
              />

              {/* OR image URL */}
              <input
                name="image"
                value={form.image}
                placeholder="Image URL"
                onChange={handleChange}
                className="p-3 border rounded-lg outline-none"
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
                  {editId ? "Save" : "Add"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </section>
  );
}
