import React, { useState } from 'react';
import { usePortal } from '../context/PortalContext';
import { MEGA_MENU_ITEMS } from '../data/megaMenu';
import { DISTRICTS, SAMPLE_UPAZILAS } from '../data/districts';
import { formatHeaderDate, pick } from '../utils/format';
import { Fi } from './Flaticon';

const MENU_ICONS: Record<string, string> = {
  'about-bd': 'landmark-alt',
  'e-services': 'layers',
  sectors: 'apps',
  business: 'briefcase',
  fdi: 'globe',
  laws: 'scale',
  'portal-info': 'compass-alt',
};

const SUBMENU_ICONS: Record<string, string> = {
  // About Bangladesh
  president: 'crown',
  pmo: 'flag',
  parliament: 'landmark-alt',
  cabinet: 'building',
  directorates: 'apps',
  statistics: 'chart-histogram',
  'tourism-board': 'umbrella',
  parjatan: 'camera',
  'bd-code': 'code-simple',
  geocode: 'map-marker',
  'national-budget': 'coins',
  // e-Services
  'popular-svc': 'star',
  'new-svc': 'sparkles',
  'all-svc': 'list',
  'life-events': 'compass-alt',
  'forms-lib': 'document',
  'udc-booking': 'ticket',
  // Sectors
  'sec-health': 'stethoscope',
  'sec-edu': 'graduation-cap',
  'sec-agri': 'seedling',
  'sec-land': 'map',
  'sec-law': 'scale',
  'sec-transport': 'car',
  'sec-utility': 'bolt',
  'sec-social': 'hand-holding-usd',
  // Business
  'new-entrepreneur': 'rocket',
  'trade-license': 'briefcase',
  tcb: 'shopping-cart',
  'fdi-crosslink': 'globe',
  'new-business': 'building',
  'bank-account': 'bank',
  'stock-market': 'arrow-trend-up',
  'business-orgs': 'users',
  // FDI
  'bida-oss': 'badge-check',
  'sector-incentives': 'coins',
  'work-permit': 'passport',
  'investment-calc': 'calculator',
  // Laws
  'acts-search': 'search-alt',
  'bd-code-law': 'code-simple',
  'ai-summarizer': 'sparkles',
  'rumor-verifier': 'shield-check',
  'public-polls': 'vote-yea',
  // Portal Info
  'district-portal': 'map-marker',
  'govt-office-info': 'building',
  'bangla-ai': 'robot',
  'new-website-req': 'globe',
};

