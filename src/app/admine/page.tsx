"use client";
import { useEffect, useState } from "react";
import { db } from "@/app/firebase";
import { collection, query, orderBy, onSnapshot, updateDoc, doc, addDoc, deleteDoc, serverTimestamp } from "firebase/firestore";
import { Users, Calendar, Phone, Clock, ClipboardList, Mail, FileText, CheckCircle, AlertCircle, Trash2, Eye, EyeOff, Utensils, Plus, Edit2, X, Flame } from "lucide-react";

interface Dish {
  id: string;
  name: string;
  price: string;
  description: string;
  category: string;
  image: string;
  isVeg?: boolean;
  isSpecial?: boolean;
  isSpicy?: boolean;
  createdAt?: any;
}

interface Booking {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  specialRequests: string;
  createdAt: any;
  status: string;
}

const categories = ["All Dishes", "Appetizers", "Main Course", "Desserts", "Beverages", "Chef Special"];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("dishes");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedBookingId, setExpandedBookingId] = useState<string | null>(null);
  const [bookingFilter, setBookingFilter] = useState("all");
  const [showDishForm, setShowDishForm] = useState(false);
  const [editingDish, setEditingDish] = useState<Dish | null>(null);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [dishForm, setDishForm] = useState({
    name: "",
    price: "",
    description: "",
    category: "Main Course",
    isVeg: false,
    isSpecial: false,
    isSpicy: false,
  });

  // Load bookings
  useEffect(() => {
    const q = query(collection(db, "bookings"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Booking[];
      setBookings(data);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Load dishes
  useEffect(() => {
    const q = query(collection(db, "dishes"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Dish[];
      setDishes(data);
    });
    return () => unsubscribe();
  }, []);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Check file size (limit to 1MB for Base64 storage)
      if (file.size > 1048576) {
        alert("Image size should be less than 1MB");
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveDish = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    if (!dishForm.name.trim()) {
      alert("Please enter a dish name");
      return;
    }
    
    if (!dishForm.price.trim()) {
      alert("Please enter a price");
      return;
    }

    if (!imagePreview && !editingDish?.image) {
      alert("Please upload an image for the dish");
      return;
    }
    
    try {
      let imageUrl = editingDish?.image || "";
      
      // Use the Base64 preview as the image URL
      if (imagePreview && imagePreview !== editingDish?.image) {
        imageUrl = imagePreview;
      }

      const dishData = {
        name: dishForm.name.trim(),
        price: dishForm.price.trim(),
        description: dishForm.description.trim(),
        category: dishForm.category,
        image: imageUrl,
        isVeg: dishForm.isVeg,
        isSpecial: dishForm.isSpecial,
        isSpicy: dishForm.isSpicy,
      };

      if (editingDish) {
        // Update existing dish
        await updateDoc(doc(db, "dishes", editingDish.id), dishData);
      } else {
        // Add new dish
        await addDoc(collection(db, "dishes"), {
          ...dishData,
          createdAt: serverTimestamp(),
        });
      }

      resetDishForm();
      setShowDishForm(false);
      alert(editingDish ? "Dish updated successfully!" : "Dish added successfully!");
    } catch (error) {
      console.error("Error saving dish:", error);
      alert("Error saving dish. Please try again.");
    }
  };

  const resetDishForm = () => {
    setDishForm({
      name: "",
      price: "",
      description: "",
      category: "Main Course",
      isVeg: false,
      isSpecial: false,
      isSpicy: false,
    });
    setImagePreview("");
    setEditingDish(null);
  };

  const handleEditDish = (dish: Dish) => {
    setDishForm({
      name: dish.name,
      price: dish.price,
      description: dish.description,
      category: dish.category,
      isVeg: dish.isVeg || false,
      isSpecial: dish.isSpecial || false,
      isSpicy: dish.isSpicy || false,
    });
    setImagePreview(dish.image);
    setEditingDish(dish);
    setShowDishForm(true);
  };

  const handleDeleteDish = async (dishId: string) => {
    if (confirm("Are you sure you want to delete this dish?")) {
      try {
        await deleteDoc(doc(db, "dishes", dishId));
      } catch (error) {
        console.error("Error deleting dish:", error);
      }
    }
  };

  const handleStatusChange = async (bookingId: string, newStatus: string) => {
    try {
      await updateDoc(doc(db, "bookings", bookingId), {
        status: newStatus
      });
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const filteredBookings = bookings.filter(booking => {
    if (bookingFilter === "pending") return booking.status === "pending";
    if (bookingFilter === "confirmed") return booking.status === "confirmed";
    if (bookingFilter === "completed") return booking.status === "completed";
    return true;
  });

  const bookingStats = {
    total: bookings.length,
    pending: bookings.filter(b => b.status === "pending").length,
    confirmed: bookings.filter(b => b.status === "confirmed").length,
    completed: bookings.filter(b => b.status === "completed").length,
  };

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-[#E67E22] rounded-lg flex items-center justify-center">
              <Utensils className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-[#0F172A]">Admin Dashboard</h1>
              <p className="text-stone-600 text-sm">Manage your restaurant's content and bookings</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap gap-2 border-b border-stone-200 -mb-[1px]">
            <button
              onClick={() => setActiveTab("dishes")}
              className={`px-4 py-3 font-semibold border-b-2 transition-all ${
                activeTab === "dishes"
                  ? "border-[#E67E22] text-[#E67E22]"
                  : "border-transparent text-stone-600 hover:text-[#0F172A]"
              }`}
            >
              <Utensils size={18} className="inline mr-2" />
              Dishes
            </button>
            <button
              onClick={() => setActiveTab("bookings")}
              className={`px-4 py-3 font-semibold border-b-2 transition-all ${
                activeTab === "bookings"
                  ? "border-[#E67E22] text-[#E67E22]"
                  : "border-transparent text-stone-600 hover:text-[#0F172A]"
              }`}
            >
              <Calendar size={18} className="inline mr-2" />
              Bookings
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        {/* DISHES TAB */}
        {activeTab === "dishes" && (
          <div>
            {/* Add Dish Button */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-[#0F172A]">Manage Dishes</h2>
              <button
                onClick={() => {
                  resetDishForm();
                  setShowDishForm(true);
                }}
                className="bg-[#E67E22] hover:bg-[#D26A0D] text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-all"
              >
                <Plus size={20} />
                Add New Dish
              </button>
            </div>

            {/* Add/Edit Dish Form Modal */}
            {showDishForm && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-2xl font-bold text-[#0F172A]">
                      {editingDish ? "Edit Dish" : "Add New Dish"}
                    </h3>
                    <button
                      onClick={() => {
                        setShowDishForm(false);
                        resetDishForm();
                      }}
                      className="text-stone-400 hover:text-stone-600"
                    >
                      <X size={24} />
                    </button>
                  </div>

                  <form onSubmit={handleSaveDish} className="space-y-4">
                    {/* Image Upload */}
                    <div>
                      <label className="block text-sm font-semibold text-[#0F172A] mb-2">Dish Image</label>
                      <div className="border-2 border-dashed border-stone-300 rounded-lg p-4 text-center">
                        {imagePreview ? (
                          <div className="space-y-2">
                            <img src={imagePreview} alt="Preview" className="w-40 h-40 object-cover mx-auto rounded-lg" />
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleImageSelect}
                              className="block mx-auto text-sm"
                            />
                          </div>
                        ) : (
                          <label className="cursor-pointer">
                            <p className="text-stone-600 mb-2">Click to upload image</p>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleImageSelect}
                              className="hidden"
                            />
                          </label>
                        )}
                      </div>
                    </div>

                    {/* Dish Name */}
                    <div>
                      <label className="block text-sm font-semibold text-[#0F172A] mb-1">Dish Name *</label>
                      <input
                        type="text"
                        required
                        value={dishForm.name}
                        onChange={(e) => setDishForm({ ...dishForm, name: e.target.value })}
                        className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E67E22]"
                        placeholder="e.g., Paneer Tikka Masala"
                      />
                    </div>

                    {/* Price */}
                    <div>
                      <label className="block text-sm font-semibold text-[#0F172A] mb-1">Price (₹) *</label>
                      <input
                        type="text"
                        required
                        value={dishForm.price}
                        onChange={(e) => setDishForm({ ...dishForm, price: e.target.value })}
                        className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E67E22]"
                        placeholder="e.g., 325"
                      />
                    </div>

                    {/* Category */}
                    <div>
                      <label className="block text-sm font-semibold text-[#0F172A] mb-1">Category *</label>
                      <select
                        value={dishForm.category}
                        onChange={(e) => setDishForm({ ...dishForm, category: e.target.value })}
                        className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E67E22]"
                      >
                        {categories.slice(1).map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>

                    {/* Description */}
                    <div>
                      <label className="block text-sm font-semibold text-[#0F172A] mb-1">Description</label>
                      <textarea
                        value={dishForm.description}
                        onChange={(e) => setDishForm({ ...dishForm, description: e.target.value })}
                        className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E67E22]"
                        rows={3}
                        placeholder="Describe the dish..."
                      />
                    </div>

                    {/* Checkboxes */}
                    <div className="grid grid-cols-3 gap-4">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={dishForm.isVeg}
                          onChange={(e) => setDishForm({ ...dishForm, isVeg: e.target.checked })}
                          className="w-4 h-4"
                        />
                        <span className="text-sm text-stone-700">Vegetarian</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={dishForm.isSpecial}
                          onChange={(e) => setDishForm({ ...dishForm, isSpecial: e.target.checked })}
                          className="w-4 h-4"
                        />
                        <span className="text-sm text-stone-700">Chef's Special</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={dishForm.isSpicy}
                          onChange={(e) => setDishForm({ ...dishForm, isSpicy: e.target.checked })}
                          className="w-4 h-4"
                        />
                        <span className="text-sm text-stone-700">Spicy</span>
                      </label>
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-3 pt-4 border-t">
                      <button
                        type="submit"
                        className="flex-1 bg-[#E67E22] hover:bg-[#D26A0D] text-white px-4 py-2 rounded-lg font-semibold transition-all"
                      >
                        {editingDish ? "Update Dish" : "Add Dish"}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setShowDishForm(false);
                          resetDishForm();
                        }}
                        className="flex-1 bg-stone-200 hover:bg-stone-300 text-stone-700 px-4 py-2 rounded-lg font-semibold transition-all"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Dishes Table */}
            <div className="bg-white rounded-lg shadow-sm border border-stone-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-stone-50 border-b border-stone-200">
                      <th className="px-6 py-3 text-left text-sm font-semibold text-stone-700">Image</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-stone-700">Name</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-stone-700">Category</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-stone-700">Price</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-stone-700">Status</th>
                      <th className="px-6 py-3 text-left text-sm font-semibold text-stone-700">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dishes.map((dish) => (
                      <tr key={dish.id} className="border-b border-stone-200 hover:bg-stone-50 transition-colors">
                        <td className="px-6 py-4">
                          {dish.image && (
                            <img src={dish.image} alt={dish.name} className="w-12 h-12 object-cover rounded-lg" />
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <div className="font-semibold text-[#0F172A]">{dish.name}</div>
                          <p className="text-xs text-stone-500">{dish.description?.substring(0, 50)}...</p>
                        </td>
                        <td className="px-6 py-4 text-sm text-stone-600">{dish.category}</td>
                        <td className="px-6 py-4 font-semibold text-[#E67E22]">₹{dish.price}</td>
                        <td className="px-6 py-4">
                          <div className="flex gap-1">
                            {dish.isVeg && <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded">Veg</span>}
                            {dish.isSpecial && <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded">Special</span>}
                            {dish.isSpicy && <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded flex items-center gap-1"><Flame size={12} />Spicy</span>}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleEditDish(dish)}
                              className="text-blue-600 hover:bg-blue-50 p-2 rounded-lg transition-all"
                            >
                              <Edit2 size={18} />
                            </button>
                            <button
                              onClick={() => handleDeleteDish(dish.id)}
                              className="text-red-600 hover:bg-red-50 p-2 rounded-lg transition-all"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {dishes.length === 0 && (
                <div className="text-center py-8 text-stone-500">No dishes added yet.</div>
              )}
            </div>
          </div>
        )}

        {/* BOOKINGS TAB */}
        {activeTab === "bookings" && (
          <div>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-500">
                <p className="text-stone-600 text-sm font-semibold">Pending</p>
                <p className="text-3xl font-bold text-blue-600 mt-2">{bookingStats.pending}</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-yellow-500">
                <p className="text-stone-600 text-sm font-semibold">Confirmed</p>
                <p className="text-3xl font-bold text-yellow-600 mt-2">{bookingStats.confirmed}</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-500">
                <p className="text-stone-600 text-sm font-semibold">Completed</p>
                <p className="text-3xl font-bold text-green-600 mt-2">{bookingStats.completed}</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-[#E67E22]">
                <p className="text-stone-600 text-sm font-semibold">Total</p>
                <p className="text-3xl font-bold text-[#E67E22] mt-2">{bookingStats.total}</p>
              </div>
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2 mb-6">
              {["all", "pending", "confirmed", "completed"].map(status => (
                <button
                  key={status}
                  onClick={() => setBookingFilter(status)}
                  className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all ${
                    bookingFilter === status
                      ? "bg-[#E67E22] text-white shadow-lg"
                      : "bg-white text-stone-700 border border-stone-200 hover:shadow-md"
                  }`}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </button>
              ))}
            </div>

            {/* Bookings List */}
            <div className="space-y-4">
              {filteredBookings.length > 0 ? (
                filteredBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="bg-white rounded-xl shadow-sm border border-stone-100 overflow-hidden hover:shadow-md transition-all"
                  >
                    <div className="p-4 md:p-6 flex items-start justify-between cursor-pointer hover:bg-stone-50 transition-colors" onClick={() => setExpandedBookingId(expandedBookingId === booking.id ? null : booking.id)}>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-bold text-[#0F172A]">{booking.fullName}</h3>
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            booking.status === "pending" ? "bg-blue-100 text-blue-700" :
                            booking.status === "confirmed" ? "bg-yellow-100 text-yellow-700" :
                            "bg-green-100 text-green-700"
                          }`}>
                            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-stone-600 mt-3">
                          <div className="flex items-center gap-2">
                            <Phone size={16} className="text-[#E67E22]" />
                            <span>{booking.phone}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Users size={16} className="text-[#E67E22]" />
                            <span>{booking.guests} Guests</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar size={16} className="text-[#E67E22]" />
                            <span>{booking.date}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock size={16} className="text-[#E67E22]" />
                            <span>{booking.time}</span>
                          </div>
                        </div>
                      </div>
                      <button className="ml-4 text-stone-400 hover:text-[#E67E22] transition-colors">
                        {expandedBookingId === booking.id ? <EyeOff size={20} /> : <Eye size={20} />}
                      </button>
                    </div>

                    {expandedBookingId === booking.id && (
                      <div className="bg-stone-50 border-t border-stone-200 p-4 md:p-6 space-y-4">
                        <div>
                          <label className="text-xs font-semibold text-stone-600 uppercase block mb-1">Email</label>
                          <a href={`mailto:${booking.email}`} className="text-[#E67E22] hover:underline">{booking.email}</a>
                        </div>

                        {booking.specialRequests && (
                          <div>
                            <label className="text-xs font-semibold text-stone-600 uppercase block mb-1">Special Requests</label>
                            <p className="text-stone-700 bg-white p-3 rounded-lg border border-stone-200">{booking.specialRequests}</p>
                          </div>
                        )}

                        <div>
                          <label className="text-xs font-semibold text-stone-600 uppercase block mb-2">Update Status</label>
                          <div className="flex flex-wrap gap-2">
                            {["pending", "confirmed", "completed"].map(status => (
                              <button
                                key={status}
                                onClick={() => handleStatusChange(booking.id, status)}
                                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                                  booking.status === status
                                    ? "bg-[#E67E22] text-white"
                                    : "bg-white border border-stone-200 text-stone-700 hover:border-[#E67E22]"
                                }`}
                              >
                                {status.charAt(0).toUpperCase() + status.slice(1)}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="pt-4 border-t border-stone-200 flex flex-wrap gap-2">
                          <a
                            href={`https://wa.me/91${booking.phone.replace(/\D/g, '')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all text-center"
                          >
                            WhatsApp
                          </a>
                          <a
                            href={`tel:${booking.phone}`}
                            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all text-center"
                          >
                            Call
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-stone-300">
                  <AlertCircle className="mx-auto text-stone-400 mb-4" size={48} />
                  <p className="text-stone-600 font-semibold">No bookings found</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}