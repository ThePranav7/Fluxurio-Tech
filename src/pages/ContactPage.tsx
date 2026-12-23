import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  MessageCircle,
} from 'lucide-react';
import {
  FAQ_CATEGORIES,
  FAQ_ITEMS,
  SERVICES,
  STUDIO_INFO,
  STUDIO_MEDIA,
} from '../data/studioData';
import { StudioImage } from '../components/StudioImage';
import { STUDIO_EASE } from '../components/MotionPrimitives';

interface ContactPageProps {
  preselectedServiceId?: string;
}

const TIMELINES = ['3–7 days fast-track', '4-Week Sprint', 'Flexible'];

interface FormErrors {
  name?: string;
  email?: string;
  summary?: string;
}

type FaqCategory = (typeof FAQ_CATEGORIES)[number];

export function ContactPage({ preselectedServiceId }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [selectedTrack, setSelectedTrack] = useState(
    preselectedServiceId || SERVICES[0].id
  );
  const [timeline, setTimeline] = useState(TIMELINES[1]);
  const [summary, setSummary] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [faqCategory, setFaqCategory] = useState<FaqCategory>('All');
  const [openFaqId, setOpenFaqId] = useState<number | null>(1);

  useEffect(() => {
    if (preselectedServiceId) {
      setSelectedTrack(preselectedServiceId);
    }
  }, [preselectedServiceId]);

  const activeService =
    SERVICES.find((s) => s.id === selectedTrack) || SERVICES[0];

  const visibleFaqs =
    faqCategory === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === faqCategory);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = 'Required';
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) next.email = 'Required';
    else if (!emailPattern.test(email.trim())) next.email = 'Enter a valid email';
    if (summary.trim().length < 15) next.summary = 'Write at least 15 characters';
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) setSubmitted(true);
  };

  const briefText = `Hi Fluxurious Tech,\n\nName: ${name.trim()}\nEmail: ${email.trim()}\nCompany: ${
    company.trim() || '—'
  }\nTrack: ${activeService.title}\nTimeline: ${timeline}\n\nProject Summary:\n${summary.trim()}`;

  const whatsappDraftHref = `https://wa.me/918591903004?text=${encodeURIComponent(
    briefText
  )}`;

  const mailtoDraftHref = `mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(
    `Project Brief: ${activeService.title} (${name.trim() || 'New Inquiry'})`
  )}&body=${encodeURIComponent(briefText)}`;

  return (
    <div>
      {/* 1. Dramatic Split Studio Intake Sheet — Dark Left / Stark White Underline Form Right */}
      <section className="grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100vh-72px)]">
        {/* Dark Obsidian Direct Contact Side */}
        <div className="lg:col-span-5 bg-[#09090B] text-white px-6 md:px-12 lg:px-14 py-14 md:py-20 flex flex-col justify-between">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: STUDIO_EASE }}
              className="font-display font-bold tracking-[-0.04em] leading-[1.0] text-white"
              style={{ fontSize: 'clamp(2.4rem, 4.2vw, 3.8rem)' }}
            >
              Start a project with us.
            </motion.h1>
            <p className="mt-5 text-[15px] leading-[1.65] text-[#A1A1AA] max-w-sm">
              Direct line to our founders & lead engineers. Kickoff within 48 hours from Thane &
              Mumbai.
            </p>

            <div className="mt-10 aspect-[4/3] w-full overflow-hidden bg-white/5">
              <StudioImage
                src={STUDIO_MEDIA.contactStudio}
                alt="Sunlit glass-walled meeting room inside Fluxurious Tech studio in Mumbai"
                fallbackTitle="Mumbai Studio"
              />
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/15 space-y-5">
            <div className="flex items-center justify-between gap-4">
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="text-[16px] font-medium text-white hover:text-[#60A5FA] transition-colors truncate"
              >
                {STUDIO_INFO.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 text-[12px] text-[#A1A1AA] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#60A5FA]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center justify-between gap-4">
              <a
                href={STUDIO_INFO.phoneHref}
                className="font-mono text-[15px] tabular-nums text-[#E4E4E7] hover:text-white transition-colors"
              >
                {STUDIO_INFO.phoneDisplay}
              </a>
              <a
                href={STUDIO_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#60A5FA] hover:text-white transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Crisp Paper White Underline Intake Form */}
        <div className="lg:col-span-7 bg-white px-6 md:px-14 lg:px-20 py-14 md:py-20 flex items-center">
          <div className="w-full max-w-[620px]">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: STUDIO_EASE }}
                  className="space-y-8"
                >
                  <div className="w-12 h-12 bg-[#1640FF] text-white flex items-center justify-center">
                    <Check className="w-6 h-6" strokeWidth={2.2} />
                  </div>
                  <div>
                    <h2 className="font-display text-[32px] md:text-[38px] font-bold tracking-[-0.03em] text-[#09090B]">
                      Brief ready, {name.trim()}.
                    </h2>
                    <p className="mt-3 text-[16px] leading-[1.6] text-[#52525B]">
                      Choose how you would like to send it directly to our founders.
                    </p>
                  </div>

                  <dl className="divide-y divide-[#E4E4E0] border-y border-[#E4E4E0] text-[14px]">
                    <div className="py-3.5 flex justify-between gap-4">
                      <dt className="text-[#71717A]">Track</dt>
                      <dd className="font-medium text-[#09090B]">{activeService.title}</dd>
                    </div>
                    <div className="py-3.5 flex justify-between gap-4">
                      <dt className="text-[#71717A]">Timeline</dt>
                      <dd className="font-medium text-[#09090B]">{timeline}</dd>
                    </div>
                    <div className="py-3.5 flex justify-between gap-4">
                      <dt className="text-[#71717A]">Reply to</dt>
                      <dd className="font-medium text-[#09090B]">{email.trim()}</dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href={whatsappDraftHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3.5 text-[14px] font-medium text-white bg-[#1640FF] hover:bg-[#0E31D9] transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send on WhatsApp</span>
                    </a>
                    <a
                      href={mailtoDraftHref}
                      className="inline-flex items-center gap-2 px-6 py-3.5 text-[14px] font-medium text-[#09090B] border border-[#09090B] hover:bg-[#09090B] hover:text-white transition-colors whitespace-nowrap"
                    >
                      <span>Open in email</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="text-[14px] text-[#52525B] hover:text-[#09090B] underline-link cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-9"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div>
                      <label
                        htmlFor="brief-name"
                        className="flex justify-between text-[13px] font-medium text-[#09090B] mb-2"
                      >
                        <span>Name</span>
                        {errors.name && (
                          <span role="alert" className="text-[#DC2626] font-normal">
                            {errors.name}
                          </span>
                        )}
                      </label>
                      <input
                        id="brief-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                        }}
                        placeholder="Your name"
                        className={`w-full py-2.5 text-[16px] text-[#09090B] placeholder:text-[#A1A1AA] bg-transparent border-b outline-none transition-colors ${
                          errors.name
                            ? 'border-[#DC2626]'
                            : 'border-[#D4D4D8] focus:border-[#1640FF]'
                        }`}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="brief-email"
                        className="flex justify-between text-[13px] font-medium text-[#09090B] mb-2"
                      >
                        <span>Email</span>
                        {errors.email && (
                          <span role="alert" className="text-[#DC2626] font-normal">
                            {errors.email}
                          </span>
                        )}
                      </label>
                      <input
                        id="brief-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                        }}
                        placeholder="you@company.com"
                        className={`w-full py-2.5 text-[16px] text-[#09090B] placeholder:text-[#A1A1AA] bg-transparent border-b outline-none transition-colors ${
                          errors.email
                            ? 'border-[#DC2626]'
                            : 'border-[#D4D4D8] focus:border-[#1640FF]'
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="brief-company"
                      className="block text-[13px] font-medium text-[#09090B] mb-2"
                    >
                      Company / Product
                    </label>
                    <input
                      id="brief-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Optional"
                      className="w-full py-2.5 text-[16px] text-[#09090B] placeholder:text-[#A1A1AA] bg-transparent border-b border-[#D4D4D8] focus:border-[#1640FF] outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <p className="text-[13px] font-medium text-[#09090B] mb-3">
                      What are we building?
                    </p>
                    <div className="flex flex-wrap gap-x-5 gap-y-2.5">
                      {SERVICES.map((service) => {
                        const active = selectedTrack === service.id;
                        return (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => setSelectedTrack(service.id)}
                            className={`pb-1 text-[14px] transition-colors cursor-pointer whitespace-nowrap border-b-[1.5px] ${
                              active
                                ? 'text-[#1640FF] border-[#1640FF] font-medium'
                                : 'text-[#52525B] border-transparent hover:text-[#09090B]'
                            }`}
                          >
                            {service.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="text-[13px] font-medium text-[#09090B] mb-3">Timeline</p>
                    <div className="flex flex-wrap gap-x-6 gap-y-2.5">
                      {TIMELINES.map((option) => {
                        const active = timeline === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setTimeline(option)}
                            className={`pb-1 text-[14px] transition-colors cursor-pointer whitespace-nowrap border-b-[1.5px] ${
                              active
                                ? 'text-[#1640FF] border-[#1640FF] font-medium'
                                : 'text-[#52525B] border-transparent hover:text-[#09090B]'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="brief-summary"
                      className="flex justify-between text-[13px] font-medium text-[#09090B] mb-2"
                    >
                      <span>Project overview</span>
                      {errors.summary && (
                        <span role="alert" className="text-[#DC2626] font-normal">
                          {errors.summary}
                        </span>
                      )}
                    </label>
                    <textarea
                      id="brief-summary"
                      rows={3}
                      value={summary}
                      onChange={(e) => {
                        setSummary(e.target.value);
                        if (errors.summary) setErrors((p) => ({ ...p, summary: undefined }));
                      }}
                      placeholder="Goals, scope, or link to an existing website / Figma file."
                      className={`w-full py-2.5 text-[16px] text-[#09090B] placeholder:text-[#A1A1AA] bg-transparent border-b outline-none transition-colors resize-y ${
                        errors.summary
                          ? 'border-[#DC2626]'
                          : 'border-[#D4D4D8] focus:border-[#1640FF]'
                      }`}
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-3 px-8 py-4 text-[14px] font-medium text-white bg-[#09090B] hover:bg-[#1640FF] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Prepare Brief</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 2. Clean Hairline FAQ Index */}
      <section className="bg-[#F7F7F5] border-t border-[#E4E4E0]">
        <div className="max-w-[1360px] mx-auto px-6 md:px-10 py-24 md:py-28">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <h2 className="font-display text-[32px] md:text-[42px] font-bold tracking-[-0.035em] leading-[1.06] text-[#09090B]">
              Questions & answers.
            </h2>

            <div
              role="tablist"
              aria-label="Filter FAQ category"
              className="flex flex-wrap items-center gap-6 text-[14px]"
            >
              {FAQ_CATEGORIES.map((category) => {
                const isActive = faqCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setFaqCategory(category);
                      setOpenFaqId(null);
                    }}
                    className={`relative pb-1.5 cursor-pointer transition-colors whitespace-nowrap ${
                      isActive
                        ? 'text-[#09090B] font-medium'
                        : 'text-[#71717A] hover:text-[#09090B]'
                    }`}
                  >
                    {category}
                    {isActive && (
                      <motion.span
                        layoutId="faq-underline-tab"
                        transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                        className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#1640FF]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="divide-y divide-[#D4D4D8] border-y border-[#D4D4D8]">
            {visibleFaqs.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="w-full py-6 flex items-center justify-between gap-6 text-left cursor-pointer group"
                  >
                    <span className="font-display text-[19px] md:text-[22px] font-semibold tracking-[-0.02em] text-[#09090B] group-hover:text-[#1640FF] transition-colors">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#71717A] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#1640FF]' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: STUDIO_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pb-7 max-w-[72ch] space-y-3">
                          <p className="text-[15px] leading-[1.68] text-[#52525B]">
                            {item.answer}
                          </p>
                          <p className="text-[13px] font-medium text-[#09090B]">
                            {item.highlights.join(' / ')}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
