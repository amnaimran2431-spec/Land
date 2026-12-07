import { FormEvent, useEffect, useState } from 'react';
import {
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { motion } from 'motion/react';
import { COMPANY_INFO } from '../data/siteData';

interface ContactSectionProps {
  preselectedTopic: string;
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  projectDetails: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  projectDetails?: string;
}

export function ContactSection({ preselectedTopic }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    projectDetails: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);

  useEffect(() => {
    if (!preselectedTopic) return;
    setForm((prev) => ({
      ...prev,
      projectDetails: prev.projectDetails.trim()
        ? prev.projectDetails
        : `Interested in: ${preselectedTopic}. Please share consultation details.`,
    }));
    setSubmittedData(null);
  }, [preselectedTopic]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const cleanPhone = form.phone.replace(/[\s()-]/g, '');
    if (!cleanPhone || !/^\+?\d{9,15}$/.test(cleanPhone)) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (
      !form.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.projectDetails.trim() || form.projectDetails.trim().length < 10) {
      nextErrors.projectDetails =
        'Please share brief details about your plot, location, or project scope.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedData({ ...form });
  };

  const buildWhatsAppSummaryLink = (data: FormState) => {
    const message = [
      `Hello Land Mark Group,`,
      `Name: ${data.fullName}`,
      `Phone: ${data.phone}`,
      `Email: ${data.email}`,
      `Project Details: ${data.projectDetails}`,
    ].join('\n');
    return `${COMPANY_INFO.whatsappHref}?text=${encodeURIComponent(message)}`;
  };

  return (
    <section id="contact" className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#B8922A]">
            Get In Touch
          </p>
          <h2
            className="mt-2.5 font-serif text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold text-[#0F1B2B] leading-[1.18]"
            style={{ textWrap: 'balance' }}
          >
            Let&apos;s Build Your Vision Together
          </h2>
          <p className="mt-4 text-[15px] sm:text-base text-slate-600 leading-relaxed">
            Connect directly with our Lahore office for residential
            construction, commercial development, or modern villa consultation.
          </p>
        </motion.div>

        {/* Two-Column Contact Layout */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Direct Brand & Office Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 bg-[#0F1B2B] text-white rounded-xl p-7 sm:p-9 shadow-md"
          >
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#E2BC54]">
              {COMPANY_INFO.brand}
            </p>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-white">
              {COMPANY_INFO.businessName}
            </h3>

            <div className="mt-7 space-y-5 border-t border-white/15 pt-6 text-sm">
              <div className="flex items-start gap-3.5">
                <MapPin
                  className="w-5 h-5 text-[#E2BC54] shrink-0 mt-0.5"
                  strokeWidth={1.8}
                />
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    Office Address
                  </p>
                  <p className="mt-1 text-slate-100 leading-relaxed">
                    {COMPANY_INFO.address}.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone
                  className="w-5 h-5 text-[#E2BC54] shrink-0 mt-0.5"
                  strokeWidth={1.8}
                />
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    Direct Phone
                  </p>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="mt-1 inline-block text-base font-semibold text-white hover:text-[#E2BC54] transition-colors tabular-nums"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MessageCircle
                  className="w-5 h-5 text-[#E2BC54] shrink-0 mt-0.5"
                  strokeWidth={1.8}
                />
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    WhatsApp
                  </p>
                  <a
                    href={COMPANY_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-base font-semibold text-white hover:text-[#E2BC54] transition-colors tabular-nums"
                  >
                    {COMPANY_INFO.whatsappDisplay}
                  </a>
                </div>
              </div>
            </div>

            {/* Functional Call Now & WhatsApp Action Buttons */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#0F1B2B] bg-[#D9B44A] hover:bg-[#C6A038] rounded-[6px] transition-all duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2BC54]"
              >
                <Phone className="w-4 h-4" strokeWidth={2.2} />
                <span>CALL NOW</span>
              </a>

              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#0F1B2B] bg-white hover:bg-slate-100 rounded-[6px] transition-all duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessageCircle className="w-4 h-4 text-[#16803C]" strokeWidth={2.2} />
                <span>WHATSAPP</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Validated Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-[#F8F9FA] border border-slate-200/80 rounded-xl p-7 sm:p-9"
          >
            {submittedData ? (
              <div className="py-6">
                <div className="inline-flex items-center gap-2.5 text-[#156E3F] font-semibold text-base">
                  <CheckCircle2 className="w-6 h-6 shrink-0" />
                  <span>Inquiry Prepared Successfully</span>
                </div>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  Thank you,{' '}
                  <span className="font-semibold text-[#0F1B2B]">
                    {submittedData.fullName}
                  </span>
                  . Your project inquiry has been recorded. For immediate
                  assistance from our Park Lane Society office, send this
                  inquiry directly via WhatsApp or call us now.
                </p>

                <div className="mt-5 p-4 rounded-lg bg-white border border-slate-200 text-xs sm:text-sm text-slate-700 space-y-1.5">
                  <p>
                    <span className="font-semibold text-[#0F1B2B]">Phone:</span>{' '}
                    {submittedData.phone}
                  </p>
                  <p>
                    <span className="font-semibold text-[#0F1B2B]">Email:</span>{' '}
                    {submittedData.email}
                  </p>
                  <p>
                    <span className="font-semibold text-[#0F1B2B]">
                      Project Details:
                    </span>{' '}
                    {submittedData.projectDetails}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppSummaryLink(submittedData)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F1B2B] bg-[#D9B44A] hover:bg-[#C6A038] rounded-[6px] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedData(null);
                      setForm({
                        fullName: '',
                        phone: '',
                        email: '',
                        projectDetails: '',
                      });
                    }}
                    className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#0F1B2B] bg-white border border-slate-300 hover:border-[#0F1B2B] rounded-[6px] transition-colors cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#0F1B2B]"
                    >
                      Full Name
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, fullName: e.target.value }))
                      }
                      placeholder="Your full name"
                      className="mt-2 w-full rounded-[6px] bg-white border border-slate-300 px-4 py-3 text-sm text-[#0F1B2B] placeholder:text-slate-400 focus:outline-none focus:border-[#D9B44A] focus:ring-2 focus:ring-[#D9B44A]/25 transition-colors"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#0F1B2B]"
                    >
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      placeholder="03XX XXXXXXX"
                      className="mt-2 w-full rounded-[6px] bg-white border border-slate-300 px-4 py-3 text-sm text-[#0F1B2B] placeholder:text-slate-400 focus:outline-none focus:border-[#D9B44A] focus:ring-2 focus:ring-[#D9B44A]/25 transition-colors tabular-nums"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0F1B2B]"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="name@example.com"
                    className="mt-2 w-full rounded-[6px] bg-white border border-slate-300 px-4 py-3 text-sm text-[#0F1B2B] placeholder:text-slate-400 focus:outline-none focus:border-[#D9B44A] focus:ring-2 focus:ring-[#D9B44A]/25 transition-colors"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="projectDetails"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#0F1B2B]"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="projectDetails"
                    name="projectDetails"
                    rows={4}
                    required
                    value={form.projectDetails}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        projectDetails: e.target.value,
                      }))
                    }
                    placeholder="Share your plot size, location in Lahore, preferred timeline, or construction requirements..."
                    className="mt-2 w-full rounded-[6px] bg-white border border-slate-300 px-4 py-3 text-sm text-[#0F1B2B] placeholder:text-slate-400 focus:outline-none focus:border-[#D9B44A] focus:ring-2 focus:ring-[#D9B44A]/25 transition-colors resize-y"
                  />
                  {errors.projectDetails && (
                    <p className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.projectDetails}
                    </p>
                  )}
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-[#0F1B2B] bg-[#D9B44A] hover:bg-[#C6A038] rounded-[6px] shadow-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9B44A]"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Inquiry</span>
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
