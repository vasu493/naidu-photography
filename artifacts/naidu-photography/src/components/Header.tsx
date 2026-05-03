import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { FaInstagram, FaYoutube, FaFacebook, FaWhatsapp } from "react-icons/fa";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/services", label: "Services" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-black/95 shadow-lg shadow-black/50 py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="w-full px-6 md:px-10 flex items-center justify-between">
        <Link href="/" data-testid="link-logo" className="flex items-center gap-3">
          <img src="/img/naidu-logo.png" alt="Naidu Photography Logo" className="h-12 w-12 object-contain rounded-full shadow-lg" />
          <span className="font-bold text-lg md:text-xl tracking-wider text-white drop-shadow-md uppercase">Naidu Photography</span>
        </Link>

        <nav className="hidden md:flex items-center gap-10" data-testid="nav-desktop">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              data-testid={`nav-link-${link.label.toLowerCase()}`}
              className={`text-base font-bold tracking-[0.15em] uppercase transition-colors duration-300 drop-shadow-md ${
                location === link.href
                  ? "text-yellow-400"
                  : "text-white/90 hover:text-yellow-400"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <a
            href="https://www.instagram.com/naiduphotography1/"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="nav-button-explore"
            className="px-7 py-3 bg-yellow-400 text-black text-sm font-bold tracking-[0.2em] uppercase hover:bg-yellow-300 transition-colors duration-300"
          >
            Explore
          </a>
          <Link
            href="/contact"
            data-testid="nav-button-contact"
            className="px-7 py-3 border-2 border-yellow-400 text-yellow-400 text-sm font-bold tracking-[0.2em] uppercase hover:bg-yellow-400 hover:text-black transition-colors duration-300"
          >
            Contact Us
          </Link>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white p-2"
          data-testid="button-mobile-menu"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-black/98 border-t border-white/10 px-6 py-6" data-testid="nav-mobile">
          <nav className="flex flex-col gap-5">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                data-testid={`mobile-nav-link-${link.label.toLowerCase()}`}
                className={`text-sm font-semibold tracking-[0.2em] uppercase transition-colors ${
                  location === link.href ? "text-yellow-400" : "text-white/80"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-6 pt-6 border-t border-white/10 flex flex-col gap-4">
            <a
              href="https://www.instagram.com/naiduphotography1/"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="mobile-nav-button-explore"
              className="inline-block w-full text-center px-6 py-4 bg-yellow-400 text-black text-sm font-bold tracking-[0.2em] uppercase hover:bg-yellow-300 transition-colors duration-300"
            >
              Explore
            </a>
            <Link
              href="/contact"
              data-testid="mobile-nav-button-contact"
              className="inline-block w-full text-center px-6 py-4 border-2 border-yellow-400 text-yellow-400 text-sm font-bold tracking-[0.2em] uppercase hover:bg-yellow-400 hover:text-black transition-colors duration-300"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
