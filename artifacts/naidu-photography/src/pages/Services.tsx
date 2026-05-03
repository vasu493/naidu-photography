import { Link } from "wouter";
import { useContent } from "@/lib/content";
import { motion } from "framer-motion";
import PageTransition from "@/components/PageTransition";

export default function Services() {
  const { content, loading } = useContent();

  return (
    <PageTransition>
      <div className="overflow-hidden">
      {/* Services Grid */}
      <section className="pt-36 pb-24 bg-zinc-950" data-testid="section-services">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto px-6"
        >
          <div className="max-w-2xl mb-16">
            <p className="text-yellow-400 text-xs tracking-[0.3em] uppercase font-semibold mb-3">What We Do</p>
            <h2 className="font-serif text-4xl font-bold text-white mb-5" style={{ fontFamily: "'Playfair Display', serif" }}>
              Full-Service Visual Production
            </h2>
            <p className="text-white/50 text-sm leading-relaxed">
              We capture your special moments with creativity and heart. From weddings and events to portraits and product shoots, we offer a comprehensive range of photography and videography services to bring your vision to life.
            </p>
          </div>

          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array(6).fill(0).map((_, i) => (
                <div key={i} className="h-48 bg-zinc-900 animate-pulse rounded" />
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {content?.services.map((svc, i) => (
                <motion.div
                  initial={{ opacity: 0, y: 40, rotateX: 10 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  key={svc.id}
                  data-testid={`card-service-${svc.id}`}
                  className="group p-8 border border-white/10 hover:border-yellow-400/40 transition-all duration-300 bg-zinc-900/50 relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-yellow-400/0 group-hover:bg-yellow-400 transition-colors duration-300" />
                  <div className="text-yellow-400/30 font-serif text-6xl font-bold absolute top-4 right-6 select-none" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="relative z-10">
                    <div className="w-12 h-12 mb-5">
                      <img src={`/${svc.icon}`} alt="" className="w-12 h-12 object-contain opacity-60 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <h4 className="text-white text-sm font-semibold tracking-[0.1em] mb-3 leading-tight">{svc.title}</h4>
                    <p className="text-white/40 text-xs leading-relaxed group-hover:text-white/60 transition-colors">{svc.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </section>

      {/* CTA */}
      <section
        className="py-20 bg-cover bg-center relative"
        style={{ backgroundImage: "url('/img/calltos-bg.jpg')" }}
        data-testid="section-cta"
      >
        <div className="absolute inset-0 bg-black/80" />
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-4xl mx-auto px-6 text-center"
        >
          <p className="text-yellow-400 text-xs tracking-[0.3em] uppercase font-semibold mb-3">Ready to Start?</p>
          <h2 className="font-serif text-4xl font-bold text-white mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
            Let's Bring Your Vision to Life
          </h2>
          <p className="text-white/60 text-sm mb-8 max-w-lg mx-auto">
            Contact us today to discuss your project and find out how we can help you create something extraordinary.
          </p>
          <Link
            href="/contact"
            data-testid="button-cta-contact"
            className="inline-flex items-center gap-2 px-10 py-4 bg-yellow-400 text-black text-xs font-bold tracking-[0.2em] uppercase hover:bg-yellow-300 transition-colors duration-300"
          >
            Book a Session
          </Link>
        </motion.div>
      </section>
      </div>
    </PageTransition>
  );
}
