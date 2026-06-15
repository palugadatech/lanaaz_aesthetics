import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

const CTA = () => {
  const openWA = () => {
    window.open("https://wa.me/6285159194417", "_blank");
  };

  return (
    <section className="py-20 bg-[#d4af37]">
      <div className="container mx-auto px-4 text-center space-y-8">
        <h2 className="text-3xl md:text-5xl font-serif text-white leading-tight">
          Manjakan Kulitmu & Dapatkan Pancaran <br className="hidden md:block" /> Natural Terbaikmu Hari Ini.
        </h2>
        <Button 
          onClick={openWA}
          variant="secondary"
          className="bg-white text-[#d4af37] hover:bg-gray-100 px-10 py-7 text-xl rounded-full transition-all shadow-xl flex gap-3 items-center mx-auto"
        >
          <MessageCircle className="w-6 h-6" />
          Hubungi via WhatsApp
        </Button>
      </div>
    </section>
  );
};

export default CTA;
