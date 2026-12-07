import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_INFO, NAV_LINKS, SERVICES } from '../data/siteData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B1523] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Logo & About Company */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 whitespace-nowrap group"
            >
              <span
                aria-hidden="true"
                className="inline-flex items-center justify-center w-8 h-8 rounded-[5px] bg-[#142338] text-[#E2BC54] border border-[#D9B44A]/40"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
                  <path
                    d="M4 20V9L12 4L20 9V20"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9 20V13H15V20"
                    stroke="#FFFFFF"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="text-sm font-bold tracking-[0.14em] text-white">
                {COMPANY_INFO.brand}
              </span>
            </a>

            <p className="mt-3 text-sm font-medium text-[#E2BC54]">
              {COMPANY_INFO.businessName}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 max-w-sm">
              Based in Park Lane Society, Lahore, providing residential and
              commercial construction, architectural planning, and property
              development solutions built around quality and client trust.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E2BC54]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-300 hover:text-[#E2BC54] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E2BC54]">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-slate-300 hover:text-[#E2BC54] transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#E2BC54]">
              Contact Office
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E2BC54] shrink-0 mt-0.5" />
                <span className="text-slate-300 leading-relaxed">
                  {COMPANY_INFO.address}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#E2BC54] shrink-0" />
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="text-slate-200 hover:text-[#E2BC54] transition-colors tabular-nums"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#E2BC54] shrink-0" />
                <a
                  href={COMPANY_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-200 hover:text-[#E2BC54] transition-colors tabular-nums"
                >
                  WhatsApp: {COMPANY_INFO.whatsappDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-7 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {currentYear} {COMPANY_INFO.brand} —{' '}
            {COMPANY_INFO.businessName}. All rights reserved.
          </p>
          <p>{COMPANY_INFO.shortAddress}, Pakistan</p>
        </div>
      </div>
    </footer>
  );
}
