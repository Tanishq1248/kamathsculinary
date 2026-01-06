"use client";
import { useEffect, useState } from "react";
import { db } from "@/app/firebase";
import { collection, getDocs } from "firebase/firestore";
import { Search, Utensils, Download, Flame, Leaf } from 'lucide-react';
import jsPDF from 'jspdf';

interface MenuItem {
  id: string;
  name: string;
  price: string;
  description: string;
  category: string;
  image?: string;
  isVeg?: boolean;
  isSpicy?: boolean;
  isSpecial?: boolean;
}

export default function CulinaryMenu() {
  const [activeCategory, setActiveCategory] = useState("All Dishes");
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [filteredItems, setFilteredItems] = useState<MenuItem[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [categories, setCategories] = useState<string[]>(["All Dishes"]);
  const [loading, setLoading] = useState(true);

  // Fetch menu items from Firestore
  useEffect(() => {
    const fetchMenuItems = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "menu"));
        const items: MenuItem[] = [];
        const uniqueCategories = new Set<string>(["All Dishes"]);

        querySnapshot.forEach((doc) => {
          const data = doc.data();
          items.push({
            id: doc.id,
            ...data,
          } as MenuItem);
          if (data.category) {
            uniqueCategories.add(data.category);
          }
        });

        setMenuItems(items);
        setCategories(Array.from(uniqueCategories).sort());
        setFilteredItems(items);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching menu:", error);
        setLoading(false);
      }
    };

    fetchMenuItems();
  }, []);

  // Filter items based on category and search
  useEffect(() => {
    let filtered = menuItems;

    if (activeCategory !== "All Dishes") {
      filtered = filtered.filter((item) => item.category === activeCategory);
    }

    if (searchTerm) {
      filtered = filtered.filter((item) =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredItems(filtered);
  }, [activeCategory, searchTerm, menuItems]);

  // Group items by category for PDF
  const groupedByCategory = () => {
    const grouped: { [key: string]: MenuItem[] } = {};
    menuItems.forEach((item) => {
      if (!grouped[item.category]) {
        grouped[item.category] = [];
      }
      grouped[item.category].push(item);
    });
    return grouped;
  };

  // Generate and download PDF
  const generateMenuPDF = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    let yPosition = 20;

    // Add title
    doc.setFontSize(24);
    doc.setFont(undefined, 'bold');
    doc.text("Kamathi's Culinary Hub", pageWidth / 2, yPosition, { align: 'center' });
    
    yPosition += 10;
    doc.setFontSize(12);
    doc.setFont(undefined, 'normal');
    doc.text("Complete Menu", pageWidth / 2, yPosition, { align: 'center' });

    yPosition += 15;

    const grouped = groupedByCategory();
    const categories = Object.keys(grouped).sort();

    categories.forEach((category) => {
      // Check if we need a new page
      if (yPosition > pageHeight - 40) {
        doc.addPage();
        yPosition = 20;
      }

      // Category heading
      doc.setFontSize(14);
      doc.setFont(undefined, 'bold');
      doc.setTextColor(230, 126, 34); // Orange color
      doc.text(category, 20, yPosition);
      yPosition += 10;

      doc.setDrawColor(230, 126, 34);
      doc.line(20, yPosition - 2, pageWidth - 20, yPosition - 2);
      yPosition += 5;

      // Menu items
      doc.setFontSize(10);
      doc.setTextColor(0, 0, 0);

      grouped[category].forEach((item) => {
        if (yPosition > pageHeight - 30) {
          doc.addPage();
          yPosition = 20;
        }

        // Item name and price
        doc.setFont(undefined, 'bold');
        doc.text(`${item.name}`, 20, yPosition);
        doc.setFont(undefined, 'normal');
        doc.text(`₹${item.price}`, pageWidth - 30, yPosition, { align: 'right' });
        yPosition += 6;

        // Description
        doc.setFontSize(9);
        doc.setTextColor(100, 100, 100);
        const descLines = doc.splitTextToSize(item.description, pageWidth - 40);
        descLines.forEach((line: string) => {
          if (yPosition > pageHeight - 30) {
            doc.addPage();
            yPosition = 20;
          }
          doc.text(line, 25, yPosition);
          yPosition += 4;
        });

        // Tags
        doc.setFontSize(8);
        yPosition += 2;
        let tagText = "";
        if (item.isVeg) tagText += "🌱 Vegetarian ";
        if (item.isSpicy) tagText += "🌶️ Spicy ";
        if (item.isSpecial) tagText += "⭐ Chef's Special";
        
        if (tagText) {
          doc.setTextColor(200, 100, 0);
          doc.text(tagText, 25, yPosition);
          yPosition += 4;
        }

        yPosition += 5;
        doc.setTextColor(0, 0, 0);
      });

      yPosition += 8;
    });

    // Add footer
    doc.setFontSize(10);
    doc.setTextColor(150, 150, 150);
    doc.text("Thank you for choosing Kamathi's Culinary Hub", pageWidth / 2, pageHeight - 10, { align: 'center' });

    // Save the PDF
    doc.save("Kamathis_Menu.pdf");
  };

  return (
    <section id="menu" className="bg-white px-4 md:px-20 py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER SECTION */}
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-[#0F172A]">
            Explore Our <br />
            <span className="text-[#E67E22]">Culinary Delights</span>
          </h2>
          <p className="text-stone-500 text-lg max-w-2xl mx-auto leading-relaxed">
            From traditional favorites to innovative creations, discover dishes that will tantalize your taste buds.
          </p>

          {/* PDF Download Button */}
          <div className="flex justify-center mt-6">
            <button
              onClick={generateMenuPDF}
              className="flex items-center gap-2 px-6 py-3 bg-[#E67E22] text-white font-bold rounded-xl hover:bg-[#D86E12] transition-all shadow-lg hover:shadow-xl"
            >
              <Download size={20} />
              Download Menu PDF
            </button>
          </div>
        </div>

        {/* SEARCH BAR */}
        <div className="max-w-xl mx-auto mb-10 relative group">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-stone-400 group-focus-within:text-[#E67E22] transition-colors" size={20} />
          <input 
            type="text" 
            placeholder="Search dishes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-14 pr-6 py-4 rounded-[20px] bg-stone-50 border border-stone-100 focus:bg-white focus:ring-4 focus:ring-orange-50 focus:border-[#E67E22] outline-none transition-all text-[#0F172A] shadow-sm"
          />
        </div>

        {/* CATEGORY FILTERS */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all duration-150 active:scale-95 shadow-sm
                ${activeCategory === cat 
                  ? 'bg-gradient-to-r from-[#E67E22] to-[#D86E12] text-white shadow-orange-200' 
                  : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-50 hover:border-stone-300 hover:shadow-md'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* LOADING STATE */}
        {loading && (
          <div className="text-center py-12">
            <p className="text-stone-500 text-lg">Loading menu items...</p>
          </div>
        )}

        {/* DISHES GRID */}
        {!loading && filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
            {filteredItems.map((item) => (
              <div key={item.id} className="group bg-white rounded-[2.5rem] overflow-hidden shadow-xl shadow-stone-200/50 border border-stone-100 hover:-translate-y-2 transition-all duration-300 max-w-xl w-full mx-auto">
                <div className="h-64 overflow-hidden relative">
                  {item.isSpecial && (
                    <div className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[#E67E22] font-bold text-xs shadow-sm">
                      ⭐ Chef's Choice
                    </div>
                  )}
                  <img 
                    src={item.image || "/dish-placeholder.jpg"} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/dish-placeholder.jpg";
                    }}
                  />
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-3 gap-2">
                    <div className="flex-1">
                      <h4 className="text-xl font-bold text-[#0F172A]">{item.name}</h4>
                      <div className="flex gap-2 mt-2">
                        {item.isVeg && (
                          <Leaf size={16} className="text-green-600" title="Vegetarian" />
                        )}
                        {item.isSpicy && (
                          <Flame size={16} className="text-red-600" title="Spicy" />
                        )}
                      </div>
                    </div>
                    <span className="text-[#E67E22] font-bold whitespace-nowrap">₹{item.price}</span>
                  </div>
                  <p className="text-stone-500 text-sm leading-relaxed mb-6">
                    {item.description}
                  </p>
                  <button className="w-full py-3 rounded-xl border-2 border-stone-100 text-[#0F172A] font-bold hover:bg-[#E67E22] hover:text-white hover:border-[#E67E22] transition-all flex items-center justify-center gap-2">
                    <Utensils size={16} /> Add to Order
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : !loading ? (
          <div className="text-center py-12">
            <p className="text-stone-500 text-lg">No dishes found matching your search.</p>
          </div>
        ) : null}
      </div>
    </section>
  );
}