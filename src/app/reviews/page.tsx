"use client";
import { useState } from "react";
import { Star, User } from "lucide-react";
import Navbar from "@/components/Navbar";

interface Review {
  id: string;
  name: string;
  date: string;
  rating: number;
  text: string;
}

const initialReviews: Review[] = [
  {
    id: "1",
    name: "Rajesh Kumar",
    date: "Dec 27, 2025",
    rating: 5,
    text: "Absolutely wonderful experience! The Paneer Tikka Masala was divine and the service was impeccable. The kids garden is a lifesaver for families. Highly recommend!",
  },
  {
    id: "2",
    name: "Priya Sharma",
    date: "Dec 27, 2025",
    rating: 5,
    text: "Best Dal Makhani I've ever had! The ambiance is perfect for family dinners. Love the EV charging station - such a thoughtful addition.",
  },
  {
    id: "3",
    name: "Amit Patel",
    date: "Dec 27, 2025",
    rating: 4,
    text: "Great food and excellent service. The Biryani Special is truly special! Only reason for 4 stars is the wait time during peak hours, but totally worth it.",
  },
  {
    id: "4",
    name: "Sneha Reddy",
    date: "Dec 27, 2025",
    rating: 5,
    text: "The authentic flavors remind me of home! Staff is very friendly and the kids play area kept my children entertained while we enjoyed our meal. Will definitely come back!",
  },
];

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [formData, setFormData] = useState({
    name: "",
    rating: 5,
    text: "",
  });

  const averageRating = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.text.trim()) {
      alert("Please fill in all fields");
      return;
    }

    const newReview: Review = {
      id: Date.now().toString(),
      name: formData.name,
      date: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }),
      rating: formData.rating,
      text: formData.text,
    };

    setReviews([newReview, ...reviews]);
    setFormData({ name: "", rating: 5, text: "" });
    alert("Thank you for your review!");
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRatingChange = (rating: number) => {
    setFormData((prev) => ({ ...prev, rating }));
  };

  return (
    <>
      <Navbar />
      <hr className="border-t border-stone-200" />
      
      <div className="min-h-screen bg-white">
        {/* Header */}
        <div className="bg-stone-50 py-12 md:py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
            <p className="text-[#E67E22] font-semibold text-sm uppercase tracking-wider mb-2">
              Customer Reviews
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-[#0F172A] mb-2">
              What Our Guests
              <br />
              <span className="text-[#E67E22]">Are Saying</span>
            </h1>

            {/* Rating Summary */}
            <div className="flex items-center justify-center gap-3 mt-6">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={24}
                    className="fill-[#E67E22] text-[#E67E22]"
                  />
                ))}
              </div>
              <span className="text-xl font-semibold text-[#0F172A]">
                {averageRating} ({reviews.length} reviews)
              </span>
            </div>

            <p className="text-stone-600 mt-4 text-lg">
              Real experiences from real people who love our food
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* All Reviews */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-[#0F172A] mb-8">
                All Reviews ({reviews.length})
              </h2>

              <div className="space-y-6">
                {reviews.map((review) => (
                  <div
                    key={review.id}
                    className="bg-white p-6 rounded-xl shadow-sm border border-stone-200 hover:shadow-md transition-all"
                  >
                    {/* Review Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-[#E67E22] rounded-full flex items-center justify-center">
                          <User size={24} className="text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-[#0F172A]">
                            {review.name}
                          </h3>
                          <p className="text-stone-500 text-sm">{review.date}</p>
                        </div>
                      </div>

                      {/* Stars */}
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={16}
                            className={`${
                              i < review.rating
                                ? "fill-[#E67E22] text-[#E67E22]"
                                : "text-stone-300"
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Review Text */}
                    <p className="text-stone-700 leading-relaxed">
                      {review.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Review Form */}
            <div className="lg:col-span-1">
              <div className="bg-stone-50 p-6 rounded-xl border border-stone-200 sticky top-20">
                <h3 className="text-xl font-bold text-[#0F172A] mb-6">
                  Share Your Experience
                </h3>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name Input */}
                  <div>
                    <label className="block text-sm font-semibold text-[#0F172A] mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your name"
                      className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E67E22] bg-white"
                      required
                    />
                  </div>

                  {/* Rating Input */}
                  <div>
                    <label className="block text-sm font-semibold text-[#0F172A] mb-2">
                      Your Rating *
                    </label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => handleRatingChange(star)}
                          className="transition-transform hover:scale-110"
                        >
                          <Star
                            size={28}
                            className={`${
                              star <= formData.rating
                                ? "fill-[#E67E22] text-[#E67E22]"
                                : "text-stone-300"
                            } cursor-pointer`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Review Text */}
                  <div>
                    <label className="block text-sm font-semibold text-[#0F172A] mb-2">
                      Your Review *
                    </label>
                    <textarea
                      name="text"
                      value={formData.text}
                      onChange={handleInputChange}
                      placeholder="Tell us about your experience..."
                      rows={5}
                      className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#E67E22] bg-white resize-none"
                      required
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-[#E67E22] hover:bg-[#D26A0D] text-white py-3 rounded-lg font-semibold transition-all"
                  >
                    Submit Review
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
