import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Values from "./components/Values";
import Testimonial from "./components/Testimonial";
import BookingForm from "./components/BookingForm";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import WhatsAppFloatingButton from "./components/WhatsAppFloatingButton";

function App() {
  return (
    <main className="min-h-screen font-sans bg-white selection:bg-[#d4af37]/30">
      <Hero />
      <About />
      <Services />
      <Values />
      <Testimonial />
      <BookingForm />
      <CTA />
      <Footer />
      <WhatsAppFloatingButton />
    </main>
  );
}

export default App;
