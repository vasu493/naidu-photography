import Header from "./Header";
import Footer from "./Footer";
import { FaWhatsapp, FaInstagram, FaYoutube } from "react-icons/fa";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const whatsappUrl = "https://wa.me/919502004542?text=Hi%2C%20I%20found%20your%20website%20and%20I'm%20interested%20in%20your%20photography%20services!";

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>{children}</main>
      <Footer />

      {/* Floating Social Media Buttons */}
      <div className="fixed bottom-6 right-5 z-50 flex flex-col gap-4 items-center">
        {/* YouTube */}
        <a
          href="https://www.youtube.com/@Naiduphotography"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="YouTube Channel"
          className="relative flex items-center justify-center w-14 h-14 rounded-full shadow-lg hover:scale-110 active:scale-95 transition-transform duration-200 bg-[#FF0000] text-white shadow-red-900/40"
        >
          <FaYoutube className="w-8 h-8" />
        </a>

        {/* Instagram */}
        <a
          href="https://www.instagram.com/naiduphotography1/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram Profile"
          className="relative flex items-center justify-center w-14 h-14 rounded-full shadow-lg hover:scale-110 active:scale-95 transition-transform duration-200 text-white shadow-pink-900/40 bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600"
        >
          <FaInstagram className="w-8 h-8" />
        </a>

        {/* WhatsApp */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="relative flex items-center justify-center w-14 h-14 rounded-full shadow-lg hover:scale-110 active:scale-95 transition-transform duration-200 text-white shadow-green-900/40"
          style={{ backgroundColor: "#25D366" }}
        >
          <FaWhatsapp className="w-8 h-8 z-10 relative" />
          {/* Pulse ring */}
          <span
            className="absolute inset-0 rounded-full animate-ping opacity-40"
            style={{ backgroundColor: "#25D366" }}
          />
        </a>
      </div>
    </div>
  );
}
