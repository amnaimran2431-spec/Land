import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICES } from '../data/siteData';
import { ArchitecturalImage } from './ArchitecturalImage';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="bg-[#F8F9FA] py-20 lg:py-28 border-t border-slate-200/70"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B8922A]">
            Comprehensive Capabilities
          </p>
          <h2
            className="mt-2.5 font-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold text-[#0F1B2B] leading-[1.18]"
            style={{ textWrap: 'balance' }}
          >
            Our Expertise
          </h2>
          <p className="mt-4 text-[15px] sm:text-base text-slate-600 leading-relaxed">
            End-to-end construction, property development, and architectural
            planning services tailored for discerning residential and commercial
            clients in Lahore.
          </p>
        </motion.div>

        {/* 6 Image-Based Service Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {SERVICES.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.5,
                delay: (idx % 3) * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group bg-white rounded-xl border border-slate-200/80 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col"
            >
              {/* 4:3 Architectural Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <ArchitecturalImage
                  src={service.image}
                  alt={service.alt}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  fallbackTitle={service.title}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0F1B2B]/35 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300"
                />
              </div>

              {/* Card Content */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-[#B8922A] tabular-nums">
                    {service.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{service.scope}</span>
                </div>

                <h3 className="mt-2.5 font-serif text-xl font-semibold text-[#0F1B2B] group-hover:text-[#B8922A] transition-colors duration-200">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 flex-1">
                  {service.summary}
                </p>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F1B2B] hover:text-[#B8922A] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Discuss This Service</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
