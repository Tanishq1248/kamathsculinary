"use client";
import React from 'react';
import { MessageCircle } from 'lucide-react'; // Make sure lucide-react is installed

export default function WhatsAppButton() {
  // Restaurant phone number 
  // Format: Country Code + Number (No spaces or + sign)
  const phoneNumber = "919075013542"; 
  
  // Custom message that appears in the customer's chat box
  const message = encodeURIComponent("Hello! I'd like to inquire about a table at Kamath's Culinary Hub.");
  
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-16 h-16 bg-[#25D366] text-white rounded-full shadow-lg hover:bg-[#128C7E] transition-all duration-300 hover:scale-110 group"
      aria-label="Chat on WhatsApp"
    >
      {/* The WhatsApp Icon */}
      <MessageCircle size={32} fill="currentColor" />
      
      {/* Tooltip that appears on hover */}
      <span className="absolute right-20 bg-white text-stone-800 text-sm font-semibold px-4 py-2 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Chat with us!
      </span>
    </a>
  );
}