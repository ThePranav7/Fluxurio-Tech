/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ScrollProgressBar, STUDIO_EASE } from './components/MotionPrimitives';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ContactPage } from './pages/ContactPage';
import type { RoutePath } from './data/studioData';

function resolveRoute(pathname: string): RoutePath {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/services') return '/services';
  if (clean === '/contact') return '/contact';
  return '/';
}

const ROUTE_TITLES: Record<RoutePath, string> = {
  '/': 'Fluxurious Tech — Custom Digital Products & MVP Studio in Mumbai',
  '/services': 'Services, Sprints & Pricing — Fluxurious Tech',
  '/contact': 'Start a Project — Fluxurious Tech',
};

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<RoutePath>(() =>
    resolveRoute(window.location.pathname)
  );
  const [preselectedServiceId, setPreselectedServiceId] = useState<string | undefined>(
    () => {
      const params = new URLSearchParams(window.location.search);
      return params.get('service') || undefined;
    }
  );

  useEffect(() => {
    document.title = ROUTE_TITLES[currentRoute];
  }, [currentRoute]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentRoute(resolveRoute(window.location.pathname));
      const params = new URLSearchParams(window.location.search);
      setPreselectedServiceId(params.get('service') || undefined);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback(
    (route: RoutePath, sectionId?: string, serviceId?: string) => {
      const url = serviceId ? `${route}?service=${encodeURIComponent(serviceId)}` : route;
      const hash = sectionId ? `#${sectionId}` : '';

      if (serviceId) {
        setPreselectedServiceId(serviceId);
      } else if (route !== '/contact') {
        setPreselectedServiceId(undefined);
      }

      if (
        window.location.pathname + window.location.search + window.location.hash !==
        url + hash
      ) {
        window.history.pushState({}, '', url + hash);
      }

      setCurrentRoute(route);

      if (sectionId) {
        window.setTimeout(() => {
          const target = document.getElementById(sectionId);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 120);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#09090B]">
        <ScrollProgressBar />
        <Header currentRoute={currentRoute} onNavigate={navigate} />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentRoute}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: STUDIO_EASE }}
            >
              {currentRoute === '/' && <HomePage onNavigate={navigate} />}
              {currentRoute === '/services' && <ServicesPage onNavigate={navigate} />}
              {currentRoute === '/contact' && (
                <ContactPage preselectedServiceId={preselectedServiceId} />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={navigate} />
      </div>
    </MotionConfig>
  );
}
