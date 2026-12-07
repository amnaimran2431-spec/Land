import { Award, Compass, Layers, ShieldCheck, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { WHY_CHOOSE_US, WhyChooseUsItem } from '../data/siteData';

const ICON_MAP: Record<WhyChooseUsItem['iconName'], typeof ShieldCheck> = {
  shield: ShieldCheck,
  award: Award,
  compass: Compass,
  users: Users,
  layers: Layers,
};

export function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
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
            Our Core Standards
          </p>
          <h2
            className="mt-2.5 font-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold text-[#0F1B2B] leading-[1.18]"
            style={{ textWrap: 'balance' }}
          >
            Why Land Mark Group?
          </h2>
          <p className="mt-4 text-[15px] sm:text-base text-slate-600 leading-relaxed">
            Every development is shaped by disciplined execution, material
            quality, and direct accountability to our clients in Lahore.
          </p>
        </motion.div>

        {/* 5 Feature Cards in Balanced Responsive Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName];
            const spanClass =
              idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`${spanClass} bg-white rounded-xl border border-slate-200/80 p-7 shadow-sm hover:shadow-md hover:border-[#D9B44A]/60 transition-all duration-300 flex flex-col`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="w-11 h-11 rounded-lg bg-[#0F1B2B] text-[#E2BC54] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" strokeWidth={1.75} />
                  </div>
                  <span className="text-xs font-semibold text-slate-400 tabular-nums">
                    {item.index}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-xl font-semibold text-[#0F1B2B]">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
