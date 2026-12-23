import { ArrowUpRight } from 'lucide-react';
import { STUDIO_INFO, type RoutePath } from '../data/studioData';

interface FooterProps {
  onNavigate: (route: RoutePath, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#09090B] text-white">
      <div className="max-w-[1360px] mx-auto px-6 md:px-10 pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/15">
          <div className="md:col-span-6">
            <p className="text-[13px] text-[#A1A1AA] mb-4">Have something in mind?</p>
            <a
              href={`mailto:${STUDIO_INFO.email}`}
              className="group inline-flex items-start gap-3 font-display text-[26px] sm:text-[36px] md:text-[42px] font-semibold tracking-[-0.035em] leading-[1.08] text-white hover:text-[#60A5FA] transition-colors break-all sm:break-normal"
            >
              <span>{STUDIO_INFO.email}</span>
              <ArrowUpRight className="w-6 h-6 mt-2 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
            <p className="mt-6 text-[15px] leading-[1.6] text-[#A1A1AA] max-w-md">
              Custom digital products and high-performance MVPs, designed with precision and
              delivered in structured 4-week sprints.
            </p>
          </div>

          <div className="md:col-span-2 md:col-start-8">
            <p className="text-[12px] text-[#71717A] mb-4">Index</p>
            <ul className="space-y-3 text-[15px] text-[#E4E4E7]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/')}
                  className="underline-link cursor-pointer hover:text-white transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/', 'selected-work')}
                  className="underline-link cursor-pointer hover:text-white transition-colors"
                >
                  Selected Work
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="underline-link cursor-pointer hover:text-white transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/services', 'pricing')}
                  className="underline-link cursor-pointer hover:text-white transition-colors"
                >
                  Pricing
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="underline-link cursor-pointer hover:text-white transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[12px] text-[#71717A] mb-4">Studio</p>
            <ul className="space-y-3 text-[15px] text-[#E4E4E7]">
              <li>
                <a
                  href={STUDIO_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-link inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <span>WhatsApp Direct</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#71717A]" />
                </a>
              </li>
              <li>
                <a
                  href={STUDIO_INFO.phoneHref}
                  className="font-mono text-[14px] tabular-nums hover:text-white transition-colors"
                >
                  {STUDIO_INFO.phoneDisplay}
                </a>
              </li>
              <li className="text-[14px] text-[#A1A1AA] pt-1">
                {STUDIO_INFO.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <p className="font-display text-[clamp(2rem,5vw,4.5rem)] font-bold tracking-[-0.045em] leading-[0.88] text-white/95 select-none">
            Fluxurious Tech
          </p>
          <p className="text-[13px] text-[#71717A] whitespace-nowrap">
            © {new Date().getFullYear()} {STUDIO_INFO.domain}
          </p>
        </div>
      </div>
    </footer>
  );
}
