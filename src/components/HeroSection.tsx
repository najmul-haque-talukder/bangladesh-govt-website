import React, { useEffect, useState } from 'react';
import { usePortal } from '../context/PortalContext';
import { HERO_SLIDES, QUICK_INFO_CARDS } from '../data/openApi';
import { DISTRICTS, PORTAL_STATS } from '../data/districts';
import { SERVICES } from '../data/services';
import { formatNum, pick } from '../utils/format';
import { HERO_IMAGE_DETAILS, DetailPopupItem } from '../data/richDetails';
import { DetailPopupModal } from './DetailPopupModal';
import { Fi, getServiceIconName } from './Flaticon';

const QUICK_INFO_ICONS: Record<string, { icon: string; color: string }> = {
  'qi-jobs': { icon: 'briefcase', color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300' },
  'qi-budget': { icon: 'chart-histogram', color: 'bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300' },
  'qi-stock': { icon: 'arrow-trend-up', color: 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300' },
  'qi-fx': { icon: 'coins', color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300' },
  'qi-weather': { icon: 'cloud-sun', color: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300' },
  'qi-guard': { icon: 'shield-check', color: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300' },
  'qi-sps': { icon: 'magic-wand', color: 'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300' },
};

const STAT_ICONS = ['landmark-alt', 'building', 'map', 'map-marker', 'users', 'home', 'globe'];

interface LeaderInfo {
  id: string;
  roleBn: string;
  roleEn: string;
  nameBn: string;
  nameEn: string;
  titleBn: string;
  titleEn: string;
  officeBn: string;
  officeEn: string;
  summaryBn: string;
  summaryEn: string;
  highlightsBn: string[];
  highlightsEn: string[];
  url: string;
  siteLabel: string;
  image: string;
  icon: string;
}

const LEADERS: LeaderInfo[] = [
  {
    id: 'leader-president',
    roleBn: 'রাষ্ট্রপতি',
    roleEn: 'President',
    nameBn: 'মির্জা ফখরুল ইসলাম আলমগীর',
    nameEn: 'Mirza Fakhrul Islam Alamgir',
    titleBn: 'রাষ্ট্রপতি, গণপ্রজাতন্ত্রী বাংলাদেশ',
    titleEn: 'President, People’s Republic of Bangladesh',
    officeBn: 'বঙ্গভবন, ঢাকা-১০০০',
    officeEn: 'Bangabhaban, Dhaka-1000',
    summaryBn:
      'গণপ্রজাতন্ত্রী বাংলাদেশের সাংবিধানিক রাষ্ট্রপ্রধান হিসেবে রাষ্ট্রপতি সংবিধান সমুন্নত রাখা, আইন প্রণয়নে সম্মতি প্রদান এবং রাষ্ট্রীয় মর্যাদা রক্ষার সর্বোচ্চ দায়িত্ব পালন করেন।',
    summaryEn:
      'As the constitutional Head of State of Bangladesh, the President upholds the Constitution, grants assent to legislation, and represents national sovereignty.',
    highlightsBn: [
      'সাংবিধানিক রাষ্ট্রপ্রধান ও সশস্ত্র বাহিনীর সর্বাধিনায়ক',
      'জাতীয় সংসদে পাসকৃত বিলে সম্মতি প্রদান ও অধ্যাদেশ জারি',
      'কূটনৈতিক প্রতিনিধি গ্রহণ ও রাষ্ট্রীয় সম্মাননা প্রদান',
    ],
    highlightsEn: [
      'Constitutional Head of State & Commander-in-Chief',
      'Assents to parliamentary bills and issues ordinances',
      'Receives diplomatic envoys and confers state honors',
    ],
    url: 'https://bangabhaban.gov.bd/',
    siteLabel: 'bangabhaban.gov.bd',
    image: '/images/leader-president.jpg',
    icon: 'crown',
  },
  {
    id: 'leader-pm',
    roleBn: 'প্রধানমন্ত্রী',
    roleEn: 'Prime Minister',
    nameBn: 'জনাব তারেক রহমান',
    nameEn: 'Tarique Rahman',
    titleBn: 'প্রধানমন্ত্রী, গণপ্রজাতন্ত্রী বাংলাদেশ সরকার',
    titleEn: 'Prime Minister, Government of Bangladesh',
    officeBn: 'প্রধানমন্ত্রীর কার্যালয়, তেজগাঁও, ঢাকা-১২১৫',
    officeEn: 'Prime Minister’s Office, Tejgaon, Dhaka-1215',
    summaryBn:
      'গণপ্রজাতন্ত্রী বাংলাদেশ সরকারের প্রধান নির্বাহী হিসেবে প্রধানমন্ত্রী মন্ত্রিসভার নেতৃত্ব দেন এবং দেশের শাসনব্যবস্থা, উন্নয়ন ও জনসেবা কার্যক্রম পরিচালনা করেন।',
    summaryEn:
      'As Chief Executive of the Government of Bangladesh, the Prime Minister leads the Cabinet and directs national governance, development, and public services.',
    highlightsBn: [
      'মন্ত্রিসভার প্রধান ও নির্বাহী বিভাগের শীর্ষ নেতৃত্ব',
      'জাতীয় উন্নয়ন নীতি, বাজেট ও জনসেবা বাস্তবায়ন তদারকি',
      'আন্তর্জাতিক কূটনৈতিক সম্পর্ক ও দ্বিপাক্ষিক সহযোগিতা পরিচালনা',
    ],
    highlightsEn: [
      'Head of Cabinet & top executive leadership',
      'Oversees national policy, budget & citizen services',
      'Directs international diplomacy & bilateral cooperation',
    ],
    url: 'https://pmo.gov.bd/',
    siteLabel: 'pmo.gov.bd',
    image: '/images/leader-pm.jpg',
    icon: 'flag',
  },
  {
    id: 'leader-speaker',
    roleBn: 'স্পিকার',
    roleEn: 'Speaker',
    nameBn: 'মেজর (অব.) হাফিজ উদ্দিন আহমদ (বীর বিক্রম)',
    nameEn: 'Maj. (Retd.) Hafiz Uddin Ahmed (Bir Bikrom)',
    titleBn: 'স্পিকার, বাংলাদেশ জাতীয় সংসদ',
    titleEn: 'Speaker, Bangladesh Parliament',
    officeBn: 'বাংলাদেশ জাতীয় সংসদ ভবন, শেরেবাংলা নগর, ঢাকা-১২০৭',
    officeEn: 'Jatiya Sangsad Bhaban, Sher-e-Bangla Nagar, Dhaka-1207',
    summaryBn:
      'বাংলাদেশ জাতীয় সংসদের প্রধান হিসেবে স্পিকার সংসদীয় অধিবেশন পরিচালনা, বিধি-বিধান সংরক্ষণ ও আইন প্রণয়ন প্রক্রিয়ার নিরপেক্ষতা নিশ্চিত করেন।',
    summaryEn:
      'As Presiding Officer of the Bangladesh Parliament, the Speaker conducts parliamentary sessions, safeguards rules of procedure, and ensures fair legislation.',
    highlightsBn: [
      'জাতীয় সংসদের অধিবেশনে সভাপতিত্ব ও শৃঙ্খলা রক্ষা',
      'সংসদ সদস্যদের অধিকার ও সংসদীয় গণতন্ত্র সুরক্ষা',
      'সংসদীয় কমিটি গঠন ও আইন প্রণয়ন কার্যক্রম সমন্বয়',
    ],
    highlightsEn: [
      'Presides over parliamentary sessions & maintains order',
      'Protects MP privileges & parliamentary democracy',
      'Coordinates standing committees & lawmaking process',
    ],
    url: 'https://parliament.gov.bd/',
    siteLabel: 'parliament.gov.bd',
    image: '/images/leader-speaker.jpg',
    icon: 'landmark-alt',
  },
];

export const HeroSection: React.FC = () => {
  const {
    lang,
    liteMode,
    selectedDistrictId,
    pinnedServiceIds,
    togglePinService,
    setActiveServiceId,
    openServicePage,
    openMyGovPage,
    scrollToSection,
  } = usePortal();

  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [detailItem, setDetailItem] = useState<DetailPopupItem | null>(null);
  const [selectedLeader, setSelectedLeader] = useState<LeaderInfo | null>(null);

  const openHeroDetail = () => {
    const imgKey = activeSlide.image?.split('/').pop()?.replace(/\.(jpg|jpeg|png|webp)$/i, '') ?? '';
    const found = HERO_IMAGE_DETAILS[imgKey];
    if (found) setDetailItem(found);
  };

  useEffect(() => {
    if (paused || liteMode) return;
    const t = setInterval(() => {
      setSlideIdx((i) => (i + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(t);
  }, [paused, liteMode]);

  const activeSlide = HERO_SLIDES[slideIdx];
  const currentDistrict = DISTRICTS.find((d) => d.id === selectedDistrictId) ?? DISTRICTS[0];
  const pinnedServices = SERVICES.filter((s) => pinnedServiceIds.includes(s.id));

  return (
    <section id="top" className="mx-auto max-w-portal px-4 pt-5 pb-8 space-y-5">
      {/* Pinned Shortcuts Bar */}
      {pinnedServices.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-bd-border bg-bd-card/90 px-3.5 py-2.5 text-xs shadow-sm backdrop-blur-sm">
          <span className="inline-flex items-center gap-1.5 font-bold text-bd-green">
            <Fi name="thumbtack" solid className="text-xs" />
            {pick(lang, 'পিন করা শর্টকাট:', 'Pinned Shortcuts:')}
          </span>
          {pinnedServices.map((s) => (
            <div
              key={s.id}
              className="group inline-flex items-center gap-1 rounded-full border border-bd-border bg-bd-surface pl-2.5 pr-1 py-1 transition hover:border-bd-green hover:bg-bd-green-soft"
            >
              <button
                type="button"
                onClick={() => setActiveServiceId(s.id)}
                className="inline-flex items-center gap-1.5 font-semibold text-bd-text group-hover:text-bd-green"
              >
                <Fi name={getServiceIconName(s.categoryBn, s.titleEn)} className="text-[11px] text-bd-green" />
                <span>{pick(lang, s.titleBn, s.titleEn)}</span>
              </button>
              <button
                type="button"
                onClick={() => togglePinService(s.id)}
                aria-label={pick(lang, 'সরান', 'Unpin')}
                className="inline-flex h-4 w-4 items-center justify-center rounded-full text-bd-muted hover:bg-bd-red hover:text-white"
              >
                <Fi name="cross-small" className="text-[10px]" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Hero Carousel + Weather & Paperless Impact Widgets */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div
          className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${activeSlide.accent} p-6 sm:p-10 text-white shadow-xl lg:col-span-8 min-h-[320px] flex flex-col justify-between transition-all duration-500`}
          role="region"
          aria-roledescription="carousel"
          aria-label={pick(lang, 'প্রধান স্লাইডার', 'Featured Carousel')}
        >
          {/* Real full-bleed photography background */}
          {activeSlide.image && (
            <img
              key={activeSlide.image}
              src={activeSlide.image}
              alt={pick(lang, activeSlide.titleBn, activeSlide.titleEn)}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-100 transition-opacity duration-700"
            />
          )}
          {/* Translucent color overlay keeping photo crisp & text WCAG-readable */}
          <div
            className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${activeSlide.accent} opacity-60`}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-black/15"
            aria-hidden="true"
          />
          <div className="hero-pattern pointer-events-none absolute inset-0 opacity-15" aria-hidden="true" />

          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-xs font-semibold backdrop-blur-md">
              <Fi name="sparkles" className="text-xs text-amber-300" />
              {pick(lang, activeSlide.badgeBn, activeSlide.badgeEn)}
            </span>
            <h1 className="animate-fade-in mt-4 max-w-2xl text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug tracking-tight">
              {pick(lang, activeSlide.titleBn, activeSlide.titleEn)}
            </h1>
            <p className="mt-3 max-w-xl text-sm sm:text-base text-white/90">
              {pick(lang, activeSlide.descBn, activeSlide.descEn)}
            </p>
          </div>

          <div className="relative z-10 mt-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => scrollToSection(activeSlide.target)}
                  className="group inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-[#006A4E] shadow-lg transition hover:scale-[1.03] hover:bg-emerald-50"
                >
                  <span>{pick(lang, activeSlide.ctaBn, activeSlide.ctaEn)}</span>
                  <Fi name="arrow-right" className="text-sm transition-transform group-hover:translate-x-1" />
                </button>
                {activeSlide.image && (
                  <button
                    type="button"
                    onClick={openHeroDetail}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-white/35 bg-black/30 px-4 py-2.5 text-xs font-bold text-white backdrop-blur-sm transition hover:bg-black/50"
                  >
                    <Fi name="info" className="text-sm text-amber-300" />
                    <span>{pick(lang, 'ছবির বিস্তারিত', 'Image Details')}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={openMyGovPage}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-white/35 bg-white/15 px-4 py-2.5 text-xs font-bold text-white backdrop-blur-sm transition hover:bg-white/25"
                >
                  <Fi name="grid" className="text-sm text-emerald-200" />
                  <span>{pick(lang, 'মাইগভ', 'MyGov')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => openServicePage('svc-passport')}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-white/35 bg-white/15 px-4 py-2.5 text-xs font-bold text-white backdrop-blur-sm transition hover:bg-white/25"
                >
                  <Fi name="passport" className="text-sm text-emerald-200" />
                  <span>{pick(lang, 'ই-পাসপোর্ট পাতা', 'e-Passport Page')}</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSlideIdx((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                  aria-label={pick(lang, 'পূর্ববর্তী স্লাইড', 'Previous slide')}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition hover:bg-white/35"
                >
                  <Fi name="angle-left" className="text-sm" />
                </button>
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? pick(lang, 'চালু করুন', 'Play') : pick(lang, 'বিরতি দিন', 'Pause')}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition hover:bg-white/35"
                >
                  <Fi name={paused ? 'play' : 'pause'} className="text-xs" />
                </button>
                <button
                  type="button"
                  onClick={() => setSlideIdx((i) => (i + 1) % HERO_SLIDES.length)}
                  aria-label={pick(lang, 'পরবর্তী স্লাইড', 'Next slide')}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm transition hover:bg-white/35"
                >
                  <Fi name="angle-right" className="text-sm" />
                </button>
                <span className="ml-1 rounded-full bg-black/25 px-2.5 py-1 text-xs font-semibold tabular-nums backdrop-blur-sm">
                  {formatNum(slideIdx + 1, lang)} / {formatNum(HERO_SLIDES.length, lang)}
                </span>
              </div>
            </div>

            {/* Slide Dots */}
            <div className="mt-4 flex gap-1.5">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  aria-label={`${pick(lang, 'স্লাইড', 'Slide')} ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === slideIdx ? 'w-8 bg-white shadow' : 'w-2 bg-white/40 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Constitutional & State Leadership Card (matching Reference PDF 2) */}
        <div className="portal-card flex flex-col justify-between p-5 lg:col-span-4 space-y-3">
          <div className="flex items-start justify-between gap-2 border-b border-bd-border pb-3">
            <div>
              <h2 className="flex items-center gap-2 text-sm sm:text-base font-bold text-bd-text">
                <span className="icon-badge h-8 w-8 bg-bd-green-soft text-bd-green text-sm">
                  <Fi name="landmark-alt" />
                </span>
                {pick(lang, 'সাংবিধানিক ও রাষ্ট্রীয় নেতৃত্ব', 'Constitutional & State Leadership')}
              </h2>
              <p className="mt-0.5 text-[11px] text-bd-muted">
                {pick(lang, 'বিস্তারিত জানতে কার্ডে ক্লিক করুন', 'Click a card to view details')}
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-bd-green-soft px-2.5 py-0.5 text-[10px] font-bold text-bd-green">
              {pick(lang, 'কার্যালয়', 'Offices')}
            </span>
          </div>

          <div className="space-y-2.5">
            {LEADERS.map((leader) => (
              <button
                key={leader.id}
                type="button"
                onClick={() => setSelectedLeader(leader)}
                className="group interactive-tile flex w-full items-center gap-3 p-3 text-left"
              >
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-bd-green-soft ring-2 ring-emerald-700/25 transition group-hover:ring-bd-green">
                  <img
                    src={leader.image}
                    alt={pick(lang, leader.nameBn, leader.nameEn)}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="inline-block rounded-full bg-bd-green-soft px-2 py-0.5 text-[10px] font-bold text-bd-green">
                    {pick(lang, leader.roleBn, leader.roleEn)}
                  </span>
                  <p className="mt-0.5 truncate text-xs sm:text-sm font-bold text-bd-text group-hover:text-bd-green">
                    {pick(lang, leader.nameBn, leader.nameEn)}
                  </p>
                  <p className="truncate text-[10px] text-bd-muted">
                    {pick(lang, leader.titleBn, leader.titleEn)}
                  </p>
                </div>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-bd-border bg-bd-surface text-bd-muted transition group-hover:border-bd-green group-hover:bg-bd-green group-hover:text-white">
                  <Fi name="angle-small-right" className="text-sm" />
                </span>
              </button>
            ))}
          </div>

          {/* Compact Weather Strip inside Leadership Card Footer */}
          <div className="flex items-center justify-between gap-2 rounded-xl border border-bd-border bg-bd-surface px-3 py-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-bd-text">
              <Fi name="cloud-sun" className="text-sky-600" />
              {pick(lang, currentDistrict.nameBn, currentDistrict.nameEn)} · {pick(lang, currentDistrict.weatherCondBn, currentDistrict.weatherCondEn)}
            </span>
            <span className="font-bold text-bd-green tabular-nums">
              {formatNum(currentDistrict.weatherTempC, lang)}°C
            </span>
          </div>
        </div>
      </div>

      {/* Portal Statistics Counter (5,841 Total Portals) */}
      <div className="portal-card p-5">
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-sm font-bold text-bd-text">
            <Fi name="chart-line-up" className="text-bd-green" />
            {pick(
              lang,
              'জাতীয় তথ্য বাতায়নের পরিসংখ্যান (মোট ৫,৮৪১টি পোর্টাল — ডিসেম্বর ২০২৬ বেসলাইন)',
              'National Portal Statistics (5,841 Total Portals — Dec 2026 Baseline)'
            )}
          </h2>
          <button
            type="button"
            onClick={() => scrollToSection('gis-directory')}
            className="inline-flex items-center gap-1 text-xs font-bold text-bd-green hover:underline"
          >
            {pick(lang, 'ডিরেক্টরি ও মানচিত্র দেখুন', 'Explore Directory & Map')}
            <Fi name="arrow-small-right" />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
          {PORTAL_STATS.map((st, idx) => (
            <button
              key={st.id}
              type="button"
              onClick={() => scrollToSection('gis-directory')}
              className="group interactive-tile p-3 text-center"
            >
              <span className="mx-auto mb-1.5 flex h-8 w-8 items-center justify-center rounded-lg bg-bd-green-soft text-bd-green transition-transform duration-200 group-hover:scale-110 group-hover:bg-bd-green group-hover:text-white">
                <Fi name={STAT_ICONS[idx % STAT_ICONS.length]} className="text-sm" />
              </span>
              <p className="text-xl sm:text-2xl font-bold text-bd-green tabular-nums">
                {formatNum(st.value, lang)}
              </p>
              <p className="mt-0.5 text-[11px] font-medium text-bd-muted">
                {pick(lang, st.labelBn, st.labelEn)}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Live Market, FX & Civic Ticker Bar */}
      <div id="market-ticker" className="overflow-hidden rounded-2xl border border-bd-border bg-bd-card shadow-sm">
        <div className="flex items-center">
          <div className="shrink-0 bg-bd-green px-3.5 py-2.5 text-xs font-bold text-white flex items-center gap-1.5">
            <Fi name="arrow-trend-up" className="text-sm text-amber-300" />
            <span>{pick(lang, 'লাইভ সূচক (নমুনা)', 'Live Ticker (Demo)')}</span>
          </div>
          <div className="overflow-hidden flex-1 py-2">
            <div className={`${liteMode ? 'flex flex-wrap gap-6 px-4' : 'animate-marquee gap-8 px-4'} text-xs font-semibold`}>
              {[
                `DSEX: ${formatNum('5,412.8', lang)} (+${formatNum('0.64', lang)}%)`,
                `USD/BDT: ${formatNum('119.50', lang)} ৳`,
                `EUR/BDT: ${formatNum('126.10', lang)} ৳`,
                `GBP/BDT: ${formatNum('151.40', lang)} ৳`,
                `SAR/BDT: ${formatNum('31.86', lang)} ৳`,
                `AED/BDT: ${formatNum('32.54', lang)} ৳`,
                pick(lang, 'TCB চাল: ৳ ৩০/কেজি · ডাল: ৳ ৬০/কেজি · তেল: ৳ ১০০/লিটার', 'TCB Rice: ৳30/kg · Lentil: ৳60/kg · Oil: ৳100/L'),
                pick(lang, 'জ্বালানি অকটেন: ৳ ১২৫/লিটার · ডিজেল: ৳ ১০৫/লিটার', 'Fuel Octane: ৳125/L · Diesel: ৳105/L'),
              ].map((t, i) => (
                <span key={i} className="inline-flex items-center gap-1.5 whitespace-nowrap text-bd-text">
                  <span className="h-1.5 w-1.5 rounded-full bg-bd-green" aria-hidden="true" />
                  {t}
                </span>
              ))}
              {!liteMode &&
                [
                  `DSEX: ${formatNum('5,412.8', lang)} (+${formatNum('0.64', lang)}%)`,
                  `USD/BDT: ${formatNum('119.50', lang)} ৳`,
                  `SAR/BDT: ${formatNum('31.86', lang)} ৳`,
                  pick(lang, 'TCB চাল: ৳ ৩০/কেজি · ডাল: ৳ ৬০/কেজি', 'TCB Rice: ৳30/kg · Lentil: ৳60/kg'),
                ].map((t, i) => (
                  <span key={`dup-${i}`} className="inline-flex items-center gap-1.5 whitespace-nowrap text-bd-text" aria-hidden="true">
                    <span className="h-1.5 w-1.5 rounded-full bg-bd-green" />
                    {t}
                  </span>
                ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Info Utility Cards with Flaticon Badges */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
        {QUICK_INFO_CARDS.map((card) => {
          const meta = QUICK_INFO_ICONS[card.id] ?? { icon: 'apps', color: 'bg-bd-green-soft text-bd-green' };
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => scrollToSection(card.target)}
              className="group interactive-tile flex flex-col items-center justify-center gap-2 bg-bd-card px-3 py-3.5 text-center text-xs font-bold shadow-sm"
            >
              <span className={`icon-badge h-10 w-10 text-lg transition-transform duration-200 group-hover:scale-110 ${meta.color}`}>
                <Fi name={meta.icon} />
              </span>
              <span className="leading-snug group-hover:text-bd-green">{pick(lang, card.bn, card.en)}</span>
            </button>
          );
        })}
      </div>
      <DetailPopupModal item={detailItem} lang={lang} onClose={() => setDetailItem(null)} />

      {/* Constitutional & State Leader Detail Popup Modal */}
      {selectedLeader && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={pick(lang, selectedLeader.nameBn, selectedLeader.nameEn)}
          onClick={() => setSelectedLeader(null)}
        >
          <div
            className="animate-fade-in w-full max-w-md overflow-hidden rounded-3xl border border-bd-border bg-bd-card shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Banner */}
            <div className="relative bg-gradient-to-br from-[#004633] via-[#006A4E] to-[#0B7A5D] p-6 text-white">
              <button
                type="button"
                onClick={() => setSelectedLeader(null)}
                aria-label={pick(lang, 'বন্ধ করুন', 'Close')}
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30"
              >
                <Fi name="cross-small" className="text-xl" />
              </button>
              <div className="flex items-center gap-4 pr-8">
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-white ring-2 ring-white/50 shadow-lg">
                  <img
                    src={selectedLeader.image}
                    alt={pick(lang, selectedLeader.nameBn, selectedLeader.nameEn)}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold">
                    <Fi name={selectedLeader.icon} className="text-[10px] text-amber-300" />
                    {pick(lang, selectedLeader.roleBn, selectedLeader.roleEn)}
                  </span>
                  <h3 className="mt-1.5 text-lg font-bold leading-snug">
                    {pick(lang, selectedLeader.nameBn, selectedLeader.nameEn)}
                  </h3>
                  <p className="mt-0.5 text-xs text-white/90">
                    {pick(lang, selectedLeader.titleBn, selectedLeader.titleEn)}
                  </p>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="p-5 space-y-4">
              <p className="text-xs sm:text-sm leading-relaxed text-bd-text">
                {pick(lang, selectedLeader.summaryBn, selectedLeader.summaryEn)}
              </p>

              <div className="rounded-2xl border border-bd-border bg-bd-surface p-3.5 space-y-2">
                <p className="text-[11px] font-bold text-bd-green">
                  {pick(lang, 'প্রধান সাংবিধানিক দায়িত্বসমূহ', 'Key Constitutional Responsibilities')}
                </p>
                <ul className="space-y-1.5 text-xs text-bd-text">
                  {(lang === 'bn' ? selectedLeader.highlightsBn : selectedLeader.highlightsEn).map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Fi name="check-circle" solid className="mt-0.5 shrink-0 text-[11px] text-bd-green" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center gap-2 rounded-xl border border-bd-border bg-bd-surface px-3.5 py-2.5 text-xs text-bd-muted">
                <Fi name="map-marker" className="shrink-0 text-bd-green" />
                <span className="font-medium text-bd-text">
                  {pick(lang, selectedLeader.officeBn, selectedLeader.officeEn)}
                </span>
              </div>

              <div className="flex gap-2.5 pt-1">
                <a
                  href={selectedLeader.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-1 min-h-[44px] items-center justify-center gap-2 rounded-xl bg-bd-green px-4 text-xs sm:text-sm font-bold text-white shadow-md transition hover:bg-bd-green-hover"
                >
                  <Fi name="globe" className="text-sm" />
                  <span>{pick(lang, 'অফিসিয়াল ওয়েবসাইট ভিজিট করুন', 'Visit Official Website')}</span>
                  <Fi name="arrow-up-right-from-square" className="text-[11px]" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedLeader(null)}
                  className="min-h-[44px] rounded-xl border border-bd-border bg-bd-surface px-4 text-xs font-bold text-bd-text transition hover:border-bd-green"
                >
                  {pick(lang, 'বন্ধ', 'Close')}
                </button>
              </div>
              <p className="text-center text-[10px] font-mono text-bd-muted">
                {selectedLeader.siteLabel}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