export const Header: React.FC = () => {
  const {
    lang,
    toggleLang,
    darkMode,
    toggleDarkMode,
    liteMode,
    toggleLiteMode,
    selectedDistrictId,
    setSelectedDistrictId,
    selectedUpazila,
    setSelectedUpazila,
    setCommandOpen,
    setA11yOpen,
    setVoiceOpen,
    setSosOpen,
    loggedIn,
    cart,
    scrollToSection,
    showToast,
  } = usePortal();

  const [alertDismissed, setAlertDismissed] = useState(false);
  const [alertModalOpen, setAlertModalOpen] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const currentDistrict = DISTRICTS.find((d) => d.id === selectedDistrictId) ?? DISTRICTS[0];
  const upazilas = SAMPLE_UPAZILAS[currentDistrict.id] ?? ['সদর'];

  return (
    <>
      <a href="#main-content" className="skip-link">
        {pick(lang, 'কন্টেন্টে চলে যান', 'Skip to main content')}
      </a>
      <button type="button" onClick={() => setA11yOpen(true)} className="skip-link">
        {pick(lang, 'এক্সেসিবিলিটি মেনুতে যান', 'Skip to accessibility menu')}
      </button>

      {/* Conditional Disaster & Weather Alert Ticker */}
      {!alertDismissed && currentDistrict.alertLevel !== 'none' && (
        <div
          role="region"
          aria-label={pick(lang, 'জরুরি আবহাওয়া সতর্কবার্তা', 'Weather & Disaster Alert')}
          className="bg-gradient-to-r from-[#991B1B] via-[#C81E1E] to-[#991B1B] text-white text-xs sm:text-sm"
        >
          <div className="mx-auto flex max-w-portal items-center justify-between gap-3 px-4 py-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/20">
                <Fi name="triangle-warning" className="text-xs text-amber-300" />
              </span>
              <span className="truncate font-medium">
                <strong>{pick(lang, currentDistrict.nameBn, currentDistrict.nameEn)}:</strong>{' '}
                {pick(lang, currentDistrict.alertBn ?? '', currentDistrict.alertEn ?? '')}
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setAlertModalOpen(true)}
                className="inline-flex items-center gap-1 rounded-lg bg-white/20 px-3 py-1 text-xs font-semibold transition hover:bg-white/30"
              >
                <Fi name="info" className="text-[11px]" />
                {pick(lang, 'জরুরি করণীয়', 'Action Guide')}
              </button>
              <button
                type="button"
                onClick={() => setAlertDismissed(true)}
                aria-label={pick(lang, 'সতর্কতা বন্ধ করুন', 'Dismiss alert')}
                className="inline-flex h-7 w-7 items-center justify-center rounded-lg hover:bg-white/20"
              >
                <Fi name="cross-small" className="text-base" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Top Utility Bar */}
      <div className="bg-gradient-to-r from-[#004633] via-[#006A4E] to-[#004633] text-white text-[11px] sm:text-xs">
        <div className="mx-auto flex max-w-portal items-center justify-between gap-2 px-4 py-1.5">
          {/* Left: Date + My Area selector */}
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap font-medium text-emerald-50/95">
              <Fi name="clock" className="text-[11px] text-emerald-300" />
              {formatHeaderDate(lang)}
            </span>
            <span className="hidden sm:inline h-3.5 w-px bg-white/20" aria-hidden="true" />
            <div className="flex items-center gap-1.5 rounded-full bg-white/12 px-2.5 py-0.5 ring-1 ring-white/15 transition hover:bg-white/20">
              <Fi name="map-marker" className="text-[11px] text-amber-300 shrink-0" />
              <label className="sr-only" htmlFor="header-district">
                {pick(lang, 'জেলা নির্বাচন করুন', 'Select District')}
              </label>
              <select
                id="header-district"
                value={selectedDistrictId}
                onChange={(e) => {
                  const id = e.target.value;
                  setSelectedDistrictId(id);
                  const firstUp = SAMPLE_UPAZILAS[id]?.[0] ?? 'সদর';
                  setSelectedUpazila(firstUp);
                  setAlertDismissed(false);
                }}
                className="bg-transparent text-xs font-bold text-white outline-none cursor-pointer"
              >
                {DISTRICTS.map((d) => (
                  <option key={d.id} value={d.id} className="text-slate-900">
                    {pick(lang, d.nameBn, d.nameEn)}
                  </option>
                ))}
              </select>
              <span className="hidden md:inline opacity-50">›</span>
              <select
                aria-label={pick(lang, 'উপজেলা নির্বাচন করুন', 'Select Upazila')}
                value={selectedUpazila}
                onChange={(e) => setSelectedUpazila(e.target.value)}
                className="hidden md:inline bg-transparent text-xs font-medium text-emerald-50 outline-none cursor-pointer"
              >
                {upazilas.map((u) => (
                  <option key={u} value={u} className="text-slate-900">
                    {u}
                  </option>
                ))}
              </select>
            </div>
            <span
              className="hidden lg:inline-flex items-center gap-1 rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-100 whitespace-nowrap"
              title={pick(lang, 'অফলাইন হটলাইন ও গাইড ক্যাশড (সিমুলেটেড PWA)', 'Offline hotlines & guides cached (simulated PWA)')}
            >
              <Fi name="wifi" className="text-[10px] text-emerald-300" />
              {pick(lang, 'অফলাইন প্রস্তুত', 'PWA Ready')}
            </span>
          </div>

          {/* Right: Language switcher, Dark, Lite, A11y, MyGov */}
          <div className="flex shrink-0 items-center gap-1.5">
            <div className="relative flex items-center">
              <button
                type="button"
                onClick={toggleLang}
                className="inline-flex h-7 items-center gap-1.5 rounded-l-lg bg-white/15 px-2.5 font-semibold whitespace-nowrap transition hover:bg-white/25"
              >
                <Fi name="globe" className="text-[11px]" />
                <span>{lang === 'bn' ? 'EN' : 'বাং'}</span>
              </button>
              <button
                type="button"
                onClick={() => setLangMenuOpen((v) => !v)}
                aria-label={pick(lang, 'অন্যান্য ভাষা', 'More languages')}
                className="inline-flex h-7 items-center rounded-r-lg border-l border-white/20 bg-white/15 px-1.5 transition hover:bg-white/25"
              >
                <Fi name="angle-down" className="text-[10px]" />
              </button>
              {langMenuOpen && (
                <div className="animate-fade-in absolute right-0 top-full mt-1.5 w-48 rounded-xl border border-bd-border bg-bd-card p-1.5 text-bd-text shadow-2xl z-50">
                  {[
                    { code: 'bn', label: 'বাংলা (ডিফল্ট)', active: true },
                    { code: 'en', label: 'English', active: true },
                    { code: 'ccp', label: 'চাকমা (আসছে...)', active: false },
                    { code: 'mrm', label: 'মারমা (আসছে...)', active: false },
                    { code: 'sat', label: 'সাঁওতালি (আসছে...)', active: false },
                  ].map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => {
                        setLangMenuOpen(false);
                        if (l.active) {
                          if ((l.code === 'bn' && lang !== 'bn') || (l.code === 'en' && lang !== 'en')) toggleLang();
                        } else {
                          showToast(pick(lang, `${l.label} — ভবিষ্যৎ ভাষা স্লট`, `${l.label} — Planned future locale slot`));
                        }
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition ${
                        l.active ? 'hover:bg-bd-green-soft font-semibold' : 'opacity-60'
                      }`}
                    >
                      <span>{l.label}</span>
                      {l.active && <Fi name="check" className="text-[10px] text-bd-green" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={toggleDarkMode}
              aria-label={pick(lang, 'ডার্ক মোড টগল', 'Toggle Dark Mode')}
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-white/15 transition hover:bg-white/25"
            >
              <Fi name={darkMode ? 'sun' : 'moon'} className={`text-xs ${darkMode ? 'text-amber-300' : ''}`} />
            </button>

            <button
              type="button"
              onClick={toggleLiteMode}
              aria-label={pick(lang, 'লাইট মোড টগল', 'Toggle Lite Mode')}
              title={pick(lang, 'লো-ব্যান্ডউইথ লাইট মোড', 'Low-Bandwidth Lite Mode')}
              className={`hidden sm:inline-flex h-7 items-center gap-1 rounded-lg px-2 text-[11px] font-semibold transition ${
                liteMode ? 'bg-amber-400 text-slate-900' : 'bg-white/15 hover:bg-white/25'
              }`}
            >
              <Fi name="wifi-slash" className="text-[11px]" />
              <span>{pick(lang, 'লাইট', 'Lite')}</span>
            </button>

            <button
              type="button"
              onClick={() => setA11yOpen(true)}
              aria-label={pick(lang, 'এক্সেসিবিলিটি মেনু', 'Accessibility Menu')}
              className="inline-flex h-7 items-center gap-1 rounded-lg bg-white/15 px-2 text-[11px] font-semibold transition hover:bg-white/25"
            >
              <Fi name="wheelchair" className="text-xs" />
              <span className="hidden md:inline">{pick(lang, 'সহজ পাঠ', 'A11y')}</span>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('mygov')}
              className="inline-flex h-7 items-center gap-1 rounded-lg bg-white px-2.5 text-[11px] font-bold text-[#006A4E] shadow-sm whitespace-nowrap transition hover:bg-emerald-50"
            >
              <Fi name={loggedIn ? 'user-check' : 'sign-in-alt'} className="text-[11px]" />
              <span>{loggedIn ? pick(lang, 'মাইগভ', 'MyGov') : pick(lang, 'লগইন', 'Login')}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Sticky Header & Mega Menu */}
      <header className="sticky top-0 z-40 border-b border-bd-border bg-bd-card shadow-sm">
        <div className="mx-auto flex max-w-portal items-center justify-between gap-4 px-4 py-3">
          {/* Emblem + Brand */}
          <a
            href="#top"
            className="group flex shrink-0 items-center gap-3 focus:outline-none"
            aria-label="বাংলাদেশ জাতীয় তথ্য বাতায়ন"
          >
            <div className="relative shrink-0 rounded-full bg-white p-0.5 shadow-sm ring-2 ring-[#006A4E]/20 transition-transform duration-300 group-hover:scale-105">
              <img
                src="/bd-govt-logo.png"
                alt={pick(lang, 'গণপ্রজাতন্ত্রী বাংলাদেশ সরকারের লোগো', 'Government of Bangladesh Seal')}
                width="48"
                height="48"
                className="h-11 w-11 sm:h-12 sm:w-12 rounded-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <div className="truncate text-base sm:text-xl font-bold leading-tight text-bd-green">
                {pick(lang, 'বাংলাদেশ জাতীয় তথ্য বাতায়ন', 'Bangladesh National Portal')}
              </div>
              <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-medium text-bd-muted">
                <span className="truncate">{pick(lang, 'গণপ্রজাতন্ত্রী বাংলাদেশ সরকার', 'Govt. of the People’s Republic of Bangladesh')}</span>
                <span className="hidden xl:inline rounded bg-bd-green-soft px-1.5 py-0.5 text-[10px] font-bold text-bd-green">
                  bangladesh.gov.bd
                </span>
              </div>
            </div>
          </a>

          {/* Centered Smart Search Bar (Desktop) */}
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            className="group hidden md:flex h-11 flex-1 max-w-md items-center gap-2.5 rounded-2xl border border-bd-border bg-bd-surface px-4 text-sm text-bd-muted shadow-inner transition hover:border-bd-green hover:bg-bd-card hover:shadow-md"
          >
            <Fi name="search" className="text-sm text-bd-green shrink-0 transition-transform group-hover:scale-110" />
            <span className="truncate flex-1 text-left">
              {pick(lang, 'সেবা, ফরম বা দপ্তর খুঁজুন (bhumi, passport...)', 'Search services, forms or offices...')}
            </span>
            <kbd className="rounded-md border border-bd-border bg-bd-card px-2 py-0.5 text-[10px] font-bold text-bd-text shadow-sm">
              Ctrl K
            </kbd>
          </button>

          {/* Right Action Buttons (Uniform height) */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label={pick(lang, 'অনুসন্ধান', 'Search')}
              className="flex md:hidden h-10 w-10 items-center justify-center rounded-xl border border-bd-border bg-bd-surface text-bd-green"
            >
              <Fi name="search" className="text-base" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('payments')}
              aria-label={pick(lang, 'পেমেন্ট কার্ট', 'Payment Cart')}
              className="relative hidden sm:flex h-10 w-10 items-center justify-center rounded-xl border border-bd-border bg-bd-surface text-bd-text transition hover:border-bd-green hover:bg-bd-green-soft hover:text-bd-green"
            >
              <Fi name="shopping-cart" className="text-base" />
              {cart.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-bd-red px-1 text-[10px] font-bold text-white shadow">
                  {cart.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setVoiceOpen(true)}
              aria-label={pick(lang, 'বাংলা ভয়েস অ্যাসিস্ট্যান্ট', 'Bangla Voice Assistant')}
              className="hidden sm:inline-flex h-10 items-center gap-1.5 rounded-xl border border-bd-green/30 bg-bd-green-soft px-3 text-xs font-bold text-bd-green transition hover:bg-bd-green hover:text-white"
            >
              <Fi name="microphone" className="text-sm" />
              <span className="hidden lg:inline">{pick(lang, 'ভয়েস AI', 'Voice AI')}</span>
            </button>

            <button
              type="button"
              onClick={() => setSosOpen(true)}
              className="animate-sos-pulse inline-flex h-10 items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#E6273E] to-[#B91C1C] px-3.5 text-xs sm:text-sm font-bold text-white shadow-md whitespace-nowrap transition hover:scale-[1.03]"
            >
              <Fi name="phone-call" className="text-sm" />
              <span className="hidden sm:inline">{pick(lang, 'SOS ৯৯৯', 'SOS 999')}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={pick(lang, 'মেনু নির্বাচন করুন', 'Toggle navigation menu')}
              aria-expanded={mobileMenuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-bd-border bg-bd-surface lg:hidden"
            >
              <Fi name={mobileMenuOpen ? 'cross-small' : 'menu-burger'} className="text-lg" />
            </button>
          </div>
        </div>

        {/* Desktop 7-Item Task-First 3-Column Mega Menu */}
        <nav
          aria-label={pick(lang, 'প্রধান নেভিগেশন', 'Main Navigation')}
          className="hidden border-t border-bd-border bg-bd-card/95 lg:block"
          onMouseLeave={() => setOpenMenuId(null)}
        >
          <div className="mx-auto flex max-w-portal items-center justify-between px-4 relative">
            <ul className="flex items-center gap-0.5">
              {MEGA_MENU_ITEMS.map((item) => {
                const isOpen = openMenuId === item.id;
                const iconName = MENU_ICONS[item.id] ?? 'apps';
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setOpenMenuId(item.id)}
                      onClick={() => setOpenMenuId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      className={`inline-flex min-h-[44px] items-center gap-1.5 px-3 text-sm font-semibold transition border-b-2 ${
                        isOpen
                          ? 'border-bd-green text-bd-green bg-bd-green-soft/60'
                          : 'border-transparent hover:text-bd-green hover:bg-bd-surface'
                      }`}
                    >
                      <Fi name={iconName} className="text-xs opacity-80" />
                      <span>{pick(lang, item.label.bn, item.label.en)}</span>
                      <Fi name="angle-down" className={`text-[10px] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                  </li>
                );
              })}
            </ul>

            <button
              type="button"
              onClick={() => scrollToSection('open-data')}
              className="inline-flex items-center gap-1.5 rounded-full bg-bd-green-soft px-3 py-1 text-xs font-bold text-bd-green transition hover:bg-bd-green hover:text-white"
            >
              <Fi name="code-simple" className="text-xs" />
              {pick(lang, 'ওপেন ডেটা API', 'Open Data API')}
            </button>

            {/* 3-Column Dropdown Panel */}
            {openMenuId && (() => {
              const active = MEGA_MENU_ITEMS.find((m) => m.id === openMenuId);
              if (!active) return null;
              return (
                <div className="animate-fade-in absolute left-4 right-4 top-full z-50 rounded-b-2xl border border-t-0 border-bd-border bg-bd-card p-6 shadow-2xl">
                  <div className="grid grid-cols-12 gap-6">
                    <div className="col-span-5 border-r border-bd-border pr-5">
                      <h3 className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-bd-muted">
                        <Fi name={MENU_ICONS[active.id] ?? 'apps'} className="text-bd-green" />
                        {pick(lang, active.label.bn, active.label.en)}
                      </h3>
                      <ul className="grid grid-cols-2 gap-1.5">
                        {active.columns.items.map((sub) => {
                          const subIcon = SUBMENU_ICONS[sub.id] ?? 'apps';
                          return (
                            <li key={sub.id}>
                              <button
                                type="button"
                                onClick={() => {
                                  setOpenMenuId(null);
                                  if (sub.targetSection) scrollToSection(sub.targetSection);
                                }}
                                className="group flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold transition hover:bg-bd-green-soft hover:text-bd-green"
                              >
                                <span className="flex items-center gap-2 min-w-0">
                                  <span className="icon-badge h-7 w-7 shrink-0 rounded-lg bg-bd-surface text-bd-green border border-bd-border text-[12px] transition group-hover:border-bd-green group-hover:bg-bd-green group-hover:text-white">
                                    <Fi name={subIcon} />
                                  </span>
                                  <span className="truncate">{pick(lang, sub.label.bn, sub.label.en)}</span>
                                </span>
                                {sub.crossLinkBadge ? (
                                  <span className="shrink-0 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800">
                                    {pick(lang, sub.crossLinkBadge.bn, sub.crossLinkBadge.en)}
                                  </span>
                                ) : (
                                  <Fi name="arrow-small-right" className="text-xs shrink-0 opacity-0 transition group-hover:opacity-100" />
                                )}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>

                    <div className="col-span-4 border-r border-bd-border pr-5">
                      <h3 className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-bd-muted">
                        <Fi name="star" className="text-amber-500" />
                        {pick(lang, 'শীর্ষ কাজ, কাগজপত্র ও ফি', 'Top Tasks, Docs & Fees')}
                      </h3>
                      <div className="space-y-3">
                        {active.columns.topTasks.map((t, i) => (
                          <div key={i} className="interactive-tile p-3">
                            <p className="text-xs font-bold text-bd-text">{pick(lang, t.title.bn, t.title.en)}</p>
                            <p className="mt-1 text-[11px] text-bd-muted">{pick(lang, 'প্রয়োজনীয়:', 'Docs:')} {pick(lang, t.docs.bn, t.docs.en)}</p>
                            <p className="mt-0.5 text-[11px] font-semibold text-bd-green">{pick(lang, t.feeTime.bn, t.feeTime.en)}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="col-span-3 flex flex-col justify-between rounded-2xl bg-gradient-to-br from-bd-green-soft to-bd-surface p-4 border border-bd-green/20">
                      <div>
                        <a
                          href={`tel:${active.columns.featured.hotline}`}
                          className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-bd-red shadow-sm transition hover:scale-105"
                        >
                          <Fi name="phone-call" className="text-xs" />
                          {pick(lang, active.columns.featured.hotlineLabel.bn, active.columns.featured.hotlineLabel.en)}
                        </a>
                        <h4 className="mt-3 text-sm font-bold text-bd-text">
                          {pick(lang, active.columns.featured.title.bn, active.columns.featured.title.en)}
                        </h4>
                        <p className="mt-1.5 text-xs text-bd-muted">
                          {pick(lang, active.columns.featured.description.bn, active.columns.featured.description.en)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMenuId(null);
                          scrollToSection(active.columns.featured.ctaSection);
                        }}
                        className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-bd-green py-2.5 text-xs font-bold text-white shadow transition hover:bg-bd-green-hover"
                      >
                        <span>{pick(lang, active.columns.featured.ctaLabel.bn, active.columns.featured.ctaLabel.en)}</span>
                        <Fi name="arrow-right" className="text-xs" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </nav>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="animate-fade-in border-t border-bd-border bg-bd-card px-4 py-3 lg:hidden max-h-[75vh] overflow-y-auto">
            <p className="mb-2 text-xs font-bold text-bd-muted">{pick(lang, 'মেনু নির্বাচন করুন', 'Select Menu')}</p>
            <div className="space-y-2">
              {MEGA_MENU_ITEMS.map((item) => (
                <details key={item.id} className="rounded-xl border border-bd-border bg-bd-surface">
                  <summary className="flex min-h-[44px] cursor-pointer items-center justify-between px-3 py-2 text-sm font-semibold">
                    <span className="inline-flex items-center gap-2">
                      <Fi name={MENU_ICONS[item.id] ?? 'apps'} className="text-bd-green" />
                      {pick(lang, item.label.bn, item.label.en)}
                    </span>
                    <Fi name="angle-down" className="text-xs text-bd-muted" />
                  </summary>
                  <div className="border-t border-bd-border p-2 grid grid-cols-1 gap-1">
                    {item.columns.items.map((sub) => (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          if (sub.targetSection) scrollToSection(sub.targetSection);
                        }}
                        className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs font-semibold hover:bg-bd-green-soft hover:text-bd-green"
                      >
                        <Fi name={SUBMENU_ICONS[sub.id] ?? 'apps'} className="text-xs text-bd-green shrink-0" />
                        <span>{pick(lang, sub.label.bn, sub.label.en)}</span>
                      </button>
                    ))}
                  </div>
                </details>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Emergency Weather Action Guide Modal */}
      {alertModalOpen && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setAlertModalOpen(false)}
        >
          <div
            className="animate-fade-in w-full max-w-md rounded-2xl border border-bd-border bg-bd-card p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 text-bd-red">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-bd-red-soft">
                <Fi name="triangle-warning" className="text-lg" />
              </span>
              <h3 className="text-lg font-bold">{pick(lang, 'জরুরি করণীয় নির্দেশিকা', 'Emergency Action Guide')}</h3>
            </div>
            <p className="mt-3 text-xs text-bd-muted">
              {pick(lang, 'নমুনা/উদাহরণমূলক সতর্কবার্তা — ', 'Sample/illustrative alert — ')}
              <strong>{pick(lang, currentDistrict.nameBn, currentDistrict.nameEn)}</strong>
            </p>
            <p className="mt-3 rounded-xl bg-bd-red-soft p-3 text-sm font-medium text-bd-red">
              {pick(lang, currentDistrict.alertBn ?? '', currentDistrict.alertEn ?? '')}
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <Fi name="check-circle" className="mt-1 text-bd-green shrink-0" />
                <span>{pick(lang, 'সরকারি আবহাওয়া ও ১০২ দুর্যোগ বার্তা অনুসরণ করুন।', 'Follow official weather & 102 early warnings.')}</span>
              </li>
              <li className="flex items-start gap-2">
                <Fi name="check-circle" className="mt-1 text-bd-green shrink-0" />
                <span>{pick(lang, 'জরুরি উদ্ধার বা সহায়তার জন্য ৯৯৯ নম্বরে কল করুন।', 'Call 999 for immediate rescue or ambulance.')}</span>
              </li>
              <li className="flex items-start gap-2">
                <Fi name="check-circle" className="mt-1 text-bd-green shrink-0" />
                <span>{pick(lang, 'নিকটস্থ আশ্রয়কেন্দ্রের অবস্থান জরুরি ম্যাপ প্যানেলে দেখুন।', 'Locate nearest shelters in the Emergency Map panel.')}</span>
              </li>
            </ul>
            <button
              type="button"
              onClick={() => {
                setAlertModalOpen(false);
                scrollToSection('emergency');
              }}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-bd-green py-2.5 text-sm font-bold text-white transition hover:bg-bd-green-hover"
            >
              <Fi name="phone-call" />
              {pick(lang, 'জরুরি সেবা ও আশ্রয়কেন্দ্র দেখুন', 'View Emergency Hub')}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
