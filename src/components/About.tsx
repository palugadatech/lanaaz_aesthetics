const About = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <div className="relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop" 
                alt="Clinic Interior" 
                className="rounded-3xl shadow-2xl w-full aspect-[4/5] object-cover"
              />
            </div>
            {/* Decorative frames */}
            <div className="absolute -top-6 -left-6 w-full h-full border border-[#d4af37]/20 rounded-3xl -z-0" />
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-[#d4af37]/10 rounded-full blur-2xl -z-0" />
            
            <div className="absolute -bottom-6 left-12 bg-white p-6 rounded-2xl shadow-xl z-20 hidden sm:block border border-gray-50">
              <p className="text-[#d4af37] text-3xl font-serif font-bold">5.0</p>
              <p className="text-gray-500 text-sm font-sans tracking-wider uppercase">Rating Google</p>
            </div>
          </div>
          
          <div className="lg:w-1/2 space-y-8">
            <div className="space-y-4">
              <h2 className="text-[#d4af37] font-sans tracking-[0.3em] uppercase text-sm font-bold">Tentang Kami</h2>
              <h3 className="text-4xl md:text-5xl font-serif text-[#1a1a1a] leading-tight">
                Kemewahan Perawatan yang <span className="italic">Personal & Terpercaya</span>
              </h3>
            </div>
            
            <p className="text-gray-600 leading-relaxed text-lg font-sans">
              Lanaaz Aesthetics menghadirkan standar baru dalam dunia estetika di Kota Bandung. Dengan mengusung konsep <span className="text-[#d4af37] font-semibold">"Affordable Premium"</span>, kami memastikan setiap pasien mendapatkan perawatan kelas dunia tanpa kompromi.
            </p>
            
            <div className="space-y-6 pt-4">
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 shrink-0 bg-[#d4af37]/10 rounded-full flex items-center justify-center text-[#d4af37] font-serif text-xl italic">1</div>
                <div>
                  <h4 className="font-serif text-[#1a1a1a] text-xl mb-1">Hasil Natural (Natural Look)</h4>
                  <p className="text-gray-500">Fokus kami adalah mempertegas kecantikan asli Anda, bukan mengubahnya secara drastis.</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="w-12 h-12 shrink-0 bg-[#d4af37]/10 rounded-full flex items-center justify-center text-[#d4af37] font-serif text-xl italic">2</div>
                <div>
                  <h4 className="font-serif text-[#1a1a1a] text-xl mb-1">Lingkungan "Hommy" & Higienis</h4>
                  <p className="text-gray-500">Nikmati perawatan dalam suasana yang tenang, bersih, dan nyaman layaknya di rumah sendiri.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
