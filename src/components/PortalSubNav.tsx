import React from 'react';
import { PortalPage, usePortal } from '../context/PortalContext';
import { pick } from '../utils/format';
import { Fi } from './Flaticon';

interface PortalSubNavProps {
  currentPage: PortalPage;
  breadcrumbBn: string;
  breadcrumbEn: string;
}

const NAV_ITEMS: { page: PortalPage; icon: string; bn: string; en: string }[] = [
  { page: 'home', icon: 'home', bn: 'হোম পোর্টাল', en: 'Home Portal' },
  { page: 'mygov', icon: 'grid', bn: 'মাইগভ ড্যাশবোর্ড', en: 'MyGov Dashboard' },
  { page: 'services', icon: 'apps', bn: 'ই-সেবাসমূহ ও ফি', en: 'e-Services & Fees' },
  { page: 'map', icon: 'map-marker', bn: 'GIS মানচিত্র (৬৪ জেলা)', en: 'GIS Map (64)' },
  { page: 'jobs', icon: 'briefcase', bn: 'সরকারি চাকরি ও পেমেন্ট', en: 'Jobs & Payments' },
  { page: 'budget', icon: 'chart-histogram', bn: 'বাজেট ও ওপেন ডেটা', en: 'Budget & Open Data' },
  { page: 'emergency', icon: 'phone-call', bn: 'জরুরি SOS ও GRS', en: 'SOS & GRS' },
];

export const PortalSubNav: React.FC<PortalSubNavProps> = ({ currentPage, breadcrumbBn, breadcrumbEn }) => {
  const { lang, navigatePage } = usePortal();

  return (
    <div className="space-y-3">
      <nav
        aria-label={pick(lang, 'পৃষ্ঠা নেভিগেশন', 'Page Navigation')}
        className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-bd-border bg-bd-card px-3 py-2 shadow-sm"
      >
        <div className="flex flex-wrap items-center gap-1 text-xs font-semibold">
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.page;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => navigatePage(item.page)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 transition ${
                  active
                    ? 'bg-bd-green-soft font-bold text-bd-green'
                    : 'text-bd-muted hover:bg-bd-surface hover:text-bd-green'
                }`}
              >
                <Fi name={item.icon} className="text-xs" />
                <span>{pick(lang, item.bn, item.en)}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => navigatePage('budget')}
          className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-bd-green-soft px-3 py-1.5 text-[11px] font-bold text-bd-green transition hover:bg-bd-green hover:text-white dark:border-emerald-700"
        >
          <Fi name="code-simple" className="text-[11px]" />
          {pick(lang, 'ওপেন ডেটা API', 'Open Data API')}
        </button>
      </nav>

      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs text-bd-muted">
          <button type="button" onClick={() => navigatePage('home')} className="font-semibold hover:text-bd-green">
            {pick(lang, 'হোম', 'Home')}
          </button>
          <Fi name="angle-small-right" className="text-sm" />
          <span className="font-bold text-bd-text">{pick(lang, breadcrumbBn, breadcrumbEn)}</span>
        </div>

        <button
          type="button"
          onClick={() => navigatePage('home')}
          className="inline-flex items-center gap-1.5 rounded-xl border border-bd-border bg-bd-card px-3 py-1.5 text-[11px] font-bold text-bd-text transition hover:border-bd-green hover:text-bd-green"
        >
          <Fi name="arrow-left" className="text-[11px]" />
          {pick(lang, 'হোমে ফিরুন', 'Back Home')}
        </button>
      </div>
    </div>
  );
};
