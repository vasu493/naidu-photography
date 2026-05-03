import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { useContent } from "@/lib/content";
import AnimatedCounter from "@/components/AnimatedCounter";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import PageTransition from "@/components/PageTransition";

export default function Home() {
  const { content, loading } = useContent();
  const [reviewIndex, setReviewIndex] = useState(0);
  const [currentImage, setCurrentImage] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  const heroImages = [
    '/img/hero/hero-reception.png',
    '/img/hero/hero-corporate.png',
    '/img/hero/hero-haldi.png',
    '/img/hero/hero-drone-event.png',
    '/img/hero/hero-camera-event.png',
    '/img/hero/hero-prewedding.png',
    '/img/hero/hero-sangeet.png',
    '/img/hero/hero-mandap.png'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!content?.reviews.length) return;
    const interval = setInterval(() => {
      setReviewIndex((i) => (i + 1) % content.reviews.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [content?.reviews.length]);

  return (
    <PageTransition>
      <div className="bg-black min-h-screen overflow-clip">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden"
        data-testid="section-hero"
      >
        {heroImages.map((img, index) => (
          <div
            key={img}
            className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ease-in-out ${
              index === currentImage ? "opacity-100" : "opacity-0"
            }`}
            style={{ backgroundImage: `url('${img}')` }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-2xl">
            <p className="text-yellow-400 text-xs font-semibold tracking-[0.4em] uppercase mb-4 animate-fade-in">
              Turning Moments into Memories
            </p>
            <h1
              className="font-serif text-5xl md:text-7xl font-bold text-white leading-tight mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              NAIDU
              <br />
              <span className="text-yellow-400">PHOTOGRAPHY</span>
            </h1>
            <p className="text-white/70 text-base md:text-lg mb-8 leading-relaxed max-w-lg">
              A premium visual storytelling studio from Visakhapatnam. We capture weddings, pre-weddings, birthdays, and every cherished milestone.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/portfolio"
                data-testid="button-hero-portfolio"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-yellow-400 text-black text-xs font-bold tracking-[0.2em] uppercase hover:bg-yellow-300 transition-colors duration-300"
              >
                View Portfolio
              </Link>
              <Link
                href="/contact"
                data-testid="button-hero-contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 border border-white/40 text-white text-xs font-semibold tracking-[0.2em] uppercase hover:border-yellow-400 hover:text-yellow-400 transition-colors duration-300"
              >
                Book Us
              </Link>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-10 bg-white/20" />
        </div>
      </section>

      {/* Services Section */}
      <section className="pt-24 pb-12 bg-zinc-950" data-testid="section-services">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-2xl mx-auto mb-20"
          >
            <p className="text-yellow-400 text-xs tracking-[0.3em] uppercase font-semibold mb-3">Our Services</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              What We Do
            </h2>
            <p className="text-white/50 text-sm md:text-base leading-relaxed mb-8">
              We capture your special moments with creativity and heart. From weddings and events to portraits and product shoots, we offer a wide range of services.
            </p>
            <Link
              href="/services"
              data-testid="button-view-services"
              className="inline-flex items-center gap-2 text-yellow-400 text-xs font-semibold tracking-[0.2em] uppercase hover:gap-4 transition-all duration-300"
            >
              View All Services
              <span>→</span>
            </Link>
          </motion.div>

          <div className="relative w-full">
            {loading ? (
              <div className="h-80 bg-zinc-900 animate-pulse rounded-xl" />
            ) : (
              content?.services.map((svc, i) => (
                <div
                  key={svc.id}
                  className="sticky flex flex-col md:flex-row items-center justify-between w-full min-h-[450px] bg-[#0a0a0a] border border-white/10 rounded-2xl overflow-hidden shadow-2xl mb-48 last:mb-0 transition-all duration-300 hover:border-yellow-400/40"
                  style={{ top: `calc(120px + ${i * 30}px)` }}
                >
                  <div className="w-full md:w-1/2 p-10 lg:p-16 order-2 md:order-1">
                    <div className="w-14 h-14 mb-8 border border-yellow-400/20 p-3 rounded-full flex items-center justify-center bg-zinc-900/50">
                      <img src={`/${svc.icon}`} alt="" className="w-full h-full object-contain opacity-80" />
                    </div>
                    <h3 className="font-serif text-3xl md:text-4xl font-bold text-white mb-5" style={{ fontFamily: "'Playfair Display', serif" }}>
                      {svc.title}
                    </h3>
                    <p className="text-white/60 text-sm md:text-base leading-relaxed">
                      {svc.description}
                    </p>
                  </div>
                  <div 
                    className="w-full md:w-1/2 h-64 md:h-[450px] bg-cover bg-center order-1 md:order-2 border-b md:border-b-0 md:border-l border-white/10"
                    style={{ backgroundImage: `url('/img/services/service-${i + 1}.png')` }}
                  />
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Latest Work Section */}
      <section className="pt-12 pb-24 bg-black" data-testid="section-latest-work">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto px-6"
        >
          <div className="text-center mb-14">
            <p className="text-yellow-400 text-xs tracking-[0.3em] uppercase font-semibold mb-3">Featured Work</p>
            <h2 className="font-serif text-4xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
              Latest Projects
            </h2>
          </div>
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 h-96 bg-zinc-900 animate-pulse rounded" />
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
              {content?.latestPosts.map((post, i) => (
                <motion.a
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  key={post.id}
                  href={post.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={`card-work-${post.id}`}
                  className={`group relative overflow-hidden cursor-pointer block ${
                    post.size === "wide"
                      ? "col-span-2 row-span-2 md:row-span-2"
                      : post.size === "large"
                      ? "col-span-2"
                      : ""
                  }`}
                >
                  <div
                    className="w-full bg-zinc-900 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{
                      backgroundImage: `url('/${post.thumbnail}')`,
                      paddingBottom: post.size === "wide" ? "100%" : "70%",
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <p className="text-yellow-400 text-xs tracking-widest uppercase mb-1">{post.subtitle1}</p>
                    <h4 className="text-white font-semibold text-sm leading-tight">{post.title}</h4>
                  </div>
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ExternalLink className="w-4 h-4 text-yellow-400" />
                  </div>
                </motion.a>
              ))}
            </div>
          )}
          <div className="text-center mt-10">
            <Link
              href="/portfolio"
              data-testid="button-view-all-work"
              className="inline-flex items-center gap-2 px-10 py-3.5 border border-yellow-400/50 text-yellow-400 text-xs font-semibold tracking-[0.2em] uppercase hover:bg-yellow-400 hover:text-black transition-all duration-300"
            >
              View Full Portfolio
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-yellow-400" data-testid="section-stats">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto px-6"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {content && [
              { label: "Completed Projects", value: content.counters.completedProjects },
              { label: "Happy Clients", value: content.counters.happyClients },
              { label: "Business Clients", value: content.counters.businessClients },
              { label: "Individual Clients", value: content.counters.individualClients },
            ].map((stat, i) => (
              <div key={i} className="text-center" data-testid={`stat-${i}`}>
                <div className="font-serif text-4xl md:text-5xl font-bold text-black mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  <AnimatedCounter target={stat.value} />+
                </div>
                <p className="text-black/70 text-xs font-semibold tracking-[0.15em] uppercase">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Testimonials Section */}
      <section
        className="py-24 bg-cover bg-center bg-no-repeat relative"
        style={{ backgroundImage: "url('/img/testimonial-bg.jpg')" }}
        data-testid="section-testimonials"
      >
        <div className="absolute inset-0 bg-black/85" />
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-4xl mx-auto px-6"
        >
          <div className="text-center mb-14">
            <p className="text-yellow-400 text-xs tracking-[0.3em] uppercase font-semibold mb-3">Loved by Clients</p>
            <h2 className="font-serif text-4xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
              What Our Clients Say
            </h2>
          </div>

          {!loading && content?.reviews.length && (
            <div className="relative">
              <div className="text-center px-8 md:px-16">
                <div className="w-16 h-16 rounded-full overflow-hidden mx-auto mb-6 ring-2 ring-yellow-400/40">
                  <img
                    src={`/${content.reviews[reviewIndex].photo}`}
                    alt={content.reviews[reviewIndex].name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <blockquote className="text-white/80 text-base md:text-lg leading-relaxed mb-6 italic">
                  "{content.reviews[reviewIndex].review}"
                </blockquote>
                <p className="text-yellow-400 font-semibold text-sm tracking-wide">{content.reviews[reviewIndex].name}</p>
                <p className="text-white/40 text-xs tracking-widest uppercase mt-1">{content.reviews[reviewIndex].role}</p>
              </div>

              <div className="flex justify-center gap-3 mt-8">
                <button
                  onClick={() => setReviewIndex((i) => (i - 1 + content.reviews.length) % content.reviews.length)}
                  className="w-10 h-10 border border-white/20 hover:border-yellow-400 flex items-center justify-center text-white/60 hover:text-yellow-400 transition-colors"
                  data-testid="button-review-prev"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                {content.reviews.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setReviewIndex(i)}
                    data-testid={`button-review-dot-${i}`}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      i === reviewIndex ? "bg-yellow-400 w-6" : "bg-white/30"
                    }`}
                  />
                ))}
                <button
                  onClick={() => setReviewIndex((i) => (i + 1) % content.reviews.length)}
                  className="w-10 h-10 border border-white/20 hover:border-yellow-400 flex items-center justify-center text-white/60 hover:text-yellow-400 transition-colors"
                  data-testid="button-review-next"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </section>

      {/* CTA Section */}
      <section
        className="py-20 bg-cover bg-center relative"
        style={{ backgroundImage: "url('/img/callto-bg.jpg')" }}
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
          <p className="text-yellow-400 text-xs tracking-[0.3em] uppercase font-semibold mb-3">Ready to Work Together?</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
            Let's Create Something Beautiful
          </h2>
          <p className="text-white/60 text-base mb-8 max-w-lg mx-auto">
            Book us for your special occasion and let us turn your memories into timeless visuals you'll cherish forever.
          </p>
          <Link
            href="/contact"
            data-testid="button-cta-contact"
            className="inline-flex items-center gap-2 px-10 py-4 bg-yellow-400 text-black text-xs font-bold tracking-[0.2em] uppercase hover:bg-yellow-300 transition-colors duration-300"
          >
            Get in Touch
          </Link>
        </motion.div>
      </section>
      </div>
    </PageTransition>
  );
}
