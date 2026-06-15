import { ShieldCheck, Heart, Award, Leaf } from "lucide-react";

const Values = () => {
  const clinicalValues = [
    {
      title: "Medis Terpercaya",
      description: "Seluruh prosedur diawasi langsung oleh dokter profesional dan bersertifikat.",
      icon: ShieldCheck,
    },
    {
      title: "Pelayanan Sepenuh Hati",
      description: "Tim terapis kami yang ramah siap memberikan pengalaman perawatan yang menenangkan.",
      icon: Heart,
    },
    {
      title: "Kualitas Premium",
      description: "Kami menggunakan peralatan medis sterilisasi tinggi dan produk skincare terbaik.",
      icon: Award,
    },
    {
      title: "Hasil Alami",
      description: "Mengedepankan estetika yang natural untuk menonjolkan kecantikan asli Anda.",
      icon: Leaf,
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {clinicalValues.map((value, index) => (
            <div key={index} className="flex flex-col items-center text-center space-y-4 group">
              <div className="w-16 h-16 rounded-3xl bg-[#fdfcfb] flex items-center justify-center text-[#d4af37] border border-[#d4af37]/10 transition-all duration-500 group-hover:bg-[#d4af37] group-hover:text-white group-hover:scale-110 shadow-sm">
                <value.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-serif text-[#1a1a1a]">{value.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-[200px] font-sans">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Values;
