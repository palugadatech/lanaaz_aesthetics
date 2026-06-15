import { Button } from "@/components/ui/button";

const Hero = () => {
  const scrollToBooking = () => {
    const bookingSection = document.getElementById("booking");
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center bg-[#fdfcfb] overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2070&auto=format&fit=crop" 
          alt="Luxury Clinic Background" 
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#fdfcfb] via-[#fdfcfb]/80 to-transparent" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl">
          <h2 className="text-[#d4af37] font-sans tracking-[0.4em] uppercase text-sm mb-4 font-semibold animate-in fade-in slide-in-from-left duration-700">
            Welcome to Lanaaz Aesthetics
          </h2>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-[#1a1a1a] mb-8 leading-[1.1]">
            Elevate Your <br />
            <span className="italic text-[#d4af37]">Natural Beauty</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-500 max-w-xl mb-10 font-sans leading-relaxed">
            Pancarkan pesona alami Anda dengan perawatan medis eksklusif dan sentuhan profesional di jantung Kota Bandung.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              onClick={scrollToBooking}
              className="bg-[#d4af37] hover:bg-[#b8962e] text-white px-10 py-7 text-lg rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl"
            >
              Reservasi Perawatan
            </Button>
            <Button 
              variant="outline"
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              className="border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37]/5 px-10 py-7 text-lg rounded-full"
            >
              Lihat Layanan
            </Button>
          </div>
        </div>
      </div>

      {/* Modern Decor */}
      <div className="absolute right-[-10%] top-[10%] w-[500px] h-[500px] bg-[#d4af37]/5 rounded-full blur-3xl" />
    </section>
  );
};

export default Hero;
