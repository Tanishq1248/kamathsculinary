"use client";
import React from 'react';
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0F172A] text-stone-300">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-[#E67E22] text-white font-bold w-10 h-10 flex items-center justify-center rounded-xl">VK</div>
              <div>
                <h3 className="text-lg font-bold text-white">Vitthal Kamat</h3>
                <p className="text-[9px] uppercase tracking-widest text-stone-500">Since 1967</p>
              </div>
            </div>
            <p className="text-sm text-stone-400">
              Experience authentic Indian cuisine at our family restaurant on the Pune–Satara Highway.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/" className="hover:text-[#E67E22] transition-colors">Home</a></li>
              <li><a href="/menu" className="hover:text-[#E67E22] transition-colors">Menu</a></li>
              <li><a href="/reviews" className="hover:text-[#E67E22] transition-colors">Reviews</a></li>
              <li><a href="/#booking" className="hover:text-[#E67E22] transition-colors">Book Table</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex gap-3 items-start">
                <Phone size={18} className="text-[#E67E22] shrink-0 mt-0.5" />
                <a href="tel:+919075013542" className="hover:text-[#E67E22] transition-colors">+91 9075013542</a>
              </li>
              <li className="flex gap-3 items-start">
                <Mail size={18} className="text-[#E67E22] shrink-0 mt-0.5" />
                <a href="mailto:reserve@kamatshis.com" className="hover:text-[#E67E22] transition-colors">reserve@kamatshis.com</a>
              </li>
              <li className="flex gap-3 items-start">
                <MapPin size={18} className="text-[#E67E22] shrink-0 mt-0.5" />
                <span className="text-sm">Khadki, Chincholi<br />Maharashtra 413130</span>
              </li>
            </ul>
          </div>

          {/* Hours & Social */}
          <div>
            <h4 className="text-white font-bold text-lg mb-4">Opening Hours</h4>
            <div className="space-y-2 text-sm mb-6">
              <div>
                <p className="text-[#E67E22] font-semibold">Mon – Fri</p>
                <p>11:00 AM – 11:00 PM</p>
              </div>
              <div>
                <p className="text-[#E67E22] font-semibold">Sat – Sun</p>
                <p>10:00 AM – 12:00 AM</p>
              </div>
            </div>
            
            <h4 className="text-white font-bold text-lg mb-3">Follow Us</h4>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-[#E67E22] rounded-lg flex items-center justify-center hover:bg-orange-600 transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-[#E67E22] rounded-lg flex items-center justify-center hover:bg-orange-600 transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-[#E67E22] rounded-lg flex items-center justify-center hover:bg-orange-600 transition-colors" aria-label="Twitter">
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-stone-700"></div>

        {/* Bottom Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-8 text-sm text-stone-400">
          <div>
            <p>&copy; {currentYear} Vitthal Kamat. All rights reserved.</p>
          </div>
          <div className="flex gap-4 justify-start md:justify-end">
            <a href="#" className="hover:text-[#E67E22] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#E67E22] transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
