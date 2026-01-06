"use client";
import { Star } from "lucide-react";

interface Review {
  id: string;
  name: string;
  date: string;
  rating: number;
  text: string;
}

const reviews: Review[] = [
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

export default function CustomerReviews() {
  const averageRating = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1);

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-[#E67E22] font-semibold text-sm uppercase tracking-wider mb-2">
            Customer Reviews
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mb-4">
            What Our Guests Say
          </h2>

          {/* Rating Summary */}
          <div className="flex items-center justify-center gap-2">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={20}
                  className="fill-[#E67E22] text-[#E67E22]"
                />
              ))}
            </div>
            <span className="text-lg font-semibold text-[#0F172A]">
              {averageRating} ({reviews.length} reviews)
            </span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-stone-50 rounded-xl p-6 shadow-sm border border-stone-100 hover:shadow-md transition-all"
            >
              {/* Rating Stars */}
              <div className="flex gap-1 mb-3">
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

              {/* Review Text */}
              <p className="text-stone-700 text-sm mb-4 line-clamp-4">
                {review.text}
              </p>

              {/* Reviewer Info */}
              <div className="border-t border-stone-200 pt-4">
                <h4 className="font-semibold text-[#0F172A] text-sm">
                  {review.name}
                </h4>
                <p className="text-stone-500 text-xs">{review.date}</p>
              </div>
            </div>
          ))}
        </div>

        {/* View All Reviews Button */}
        <div className="flex justify-center">
          <a href="/reviews" className="border-2 border-[#E67E22] text-[#E67E22] px-8 py-3 rounded-lg font-semibold hover:bg-[#E67E22] hover:text-white transition-all">
            View All Reviews
          </a>
        </div>
      </div>
    </section>
  );
}
