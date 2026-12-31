import React, { useEffect, useState } from 'react';
import { usePortal } from '../context/PortalContext';
import { pick } from '../utils/format';
import { Fi } from './Flaticon';

const NAV_SECTIONS = [
  { id: 'top', icon: 'home', bn: 'হোম', en: 'Home' },
  { id: 'mygov', icon: 'shield-check', bn: 'মাইগভ', en: 'MyGov' },
  { id: 'services', icon: 'apps', bn: 'সেবা', en: 'Services' },
  { id: 'life-events', icon: 'compass-alt', bn: 'জীবন-ঘটনা', en: 'Life' },
  { id: 'gis-directory', icon: 'map-marker', bn: 'মানচিত্র', en: 'Map' },
  { id: 'payments', icon: 'shopping-cart', bn: 'পেমেন্ট', en: 'Pay' },
  { id: 'emergency', icon: 'phone-call', bn: 'SOS', en: 'SOS' },
  { id: 'transparency', icon: 'chart-histogram', bn: 'বাজেট', en: 'Data' },
];

export const PortalChrome: React.FC = () => {
  const { lang, scrollToSection, cart } = usePortal();
  const [scrollPct, setScrollPct] = useState(0);
  const [activeId, setActiveId] = useState('top');
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.round((scrollTop / docHeight) * 100)) : 0;
      setScrollPct(pct);
      setShowTopBtn(scrollTop > 420);

      // Update active section via simple viewport offset scan
      let current = 'top';
      for (const sec of NAV_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) {
            current = sec.id;
          }
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Top Reading / Scroll Progress Bar */}
      <div
        className="no-print fixed left-0 right-0 top-0 z-[70] h-[3px] bg-transparent pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full bg-gradient-to-r from-[#006A4E] via-[#22A884] to-[#F42A41] transition-all duration-150"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {/* Floating Bottom Interactive Quick-Jump Dock (visible after slight scroll) */}
      <nav
        aria-label={pick(lang, 'দ্রুত নেভিগেশন ডক', 'Quick navigation dock')}
        className="no-print fixed bottom-4 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-1 rounded-2xl border border-bd-border bg-bd-card/90 p-1.5 shadow-2xl backdrop-blur-lg md:flex"
      >
        {NAV_SECTIONS.map((sec) => {
          const isActive = activeId === sec.id;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollToSection(sec.id)}
              className={`group relative inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all duration-200 ${
                isActive
                  ? 'bg-bd-green text-white shadow-md scale-[1.03]'
                  : 'text-bd-muted hover:bg-bd-green-soft hover:text-bd-green'
              }`}
            >
              <Fi name={sec.icon} className="text-sm" />
              <span>{pick(lang, sec.bn, sec.en)}</span>
              {sec.id === 'payments' && cart.length > 0 && (
                <span className={`ml-0.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[10px] font-bold ${isActive ? 'bg-white text-bd-green' : 'bg-bd-red text-white'}`}>
                  {cart.length}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Back to Top Button */}
      {showTopBtn && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={pick(lang, 'উপরে ফিরে যান', 'Back to top')}
          className="no-print fixed bottom-40 right-4 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-bd-border bg-bd-card text-bd-green shadow-lg transition hover:-translate-y-0.5 hover:bg-bd-green hover:text-white"
        >
          <Fi name="arrow-up" className="text-base" />
        </button>
      )}
    </>
  );
};
