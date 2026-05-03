import { useState, useEffect } from "react";
import { useContent } from "@/lib/content";
import AnimatedCounter from "@/components/AnimatedCounter";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import PageTransition from "@/components/PageTransition";

export default function About() {
  const { content, loading } = useContent();
  const [reviewIndex, setReviewIndex] = useState(0);

  useEffect(() => {
    if (!content?.reviews.length) return;
    const interval = setInterval(() => {
      setReviewIndex((i) => (i + 1) % content.reviews.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [content?.reviews.length]);

  return (
    <PageTransition>
      <div className="overflow-hidden">
      {/* About Section */}
      <section className="pt-36 pb-24 bg-zinc-950" data-testid="section-about">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto px-6"
        >
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="grid grid-cols-2 gap-3">
              <div
                className="col-span-1 row-span-2 bg-zinc-800 bg-cover bg-center rounded"
                style={{ backgroundImage: "url('/img/about/about-1.jpg')", paddingBottom: "120%" }}
              />
              <div
                className="bg-zinc-800 bg-cover bg-center rounded"
                style={{ backgroundImage: "url('/img/about/about-2.jpg')", paddingBottom: "58%" }}
              />
              <div
                className="bg-zinc-800 bg-cover bg-center rounded"
                style={{ backgroundImage: "url('/img/about/about-3.jpg')", paddingBottom: "58%" }}
              />
            </div>

            <div>
              <p className="text-yellow-400 text-xs tracking-[0.3em] uppercase font-semibold mb-3">About Naidu Photography</p>
              <h2 className="font-serif text-4xl font-bold text-white mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                Crafting Visual<br />Masterpieces Since 2006
              </h2>
              <p className="text-white/60 text-sm leading-relaxed mb-6">
                Founded in 2006 by Bujji Naidu and Bujji Prasad, Naidu Photography is an award-winning, full-service production company specializing in visual storytelling. Based in Visakhapatnam, we bring a cinematic eye to every shoot.
              </p>
              <div className="grid sm:grid-cols-2 gap-6 mt-8">
                <div className="group p-5 border border-white/10 hover:border-yellow-400/40 transition-all bg-zinc-900/50">
                  <div className="w-8 h-8 mb-3">
                    <img src="/img/icons/si-3.png" alt="" className="w-8 h-8 object-contain opacity-60 group-hover:opacity-90 transition-opacity" />
                  </div>
                  <h4 className="text-white text-sm font-semibold tracking-wide mb-2">CINEMATOGRAPHY</h4>
                  <p className="text-white/40 text-xs leading-relaxed">Stunning cinematography that captures the essence of every moment, turning your stories into cinematic masterpieces.</p>
                </div>
                <div className="group p-5 border border-white/10 hover:border-yellow-400/40 transition-all bg-zinc-900/50">
                  <div className="w-8 h-8 mb-3">
                    <img src="/img/icons/si-4.png" alt="" className="w-8 h-8 object-contain opacity-60 group-hover:opacity-90 transition-opacity" />
                  </div>
                  <h4 className="text-white text-sm font-semibold tracking-wide mb-2">PHOTO & VIDEO SHOOT</h4>
                  <p className="text-white/40 text-xs leading-relaxed">High-quality photos and videos with expert design and editing, capturing every moment with precision and creativity.</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Testimonials */}
      <section
        className="py-24 bg-cover bg-center relative"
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
              <div key={i} className="text-center" data-testid={`stat-about-${i}`}>
                <div className="font-serif text-4xl md:text-5xl font-bold text-black mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  <AnimatedCounter target={stat.value} />+
                </div>
                <p className="text-black/70 text-xs font-semibold tracking-[0.15em] uppercase">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Team Section */}
      <section
        className="py-24 bg-cover bg-center relative"
        style={{ backgroundImage: "url('/img/team-bg.jpg')" }}
        data-testid="section-team"
      >
        <div className="absolute inset-0 bg-black/85" />
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-7xl mx-auto px-6"
        >
          <div className="text-center mb-14">
            <p className="text-yellow-400 text-xs tracking-[0.3em] uppercase font-semibold mb-3">Nice to Meet</p>
            <h2 className="font-serif text-4xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
              Our Team
            </h2>
          </div>
          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array(4).fill(0).map((_, i) => (
                <div key={i} className="h-80 bg-zinc-900 animate-pulse rounded" />
              ))}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {content?.team.map((member, i) => (
                <motion.div
                  initial={{ opacity: 0, y: 40, rotateY: 15 }}
                  whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  key={member.id}
                  data-testid={`card-team-${member.id}`}
                  className="group relative overflow-hidden"
                >
                  <div
                    className="w-full bg-zinc-800 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('/${member.photo}')`, paddingBottom: "120%" }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h4 className="text-white font-semibold tracking-wide text-sm">{member.name}</h4>
                    <p className="text-yellow-400 text-xs tracking-widest uppercase mt-1">{member.role}</p>
                    <div className="flex gap-3 mt-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      {member.instagram && (
                        <a href={member.instagram} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-yellow-400 text-xs tracking-wide uppercase transition-colors">IG</a>
                      )}
                      {member.youtube && (
                        <a href={member.youtube} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-yellow-400 text-xs tracking-wide uppercase transition-colors">YT</a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </section>
      </div>
    </PageTransition>
  );
}
