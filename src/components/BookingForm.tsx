"use client";
import { useState } from "react";
import { db } from "@/app/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { Clock, MapPin, Phone as PhoneIcon, CheckCircle, AlertCircle, X } from "lucide-react";

interface ModalState {
  isOpen: boolean;
  type: "success" | "error" | null;
  message: string;
}

export default function BookingForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    date: "",
    time: "",
    guests: "2",
    specialRequests: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modal, setModal] = useState<ModalState>({
    isOpen: false,
    type: null,
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Add booking to Firestore
      const bookingsRef = collection(db, "bookings");
      const docRef = await addDoc(bookingsRef, {
        fullName: formData.fullName,
        phone: formData.phone,
        email: formData.email,
        date: formData.date,
        time: formData.time,
        guests: formData.guests,
        specialRequests: formData.specialRequests,
        createdAt: serverTimestamp(),
        status: "pending",
      });

      // Send admin notification
      try {
        await fetch("/api/send-admin-notification", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            bookingId: docRef.id,
            ...formData,
          }),
        });
      } catch (notificationError) {
        console.warn("Notification sending failed:", notificationError);
      }

      // Show success modal
      setModal({
        isOpen: true,
        type: "success",
        message: `Thank you, ${formData.fullName}! Your reservation has been confirmed. We'll contact you at ${formData.phone} to confirm the booking.`,
      });

      // Reset form after showing modal
      setFormData({
        fullName: "",
        phone: "",
        email: "",
        date: "",
        time: "",
        guests: "2",
        specialRequests: "",
      });
    } catch (error: any) {
      console.error(error);
      setModal({
        isOpen: true,
        type: "error",
        message: `Booking failed: ${error.message}. Please try again.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const target = e.target as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
    const { name, value } = target;
    if (name) {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Side - Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-8 md:p-10">
              <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mb-2">Reserve Your Table</h2>
              <p className="text-stone-600 mb-8">Book your perfect dining experience with us</p>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Full Name */}
                <div>
                  <label className="block text-sm font-semibold text-[#0F172A] mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Enter your full name"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E67E22] focus:border-transparent transition-all"
                  />
                </div>

                {/* Phone & Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#0F172A] mb-2">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="+91 98765 43210"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E67E22] focus:border-transparent transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0F172A] mb-2">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E67E22] focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* Date & Time */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#0F172A] mb-2">
                      Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      name="date"
                      required
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E67E22] focus:border-transparent transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[#0F172A] mb-2">
                      Time <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="time"
                      name="time"
                      required
                      value={formData.time}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E67E22] focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* Number of Guests */}
                <div>
                  <label className="block text-sm font-semibold text-[#0F172A] mb-2">
                    Number of Guests <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="guests"
                    required
                    value={formData.guests}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E67E22] focus:border-transparent transition-all"
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5">5 Guests</option>
                    <option value="6">6 Guests</option>
                    <option value="7">7+ Guests</option>
                  </select>
                </div>

                {/* Special Requests */}
                <div>
                  <label className="block text-sm font-semibold text-[#0F172A] mb-2">Special Requests (Optional)</label>
                  <textarea
                    name="specialRequests"
                    placeholder="Any dietary restrictions, special occasions, seating preferences..."
                    rows={4}
                    value={formData.specialRequests}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E67E22] focus:border-transparent transition-all resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#E67E22] hover:bg-[#D26A0D] disabled:bg-stone-400 text-white font-bold py-3 rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? "Processing..." : "Confirm Reservation"}
                </button>

                <p className="text-xs text-stone-500 text-center">
                  By submitting you agree to receive confirmation via phone or email
                </p>
              </form>
            </div>
          </div>

          {/* Right Side - Info Cards */}
          <div className="space-y-6">
            {/* Opening Hours */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-stone-100">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="text-[#E67E22]" size={24} />
                <h3 className="text-xl font-bold text-[#0F172A]">Opening Hours</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-stone-600">Monday - Friday</span>
                  <span className="font-semibold text-[#0F172A]">11:00 AM - 11:00 PM</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-stone-600">Saturday - Sunday</span>
                  <span className="font-semibold text-[#E67E22]">10:00 AM - 12:00 AM</span>
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-stone-100">
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="text-[#E67E22]" size={24} />
                <h3 className="text-xl font-bold text-[#0F172A]">Location</h3>
              </div>
              <p className="text-stone-600 text-sm mb-4">Khadki, Chincholi, Maharashtra 413130</p>
              <div className="mb-4 rounded-lg overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.6534898234!2d74.37853!3d18.51667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bcd9d2f2f2f1%3A0x1234567890ab!2sKhadki%2C%20Chincholi%2C%20Maharashtra%20413130!5e0!3m2!1sen!2sin!4v1234567890"
                  width="100%"
                  height="200"
                  style={{border: 0}}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-lg"
                ></iframe>
              </div>
              <a href="https://maps.google.com/?q=Khadki,+Chincholi,+Maharashtra+413130" target="_blank" rel="noopener noreferrer" className="text-[#E67E22] font-semibold text-sm hover:underline">
                Get Directions →
              </a>
            </div>

            {/* Need Help */}
            <div className="bg-[#E67E22] rounded-2xl p-6 text-white">
              <h3 className="text-xl font-bold mb-4">Need Help?</h3>
              <div className="space-y-3">
                <a href="tel:+919075013542" className="flex items-center gap-2 hover:underline">
                  <PhoneIcon size={18} />
                  +91 9075013542
                </a>
                <a href="mailto:reserve@kamatshis.com" className="flex items-center gap-2 hover:underline">
                  <PhoneIcon size={18} />
                  reserve@kamatshis.com
                </a>
              </div>
            </div>

            {/* Restaurant Image */}
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img
                src="/restaurant-interior.jpg"
                alt="Restaurant"
                className="w-full h-48 object-cover"
              />
            </div>
          </div>
        </div>

        {/* Confirmation Modal */}
        {modal.isOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full animate-scale-in">
              {/* Icon */}
              <div className="flex justify-center mb-4">
                {modal.type === "success" ? (
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="text-green-600" size={32} />
                  </div>
                ) : (
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
                    <AlertCircle className="text-red-600" size={32} />
                  </div>
                )}
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-center text-[#0F172A] mb-3">
                {modal.type === "success" ? "Booking Confirmed!" : "Booking Failed"}
              </h3>

              {/* Message */}
              <p className={`text-center mb-6 ${
                modal.type === "success" ? "text-stone-600" : "text-red-600"
              }`}>
                {modal.message}
              </p>

              {/* Close Button */}
              <button
                onClick={() => setModal({ ...modal, isOpen: false })}
                className={`w-full py-3 rounded-xl font-bold transition-all ${
                  modal.type === "success"
                    ? "bg-green-600 hover:bg-green-700 text-white"
                    : "bg-red-600 hover:bg-red-700 text-white"
                }`}
              >
                {modal.type === "success" ? "Got it!" : "Try Again"}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}