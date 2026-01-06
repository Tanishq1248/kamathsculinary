// src/components/Navbar.tsx
"use client";
import React, { useState } from 'react';
import { Home, Utensils, Star, Calendar, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: 'Home', icon: <Home size={18} />, href: '/' },
    { name: 'Menu', icon: <Utensils size={18} />, href: '/menu' },
    { name: 'Reviews', icon: <Star size={18} />, href: '/reviews' },
    { name: 'Book Table', icon: <Calendar size={18} />, href: '#booking' },
  ];

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(href);
  };

  return (
    <nav className="bg-white sticky top-0 z-100 border-b border-stone-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="bg-[#E67E22] text-white font-bold w-10 h-10 flex items-center justify-center rounded-xl">VK</div>
          <div className="hidden sm:block">
            <h1 className="text-lg font-bold text-[#0F172A]">Vitthal Kamat</h1>
            <p className="text-[9px] uppercase tracking-widest text-stone-400">Since 1967</p>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className={`flex items-center gap-2 font-bold text-sm transition-all px-4 py-2 rounded-xl ${
                isActive(link.href) ? 'bg-[#E67E22] text-white shadow-lg shadow-orange-100' : 'text-stone-500 hover:text-[#E67E22]'
              }`}
            >
              {link.icon} {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button className="lg:hidden text-[#0F172A]" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t px-6 py-6 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-4 text-stone-600 font-bold p-3 hover:bg-stone-50 rounded-xl"
            >
              <span className="text-[#E67E22]">{link.icon}</span> {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}