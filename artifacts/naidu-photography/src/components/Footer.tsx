import { Link } from "wouter";
import { FaInstagram, FaYoutube, FaFacebook, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/img/naidu-logo.png" alt="Naidu Photography" className="h-14 w-14 object-contain rounded-full" />
            </div>
            <p className="text-white/50 text-sm leading-relaxed">
              Turning Moments into Memories. Based in Visakhapatnam, India — capturing life's most cherished celebrations.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold tracking-[0.15em] uppercase text-xs mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/portfolio", label: "Portfolio" },
                { href: "/services", label: "Services" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-white/50 hover:text-yellow-400 text-sm transition-colors tracking-wide">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold tracking-[0.15em] uppercase text-xs mb-5">Services</h4>
            <ul className="space-y-3 text-white/50 text-sm">
              <li>Scriptwriting & Shooting</li>
              <li>Motion Graphics</li>
              <li>Video & Photo Editing</li>
              <li>Color Grading</li>
              <li>Live Streaming & LED Wall</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold tracking-[0.15em] uppercase text-xs mb-5">Contact</h4>
            <ul className="space-y-3 text-white/50 text-sm">
              <li>Atchuthapuram, Visakhapatnam</li>
              <li>
                <a href="tel:+919502004542" className="hover:text-yellow-400 transition-colors">9502004542</a>
              </li>
              <li>
                <a href="tel:+917659916273" className="hover:text-yellow-400 transition-colors">7659916273</a>
              </li>
              <li>
                <a href="mailto:naiduphotography1@gmail.com" className="hover:text-yellow-400 transition-colors break-all">
                  naiduphotography1@gmail.com
                </a>
              </li>
            </ul>
            <div className="flex gap-5 mt-5">
              <a href="https://www.instagram.com/naiduphotography1/" target="_blank" rel="noopener noreferrer" data-testid="footer-instagram" className="text-white/40 hover:text-yellow-400 transition-colors" aria-label="Instagram">
                <FaInstagram className="w-5 h-5" />
              </a>
              <a href="https://www.youtube.com/@Naiduphotography" target="_blank" rel="noopener noreferrer" data-testid="footer-youtube" className="text-white/40 hover:text-yellow-400 transition-colors" aria-label="YouTube">
                <FaYoutube className="w-5 h-5" />
              </a>
              <a href="https://www.facebook.com/naiduphotography1" target="_blank" rel="noopener noreferrer" data-testid="footer-facebook" className="text-white/40 hover:text-yellow-400 transition-colors" aria-label="Facebook">
                <FaFacebook className="w-5 h-5" />
              </a>
              <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" data-testid="footer-whatsapp" className="text-white/40 hover:text-yellow-400 transition-colors" aria-label="WhatsApp">
                <FaWhatsapp className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs tracking-wide">
            &copy; {new Date().getFullYear()} Naidu Photography. All rights reserved.
          </p>
          <p className="text-white/20 text-xs">Atchuthapuram, Visakhapatnam, India</p>
        </div>
      </div>
    </footer>
  );
}
