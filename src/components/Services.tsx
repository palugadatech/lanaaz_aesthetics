import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Target, UserCheck, Droplets, Zap, Activity } from "lucide-react";

const services = [
  {
    title: "Facial Luxury",
    description: "Efek instan glowing, kenyal, dan kulit sehat seketika.",
    icon: Sparkles,
    img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Perfect Nose",
    description: "Threadlift & Filler Hidung untuk kontur yang proporsional.",
    icon: Target,
    img: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Filler Dagu",
    description: "Pembentukan kontur wajah V-shape dengan hasil natural.",
    icon: UserCheck,
    img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "PRP Acne",
    description: "Terapi plasma darah efektif untuk bekas jerawat menahun.",
    icon: Droplets,
    img: "https://images.unsplash.com/photo-1629909615184-74f49af3b77a?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Botox Rahang",
    description: "Pengecilan otot rahang untuk wajah lebih tirus dan elegan.",
    icon: Zap,
    img: "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Fat Burner",
    description: "Penghancuran lemak lokal dengan prosedur medis aman.",
    icon: Activity,
    img: "https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=2070&auto=format&fit=crop"
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-[#fdfcfb]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-[#d4af37] font-sans tracking-[0.3em] uppercase text-sm font-bold">Layanan Kami</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-[#1a1a1a]">Katalog Perawatan</h3>
          <p className="text-gray-500 max-w-xl mx-auto font-sans">
            Solusi kecantikan holistik yang menggabungkan teknologi medis terkini dengan keahlian estetik.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <Card key={index} className="border-none shadow-sm hover:shadow-2xl transition-all duration-500 group bg-white rounded-3xl overflow-hidden">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={service.img} 
                  alt={service.title} 
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                <div className="absolute top-6 left-6 w-12 h-12 bg-white/90 backdrop-blur rounded-2xl flex items-center justify-center text-[#d4af37] shadow-lg">
                  <service.icon className="w-6 h-6" />
                </div>
              </div>
              <CardHeader className="pt-8 px-8 pb-2">
                <CardTitle className="font-serif text-2xl text-[#1a1a1a]">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="px-8 pb-8">
                <p className="text-gray-500 font-sans leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
