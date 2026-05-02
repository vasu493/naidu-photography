import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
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
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link href="/" data-testid="link-logo" className="flex items-center gap-3">
          <img src="/img/logo.png" alt="Naidu Photography" className="h-10 object-contain" />
          <div className="hidden sm:block">
            <p className="text-white font-bold text-sm tracking-[0.15em] uppercase leading-none">Naidu</p>
            <p className="text-yellow-400 text-xs tracking-[0.2em] uppercase">Photography</p>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8" data-testid="nav-desktop">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              data-testid={`nav-link-${link.label.toLowerCase()}`}
              className={`text-xs font-semibold tracking-[0.2em] uppercase transition-colors duration-300 ${
                location === link.href
                  ? "text-yellow-400"
                  : "text-white/80 hover:text-yellow-400"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <a
            href="https://www.facebook.com/naiduphotography1"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="social-facebook"
            className="text-white/60 hover:text-yellow-400 transition-colors text-sm"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
          </a>
          <a
            href="https://www.instagram.com/naiduphotography1/"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="social-instagram"
            className="text-white/60 hover:text-yellow-400 transition-colors"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" fill="black"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke="black" strokeWidth="2" strokeLinecap="round"/></svg>
          </a>
          <a
            href="https://www.youtube.com/@Naiduphotography"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="social-youtube"
            className="text-white/60 hover:text-yellow-400 transition-colors"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="black"/></svg>
          </a>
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
          <div className="flex items-center gap-5 mt-6 pt-6 border-t border-white/10">
            <a href="https://www.facebook.com/naiduphotography1" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-yellow-400 text-sm">Facebook</a>
            <a href="https://www.instagram.com/naiduphotography1/" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-yellow-400 text-sm">Instagram</a>
            <a href="https://www.youtube.com/@Naiduphotography" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-yellow-400 text-sm">YouTube</a>
          </div>
        </div>
      )}
    </header>
  );
}
