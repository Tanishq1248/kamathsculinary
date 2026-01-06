"use client";
import React from 'react';
import { Star, ChevronRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="bg-white px-4 md:px-20 py-8 md:py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-10 lg:gap-16">

        {/* TEXT CONTENT - order-1 ensures it stays on top on mobile */}
        <div className="flex-1 space-y-6 md:space-y-8 text-center lg:text-left order-1">
          <div className="inline-flex items-center gap-2 bg-stone-50 border border-stone-100 px-4 py-2 rounded-full">
            <Star size={14} className="fill-[#E67E22] text-[#E67E22]" />
            <span className="text-[10px] md:text-[11px] font-bold text-stone-500 uppercase tracking-wider">
              Vitthal Kamat Legacy Since 2025
            </span>
          </div>

          <h1 className="text-4xl md:text-7xl lg:text-[80px] font-serif font-bold text-[#0F172A] leading-tight">
            Experience <br />
            <span className="text-[#E67E22]">Authentic <br /> Flavors</span>
          </h1>

          <p className="text-stone-500 text-sm md:text-lg leading-relaxed max-w-lg mx-auto lg:mx-0">
            Discover a culinary journey where tradition meets innovation. Savor the finest dishes crafted with love.
          </p>

          {/* BUTTONS: Gradient background, Row layout, Custom Transition */}
          <div className="flex flex-row items-center justify-center lg:justify-start gap-3 pt-2">
            <a href="/#booking" className="btn-gradient flex-1 sm:flex-none flex items-center justify-center gap-1 px-4 py-3 md:px-10 md:py-5 rounded-xl md:rounded-[20px] text-xs md:text-base font-bold shadow-lg shadow-orange-200 group">
              Book Table
              <ChevronRight size={16} className="hidden sm:block group-hover:translate-x-1 transition-transform" />
            </a>

            <a href="/menu" className="flex-1 sm:flex-none px-4 py-3 md:px-10 md:py-5 bg-white border border-stone-200 rounded-xl md:rounded-[20px] text-xs md:text-base font-bold text-[#0F172A] hover:bg-[#E67E22] hover:text-amber-50 shadow-sm transition-all duration-150">
              View Menu
            </a>
          </div>

          {/* STATS SECTION */}
          <div className="grid grid-cols-3 gap-4 md:gap-8 pt-8 border-t border-stone-100">
            <div className="flex flex-col items-center lg:items-start">
              <span className="text-xl md:text-3xl font-bold text-[#0F172A]">50+</span>
              <span className="text-[10px] md:text-sm text-stone-500 uppercase font-semibold">Signature</span>
            </div>
            <div className="flex flex-col items-center lg:items-start">
              <span className="text-xl md:text-3xl font-bold text-[#0F172A]">6k+</span>
              <span className="text-[10px] md:text-sm text-stone-500 uppercase font-semibold">sq ft Garden</span>
            </div>
            <div className="flex flex-col items-center lg:items-start">
              <span className="flex items-center gap-0.5 text-xl md:text-3xl font-bold text-[#0F172A]">
                4.8<Star size={16} className="fill-[#E67E22] text-[#E67E22]" />
              </span>
              <span className="text-[10px] md:text-sm text-stone-500 uppercase font-semibold">Rating</span>
            </div>
          </div>
        </div>

        {/* IMAGE - order-2 ensures it goes below the text/stats on mobile */}
        <div className="flex-1 relative w-full order-2 mt-4 lg:mt-0">
          <div className="relative z-10 rounded-[2.5rem] md:rounded-[3rem] overflow-hidden shadow-2xl border-[6px] md:border-12 border-white">
            <img
              src="paneer-tikka-masala.jpg"
              alt="Authentic Indian Food"
              className="w-full h-75 md:h-137.5 object-cover"
            />
          </div>

          {/* Floating Special Card */}
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 z-20 w-[90%] bg-white/95 backdrop-blur-md p-4 md:p-6 rounded-3xl md:rounded-4xl shadow-2xl border border-white/20 flex items-center gap-4">
            <div className="shrink-0 w-10 h-10 md:w-14 md:h-14 bg-linear-to-br from-[#E67E22] to-[#D35400] rounded-xl md:rounded-[18px] flex items-center justify-center text-white font-serif font-bold italic text-base md:text-xl shadow-inner">
              VK
            </div>
            <div>
              <p className="text-[8px] md:text-[11px] uppercase tracking-widest font-black text-[#E67E22]">Today's Special</p>
              <h4 className="text-sm md:text-2xl font-bold text-[#0F172A]">Paneer Tikka Masala</h4>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}