import React, { useState } from 'react';
import { usePortal } from '../context/PortalContext';
import { pick } from '../utils/format';
import { Fi } from './Flaticon';

export const Footer: React.FC = () => {
  const { lang, scrollToSection, navigatePage } = usePortal();
  const [modalTitle, setModalTitle] = useState<string | null>(null);

  const policyLinks = [
    { id: 'sitemap', icon: 'map', bn: 'সাইট ম্যাপ', en: 'Site Map' },
    { id: 'terms', icon: 'document', bn: 'ব্যবহারের শর্তাবলি', en: 'Terms of Use' },
    { id: 'privacy', icon: 'shield-check', bn: 'গোপনীয়তার নীতিমালা', en: 'Privacy Policy' },
    { id: 'faq', icon: 'info', bn: 'সচরাচর জিজ্ঞাসা', en: 'FAQ' },
  ];

  const portalLinks: { id: string; page: 'mygov' | 'services' | 'map' | 'jobs' | 'budget' | 'emergency'; icon: string; bn: string; en: string }[] = [
    { id: 'mygov', page: 'mygov', icon: 'shield-check', bn: 'মাইগভ ড্যাশবোর্ড', en: 'MyGov Dashboard' },
    { id: 'services', page: 'services', icon: 'apps', bn: 'সরকারি সেবাসমূহ', en: 'Govt Services' },
    { id: 'gis-directory', page: 'map', icon: 'map-marker', bn: 'GIS মানচিত্র (৬৪ জেলা)', en: 'Real BD Map' },
    { id: 'payments', page: 'jobs', icon: 'shopping-cart', bn: 'পেমেন্ট ও চাকরি', en: 'Payments & Jobs' },
    { id: 'transparency', page: 'budget', icon: 'chart-histogram', bn: 'বাজেট ও ওপেন ডেটা', en: 'Budget & Open Data' },
    { id: 'emergency', page: 'emergency', icon: 'phone-call', bn: 'জরুরি SOS ও GRS', en: 'SOS & GRS' },
  ];

  const helplines = [
    { code: '333', labelBn: 'তথ্য ও সেবা', labelEn: 'National Info', icon: 'headset', accent: 'bg-white/15 border-white/25 hover:bg-white/25' },
    { code: '999', labelBn: 'জরুরি সেবা', labelEn: 'Emergency SOS', icon: 'phone-call', accent: 'bg-[#C81E1E] border-[#F87171]/60 hover:bg-[#DC2626]' },
    { code: '16263', labelBn: 'স্বাস্থ্য বাতায়ন', labelEn: 'Health 24/7', icon: 'pulse', accent: 'bg-white/15 border-white/25 hover:bg-white/25' },
    { code: '16123', labelBn: 'কৃষি কল সেন্টার', labelEn: 'Agri Helpline', icon: 'seedling', accent: 'bg-white/15 border-white/25 hover:bg-white/25' },
    { code: '109', labelBn: 'নারী ও শিশু সহায়তা', labelEn: 'Women & Child', icon: 'shield-check', accent: 'bg-white/15 border-white/25 hover:bg-white/25' },
  ];

  return (
    <footer className="relative mt-14 overflow-hidden bg-bd-card text-bd-text border-t border-bd-border">
      {/* 1. Signature Emerald Citizen Hotline Strip */}
      <div className="bg-gradient-to-r from-[#003F2E] via-[#006A4E] to-[#004A35] text-white">
        <div className="h-1 w-full bg-gradient-to-r from-[#F42A41] via-amber-300 to-[#00A876]" aria-hidden="true" />
        <div className="mx-auto max-w-portal px-4 py-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/30">
              <Fi name="headset" className="text-xl text-amber-200" />
            </span>
            <div>
              <h2 className="text-sm sm:text-base font-bold leading-snug text-white">
                {pick(lang, '২৪/৭ জাতীয় জরুরি ও নাগরিক হটলাইন', '24/7 National Emergency & Citizen Helplines')}
              </h2>
              <p className="mt-0.5 text-xs text-white/90">
                {pick(lang, 'যেকোনো সময় সরাসরি কল করে বিনামূল্যে সরকারি তথ্য ও সহায়তা নিন', 'Call directly anytime for free official support & information')}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {helplines.map((h) => (
              <a
                key={h.code}
                href={`tel:${h.code}`}
                className={`group flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs text-white shadow-sm transition duration-200 hover:-translate-y-0.5 ${h.accent}`}
              >
                <Fi name={h.icon} className="text-sm text-white shrink-0" />
                <div className="leading-tight">
                  <div className="font-bold tabular-nums text-white">{h.code}</div>
                  <div className="text-[10px] font-medium text-white/90">{pick(lang, h.labelBn, h.labelEn)}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Elevated Main Footer Content */}
      <div className="relative bg-bd-card">
        <div className="mx-auto max-w-portal px-4 pt-10 pb-8 space-y-8">
          {/* 4-Column Structured Grid */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12">
            {/* Col 1: Brand Identity */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-3.5">
                <div className="rounded-full bg-white p-1 shadow-md ring-2 ring-emerald-700/20 shrink-0">
                  <img
                    src="/bd-govt-logo.png"
                    alt={pick(lang, 'গণপ্রজাতন্ত্রী বাংলাদেশ সরকারের লোগো', 'Government of Bangladesh Seal')}
                    className="h-12 w-12 rounded-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-bd-green leading-tight">
                    {pick(lang, 'বাংলাদেশ জাতীয় তথ্য বাতায়ন', 'Bangladesh National Portal')}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-bd-muted">
                    {pick(lang, 'গণপ্রজাতন্ত্রী বাংলাদেশ সরকার', 'Government of the People’s Republic of Bangladesh')}
                  </p>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-bd-muted">
                {pick(
                  lang,
                  'এক ঠিকানায় ৫,৮৪১টি সরকারি পোর্টাল, ডিজিটাল ই-সেবা, জেলা ভিত্তিক GIS মানচিত্র, জরুরি সহায়তা ও ওপেন ডেটা প্ল্যাটফর্ম।',
                  '5,841 government portals, digital e-services, real GIS maps, emergency support & open data in one unified gateway.'
                )}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-bd-green-soft px-3 py-1 text-[11px] font-bold text-bd-green dark:border-emerald-700">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
                  {pick(lang, 'পোর্টাল সচল ও সুরক্ষিত', 'Official & Verified')}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-bd-border bg-bd-surface px-2.5 py-1 text-[11px] font-semibold text-bd-muted">
                  <Fi name="globe" className="text-[11px] text-bd-green" />
                  bangladesh.gov.bd
                </span>
              </div>
            </div>

            {/* Col 2: Quick Navigation */}
            <div className="lg:col-span-3">
              <h4 className="mb-1.5 text-sm font-bold text-bd-text">
                {pick(lang, 'গুরুত্বপূর্ণ লিঙ্কসমূহ', 'Quick Links')}
              </h4>
              <div className="mb-3.5 h-0.5 w-10 rounded-full bg-gradient-to-r from-[#006A4E] to-emerald-400" aria-hidden="true" />
              <ul className="space-y-1.5 text-xs font-medium">
                {portalLinks.map((lnk) => (
                  <li key={lnk.id}>
                    <button
                      type="button"
                      onClick={() => navigatePage(lnk.page)}
                      className="group flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-bd-text transition hover:bg-bd-green-soft hover:text-bd-green"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-bd-border bg-bd-surface text-bd-green transition group-hover:border-bd-green group-hover:bg-bd-green group-hover:text-white">
                        <Fi name={lnk.icon} className="text-[11px]" />
                      </span>
                      <span className="flex-1">{pick(lang, lnk.bn, lnk.en)}</span>
                      <Fi name="angle-small-right" className="text-sm text-bd-muted opacity-0 transition group-hover:translate-x-0.5 group-hover:text-bd-green group-hover:opacity-100" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Policies & Help */}
            <div className="lg:col-span-2">
              <h4 className="mb-1.5 text-sm font-bold text-bd-text">
                {pick(lang, 'নীতিমালা ও সহায়তা', 'Policies & Help')}
              </h4>
              <div className="mb-3.5 h-0.5 w-10 rounded-full bg-gradient-to-r from-[#006A4E] to-emerald-400" aria-hidden="true" />
              <ul className="space-y-1.5 text-xs font-medium">
                {policyLinks.map((lnk) => (
                  <li key={lnk.id}>
                    <button
                      type="button"
                      onClick={() => setModalTitle(pick(lang, lnk.bn, lnk.en))}
                      className="group flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-bd-text transition hover:bg-bd-green-soft hover:text-bd-green"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-bd-border bg-bd-surface text-bd-green transition group-hover:border-bd-green group-hover:bg-bd-green group-hover:text-white">
                        <Fi name={lnk.icon} className="text-[11px]" />
                      </span>
                      <span>{pick(lang, lnk.bn, lnk.en)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4: Planning & Metadata Card */}
            <div className="lg:col-span-3">
              <h4 className="mb-1.5 text-sm font-bold text-bd-text">
                {pick(lang, 'পরিকল্পনা এবং বাস্তবায়ন', 'Planning & Implementation')}
              </h4>
              <div className="mb-3.5 h-0.5 w-10 rounded-full bg-gradient-to-r from-[#F42A41] to-amber-400" aria-hidden="true" />
              <div className="rounded-2xl border border-bd-border bg-bd-surface p-4 shadow-sm space-y-3">
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-bd-green-soft text-bd-green border border-emerald-200 dark:border-emerald-800">
                    <Fi name="landmark-alt" className="text-sm" />
                  </span>
                  <div className="text-xs leading-snug">
                    <p className="font-bold text-bd-text">a2i · {pick(lang, 'মন্ত্রিপরিষদ বিভাগ', 'Cabinet Division')}</p>
                    <p className="mt-0.5 text-[11px] text-bd-muted">{pick(lang, 'আইসিটি বিভাগ ও ইউএনডিপি', 'ICT Division & UNDP')}</p>
                  </div>
                </div>
                <p className="text-[11px] leading-relaxed text-bd-muted">
                  {pick(
                    lang,
                    'এই ওয়েবসাইটে প্রকাশিত সকল তথ্য সংশ্লিষ্ট দপ্তর কর্তৃক নিয়মিত হালনাগাদ ও যাচাই করা হয়।',
                    'All official portal information is regularly updated and verified by respective government offices.'
                  )}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-bd-border pt-2.5">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-bd-green">
                    <Fi name="clock" className="text-[10px]" />
                    {pick(lang, 'হাল-নাগাদ: ২৮ ডিসেম্বর ২০২৬', 'Updated: 28 Dec 2026')}
                  </span>
                  <button
                    type="button"
                    onClick={() => scrollToSection('top')}
                    aria-label={pick(lang, 'উপরে যান', 'Back to top')}
                    className="inline-flex items-center gap-1 rounded-full border border-bd-border bg-bd-card px-3 py-1 text-[11px] font-bold text-bd-text shadow-sm transition hover:border-bd-green hover:bg-bd-green hover:text-white"
                  >
                    <Fi name="arrow-small-up" className="text-xs" />
                    {pick(lang, 'উপরে', 'Top')}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Partner Logo Strip Showcase — balanced with large crisp logos */}
          <div className="rounded-2xl border border-bd-border bg-white px-5 sm:px-8 py-4 shadow-sm">
            <div className="flex flex-col items-center justify-center gap-4 md:flex-row md:justify-between md:gap-8">
              <div className="flex items-center gap-3 shrink-0">
                <span className="h-9 w-1 rounded-full bg-[#006A4E]" aria-hidden="true" />
                <div className="text-left">
                  <span className="block text-[11px] font-semibold text-slate-600">
                    {pick(lang, 'বাস্তবায়ন ও কারিগরি', 'Implementation & Tech')}
                  </span>
                  <span className="block text-sm font-bold text-[#006A4E]">
                    {pick(lang, 'সহযোগিতায়', 'In Collaboration With')}
                  </span>
                </div>
              </div>
              <div className="flex flex-1 items-center justify-center md:justify-end">
                <img
                  src="/images/partners-strip.png"
                  alt="a2i (innovate for all), Cabinet Division, ICT Division, and UNDP"
                  className="h-14 sm:h-16 md:h-[72px] w-auto max-w-full object-contain"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Copyright Row — no border/bg around copyright badge */}
          <div className="flex flex-col items-center justify-between gap-2 border-t border-bd-border pt-5 text-xs text-bd-muted sm:flex-row">
            <p className="font-medium">
              {pick(
                lang,
                '© ২০২৬ সর্বস্বত্ব সংরক্ষিত বাংলাদেশ.গভ.বিডি (জাতীয় তথ্য বাতায়ন)',
                '© 2026 All Rights Reserved bangladesh.gov.bd (National Portal)'
              )}
            </p>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-bd-green">
              <Fi name="badge-check" solid className="text-bd-green" />
              <span>{pick(lang, 'কপিরাইট ও ডিসক্লেমার সুরক্ষিত', 'Official Civic Design')}</span>
            </p>
          </div>
        </div>
      </div>

      {/* 3. Seamless Sky-to-Horizon Animated Bangladesh Monuments SVG */}
      <div className="w-full bg-gradient-to-b from-bd-card via-[#EEF7FA] to-[#E3F2F8] dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 pt-2">
        <div className="w-full leading-none">
          <img
            src="/images/footer-artwork.svg"
            alt={pick(lang, 'বাংলাদেশ জাতীয় তথ্য বাতায়ন ফুটার দৃশ্য (জাতীয় স্মৃতিসৌধ, সংসদ ভবন, শহিদ মিনার, হাইকোর্ট, কার্জন হল)', 'Animated Bangladesh National Portal footer landmarks illustration')}
            className="block h-auto w-full"
          />
        </div>
      </div>

      {/* Info Modal */}
      {modalTitle && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setModalTitle(null)}
        >
          <div className="animate-fade-in w-full max-w-md rounded-2xl border border-bd-border bg-bd-card p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-bd-border pb-3">
              <h3 className="text-base font-bold">{modalTitle}</h3>
              <button type="button" onClick={() => setModalTitle(null)} aria-label="Close" className="rounded-lg p-1 hover:bg-bd-surface">
                <Fi name="cross-small" className="text-lg" />
              </button>
            </div>
            <div className="mt-4 space-y-2 text-xs text-bd-muted">
              <p>
                {pick(
                  lang,
                  'বাংলাদেশ জাতীয় তথ্য বাতায়নের সকল প্রধান সেকশন দ্রুত অ্যাক্সেস করুন:',
                  'Quick links to all primary sections of the Next-Gen National Super-Portal:'
                )}
              </p>
              <div className="grid grid-cols-2 gap-2 pt-2">
                {portalLinks.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setModalTitle(null);
                      scrollToSection(s.id);
                    }}
                    className="interactive-tile flex items-center gap-2 px-3 py-2.5 text-left font-semibold text-bd-text hover:text-bd-green"
                  >
                    <Fi name={s.icon} className="text-bd-green" />
                    <span>{pick(lang, s.bn, s.en)}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
