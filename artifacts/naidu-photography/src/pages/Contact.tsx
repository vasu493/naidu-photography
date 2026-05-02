import { useState } from "react";
import { MapPin, Phone, Mail, Send, Loader2, CheckCircle, AlertCircle } from "lucide-react";

type FormStatus = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json() as { success: boolean; error?: string };
      if (data.success) {
        setStatus("success");
        setForm({ name: "", email: "", phone: "", message: "" });
        setTimeout(() => setStatus("idle"), 6000);
      } else {
        setStatus("error");
        setErrorMsg(data.error ?? "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please check your connection and try again.");
    }
  };

  return (
    <div>
      {/* Page Header */}
      <div
        className="relative h-48 sm:h-64 md:h-72 flex items-end pb-8 md:pb-10 bg-cover bg-center"
        style={{ backgroundImage: "url('/img/breadcrumb-bg.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 w-full">
          <p className="text-yellow-400 text-xs tracking-[0.3em] uppercase font-semibold mb-2">Reach Out</p>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
            Contact Us
          </h1>
        </div>
      </div>

      {/* Contact Info Cards */}
      <section className="py-10 sm:py-14 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Address */}
            <div className="group flex items-start gap-4 p-5 border border-white/10 hover:border-yellow-400/40 transition-all bg-zinc-900/50">
              <div className="w-11 h-11 border border-yellow-400/30 flex items-center justify-center flex-shrink-0 group-hover:bg-yellow-400 group-hover:border-yellow-400 transition-all duration-300">
                <MapPin className="w-4 h-4 text-yellow-400 group-hover:text-black transition-colors" />
              </div>
              <div>
                <h4 className="text-white font-semibold text-sm tracking-wide mb-1">Address</h4>
                <p className="text-white/50 text-sm leading-relaxed">Atchuthapuram, Visakhapatnam<br />Andhra Pradesh, India</p>
              </div>
            </div>

            {/* Phone */}
            <a href="tel:+919502004542" className="group flex items-start gap-4 p-5 border border-white/10 hover:border-yellow-400/40 transition-all bg-zinc-900/50">
              <div className="w-11 h-11 border border-yellow-400/30 flex items-center justify-center flex-shrink-0 group-hover:bg-yellow-400 group-hover:border-yellow-400 transition-all duration-300">
                <Phone className="w-4 h-4 text-yellow-400 group-hover:text-black transition-colors" />
              </div>
              <div>
                <h4 className="text-white font-semibold text-sm tracking-wide mb-1">Phone</h4>
                <p className="text-yellow-400/80 text-sm">9502004542</p>
                <p className="text-white/50 text-sm mt-0.5">7659916273</p>
              </div>
            </a>

            {/* Email */}
            <a href="mailto:naiduphotography1@gmail.com" className="group flex items-start gap-4 p-5 border border-white/10 hover:border-yellow-400/40 transition-all bg-zinc-900/50">
              <div className="w-11 h-11 border border-yellow-400/30 flex items-center justify-center flex-shrink-0 group-hover:bg-yellow-400 group-hover:border-yellow-400 transition-all duration-300">
                <Mail className="w-4 h-4 text-yellow-400 group-hover:text-black transition-colors" />
              </div>
              <div>
                <h4 className="text-white font-semibold text-sm tracking-wide mb-1">Email</h4>
                <p className="text-white/50 text-xs leading-relaxed break-all">naiduphotography1@gmail.com</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Map + Form */}
      <section className="py-10 sm:py-16 bg-black">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">

            {/* Map — stacks below form on mobile, appears first on desktop */}
            <div className="order-2 lg:order-1 overflow-hidden border border-white/10" style={{ minHeight: "300px" }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.227641306669!2d82.87859357513572!3d17.44403500145756!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a39a1c4f113efd9%3A0xcdf81ddf010d843f!2sNaidu%20Photography!5e0!3m2!1sen!2sin!4v1713511407765!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, display: "block", minHeight: "300px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Naidu Photography Location"
              />
            </div>

            {/* Form — appears first on mobile */}
            <div className="order-1 lg:order-2">
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-1.5" style={{ fontFamily: "'Playfair Display', serif" }}>
                Get in Touch
              </h3>
              <p className="text-white/40 text-sm mb-6">
                Tell us about your event and we'll get back to you within 24 hours.
              </p>

              {/* Success */}
              {status === "success" && (
                <div className="mb-5 p-4 bg-green-500/10 border border-green-500/30 flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-green-400 text-sm font-semibold">Message sent successfully!</p>
                    <p className="text-green-400/70 text-xs mt-0.5">We'll get back to you within 24 hours.</p>
                  </div>
                </div>
              )}

              {/* Error */}
              {status === "error" && (
                <div className="mb-5 p-4 bg-red-500/10 border border-red-500/30 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                  <p className="text-red-400 text-sm">{errorMsg}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-3.5">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  disabled={status === "sending"}
                  className="w-full bg-zinc-900 border border-white/15 text-white placeholder-white/30 px-4 py-3.5 text-sm focus:outline-none focus:border-yellow-400/60 transition-colors disabled:opacity-50"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  disabled={status === "sending"}
                  className="w-full bg-zinc-900 border border-white/15 text-white placeholder-white/30 px-4 py-3.5 text-sm focus:outline-none focus:border-yellow-400/60 transition-colors disabled:opacity-50"
                />
                <input
                  type="tel"
                  placeholder="Phone Number (optional)"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  disabled={status === "sending"}
                  className="w-full bg-zinc-900 border border-white/15 text-white placeholder-white/30 px-4 py-3.5 text-sm focus:outline-none focus:border-yellow-400/60 transition-colors disabled:opacity-50"
                />
                <textarea
                  placeholder="Tell us about your event (date, type, location)..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={5}
                  required
                  disabled={status === "sending"}
                  className="w-full bg-zinc-900 border border-white/15 text-white placeholder-white/30 px-4 py-3.5 text-sm focus:outline-none focus:border-yellow-400/60 transition-colors resize-none disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full py-4 bg-yellow-400 text-black text-xs font-bold tracking-[0.2em] uppercase hover:bg-yellow-300 active:bg-yellow-500 transition-colors duration-200 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </button>
              </form>

              {/* Quick contact strip */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3 mt-6 pt-6 border-t border-white/10">
                <a
                  href="https://wa.me/919502004542"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-green-400 text-xs font-semibold hover:text-green-300 transition-colors"
                >
                  <svg viewBox="0 0 32 32" className="w-4 h-4" fill="currentColor">
                    <path d="M16 0C7.163 0 0 7.163 0 16c0 2.822.736 5.477 2.027 7.788L0 32l8.424-2.009A15.942 15.942 0 0016 32c8.837 0 16-7.163 16-16S24.837 0 16 0zm7.27 19.442c-.398-.199-2.355-1.162-2.72-1.295-.365-.133-.631-.199-.897.2-.266.398-1.03 1.295-1.263 1.56-.232.265-.465.299-.863.1-.398-.2-1.682-.62-3.203-1.978-1.184-1.056-1.983-2.361-2.215-2.759-.232-.398-.025-.613.175-.811.18-.178.398-.465.597-.697.2-.232.266-.398.399-.664.132-.265.066-.498-.034-.697-.1-.2-.897-2.162-1.23-2.96-.323-.778-.651-.672-.897-.685l-.764-.013c-.266 0-.697.1-1.063.498-.365.398-1.395 1.362-1.395 3.324s1.429 3.854 1.628 4.12c.2.265 2.812 4.292 6.813 6.019.952.411 1.695.657 2.274.84.955.304 1.824.261 2.511.159.766-.115 2.355-.963 2.688-1.893.332-.93.332-1.727.232-1.893-.1-.166-.365-.265-.763-.464z" />
                  </svg>
                  WhatsApp Us
                </a>
                <a href="https://www.instagram.com/naiduphotography1/" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-yellow-400 text-xs tracking-widest uppercase transition-colors">Instagram</a>
                <a href="https://www.facebook.com/naiduphotography1" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-yellow-400 text-xs tracking-widest uppercase transition-colors">Facebook</a>
                <a href="https://www.youtube.com/@Naiduphotography" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-yellow-400 text-xs tracking-widest uppercase transition-colors">YouTube</a>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
