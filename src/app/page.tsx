import Hero from "@/components/Hero";
import Gallery from "@/components/Gallery";
import Location from "@/components/Location";
import BookingForm from "@/components/BookingForm";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <hr className="border-t border-stone-200" />
      
      {/* BOLD HERO SECTION */}
      <section className="relative px-4 md:px-20 py-16 md:py-24 text-center bg-cover bg-center" style={{backgroundImage: 'url("https://images.unsplash.com/photo-1742281257707-0c7f7e5ca9c6?q=80&w=1111&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D")'}}>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative max-w-4xl mx-auto z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-4">
            Family Restaurant on Pune–Satara Highway
          </h1>
          <p className="text-lg md:text-xl text-gray-300 font-semibold tracking-wide">
            Clean Food • Spacious Parking • Hygienic Washrooms
          </p>
        </div>
      </section>
      
      <Hero />
      <Location />
      <Gallery />
      <div id="booking">
        <BookingForm />
      </div>
      
    </main>
  );
}