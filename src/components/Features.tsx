"use client";

export default function Features() {
  const features = [
    {
      icon: "👨‍👩‍👧‍👦",
      title: "Family Friendly",
      description: "Perfect for families with comfortable seating for all ages",
    },
    {
      icon: "✨",
      title: "Clean & Hygienic",
      description: "Highest standards of cleanliness and food safety",
    },
    {
      icon: "🛡️",
      title: "Safe for Kids & Seniors",
      description: "Spacious, accessible facility with safe environment",
    },
    {
      icon: "🪑",
      title: "Spacious Seating",
      description: "Comfortable seating arrangements with ample space",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-linear-to-br from-orange-50 to-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mb-3">
            Why Choose Us?
          </h2>
          <p className="text-stone-600 text-lg max-w-2xl mx-auto">
            We're committed to providing the best dining experience for everyone
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 text-center border border-stone-100"
            >
              {/* Icon */}
              <div className="text-5xl md:text-6xl mb-4">
                {feature.icon}
              </div>

              {/* Checkmark */}
              <div className="inline-block mb-4">
                <span className="text-2xl text-green-500 font-bold">✔</span>
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-[#0F172A] mb-2">
                {feature.title}
              </h3>
              <p className="text-stone-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
