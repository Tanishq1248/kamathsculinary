"use client";

export default function Location() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0F172A] mb-3">
            📍 Visit Us
          </h2>
          <p className="text-stone-600 text-lg">Find us on Pune–Satara Highway</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left Side - Location Details */}
          <div className="space-y-6">
            {/* Location Address */}
            <div className="flex gap-4 items-start">
              <span className="text-3xl">📍</span>
              <div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-1">Address</h3>
                <p className="text-stone-600">
                  Khadki, Chincholi<br />
                  Maharashtra 413130<br />
                  <span className="font-semibold text-[#E67E22]">Pune–Satara Highway</span>
                </p>
              </div>
            </div>

            {/* Parking */}
            <div className="flex gap-4 items-start">
              <span className="text-3xl">🚗</span>
              <div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-1">Parking</h3>
                <p className="text-stone-600">
                  Large spacious parking available<br />
                  for cars, SUVs & buses
                </p>
              </div>
            </div>

            {/* Washrooms */}
            <div className="flex gap-4 items-start">
              <span className="text-3xl">🚻</span>
              <div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-1">Facilities</h3>
                <p className="text-stone-600">
                  Clean & hygienic washrooms<br />
                  Well-maintained facilities
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-4 items-start">
              <span className="text-3xl">🕒</span>
              <div>
                <h3 className="text-xl font-bold text-[#0F172A] mb-1">Opening Hours</h3>
                <p className="text-stone-600">
                  <span className="font-semibold">Mon – Fri:</span> 11:00 AM – 11:00 PM<br />
                  <span className="font-semibold">Sat – Sun:</span> 10:00 AM – 12:00 AM
                </p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <a
                href="tel:+919075013542"
                className="inline-flex items-center justify-center gap-2 bg-[#E67E22] hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 active:scale-95"
                aria-label="Call restaurant"
              >
                <span>📞</span>
                Call Now
              </a>
              <a
                href="https://maps.google.com/?q=Khadki,+Chincholi,+Maharashtra+413130"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#0F172A] hover:bg-stone-800 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 active:scale-95"
                aria-label="Get directions to restaurant"
              >
                <span>🗺️</span>
                Get Directions
              </a>
              <a
                href="/#booking"
                className="inline-flex items-center justify-center gap-2 bg-white border-2 border-[#E67E22] text-[#E67E22] hover:bg-[#E67E22] hover:text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105 active:scale-95"
                aria-label="Book a table"
              >
                <span>📅</span>
                Book Table
              </a>
            </div>
          </div>

          {/* Right Side - Google Maps Embed */}
          <div className="rounded-xl overflow-hidden shadow-lg h-96 sm:h-112.5">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.6534898234!2d74.37853!3d18.51667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bcd9d2f2f2f1%3A0x1234567890ab!2sKhadki%2C%20Chincholi%2C%20Maharashtra%20413130!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{border: 0}}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Kamath's Culinary Hub Location"
              className="w-full h-full"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}

