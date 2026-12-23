import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import type { ShowcaseItem } from '../data/studioData';
import { StudioImage } from './StudioImage';
import { STUDIO_EASE } from './MotionPrimitives';

interface EngagementDrawerProps {
  item: ShowcaseItem | null;
  onClose: () => void;
  onScopeSimilar: (serviceId: string) => void;
}

export function EngagementDrawer({
  item,
  onClose,
  onScopeSimilar,
}: EngagementDrawerProps) {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = originalOverflow;
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex justify-end bg-[#09090B]/60 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.36, ease: STUDIO_EASE }}
            className="w-full max-w-[660px] h-full bg-white overflow-y-auto flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-[#E4E4E0] px-6 md:px-10 h-16 flex items-center justify-between gap-4">
              <p className="text-[13px] text-[#71717A] truncate">
                {item.category}
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                <span className="font-mono tabular-nums">{item.timeline}</span>
              </p>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex items-center justify-center w-10 h-10 text-[#09090B] hover:text-[#1640FF] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 px-6 md:px-10 py-10 space-y-10">
              <div>
                <p className="text-[14px] text-[#52525B] mb-2">{item.subheader}</p>
                <h2
                  id="drawer-title"
                  className="font-display text-[32px] md:text-[42px] font-bold tracking-[-0.035em] leading-[1.05] text-[#09090B] text-balance"
                >
                  {item.title}
                </h2>
                <p className="mt-5 text-[16px] leading-[1.65] text-[#52525B]">
                  {item.summary}
                </p>
                <p className="mt-4 text-[13px] text-[#71717A]">{item.tags.join(' / ')}</p>
              </div>

              <div className="aspect-[16/10] w-full overflow-hidden bg-[#F7F7F5]">
                <StudioImage
                  src={item.image}
                  alt={item.imageAlt}
                  fallbackTitle={item.title}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 pt-8 border-t border-[#E4E4E0]">
                <div>
                  <h3 className="text-[13px] font-medium text-[#71717A] mb-2.5">
                    The challenge
                  </h3>
                  <p className="text-[15px] leading-[1.65] text-[#09090B]">
                    {item.challenge}
                  </p>
                </div>
                <div>
                  <h3 className="text-[13px] font-medium text-[#71717A] mb-2.5">
                    What we shipped
                  </h3>
                  <p className="text-[15px] leading-[1.65] text-[#09090B]">
                    {item.solution}
                  </p>
                </div>
              </div>

              <div className="pt-8 border-t border-[#E4E4E0]">
                <h3 className="text-[13px] font-medium text-[#71717A] mb-4">Deliverables</h3>
                <ul className="divide-y divide-[#E4E4E0]">
                  {item.deliverables.map((deliverable, idx) => (
                    <motion.li
                      key={deliverable}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.28,
                        delay: 0.08 + idx * 0.05,
                        ease: STUDIO_EASE,
                      }}
                      className="py-3.5 flex items-baseline gap-5 text-[15px] text-[#09090B]"
                    >
                      <span className="font-mono text-[12px] text-[#71717A] tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{deliverable}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="sticky bottom-0 bg-white border-t border-[#E4E4E0] px-6 md:px-10 py-5 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={onClose}
                className="text-[14px] font-medium text-[#52525B] hover:text-[#09090B] cursor-pointer whitespace-nowrap"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const serviceId = item.serviceId;
                  onClose();
                  onScopeSimilar(serviceId);
                }}
                className="inline-flex items-center gap-2 px-6 py-3 text-[14px] font-medium text-white bg-[#1640FF] hover:bg-[#0E31D9] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Build something similar</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
