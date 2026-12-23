import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import {
  ENGAGEMENT_MODELS,
  SERVICES,
  SPRINT_WEEKS,
  STUDIO_MEDIA,
  type RoutePath,
} from '../data/studioData';
import { StudioImage } from '../components/StudioImage';
import { ParallaxFrame, Reveal, STUDIO_EASE } from '../components/MotionPrimitives';

interface ServicesPageProps {
  onNavigate: (route: RoutePath, sectionId?: string, preselectServiceId?: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [activeWeekIndex, setActiveWeekIndex] = useState(0);
  const currentWeek = SPRINT_WEEKS[activeWeekIndex];
  const progressPercent = ((activeWeekIndex + 1) / SPRINT_WEEKS.length) * 100;

  return (
    <div>
      {/* 1. Architectural Services Header */}
      <section className="max-w-[1360px] mx-auto px-6 md:px-10 pt-12 pb-16 md:pt-18 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: STUDIO_EASE }}
              className="font-display font-bold tracking-[-0.045em] leading-[0.97] text-[#09090B]"
              style={{ fontSize: 'clamp(2.5rem, 5.2vw, 4.75rem)' }}
            >
              Four-week sprints.
              <span className="block text-[#52525B] mt-1">Zero agency bloat.</span>
            </motion.h1>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: STUDIO_EASE }}
            className="lg:col-span-4 text-[15px] md:text-[16px] leading-[1.6] text-[#52525B]"
          >
            Direct access to technical founders and lead engineers from strategy lock to live
            deployment—with weekly staging previews and 100% source-code ownership.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.18, ease: STUDIO_EASE }}
          className="mt-12"
        >
          <ParallaxFrame
            offset={28}
            className="aspect-[16/9] max-h-[540px] w-full bg-[#F7F7F5]"
          >
            <StudioImage
              src={STUDIO_MEDIA.sprintCollab}
              alt="Designers and engineer reviewing wireframes and prototypes around an oak studio table"
              fallbackTitle="Sprint Studio Session"
            />
          </ParallaxFrame>
        </motion.div>
      </section>

      {/* 2. Dark Sprint Timeline Explorer (No Card Box Soup) */}
      <section
        id="sprint-model"
        className="bg-[#09090B] text-white scroll-mt-16"
      >
        <div className="max-w-[1360px] mx-auto px-6 md:px-10 py-24 md:py-32">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-[13px] text-[#A1A1AA] mb-3">Delivery Architecture</p>
              <h2 className="font-display text-[32px] md:text-[46px] font-bold tracking-[-0.035em] leading-[1.05] text-white">
                How we go from idea to live.
              </h2>
            </div>
            <p className="font-mono text-[13px] text-[#A1A1AA] tabular-nums">
              Week {currentWeek.week} / 04
            </p>
          </Reveal>

          {/* Animated Progress Hairline & Clickable Week Headers */}
          <div className="relative border-t border-white/15">
            <motion.div
              aria-hidden="true"
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.38, ease: STUDIO_EASE }}
              className="absolute top-[-1px] left-0 h-[2px] bg-[#1640FF]"
            />
            <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-white/15">
              {SPRINT_WEEKS.map((week, idx) => {
                const isActive = idx === activeWeekIndex;
                return (
                  <button
                    key={week.week}
                    type="button"
                    onClick={() => setActiveWeekIndex(idx)}
                    className={`text-left py-6 pr-6 cursor-pointer transition-colors ${
                      isActive ? 'text-white' : 'text-[#71717A] hover:text-white'
                    }`}
                  >
                    <span className="font-mono text-[12px] tabular-nums block mb-2">
                      {week.week}
                    </span>
                    <span className="font-display text-[17px] md:text-[19px] font-semibold tracking-[-0.02em]">
                      {week.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-12 min-h-[260px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentWeek.week}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: STUDIO_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12"
              >
                <div className="lg:col-span-5">
                  <p className="text-[18px] md:text-[20px] leading-[1.55] text-[#E4E4E7]">
                    {currentWeek.summary}
                  </p>
                  <p className="mt-8 text-[13px] text-[#71717A]">Checkpoint</p>
                  <p className="mt-1 text-[15px] font-medium text-white">
                    {currentWeek.checkpoint}
                  </p>
                </div>

                <div className="lg:col-span-6 lg:col-start-7">
                  <ul className="divide-y divide-white/15 border-t border-b border-white/15">
                    {currentWeek.outputs.map((output) => (
                      <li
                        key={output}
                        className="py-4 flex items-center gap-3.5 text-[15px] text-[#E4E4E7]"
                      >
                        <Check className="w-4 h-4 text-[#60A5FA] shrink-0" strokeWidth={2} />
                        <span>{output}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex justify-end">
                    {activeWeekIndex < SPRINT_WEEKS.length - 1 ? (
                      <button
                        type="button"
                        onClick={() => setActiveWeekIndex((i) => i + 1)}
                        className="underline-link inline-flex items-center gap-1.5 text-[14px] font-medium text-white cursor-pointer"
                      >
                        <span>Continue to Week {SPRINT_WEEKS[activeWeekIndex + 1].week}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onNavigate('/contact', undefined, 'mvp-studio')}
                        className="inline-flex items-center gap-2 px-5 py-3 text-[14px] font-medium text-white bg-[#1640FF] hover:bg-[#0E31D9] transition-colors cursor-pointer"
                      >
                        <span>Start Week 01</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 3. Open Split Service Showcase */}
      <section className="max-w-[1360px] mx-auto px-6 md:px-10 py-24 md:py-32">
        <Reveal className="mb-14">
          <p className="text-[13px] text-[#71717A] mb-3">Disciplines</p>
          <h2 className="font-display text-[32px] md:text-[46px] font-bold tracking-[-0.035em] leading-[1.05] text-[#09090B]">
            Five core practices.
          </h2>
        </Reveal>

        <div className="divide-y divide-[#E4E4E0] border-t border-b border-[#E4E4E0]">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.id}>
              <article
                id={service.id}
                className="group py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center scroll-mt-24"
              >
                <div
                  className={`lg:col-span-5 ${
                    idx % 2 === 1 ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#F7F7F5]">
                    <StudioImage
                      src={service.image}
                      alt={service.imageAlt}
                      fallbackTitle={service.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                </div>

                <div
                  className={`lg:col-span-7 ${
                    idx % 2 === 1 ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <p className="font-mono text-[13px] text-[#71717A] tabular-nums mb-3">
                    {service.index} / {service.duration}
                  </p>
                  <h3 className="font-display text-[28px] md:text-[36px] font-bold tracking-[-0.03em] text-[#09090B]">
                    {service.title}
                  </h3>
                  <p className="mt-4 text-[16px] leading-[1.65] text-[#52525B] max-w-[54ch]">
                    {service.fullDesc}
                  </p>

                  <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 border-t border-[#E4E4E0] pt-6">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="text-[14px] leading-[1.5] text-[#09090B] flex items-start gap-2.5"
                      >
                        <span className="text-[#1640FF] font-mono text-[12px] mt-0.5">+</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => onNavigate('/contact', undefined, service.id)}
                    className="underline-link mt-8 inline-flex items-center gap-2 text-[14px] font-medium text-[#09090B] hover:text-[#1640FF] transition-colors cursor-pointer"
                  >
                    <span>Scope a {service.title.toLowerCase()} sprint</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 4. Architectural Flat-Fee Pricing Matrix (Open Hairline Columns) */}
      <section
        id="pricing"
        className="bg-[#F7F7F5] border-t border-[#E4E4E0] scroll-mt-16"
      >
        <div className="max-w-[1360px] mx-auto px-6 md:px-10 py-24 md:py-32">
          <Reveal className="max-w-2xl mb-16">
            <p className="text-[13px] text-[#71717A] mb-3">Pricing</p>
            <h2 className="font-display text-[32px] md:text-[46px] font-bold tracking-[-0.035em] leading-[1.05] text-[#09090B]">
              Flat-fee sprints. Locked scope upfront.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-[#09090B] divide-y md:divide-y-0 md:divide-x divide-[#D4D4D8]">
            {ENGAGEMENT_MODELS.map((model, idx) => {
              const isFlagship = idx === 1;
              return (
                <div
                  key={model.id}
                  className={`py-10 md:py-12 md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col justify-between`}
                >
                  <div>
                    <p
                      className={`font-mono text-[12px] tabular-nums ${
                        isFlagship ? 'text-[#1640FF]' : 'text-[#71717A]'
                      }`}
                    >
                      {model.cadence}
                    </p>
                    <p className="mt-4 font-display text-[44px] md:text-[52px] font-bold tracking-[-0.04em] leading-none text-[#09090B] tabular-nums">
                      {model.price}
                    </p>
                    <h3 className="mt-3 font-display text-[22px] font-semibold tracking-[-0.02em] text-[#09090B]">
                      {model.name}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.6] text-[#52525B]">
                      {model.summary}
                    </p>

                    <ul className="mt-8 pt-6 border-t border-[#D4D4D8] space-y-3">
                      {model.includes.map((line) => (
                        <li
                          key={line}
                          className="text-[14px] leading-[1.5] text-[#09090B] flex items-start gap-2.5"
                        >
                          <Check className="w-4 h-4 text-[#1640FF] mt-0.5 shrink-0" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate('/contact', undefined, model.serviceId)}
                    className={`mt-10 w-full py-3.5 px-5 text-[14px] font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                      isFlagship
                        ? 'bg-[#1640FF] hover:bg-[#0E31D9] text-white'
                        : 'bg-[#09090B] hover:bg-[#1640FF] text-white'
                    }`}
                  >
                    <span>Start {model.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
