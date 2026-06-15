import { Share2, Link as LinkIcon, MapPin, Clock, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#111111] text-gray-400 pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="space-y-8">
            <h4 className="text-3xl font-serif text-white tracking-tight">Lanaaz <span className="text-[#d4af37]">Aesthetics</span></h4>
            <p className="text-sm leading-relaxed font-sans">
              Menghadirkan standar baru dalam perawatan kecantikan medis di Bandung. Elegan, higienis, dan berfokus pada hasil alami yang memukau.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#d4af37] hover:border-[#d4af37] hover:text-white transition-all duration-300">
                <LinkIcon className="w-5 h-5" />
              </a>
              <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#d4af37] hover:border-[#d4af37] hover:text-white transition-all duration-300">
                <Share2 className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="space-y-8">
            <h4 className="text-lg font-sans font-bold text-white uppercase tracking-widest">Kontak & Lokasi</h4>
            <ul className="space-y-6 text-sm">
              <li className="flex gap-4">
                <MapPin className="w-5 h-5 text-[#d4af37] shrink-0" />
                <span className="leading-relaxed">Jl. Garuda No.64, Garuda, Kec. Andir, Kota Bandung, Jawa Barat 40184</span>
              </li>
              <li className="flex gap-4">
                <Phone className="w-5 h-5 text-[#d4af37] shrink-0" />
                <span className="text-white font-medium">+62 851-5919-4417</span>
              </li>
            </ul>
          </div>

          <div className="space-y-8">
            <h4 className="text-lg font-sans font-bold text-white uppercase tracking-widest">Jam Operasional</h4>
            <ul className="space-y-6 text-sm font-sans">
              <li className="flex gap-4">
                <Clock className="w-5 h-5 text-[#d4af37] shrink-0" />
                <div>
                  <p className="text-white">Selasa – Minggu</p>
                  <p className="text-gray-500 mt-1 italic">10.00 – 17.30 WIB</p>
                </div>
              </li>
              <li className="flex gap-4">
                <Clock className="w-5 h-5 text-red-500 shrink-0" />
                <div>
                  <p className="text-white">Senin</p>
                  <p className="text-red-500 font-bold text-xs uppercase tracking-widest mt-1">Tutup</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="space-y-8">
            <h4 className="text-lg font-sans font-bold text-white uppercase tracking-widest">Google Maps</h4>
            <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 group">
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop" 
                alt="Map Placeholder" 
                className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
              />
              <a 
                href="https://maps.app.goo.gl/u7zZz7z7z7z7z7z7z" 
                target="_blank" 
                rel="noreferrer"
                className="absolute inset-0 flex items-center justify-center bg-black/40 text-white font-sans text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              >
                Buka Peta
              </a>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 text-center text-xs text-gray-600 tracking-widest uppercase font-sans">
          <p>© 2026 Lanaaz Aesthetics. All Rights Reserved. <br className="sm:hidden" /> Crafted with Elegance.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
