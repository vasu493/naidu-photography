import { useState } from "react";
import { MapPin, Phone, Mail, Send } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div>
      {/* Page Header */}
      <div
        className="relative h-56 md:h-72 flex items-end pb-10 bg-cover bg-center"
        style={{ backgroundImage: "url('/img/breadcrumb-bg.jpg')" }}
        data-testid="section-breadcrumb"
      >
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <p className="text-yellow-400 text-xs tracking-[0.3em] uppercase font-semibold mb-2">Reach Out</p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
            Contact Us
          </h1>
        </div>
      </div>

      {/* Contact Info Cards */}
      <section className="py-16 bg-zinc-950" data-testid="section-contact-info">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="group flex items-start gap-5 p-6 border border-white/10 hover:border-yellow-400/40 transition-all bg-zinc-900/50" data-testid="contact-address">
              <div className="w-12 h-12 border border-yellow-400/30 flex items-center justify-center flex-shrink-0 group-hover:bg-yellow-400 group-hover:border-yellow-400 transition-all duration-300">
                <MapPin className="w-5 h-5 text-yellow-400 group-hover:text-black transition-colors" />
              </div>
              <div>
                <h4 className="text-white font-semibold text-sm tracking-wide mb-2">Address</h4>
                <p className="text-white/50 text-sm leading-relaxed">Atchuthapuram, Visakhapatnam<br />Andhra Pradesh, India</p>
              </div>
            </div>

            <div className="group flex items-start gap-5 p-6 border border-white/10 hover:border-yellow-400/40 transition-all bg-zinc-900/50" data-testid="contact-phone">
              <div className="w-12 h-12 border border-yellow-400/30 flex items-center justify-center flex-shrink-0 group-hover:bg-yellow-400 group-hover:border-yellow-400 transition-all duration-300">
                <Phone className="w-5 h-5 text-yellow-400 group-hover:text-black transition-colors" />
              </div>
              <div>
                <h4 className="text-white font-semibold text-sm tracking-wide mb-2">Phone</h4>
                <a href="tel:+919502004542" className="text-white/50 text-sm hover:text-yellow-400 transition-colors block">9502004542</a>
                <a href="tel:+917659916273" className="text-white/50 text-sm hover:text-yellow-400 transition-colors block mt-1">7659916273</a>
              </div>
            </div>

            <div className="group flex items-start gap-5 p-6 border border-white/10 hover:border-yellow-400/40 transition-all bg-zinc-900/50" data-testid="contact-email">
              <div className="w-12 h-12 border border-yellow-400/30 flex items-center justify-center flex-shrink-0 group-hover:bg-yellow-400 group-hover:border-yellow-400 transition-all duration-300">
                <Mail className="w-5 h-5 text-yellow-400 group-hover:text-black transition-colors" />
              </div>
              <div>
                <h4 className="text-white font-semibold text-sm tracking-wide mb-2">Email</h4>
                <a href="mailto:naiduphotography1@gmail.com" className="text-white/50 text-sm hover:text-yellow-400 transition-colors break-all">
                  naiduphotography1@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map + Form */}
      <section className="py-16 bg-black" data-testid="section-contact-form">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Map */}
            <div className="relative overflow-hidden border border-white/10" style={{ minHeight: "450px" }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.227641306669!2d82.87859357513572!3d17.44403500145756!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a39a1c4f113efd9%3A0xcdf81ddf010d843f!2sNaidu%20Photography!5e0!3m2!1sen!2sin!4v1713511407765!5m2!1sen!2sin"
                width="100%"
                height="450"
                style={{ border: 0, display: "block" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Naidu Photography Location"
                data-testid="map-iframe"
              />
            </div>

            {/* Form */}
            <div>
              <h3 className="font-serif text-3xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                Get in Touch
              </h3>
              <p className="text-white/40 text-sm mb-8">
                Tell us about your event and we'll get back to you within 24 hours.
              </p>

              {submitted && (
                <div className="mb-6 p-4 bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 text-sm" data-testid="form-success">
                  Thank you! We'll get back to you soon.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4" data-testid="form-contact">
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                    data-testid="input-name"
                    className="w-full bg-zinc-900 border border-white/15 text-white placeholder-white/30 px-5 py-3.5 text-sm focus:outline-none focus:border-yellow-400/60 transition-colors"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                    data-testid="input-email"
                    className="w-full bg-zinc-900 border border-white/15 text-white placeholder-white/30 px-5 py-3.5 text-sm focus:outline-none focus:border-yellow-400/60 transition-colors"
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    data-testid="input-phone"
                    className="w-full bg-zinc-900 border border-white/15 text-white placeholder-white/30 px-5 py-3.5 text-sm focus:outline-none focus:border-yellow-400/60 transition-colors"
                  />
                </div>
                <div>
                  <textarea
                    placeholder="Tell us about your event..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={5}
                    required
                    data-testid="input-message"
                    className="w-full bg-zinc-900 border border-white/15 text-white placeholder-white/30 px-5 py-3.5 text-sm focus:outline-none focus:border-yellow-400/60 transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  data-testid="button-submit"
                  className="w-full py-4 bg-yellow-400 text-black text-xs font-bold tracking-[0.2em] uppercase hover:bg-yellow-300 transition-colors duration-300 flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>

              {/* Social Links */}
              <div className="flex items-center gap-6 mt-8 pt-8 border-t border-white/10">
                <a href="https://www.facebook.com/naiduphotography1" target="_blank" rel="noopener noreferrer" data-testid="social-facebook" className="text-white/40 hover:text-yellow-400 text-xs tracking-[0.2em] uppercase transition-colors">Facebook</a>
                <a href="https://www.instagram.com/naiduphotography1/" target="_blank" rel="noopener noreferrer" data-testid="social-instagram" className="text-white/40 hover:text-yellow-400 text-xs tracking-[0.2em] uppercase transition-colors">Instagram</a>
                <a href="https://www.youtube.com/@Naiduphotography" target="_blank" rel="noopener noreferrer" data-testid="social-youtube" className="text-white/40 hover:text-yellow-400 text-xs tracking-[0.2em] uppercase transition-colors">YouTube</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
