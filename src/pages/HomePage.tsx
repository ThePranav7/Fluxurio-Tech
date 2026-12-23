import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
} from 'lucide-react';
import {
  SERVICES,
  SHOWCASE_ITEMS,
  STUDIO_INFO,
  STUDIO_MEDIA,
  TECH_STACK,
  TESTIMONIALS,
  type RoutePath,
  type ShowcaseItem,
  type WorkFilter,
} from '../data/studioData';
import { StudioImage } from '../components/StudioImage';
import { EngagementDrawer } from '../components/EngagementDrawer';
import {
  CounterNumber,
  ParallaxFrame,
  Reveal,
  SpotlightSurface,
  STUDIO_EASE,
  TechMarquee,
} from '../components/MotionPrimitives';

interface HomePageProps {
  onNavigate: (route: RoutePath, sectionId?: string, preselectServiceId?: string) => void;
}

const FILTERS: WorkFilter[] = ['All', 'Web Development', 'Web Design', 'Mobile Apps'];

function formatMumbaiTime(): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return 'IST';
  }
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [activeFilter, setActiveFilter] = useState<WorkFilter>('All');
  const [hoveredId, setHoveredId] = useState<string>(SHOWCASE_ITEMS[0].id);
  const [selectedItem, setSelectedItem] = useState<ShowcaseItem | null>(null);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [istTime, setIstTime] = useState(formatMumbaiTime);

  useEffect(() => {
    const id = window.setInterval(() => setIstTime(formatMumbaiTime()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const visibleWork =
    activeFilter === 'All'
      ? SHOWCASE_ITEMS
      : SHOWCASE_ITEMS.filter((item) => item.category === activeFilter);

  const activePreview =
    visibleWork.find((item) => item.id === hoveredId) || visibleWork[0] || SHOWCASE_ITEMS[0];

  const activeQuote = TESTIMONIALS[quoteIdx];

  return (
    <div>
      {/* 1. Monumental Architectural Hero */}
      <section className="max-w-[1360px] mx-auto px-6 md:px-10 pt-10 pb-10 md:pt-16 md:pb-14">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, ease: STUDIO_EASE }}
          className="font-display font-bold tracking-[-0.048em] leading-[0.95] text-[#09090B] max-w-[16ch]"
          style={{ fontSize: 'clamp(2.85rem, 6.8vw, 6.2rem)' }}
        >
          Launch-ready websites & apps.
          <span className="block text-[#1640FF] mt-1">MVPs in 1 week.*</span>
        </motion.h1>

        <div className="mt-10 md:mt-14 pt-8 border-t border-[#E4E4E0] grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: STUDIO_EASE }}
            className="md:col-span-5"
          >
            <p className="text-[16px] md:text-[18px] leading-[1.55] text-[#09090B] max-w-[40ch]">
              Custom digital products, designed with precision and delivered with speed: no
              shortcuts, no compromises.
            </p>
            <p className="mt-3 text-[12px] text-[#71717A]">
              *3–7 day rapid MVPs and landing pages; full custom releases ship in 4-week sprints.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22, ease: STUDIO_EASE }}
            className="md:col-span-4 flex flex-wrap items-center gap-6"
          >
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-[14px] font-medium text-white bg-[#09090B] hover:bg-[#1640FF] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                document.getElementById('selected-work')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="underline-link inline-flex items-center gap-1 text-[14px] font-medium text-[#09090B] cursor-pointer whitespace-nowrap"
            >
              <span>View work</span>
              <ArrowUpRight className="w-4 h-4 text-[#71717A]" />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="md:col-span-3 md:text-right text-[13px] text-[#52525B] font-mono tabular-nums"
          >
            <p>Thane / Mumbai, IN</p>
            <p className="text-[#71717A] mt-0.5">{istTime} IST</p>
          </motion.div>
        </div>
      </section>

      {/* Full-bleed edge-to-edge parallax visual */}
      <section className="max-w-[1360px] mx-auto px-6 md:px-10 pb-16 md:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.16, ease: STUDIO_EASE }}
        >
          <ParallaxFrame
            offset={30}
            className="aspect-[16/9] max-h-[640px] w-full bg-[#F7F7F5]"
          >
            <StudioImage
              src={STUDIO_MEDIA.heroShowcase}
              alt="Floating matte black laptop and smartphone over a travertine plinth showing deep cobalt software interface wireframes"
              fallbackTitle="Fluxurious Tech Showcase"
            />
          </ParallaxFrame>
        </motion.div>

        {/* Unboxed editorial numbers row */}
        <div className="mt-12 md:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8 border-b border-[#E4E4E0] pb-12">
          <Reveal>
            <p className="font-display text-[40px] md:text-[52px] font-bold tracking-[-0.04em] leading-none text-[#09090B]">
              <CounterNumber target={150} suffix="+" />
            </p>
            <p className="mt-2.5 text-[14px] text-[#52525B]">Projects delivered</p>
          </Reveal>
          <Reveal delay={0.07}>
            <p className="font-display text-[40px] md:text-[52px] font-bold tracking-[-0.04em] leading-none text-[#09090B]">
              <CounterNumber target={50} suffix="+" />
            </p>
            <p className="mt-2.5 text-[14px] text-[#52525B]">Happy clients</p>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="font-display text-[40px] md:text-[52px] font-bold tracking-[-0.04em] leading-none text-[#09090B]">
              <CounterNumber target={4} suffix=" wks" />
            </p>
            <p className="mt-2.5 text-[14px] text-[#52525B]">Sprint delivery cycle</p>
          </Reveal>
          <Reveal delay={0.21}>
            <p className="font-display text-[40px] md:text-[52px] font-bold tracking-[-0.04em] leading-none text-[#09090B]">
              <CounterNumber target={30} suffix=" days" />
            </p>
            <p className="mt-2.5 text-[14px] text-[#52525B]">Post-launch warranty</p>
          </Reveal>
        </div>
      </section>

      {/* 2. Dark Obsidian Interactive Hover-Preview Project Index */}
      <section
        id="selected-work"
        className="bg-[#09090B] text-white scroll-mt-16"
      >
        <div className="max-w-[1360px] mx-auto px-6 md:px-10 py-24 md:py-32">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-white/15">
            <div>
              <p className="text-[13px] text-[#A1A1AA] mb-3">Selected Work</p>
              <h2 className="font-display text-[36px] md:text-[54px] font-bold tracking-[-0.04em] leading-[1.02] text-white">
                Index of shipped products.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects"
              className="flex flex-wrap items-center gap-6 text-[14px]"
            >
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveFilter(filter);
                      const nextList =
                        filter === 'All'
                          ? SHOWCASE_ITEMS
                          : SHOWCASE_ITEMS.filter((i) => i.category === filter);
                      if (nextList[0]) setHoveredId(nextList[0].id);
                    }}
                    className={`relative pb-1.5 cursor-pointer transition-colors whitespace-nowrap ${
                      isActive ? 'text-white font-medium' : 'text-[#71717A] hover:text-white'
                    }`}
                  >
                    {filter}
                    {isActive && (
                      <motion.span
                        layoutId="work-index-filter"
                        transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                        className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#1640FF]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-4 items-start">
            {/* Interactive numbered project rows */}
            <div className="lg:col-span-7 divide-y divide-white/15 border-b border-white/15">
              {visibleWork.map((item, idx) => {
                const isHighlighted = activePreview.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setHoveredId(item.id)}
                    onFocus={() => setHoveredId(item.id)}
                    onClick={() => setSelectedItem(item)}
                    className="w-full text-left py-7 md:py-8 group cursor-pointer transition-colors"
                  >
                    {/* Mobile thumbnail visible below lg */}
                    <div className="lg:hidden mb-5 aspect-[16/10] w-full overflow-hidden bg-white/5">
                      <StudioImage
                        src={item.image}
                        alt={item.imageAlt}
                        fallbackTitle={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex items-start justify-between gap-6">
                      <div className="flex items-baseline gap-5 md:gap-8">
                        <span
                          className={`font-mono text-[13px] tabular-nums transition-colors ${
                            isHighlighted ? 'text-[#60A5FA]' : 'text-[#71717A]'
                          }`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <div>
                          <h3
                            className={`font-display text-[24px] md:text-[34px] font-semibold tracking-[-0.03em] leading-[1.1] transition-all duration-200 ${
                              isHighlighted
                                ? 'text-white translate-x-1.5'
                                : 'text-[#A1A1AA] group-hover:text-white'
                            }`}
                          >
                            {item.title}
                          </h3>
                          <p className="mt-2 text-[14px] text-[#A1A1AA] max-w-md">
                            {item.subheader}
                          </p>
                          <p className="mt-2 text-[12px] text-[#71717A]">
                            {item.category}
                            <span className="mx-2" aria-hidden="true">
                              ·
                            </span>
                            <span className="font-mono tabular-nums">{item.timeline}</span>
                          </p>
                        </div>
                      </div>

                      <ArrowUpRight
                        className={`w-5 h-5 mt-2 shrink-0 transition-all duration-200 ${
                          isHighlighted
                            ? 'text-white translate-x-0.5 -translate-y-0.5'
                            : 'text-[#52525B]'
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Sticky live preview frame (Desktop lg+) */}
            <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28 pt-6">
              <div
                onClick={() => setSelectedItem(activePreview)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedItem(activePreview);
                  }
                }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-white/5">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activePreview.id}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.34, ease: STUDIO_EASE }}
                      className="w-full h-full"
                    >
                      <StudioImage
                        src={activePreview.image}
                        alt={activePreview.imageAlt}
                        fallbackTitle={activePreview.title}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="pt-5 flex items-baseline justify-between gap-4">
                  <p className="text-[14px] text-[#E4E4E7] leading-[1.55] max-w-sm">
                    {activePreview.summary}
                  </p>
                  <span className="text-[13px] font-medium text-[#60A5FA] whitespace-nowrap shrink-0">
                    Open case
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Tech Stack Marquee */}
      <TechMarquee items={TECH_STACK} />

      {/* 3. Open Architectural Capabilities Ledger (No Boxed Cards) */}
      <section className="max-w-[1360px] mx-auto px-6 md:px-10 py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="text-[13px] text-[#71717A] mb-3">Capabilities</p>
              <h2 className="font-display text-[34px] md:text-[44px] font-bold tracking-[-0.035em] leading-[1.06] text-[#09090B]">
                Built to ship fast and hold up under load.
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('/services')}
                className="underline-link mt-8 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#09090B] cursor-pointer"
              >
                <span>See sprint model & pricing</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </Reveal>
          </div>

          <div className="lg:col-span-8 border-t border-[#E4E4E0] divide-y divide-[#E4E4E0]">
            {SERVICES.map((service) => (
              <Reveal key={service.id}>
                <button
                  type="button"
                  onClick={() => onNavigate('/services', service.id)}
                  className="group w-full text-left py-8 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline cursor-pointer"
                >
                  <span className="sm:col-span-1 font-mono text-[13px] text-[#71717A] tabular-nums">
                    {service.index}
                  </span>
                  <h3 className="sm:col-span-4 font-display text-[22px] md:text-[26px] font-semibold tracking-[-0.025em] text-[#09090B] group-hover:text-[#1640FF] transition-colors">
                    {service.title}
                  </h3>
                  <p className="sm:col-span-5 text-[15px] leading-[1.6] text-[#52525B]">
                    {service.shortDesc}
                  </p>
                  <span className="sm:col-span-2 sm:text-right font-mono text-[12px] text-[#71717A] tabular-nums flex sm:justify-end items-center gap-1.5">
                    <span>{service.duration}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#09090B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Monumental Editorial Quote Switcher (Replaces 3 generic boxed testimonial cards) */}
      <section className="bg-[#F7F7F5] border-y border-[#E4E4E0]">
        <div className="max-w-[1360px] mx-auto px-6 md:px-10 py-24 md:py-32">
          <div className="flex items-center justify-between gap-4 mb-10">
            <p className="text-[13px] text-[#71717A]">Client feedback</p>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[13px] text-[#52525B] tabular-nums mr-2">
                {String(quoteIdx + 1).padStart(2, '0')} /{' '}
                {String(TESTIMONIALS.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() =>
                  setQuoteIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                }
                className="w-11 h-11 border border-[#D4D4D8] hover:border-[#09090B] hover:bg-[#09090B] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => setQuoteIdx((i) => (i + 1) % TESTIMONIALS.length)}
                className="w-11 h-11 border border-[#D4D4D8] hover:border-[#09090B] hover:bg-[#09090B] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="min-h-[210px] md:min-h-[240px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.figure
                key={activeQuote.name}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.34, ease: STUDIO_EASE }}
              >
                <blockquote
                  className="font-display font-medium tracking-[-0.03em] leading-[1.18] text-[#09090B] max-w-[30ch]"
                  style={{ fontSize: 'clamp(1.65rem, 3.2vw, 2.75rem)' }}
                >
                  “{activeQuote.quote}”
                </blockquote>
                <figcaption className="mt-10 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[15px]">
                  <span className="font-semibold text-[#09090B]">{activeQuote.name}</span>
                  <span className="text-[#71717A]" aria-hidden="true">
                    —
                  </span>
                  <span className="text-[#52525B]">{activeQuote.role}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 5. Closing Spotlight CTA */}
      <SpotlightSurface className="bg-[#1640FF] text-white">
        <div className="max-w-[1360px] mx-auto px-6 md:px-10 py-20 md:py-24 flex flex-col md:flex-row md:items-end justify-between gap-10">
          <div className="max-w-2xl">
            <p className="text-[13px] text-white/75 mb-4">Kick off within 48 hours</p>
            <h2
              className="font-display font-bold tracking-[-0.04em] leading-[1.0] text-white"
              style={{ fontSize: 'clamp(2.2rem, 4.6vw, 4rem)' }}
            >
              Let’s ship your next product in four weeks.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2.5 px-7 py-4 text-[14px] font-medium text-[#09090B] bg-white hover:bg-[#09090B] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Schedule a Briefing</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href={STUDIO_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-4 text-[14px] font-medium text-white border border-white/40 hover:border-white transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </SpotlightSurface>

      <EngagementDrawer
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onScopeSimilar={(serviceId) => onNavigate('/contact', undefined, serviceId)}
      />
    </div>
  );
}
