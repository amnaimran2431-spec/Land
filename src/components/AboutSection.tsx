import { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { COMPANY_INFO } from '../data/siteData';
import { ArchitecturalImage } from './ArchitecturalImage';

export function AboutSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Left Column: Large Architectural Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[340px] sm:min-h-[420px] rounded-xl overflow-hidden shadow-md bg-slate-100 group">
              <ArchitecturalImage
                src="/src/assets/images/about_luxury_residence_1796647097115.jpg"
                alt="Contemporary luxury residence facade in travertine stone, bronze window framing, and landscaped courtyard"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                fallbackTitle={COMPANY_INFO.businessName}
              />
            </div>
          </motion.div>

          {/* Right Column: Company Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B8922A]">
              About {COMPANY_INFO.businessName}
            </p>

            <h2
              className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold text-[#0F1B2B] leading-[1.18]"
              style={{ textWrap: 'balance' }}
            >
              Building Dreams. Creating Landmarks.
            </h2>

            <p className="mt-5 text-[15px] sm:text-base leading-[1.75] text-slate-600">
              Land Mark Property &amp; Developers is based in Park Lane Society,
              Lahore. We aim to provide professional property and development
              solutions with a focus on quality, thoughtful planning and client
              satisfaction.
            </p>

            {/* Clean Hairline Metadata Rows (Zero Pills, Zero Thick Left Borders) */}
            <div className="mt-7 border-t border-slate-200 divide-y divide-slate-200 text-sm">
              <div className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <span className="font-semibold text-[#0F1B2B]">Head Office</span>
                <span className="text-slate-600 inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#B8922A] shrink-0" />
                  <span>{COMPANY_INFO.address}</span>
                </span>
              </div>
              <div className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <span className="font-semibold text-[#0F1B2B]">Core Focus</span>
                <span className="text-slate-600">
                  Residential, Commercial &amp; Modern Villa Development
                </span>
              </div>
              <div className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                <span className="font-semibold text-[#0F1B2B]">Guiding Principle</span>
                <span className="text-slate-600">
                  Thoughtful Planning · Structural Integrity · Client Trust
                </span>
              </div>
            </div>

            {expanded && (
              <div className="mt-5 p-5 rounded-lg bg-[#F8F9FA] border border-slate-200 text-sm leading-relaxed text-slate-600">
                <p>
                  From initial site evaluation and architectural coordination to
                  structural execution and refined finishing, Land Mark Group
                  approaches every residential and commercial mandate with
                  disciplined engineering oversight and clear communication.
                  Clients work directly with our Lahore office team for plot
                  consultations, turnkey construction planning, and bespoke modern
                  villa concepts.
                </p>
                <a
                  href="#contact"
                  className="mt-3 inline-flex items-center gap-1.5 font-semibold text-[#0F1B2B] hover:text-[#B8922A] transition-colors"
                >
                  <span>Schedule a Consultation in Park Lane Society</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#0F1B2B] bg-[#D9B44A] hover:bg-[#C6A038] rounded-[6px] shadow-sm transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9B44A]"
              >
                <span>{expanded ? 'Show Less' : 'Read More'}</span>
                {expanded ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
