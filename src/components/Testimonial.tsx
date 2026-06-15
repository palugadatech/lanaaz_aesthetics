import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    text: "Definitely will comeback sih, treatment nya bgs, therapist nya ramah & baik2 bgt, harganyapun msh affordable bgt buat hasil yg sebagus itu😍🤍",
    author: "Pasien Lanaaz",
  },
  {
    text: "Suka banget sama pelayanan nya sangat ramah dan detail, untuk tempat nya bagus dan hommy banget... Semua nya profesional suka suka banget treatment di lanaaz.",
    author: "Pasien Lanaaz",
  },
  {
    text: "Pas 1X PRP langsung pudar dan jerawat ga dateng lagi. Threadliftnya juga mantep, awet banget 🥹🫶🩵 Pelayanan luar biasa, dokternya cantik baik dan ramah...",
    author: "Pasien Lanaaz",
  },
  {
    text: "Baru kali ini treatment dengan harga murah. Saya dan suami saya treatment bareng bener bener sampe tidur pules, semua karyawannya ramah...",
    author: "Pasien Lanaaz",
  },
];

const Testimonial = () => {
  return (
    <section className="py-20 bg-[#fdfcfb]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-sm uppercase tracking-[0.3em] text-[#d4af37] font-semibold">Testimonial</h2>
          <h3 className="text-3xl md:text-4xl font-serif text-[#2c2c2c]">Ulasan Bintang 5</h3>
          <div className="flex justify-center gap-1 text-[#d4af37]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-current" />
            ))}
          </div>
          <p className="text-gray-500">Berdasarkan ulasan asli dari Google Maps</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((t, index) => (
            <Card key={index} className="border-none shadow-sm bg-white relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-[#d4af37]" />
              <CardContent className="pt-8 pb-8">
                <p className="text-gray-700 italic mb-4 leading-relaxed">"{t.text}"</p>
                <p className="text-sm font-semibold text-[#d4af37]">— {t.author}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
