import { MessageCircle } from "lucide-react";

const WhatsAppFloatingButton = () => {
  const openWA = () => {
    window.open("https://wa.me/6285159194417", "_blank");
  };

  return (
    <button
      onClick={openWA}
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 flex items-center justify-center group"
      aria-label="Contact via WhatsApp"
    >
      <MessageCircle className="w-8 h-8" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs group-hover:ml-2 transition-all duration-500 ease-in-out font-semibold">
        Chat Admin
      </span>
    </button>
  );
};

export default WhatsAppFloatingButton;
