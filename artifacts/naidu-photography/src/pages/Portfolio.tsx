import { useState } from "react";
import { useContent, PORTFOLIO_CATEGORIES } from "@/lib/content";
import { ExternalLink } from "lucide-react";

export default function Portfolio() {
  const { content, loading } = useContent();
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered = content?.portfolio.filter(
    (item) => activeCategory === "all" || item.category === activeCategory
  ) ?? [];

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
          <p className="text-yellow-400 text-xs tracking-[0.3em] uppercase font-semibold mb-2">Our Work</p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
            Portfolio
          </h1>
        </div>
      </div>

      {/* Filter + Grid */}
      <section className="py-16 bg-zinc-950 min-h-screen" data-testid="section-portfolio">
        <div className="max-w-7xl mx-auto px-6">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-12" data-testid="portfolio-filters">
            {PORTFOLIO_CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                data-testid={`filter-${cat.key}`}
                className={`px-5 py-2 text-xs font-semibold tracking-[0.15em] uppercase transition-all duration-300 ${
                  activeCategory === cat.key
                    ? "bg-yellow-400 text-black"
                    : "border border-white/20 text-white/60 hover:border-yellow-400/60 hover:text-yellow-400"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Portfolio Grid */}
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {Array(12).fill(0).map((_, i) => (
                <div key={i} className="aspect-square bg-zinc-900 animate-pulse rounded" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20 text-white/40">
              <p className="text-sm tracking-widest uppercase">No items in this category</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
              {filtered.map((item) => (
                <a
                  key={item.id}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={`portfolio-item-${item.id}`}
                  className="group relative overflow-hidden cursor-pointer block aspect-square bg-zinc-900"
                >
                  <img
                    src={`/${item.thumbnail}`}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <p className="text-yellow-400 text-xs tracking-[0.15em] uppercase mb-1">{item.category.replace("-", " ")}</p>
                    <h4 className="text-white font-semibold text-sm leading-tight">{item.title}</h4>
                  </div>
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-7 h-7 bg-yellow-400 flex items-center justify-center">
                      <ExternalLink className="w-3.5 h-3.5 text-black" />
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
