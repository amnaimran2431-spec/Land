import { useEffect, useState } from 'react';
import { ArrowRight, Maximize2, X } from 'lucide-react';
import { motion } from 'motion/react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  PortfolioCategory,
  PortfolioItem,
} from '../data/siteData';
import { ArchitecturalImage } from './ArchitecturalImage';

interface PortfolioSectionProps {
  onDiscussProject: (projectTitle: string) => void;
}

export function PortfolioSection({ onDiscussProject }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const filteredItems =
    activeCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!selectedItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem]);

  return (
    <section id="portfolio" className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header & Category Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B8922A]">
              Visual Showcase
            </p>
            <h2
              className="mt-2.5 font-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold text-[#0F1B2B] leading-[1.18]"
              style={{ textWrap: 'balance' }}
            >
              Explore Our Projects
            </h2>
            <p className="mt-3.5 text-[15px] text-slate-600 leading-relaxed">
              Curated architectural concepts illustrating the spatial language,
              material warmth, and structural standards we bring to client
              commissions. Images shown are sample architectural references.
            </p>
          </motion.div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Project Categories"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F8F9FA] border border-slate-200/80 rounded-lg self-start lg:self-auto"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-[6px] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#0F1B2B] text-white shadow-sm'
                      : 'text-slate-600 hover:text-[#0F1B2B] hover:bg-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cinematic Architectural Gallery */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => {
            const isHeroSpan =
              activeCategory === 'All' && idx === 0;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.5,
                  delay: (idx % 3) * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group relative rounded-xl overflow-hidden bg-[#0F1B2B] border border-slate-200/70 shadow-sm hover:shadow-lg transition-all duration-300 ${
                  isHeroSpan ? 'md:col-span-2 aspect-[16/10] md:aspect-[16/9]' : 'aspect-[4/3]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  aria-label={`Inspect ${item.title} architectural concept`}
                  className="w-full h-full text-left relative block cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9B44A]"
                >
                  <ArchitecturalImage
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-600 ease-out group-hover:scale-105"
                    fallbackTitle={item.title}
                  />

                  {/* Scrim for Guaranteed 4.5:1 Readability */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#09121E]/90 via-[#09121E]/35 to-transparent"
                  />

                  {/* Top-Right Expand Affordance */}
                  <span
                    aria-hidden="true"
                    className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </span>

                  {/* Bottom Unboxed Editorial Metadata & Title */}
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#E2BC54] font-medium">
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-slate-300 font-normal">
                        {item.conceptNote}
                      </span>
                    </div>

                    <h3 className="mt-1.5 font-serif text-lg sm:text-xl font-semibold text-white">
                      {item.title}
                    </h3>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 bg-[#09121E]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-white rounded-xl overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close concept preview"
              className="absolute top-3.5 right-3.5 z-10 w-10 h-10 rounded-full bg-[#0F1B2B]/85 text-white hover:bg-[#0F1B2B] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[16/9] bg-[#0F1B2B] overflow-hidden">
              <ArchitecturalImage
                src={selectedItem.image}
                alt={selectedItem.alt}
                className="w-full h-full object-cover"
                fallbackTitle={selectedItem.title}
              />
            </div>

            <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-[#B8922A]">
                    {selectedItem.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedItem.conceptNote}</span>
                </div>
                <h3
                  id="lightbox-title"
                  className="mt-1.5 font-serif text-2xl font-semibold text-[#0F1B2B]"
                >
                  {selectedItem.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 max-w-2xl leading-relaxed">
                  {selectedItem.architecturalStyle}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  const title = selectedItem.title;
                  setSelectedItem(null);
                  onDiscussProject(title);
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F1B2B] bg-[#D9B44A] hover:bg-[#C6A038] rounded-[6px] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Inquire Similar Concept</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
