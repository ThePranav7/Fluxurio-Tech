import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import type { RoutePath } from '../data/studioData';
import { STUDIO_EASE } from './MotionPrimitives';

interface HeaderProps {
  currentRoute: RoutePath;
  onNavigate: (route: RoutePath, sectionId?: string) => void;
}

const NAV_ITEMS: Array<{
  label: string;
  route: RoutePath;
  sectionId?: string;
  id: string;
}> = [
  { id: 'home', label: 'Home', route: '/' },
  { id: 'work', label: 'Work', route: '/', sectionId: 'selected-work' },
  { id: 'services', label: 'Services', route: '/services' },
  { id: 'contact', label: 'Contact', route: '/contact' },
];

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (route: RoutePath, sectionId?: string) => {
    setMenuOpen(false);
    onNavigate(route, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#E4E4E0]">
      <div className="max-w-[1360px] mx-auto px-6 md:px-10 h-16 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('/')}
          className="font-display text-[19px] md:text-[21px] font-bold tracking-[-0.04em] text-[#09090B] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#1640FF] transition-colors"
        >
          Fluxurious Tech
        </button>

        {/* Zone 2: Clean single-line links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-9 text-[14px] font-medium text-[#52525B]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = !item.sectionId && currentRoute === item.route;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.route, item.sectionId)}
                className={`relative py-1 cursor-pointer whitespace-nowrap shrink-0 transition-colors ${
                  isActive ? 'text-[#09090B]' : 'hover:text-[#09090B]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="header-active-underline"
                    transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                    className="absolute left-0 right-0 -bottom-[2px] h-[2px] bg-[#1640FF]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single sharp primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('/contact')}
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-medium tracking-[-0.01em] text-white bg-[#09090B] hover:bg-[#1640FF] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            Start a Project
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#09090B] cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: STUDIO_EASE }}
            aria-label="Mobile navigation"
            className="md:hidden bg-white border-t border-[#E4E4E0] overflow-hidden"
          >
            <div className="px-6 py-5 flex flex-col">
              {NAV_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.route, item.sectionId)}
                  className={`text-left py-3.5 text-[17px] font-display font-medium cursor-pointer ${
                    idx < NAV_ITEMS.length - 1 ? 'border-b border-[#E4E4E0]' : ''
                  } ${
                    !item.sectionId && currentRoute === item.route
                      ? 'text-[#1640FF]'
                      : 'text-[#09090B]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleNav('/contact')}
                className="mt-5 w-full py-3.5 text-[14px] font-medium text-white bg-[#09090B] hover:bg-[#1640FF] transition-colors cursor-pointer"
              >
                Start a Project
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
