// src/components/Gallery.tsx
export default function Gallery() {
  const images = [
    { src: '/maindiningarea.jpg', alt: 'Main Dining Area' },
    { src: '/familybooths.jpg', alt: 'Family Booths' },
    { src: '/eveningambience.jpg', alt: 'Evening Ambiance' },
  ];

  return (
    <section className="py-16 bg-stone-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-serif text-center mb-4 text-stone-800">Our Spacious Dining Hall</h2>
        <p className="text-center text-stone-600 mb-12 max-w-2xl mx-auto">
          Experience comfort and tradition in our thoughtfully designed space, 
          perfect for large family gatherings and intimate dinners.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {images.map((img, index) => (
            <div key={index} className="overflow-hidden rounded-xl shadow-lg group">
              <img 
                src={img.src} 
                alt={img.alt}
                className="w-full h-72 object-cover transform transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}