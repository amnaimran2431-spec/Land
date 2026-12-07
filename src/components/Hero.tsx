import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_HIGHLIGHTS } from '../data/siteData';
import { ArchitecturalImage } from './ArchitecturalImage';

export function Hero() {
  return (
    <section
      id="home"
      className="relative w-full min-h-[600px] sm:min-h-[660px] lg:min-h-[calc(100vh-4rem)] max-h-[920px] flex items-center overflow-hidden bg-[#0F1B2B]"
    >
      {/* Full-Width Architectural Background Image with Subtle Zoom */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <ArchitecturalImage
          src="/src/assets/images/hero_luxury_villa_1796647096806.jpg"
          alt="Luxury modern two-storey villa at twilight with floor-to-ceiling windows, wooden soffit accents, landscaped garden, and swimming pool"
          className="w-full h-full object-cover object-center animate-hero-zoom"
          fallbackTitle="LAND MARK GROUP"
        />
        {/* Subtle Dark Navy / Blue-Grey Gradient Overlay Matching Reference Screenshot */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0C1726]/88 via-[#101F33]/68 to-[#101F33]/32"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B1523]/75 via-transparent to-[#0B1523]/30"
        />
      </div>

      {/* Left-Aligned Vertically Centered Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-16 sm:py-20 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <h1
            className="font-serif text-[2.25rem] sm:text-[3rem] lg:text-[3.65rem] font-semibold leading-[1.12] tracking-tight text-white"
            style={{ textWrap: 'balance' }}
          >
            <span className="block">Luxury Construction &amp;</span>
            <span className="block text-[#E2BC54] mt-1">
              Property Development Excellence
            </span>
          </h1>

          <p className="mt-5 sm:mt-6 max-w-xl text-[15px] sm:text-[17px] leading-[1.65] text-slate-200 font-normal tracking-[0.01em]">
            Land Mark Group transforms ideas into exceptional spaces. Discover
            professional property development, modern construction and
            architectural solutions designed around your vision.
          </p>

          {/* Primary & Secondary Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#0F1B2B] bg-[#D9B44A] hover:bg-[#C6A038] rounded-[6px] shadow-sm transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2BC54]"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
            </a>

            <a
              href="#services"
              className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-[#0F1B2B] bg-white hover:bg-slate-100 rounded-[6px] shadow-sm transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Explore Our Services</span>
            </a>
          </div>

          {/* Bottom Hero Details — Subtle Editable Placeholders */}
          <div className="mt-10 sm:mt-12 pt-6 border-t border-white/15 grid grid-cols-3 gap-4 sm:gap-8 max-w-lg">
            {HERO_HIGHLIGHTS.map((item) => (
              <div key={item.id} className="min-w-0">
                <div className="font-serif text-lg sm:text-2xl font-semibold text-[#E2BC54] tabular-nums leading-tight">
                  {item.value}
                </div>
                <div className="mt-1 text-[11px] sm:text-xs font-medium text-slate-300 leading-snug">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
