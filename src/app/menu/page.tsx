"use client";
import { useState, useEffect } from "react";
import { db } from "@/app/firebase";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";
import { Search, Utensils } from 'lucide-react';
import Navbar from "@/components/Navbar";

interface MenuItem {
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

const categories = ["All Dishes", "Appetizers", "Main Course", "Desserts", "Beverages", "Chef Special"];

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("All Dishes");
  const [searchQuery, setSearchQuery] = useState("");
  const [dishes, setDishes] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Load dishes from Firestore
  useEffect(() => {
    const q = query(collection(db, "dishes"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as MenuItem[];
      setDishes(data);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Filter dishes based on category and search
  const filteredDishes = dishes.filter(dish => {
    const matchesCategory = activeCategory === "All Dishes" || dish.category === activeCategory;
    const matchesSearch = dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         dish.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <Navbar />
      <hr className="border-t border-stone-200" />
      
      {/* BOLD HERO SECTION */}
      <section className="relative px-4 md:px-20 py-16 md:py-24 text-center bg-cover bg-center" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=1200&h=500&fit=crop")'}}>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative max-w-4xl mx-auto z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-4">
            Family Restaurant on Pune–Satara Highway
          </h1>
          <p className="text-lg md:text-xl text-gray-300 font-semibold tracking-wide mb-8">
            Clean Food • Spacious Parking • Hygienic Washrooms
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+919075013542" className="inline-flex items-center justify-center gap-2 bg-[#E67E22] hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-lg transition-all duration-200 transform hover:scale-105">
              <span className="text-xl">📞</span>
              Call Now
            </a>
            <a href="https://maps.google.com/?q=Khadki,+Chincholi,+Maharashtra+413130" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-100 text-[#0F172A] font-bold py-3 px-8 rounded-lg transition-all duration-200 transform hover:scale-105">
              <span className="text-xl">📍</span>
              Get Directions
            </a>
          </div>
        </div>
      </section>
      
      <section className="bg-white px-4 md:px-20 py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          
          {/* HEADER SECTION */}
          <div className="text-center space-y-4 mb-12">
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-[#0F172A]">
              Explore Our <br />
              <span className="text-[#E67E22]">Culinary Delights</span>
            </h1>
            <p className="text-stone-500 text-lg max-w-2xl mx-auto leading-relaxed">
              From traditional favorites to innovative creations, discover dishes that will tantalize your taste buds.
            </p>
          </div>

          {/* SEARCH BAR */}
          <div className="max-w-xl mx-auto mb-10 relative group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-stone-400 group-focus-within:text-[#E67E22] transition-colors" size={20} />
            <input 
              type="text"
              placeholder="Search dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-14 pr-6 py-4 rounded-[20px] bg-stone-50 border border-stone-100 focus:bg-white focus:ring-4 focus:ring-orange-50 focus:border-[#E67E22] outline-none transition-all text-[#0F172A] shadow-sm"
            />
          </div>

          {/* CATEGORY FILTERS */}
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all duration-150 cubic-bezier(.4,0,.2,1) active:scale-95 shadow-sm
                  ${activeCategory === cat 
                    ? 'bg-[#E67E22] text-white shadow-orange-200' 
                    : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-50 hover:border-stone-300 hover:shadow-md'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* DISHES GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
            {loading ? (
              <div className="col-span-full text-center py-12">
                <p className="text-stone-600 text-lg">Loading dishes...</p>
              </div>
            ) : filteredDishes.length > 0 ? (
              filteredDishes.map((dish) => (
                <div key={dish.id} className="group bg-white rounded-[2.5rem] overflow-hidden shadow-xl shadow-stone-200/50 border border-stone-100 hover:-translate-y-2 transition-all duration-300 max-w-xl w-full mx-auto">
                  <div className="h-64 overflow-hidden relative bg-stone-100">
                    {dish.isSpecial && (
                      <div className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[#E67E22] font-bold text-xs shadow-sm">
                        Chef's Special
                      </div>
                    )}
                    {dish.image ? (
                      <img 
                        src={dish.image} 
                        alt={dish.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Utensils size={48} className="text-stone-300" />
                      </div>
                    )}
                  </div>
                  <div className="p-8">
                    <div className="flex justify-between items-start gap-2 mb-3">
                      <h4 className="text-xl font-bold text-[#0F172A]">{dish.name}</h4>
                      <span className="text-[#E67E22] font-bold whitespace-nowrap">₹{dish.price}</span>
                    </div>

                    {/* Tags */}
                    <div className="flex gap-2 mb-4">
                      {dish.isVeg && <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded font-semibold">Veg</span>}
                      {dish.isSpicy && <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded font-semibold">Spicy</span>}
                    </div>

                    <p className="text-stone-500 text-sm leading-relaxed mb-6">
                      {dish.description}
                    </p>
                    <button className="w-full py-3 rounded-xl border-2 border-stone-100 text-[#0F172A] font-bold hover:bg-[#E67E22] hover:text-white hover:border-[#E67E22] transition-all flex items-center justify-center gap-2">
                      <Utensils size={16} /> Add to Order
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <p className="text-stone-600 text-lg">No dishes found</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
