import React, { useEffect, useMemo, useState } from 'react';
import { usePortal } from '../context/PortalContext';
import { SERVICES } from '../data/services';
import { formatNum, pick } from '../utils/format';
import { Fi, getServiceIconName } from './Flaticon';

interface ServiceDetailPageProps {
  serviceId: string;
}

const DEFAULT_FAQS = [
  {
    qBn: 'আবেদনের পর বর্তমান অবস্থা কীভাবে যাচাই করব?',
    qEn: 'How can I track my application status after applying?',
    aBn: 'আবেদনের সময় প্রাপ্ত ট্র্যাকিং নম্বর/আইডি দিয়ে সংশ্লিষ্ট অফিসিয়াল পোর্টালে অথবা ৩৩৩ নম্বরে কল করে সরাসরি স্ট্যাটাস জানতে পারবেন।',
    aEn: 'Use your application tracking ID on the official portal or call 333 anytime for live status updates.',
  },
  {
    qBn: 'প্রতিবন্ধী ও প্রবীণ নাগরিকদের জন্য বিশেষ সুবিধা কী আছে?',
    qEn: 'What priority facilities are available for persons with disabilities and senior citizens?',
    aBn: 'সকল জেলা ও উপজেলা অফিসে অগ্রাধিকার কাউন্টার, হুইলচেয়ার র‍্যাম্প এবং সহায়তাকারীর সাথে আবেদন করার বিশেষ ব্যবস্থা রয়েছে।',
    aEn: 'Priority service counters, wheelchair ramps, and assisted application desks are available at government offices.',
  },
  {
    qBn: 'অনলাইনে ফি পরিশোধ করা কি নিরাপদ?',
    qEn: 'Is online fee payment safe and officially recognized?',
    aBn: 'হ্যাঁ, ekPay এবং সরকারি এ-চালান (A-Challan) গেটওয়ের মাধ্যমে পরিশোধিত সকল ফি তাৎক্ষণিক ডিজিটাল রসিদসহ সংরক্ষিত হয়।',
    aEn: 'Yes, all payments via ekPay and government A-Challan issue verified digital receipts immediately.',
  },
  {
    qBn: 'কোনো সমস্যা হলে কোথায় অভিযোগ জানাব?',
    qEn: 'Where should I report an issue or delay?',
    aBn: 'অভিযোগ প্রতিকার ব্যবস্থায় (GRS) অনলাইনে অভিযোগ জমা দিতে পারবেন অথবা সরাসরি ৩৩৩ নম্বরে কল করতে পারবেন।',
    aEn: 'Submit a ticket in the Grievance Redress System (GRS) section or call the national hotline 333.',
  },
];

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ serviceId }) => {
  const {
    lang,
    a11y,
    setA11y,
    setA11yOpen,
    pinnedServiceIds,
    togglePinService,
    closeServicePage,
    openServicePage,
    scrollToSection,
    speakText,
    showToast,
  } = usePortal();

  const service = useMemo(
    () => SERVICES.find((s) => s.id === serviceId) ?? SERVICES[0],
    [serviceId]
  );

  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [checkedDocs, setCheckedDocs] = useState<number[]>([]);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showAllPages, setShowAllPages] = useState(false);

  useEffect(() => {
    setCompletedSteps([]);
    setCheckedDocs([]);
    setOpenFaq(0);
  }, [serviceId]);

  const currentIndex = useMemo(
    () => Math.max(0, SERVICES.findIndex((s) => s.id === service.id)),
    [service.id]
  );
  const prevService = SERVICES[(currentIndex - 1 + SERVICES.length) % SERVICES.length];
  const nextService = SERVICES[(currentIndex + 1) % SERVICES.length];

  // Interactive Fee Estimator (tailored for e-Passport, clean summary for other services)
  const [passportPages, setPassportPages] = useState<'48' | '64'>('48');
  const [passportYears, setPassportYears] = useState<'5' | '10'>('10');
  const [deliverySpeed, setDeliverySpeed] = useState<'regular' | 'express' | 'super'>('regular');

  const isPassport = service.id === 'svc-passport';
  const estimatedPassportFee = useMemo(() => {
    const table: Record<string, Record<string, number>> = {
      '48-5': { regular: 4025, express: 6325, super: 8625 },
      '48-10': { regular: 5750, express: 8050, super: 10350 },
      '64-5': { regular: 6325, express: 8625, super: 12075 },
      '64-10': { regular: 8050, express: 10350, super: 13800 },
    };
    return table[`${passportPages}-${passportYears}`][deliverySpeed];
  }, [passportPages, passportYears, deliverySpeed]);

  const relatedServices = useMemo(
    () => SERVICES.filter((s) => s.id !== service.id && (s.categoryBn === service.categoryBn || s.popularityRank)).slice(0, 4),
    [service]
  );

  const toggleStep = (idx: number) => {
    setCompletedSteps((prev) => (prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]));
  };

  const toggleDoc = (idx: number) => {
    setCheckedDocs((prev) => (prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]));
  };

  const stepProgress = service.steps.length
    ? Math.round((completedSteps.length / service.steps.length) * 100)
    : 0;
  const docProgress = service.requiredDocs.length
    ? Math.round((checkedDocs.length / service.requiredDocs.length) * 100)
    : 0;

  const isPinned = pinnedServiceIds.includes(service.id);
  const iconName = getServiceIconName(service.categoryBn, service.titleEn);

  const fullSummarySpeech = `${pick(lang, service.titleBn, service.titleEn)}. ${pick(
    lang,
    service.description.bn,
    service.description.en
  )}. ${pick(lang, 'আনুমানিক ফি:', 'Estimated Fee:')} ${pick(lang, service.fee.bn, service.fee.en)}. ${pick(
    lang,
    'সময়সীমা:',
    'Processing Time:'
  )} ${pick(lang, service.sla.bn, service.sla.en)}.`;

  return (
    <div className="mx-auto max-w-portal px-4 pt-5 pb-12 space-y-6 animate-fade-in">
      {/* Breadcrumb & Return Navigation */}
      <nav
        aria-label={pick(lang, 'ব্রেডক্রাম্ব নেভিগেশন', 'Breadcrumb')}
        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-bd-border bg-bd-card px-4 py-3 text-xs shadow-sm"
      >
        <ol className="flex flex-wrap items-center gap-1.5 font-medium text-bd-muted">
          <li>
            <button
              type="button"
              onClick={closeServicePage}
              className="inline-flex min-h-[36px] items-center gap-1 rounded-lg px-2 py-1 font-bold text-bd-green transition hover:bg-bd-green-soft"
            >
              <Fi name="home" className="text-xs" />
              {pick(lang, 'হোমপেজ', 'Home')}
            </button>
          </li>
          <li aria-hidden="true">
            <Fi name="angle-small-right" className="text-sm" />
          </li>
          <li>
            <button
              type="button"
              onClick={() => scrollToSection('services')}
              className="inline-flex min-h-[36px] items-center rounded-lg px-2 py-1 hover:bg-bd-surface hover:text-bd-green"
            >
              {pick(lang, 'সরকারি সেবাসমূহ', 'Services')}
            </button>
          </li>
          <li aria-hidden="true">
            <Fi name="angle-small-right" className="text-sm" />
          </li>
          <li aria-current="page" className="font-bold text-bd-text">
            {pick(lang, service.titleBn, service.titleEn)}
          </li>
        </ol>

        <button
          type="button"
          onClick={closeServicePage}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-bd-border bg-bd-surface px-3.5 py-1.5 text-xs font-bold text-bd-text transition hover:border-bd-green hover:bg-bd-green hover:text-white"
        >
          <Fi name="arrow-left" className="text-xs" />
          {pick(lang, 'হোমপেজে ফিরুন', 'Back to Home')}
        </button>
      </nav>

      {/* Accessible Quick Bar for Persons with Disabilities */}
      <div
        role="region"
        aria-label={pick(lang, 'সহায়ক প্রবেশগম্যতা টুলবার', 'Accessibility Quick Toolbar')}
        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-bd-green/30 bg-bd-green-soft/60 px-4 py-3 text-xs"
      >
        <div className="flex items-center gap-2 font-bold text-bd-green">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-bd-green text-white">
            <Fi name="wheelchair" className="text-sm" />
          </span>
          <div>
            <p>{pick(lang, 'সবার জন্য সহজ ও প্রবেশগম্য সেবা পাতা', 'Inclusive & Accessible Service Guide')}</p>
            <p className="text-[11px] font-medium text-bd-muted">
              {pick(lang, 'কীবোর্ড নেভিগেশন, অডিও পাঠ ও হাই-কন্ট্রাস্ট সমর্থিত', 'Keyboard friendly, TTS audio & high-contrast ready')}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => speakText(fullSummarySpeech)}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-bd-green px-3 py-1.5 font-bold text-white shadow-sm transition hover:bg-bd-green-hover"
          >
            <Fi name="volume" className="text-xs" />
            {pick(lang, 'পাঠ করে শোনান', 'Read Aloud')}
          </button>
          <button
            type="button"
            onClick={() =>
              setA11y((prev) => ({
                ...prev,
                fontScale: prev.fontScale >= 1.25 ? 1 : Number((prev.fontScale + 0.1).toFixed(2)),
              }))
            }
            className="inline-flex min-h-[38px] items-center gap-1 rounded-xl border border-bd-border bg-bd-card px-3 py-1.5 font-bold transition hover:border-bd-green"
          >
            <Fi name="text" className="text-xs text-bd-green" />
            A+ ({Math.round(a11y.fontScale * 100)}%)
          </button>
          <button
            type="button"
            onClick={() => setA11y((prev) => ({ ...prev, monochrome: !prev.monochrome }))}
            aria-pressed={a11y.monochrome}
            className={`inline-flex min-h-[38px] items-center gap-1 rounded-xl border px-3 py-1.5 font-bold transition ${
              a11y.monochrome
                ? 'border-bd-green bg-bd-green text-white'
                : 'border-bd-border bg-bd-card hover:border-bd-green'
            }`}
          >
            <Fi name="brightness" className="text-xs" />
            {pick(lang, 'কনট্রাস্ট', 'Contrast')}
          </button>
          <button
            type="button"
            onClick={() => setA11y((prev) => ({ ...prev, highlightLinks: !prev.highlightLinks }))}
            aria-pressed={a11y.highlightLinks}
            className={`inline-flex min-h-[38px] items-center gap-1 rounded-xl border px-3 py-1.5 font-bold transition ${
              a11y.highlightLinks
                ? 'border-bd-green bg-bd-green text-white'
                : 'border-bd-border bg-bd-card hover:border-bd-green'
            }`}
          >
            <Fi name="link-alt" className="text-xs" />
            {pick(lang, 'লিঙ্ক হাইলাইট', 'Highlight Links')}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[38px] items-center gap-1 rounded-xl border border-bd-border bg-bd-card px-3 py-1.5 font-bold transition hover:border-bd-green"
          >
            <Fi name="print" className="text-xs text-bd-green" />
            {pick(lang, 'প্রিন্ট / PDF', 'Print / PDF')}
          </button>
          <button
            type="button"
            onClick={() => setA11yOpen(true)}
            className="inline-flex min-h-[38px] items-center gap-1 rounded-xl border border-bd-border bg-bd-card px-3 py-1.5 font-bold transition hover:border-bd-green"
          >
            <Fi name="settings" className="text-xs text-bd-green" />
            {pick(lang, 'আরো অপশন', 'More Options')}
          </button>
        </div>
      </div>

      {/* Hero Service Overview Card */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#004431] via-[#006A4E] to-[#0B5A43] p-6 sm:p-10 text-white shadow-xl">
        <div className="hero-pattern pointer-events-none absolute inset-0 opacity-20" aria-hidden="true" />
        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold backdrop-blur-sm">
                <Fi name={iconName} className="text-xs text-amber-300" />
                {pick(lang, service.categoryBn, service.categoryEn)}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-black/25 px-3 py-1 text-xs font-semibold">
                <Fi name="star" solid className="text-xs text-amber-300" />
                {formatNum(service.rating, lang)} / {formatNum(5, lang)}
              </span>
              {service.isNew && (
                <span className="rounded-full bg-emerald-400 px-2.5 py-0.5 text-[11px] font-bold text-[#003b2a]">
                  {pick(lang, 'নতুন সেবা', 'NEW')}
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-4xl font-bold leading-tight">
              {pick(lang, service.titleBn, service.titleEn)}
            </h1>
            <p className="text-sm sm:text-base text-emerald-50/95 leading-relaxed">
              {pick(lang, service.description.bn, service.description.en)}
            </p>
            <p className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-100">
              <Fi name="building" className="text-sm" />
              <span>{pick(lang, service.office.bn, service.office.en)}</span>
            </p>
          </div>

          <div className="flex flex-col gap-2.5 shrink-0 sm:flex-row lg:flex-col lg:w-60">
            <a
              href={service.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#006A4E] shadow-lg transition hover:scale-[1.02] hover:bg-emerald-50"
            >
              <span>{pick(lang, 'অনলাইনে আবেদন করুন', 'Apply Online Now')}</span>
              <Fi name="arrow-up-right-from-square" className="text-xs" />
            </a>
            <button
              type="button"
              onClick={() => togglePinService(service.id)}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/35 bg-white/10 px-4 py-2.5 text-xs font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              <Fi name="thumbtack" solid={isPinned} />
              <span>{isPinned ? pick(lang, 'পিন করা আছে', 'Pinned Shortcut') : pick(lang, 'হোমপেজে পিন করুন', 'Pin to Homepage')}</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4 Key Info Tiles */}
      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          {
            icon: 'coins',
            color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
            labelBn: 'আনুমানিক ফি',
            labelEn: 'Estimated Fee',
            value: pick(lang, service.fee.bn, service.fee.en),
          },
          {
            icon: 'clock',
            color: 'bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300',
            labelBn: 'সেবা প্রদানের সময়সীমা (SLA)',
            labelEn: 'Processing SLA',
            value: pick(lang, service.sla.bn, service.sla.en),
          },
          {
            icon: 'globe',
            color: 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300',
            labelBn: 'আবেদনের মাধ্যম',
            labelEn: 'Channel',
            value: service.isMobile
              ? pick(lang, 'অনলাইন + মোবাইল অ্যাপ', 'Online + Mobile App')
              : pick(lang, 'অনলাইন + সরকারি অফিস', 'Online + Govt Office'),
          },
          {
            icon: 'headset',
            color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
            labelBn: 'সহায়তা হটলাইন',
            labelEn: 'Support Hotline',
            value: pick(lang, '৩৩৩ (২৪/৭ টোল ফ্রি)', '333 (24/7 Toll Free)'),
          },
        ].map((tile, i) => (
          <div key={i} className="portal-card p-4 sm:p-5 flex flex-col gap-2">
            <span className={`icon-badge h-10 w-10 text-lg ${tile.color}`}>
              <Fi name={tile.icon} />
            </span>
            <p className="text-[11px] font-medium text-bd-muted">{pick(lang, tile.labelBn, tile.labelEn)}</p>
            <p className="text-sm sm:text-base font-bold text-bd-text">{tile.value}</p>
          </div>
        ))}
      </section>

      {/* Main 12-Column Responsive Content */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left 8 Columns: Steps + Documents Checklist + FAQ */}
        <div className="space-y-6 lg:col-span-8">
          {/* Interactive Step-by-Step Guide */}
          <section className="portal-card p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="flex items-center gap-2 text-lg sm:text-xl font-bold">
                  <Fi name="list-check" className="text-bd-green" />
                  {pick(lang, 'ধাপে ধাপে আবেদন প্রক্রিয়া', 'Step-by-Step Application Guide')}
                </h2>
                <p className="mt-1 text-xs text-bd-muted">
                  {pick(lang, 'প্রতিটি ধাপ সম্পন্ন হলে ক্লিক করে টিক দিন।', 'Click each step tile to track your progress.')}
                </p>
              </div>
              <span className="rounded-full bg-bd-green-soft px-3 py-1 text-xs font-bold text-bd-green tabular-nums">
                {formatNum(stepProgress, lang)}% {pick(lang, 'সম্পন্ন', 'Done')}
              </span>
            </div>

            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-bd-surface" role="progressbar" aria-valuenow={stepProgress} aria-valuemin={0} aria-valuemax={100}>
              <div className="h-full rounded-full bg-bd-green transition-all duration-300" style={{ width: `${stepProgress}%` }} />
            </div>

            <ol className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {service.steps.map((st, idx) => {
                const done = completedSteps.includes(idx);
                return (
                  <li key={idx}>
                    <button
                      type="button"
                      onClick={() => toggleStep(idx)}
                      aria-pressed={done}
                      className={`flex h-full w-full items-start gap-3 rounded-2xl border p-4 text-left transition ${
                        done
                          ? 'border-bd-green bg-bd-green-soft'
                          : 'border-bd-border bg-bd-surface hover:border-bd-green'
                      }`}
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold transition ${
                          done ? 'bg-bd-green text-white' : 'bg-bd-card text-bd-green border border-bd-border'
                        }`}
                      >
                        {done ? <Fi name="check" className="text-xs" /> : formatNum(idx + 1, lang)}
                      </span>
                      <div className="space-y-1">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-bd-green">
                          {pick(lang, `ধাপ ${formatNum(idx + 1, lang)}`, `Step ${idx + 1}`)}
                        </p>
                        <p className={`text-xs sm:text-sm font-semibold ${done ? 'text-bd-green' : 'text-bd-text'}`}>
                          {pick(lang, st.bn, st.en)}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>
          </section>

          {/* Interactive Required Documents Checklist */}
          <section className="portal-card p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="flex items-center gap-2 text-lg sm:text-xl font-bold">
                  <Fi name="document" className="text-bd-green" />
                  {pick(lang, 'প্রয়োজনীয় কাগজপত্র চেকলিস্ট', 'Required Documents Checklist')}
                </h2>
                <p className="mt-1 text-xs text-bd-muted">
                  {pick(lang, 'অফিসে যাওয়ার আগে প্রস্তুত থাকা কাগজগুলো চিহ্নিত করুন।', 'Check off documents you already have ready.')}
                </p>
              </div>
              <span className="rounded-full bg-bd-surface px-3 py-1 text-xs font-bold border border-bd-border tabular-nums">
                {formatNum(checkedDocs.length, lang)} / {formatNum(service.requiredDocs.length, lang)} ({formatNum(docProgress, lang)}%)
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {service.requiredDocs.map((doc, idx) => {
                const checked = checkedDocs.includes(idx);
                return (
                  <label
                    key={idx}
                    className={`flex min-h-[52px] cursor-pointer items-center gap-3 rounded-xl border p-3.5 text-xs sm:text-sm transition ${
                      checked
                        ? 'border-bd-green bg-bd-green-soft font-semibold text-bd-green'
                        : 'border-bd-border bg-bd-surface hover:border-bd-green'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleDoc(idx)}
                      className="h-5 w-5 accent-[#006A4E]"
                    />
                    <span>{pick(lang, doc.bn, doc.en)}</span>
                  </label>
                );
              })}
            </div>
          </section>

          {/* Accessible FAQ Accordion */}
          <section className="portal-card p-5 sm:p-7">
            <h2 className="flex items-center gap-2 text-lg sm:text-xl font-bold">
              <Fi name="info" className="text-bd-green" />
              {pick(lang, 'সচরাচর জিজ্ঞাসা (FAQ)', 'Frequently Asked Questions')}
            </h2>
            <div className="mt-4 divide-y divide-bd-border rounded-2xl border border-bd-border bg-bd-surface overflow-hidden">
              {DEFAULT_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex min-h-[52px] w-full items-center justify-between gap-3 px-4 py-3 text-left text-xs sm:text-sm font-bold transition hover:bg-bd-green-soft/60"
                    >
                      <span>{pick(lang, faq.qBn, faq.qEn)}</span>
                      <Fi name={isOpen ? 'angle-up' : 'angle-down'} className="shrink-0 text-bd-green" />
                    </button>
                    {isOpen && (
                      <div className="border-t border-bd-border bg-bd-card px-4 py-3 text-xs sm:text-sm leading-relaxed text-bd-muted">
                        {pick(lang, faq.aBn, faq.aEn)}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right 4 Columns: Fee Estimator + Priority Support + Related Services */}
        <aside className="space-y-6 lg:col-span-4">
          {/* Interactive Fee Estimator Card */}
          <div className="portal-card p-5 space-y-4">
            <h2 className="flex items-center gap-2 text-base font-bold text-bd-green">
              <Fi name="calculator" />
              {isPassport
                ? pick(lang, 'ই-পাসপোর্ট ফি ক্যালকুলেটর', 'e-Passport Fee Estimator')
                : pick(lang, 'ফি ও পেমেন্ট তথ্য', 'Fee & Payment Summary')}
            </h2>

            {isPassport ? (
              <div className="space-y-3 text-xs">
                <div>
                  <p className="mb-1.5 font-semibold text-bd-muted">{pick(lang, 'পৃষ্ঠার সংখ্যা', 'Booklet Pages')}</p>
                  <div className="grid grid-cols-2 gap-2">
                    {(['48', '64'] as const).map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setPassportPages(p)}
                        className={`min-h-[40px] rounded-xl border font-bold transition ${
                          passportPages === p ? 'border-bd-green bg-bd-green text-white' : 'border-bd-border bg-bd-surface'
                        }`}
                      >
                        {formatNum(p, lang)} {pick(lang, 'পৃষ্ঠা', 'Pages')}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-1.5 font-semibold text-bd-muted">{pick(lang, 'মেয়াদ', 'Validity')}</p>
                  <div className="grid grid-cols-2 gap-2">
                    {(['5', '10'] as const).map((y) => (
                      <button
                        key={y}
                        type="button"
                        onClick={() => setPassportYears(y)}
                        className={`min-h-[40px] rounded-xl border font-bold transition ${
                          passportYears === y ? 'border-bd-green bg-bd-green text-white' : 'border-bd-border bg-bd-surface'
                        }`}
                      >
                        {formatNum(y, lang)} {pick(lang, 'বছর', 'Years')}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-1.5 font-semibold text-bd-muted">{pick(lang, 'ডেলিভারির ধরন', 'Delivery Speed')}</p>
                  <div className="space-y-1.5">
                    {[
                      { k: 'regular', bn: 'সাধারণ (১৫–২১ কর্মদিবস)', en: 'Regular (15–21 working days)' },
                      { k: 'express', bn: 'জরুরি (৭–১০ কর্মদিবস)', en: 'Express (7–10 working days)' },
                      { k: 'super', bn: 'অতি জরুরি (২ কর্মদিবস)', en: 'Super Express (2 working days)' },
                    ].map((d) => (
                      <button
                        key={d.k}
                        type="button"
                        onClick={() => setDeliverySpeed(d.k as 'regular' | 'express' | 'super')}
                        className={`flex min-h-[40px] w-full items-center justify-between rounded-xl border px-3 text-left font-semibold transition ${
                          deliverySpeed === d.k
                            ? 'border-bd-green bg-bd-green-soft text-bd-green'
                            : 'border-bd-border bg-bd-surface'
                        }`}
                      >
                        <span>{pick(lang, d.bn, d.en)}</span>
                        {deliverySpeed === d.k && <Fi name="check-circle" solid className="text-bd-green" />}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl bg-bd-green p-4 text-center text-white">
                  <p className="text-[11px] opacity-90">{pick(lang, 'ভ্যাটসহ মোট আনুমানিক ফি', 'Estimated Total (incl. VAT)')}</p>
                  <p className="mt-1 text-2xl font-bold tabular-nums">৳ {formatNum(estimatedPassportFee, lang)}</p>
                </div>
              </div>
            ) : (
              <div className="space-y-3 text-xs">
                <div className="rounded-2xl border border-bd-border bg-bd-surface p-4">
                  <p className="text-bd-muted">{pick(lang, 'নির্ধারিত ফি', 'Official Fee')}</p>
                  <p className="mt-1 text-lg font-bold text-bd-green">{pick(lang, service.fee.bn, service.fee.en)}</p>
                </div>
                <p className="text-bd-muted leading-relaxed">
                  {pick(
                    lang,
                    'ekPay, বিকাশ, নগদ, কার্ড অথবা সরকারি এ-চালানের মাধ্যমে ফি পরিশোধ করা যায়।',
                    'Pay securely via ekPay, bKash, Nagad, bank card, or official A-Challan.'
                  )}
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={() => showToast(pick(lang, 'পেমেন্ট ও রসিদ নির্দেশনা প্রস্তুত আছে', 'Payment guide ready'))}
              className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-bd-green bg-bd-green-soft text-xs font-bold text-bd-green transition hover:bg-bd-green hover:text-white"
            >
              <Fi name="credit-card" />
              {pick(lang, 'এ-চালান / অনলাইন পেমেন্ট গাইড', 'A-Challan / Online Pay Guide')}
            </button>
          </div>

          {/* Disability & Priority Support Card */}
          <div className="rounded-2xl border border-bd-green/40 bg-gradient-to-br from-bd-green-soft to-bd-card p-5 space-y-3 shadow-sm">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-bd-green text-white text-lg">
                <Fi name="wheelchair" />
              </span>
              <h2 className="text-sm font-bold text-bd-green">
                {pick(lang, 'প্রতিবন্ধী ও প্রবীণ সহায়তা', 'Accessibility & Priority Help')}
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-bd-text">
              {pick(
                lang,
                'কোনো নাগরিকের ফরম পূরণ বা সেবায় অসুবিধা হলে ৩৩৩ নম্বরে কল করে সরাসরি সহায়তা নিন অথবা নিকটস্থ অফিসে অগ্রাধিকার কাউন্টার ব্যবহার করুন।',
                'Citizens needing assistance with forms or access can call 333 for direct help or use priority counters at local offices.'
              )}
            </p>
            <div className="flex gap-2">
              <a
                href="tel:333"
                className="flex flex-1 min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-bd-green text-xs font-bold text-white"
              >
                <Fi name="phone-call" /> 333
              </a>
              <button
                type="button"
                onClick={() => scrollToSection('emergency')}
                className="flex flex-1 min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-bd-red bg-bd-card text-xs font-bold text-bd-red hover:bg-bd-red-soft"
              >
                <Fi name="comment-alt" /> {pick(lang, 'অভিযোগ', 'GRS')}
              </button>
            </div>
          </div>

          {/* Related Service Tiles */}
          <div className="portal-card p-5 space-y-3">
            <h2 className="flex items-center gap-2 text-sm font-bold">
              <Fi name="apps" className="text-bd-green" />
              {pick(lang, 'সংশ্লিষ্ট অন্যান্য সেবা', 'Related Services')}
            </h2>
            <div className="grid grid-cols-1 gap-2">
              {relatedServices.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => openServicePage(rel.id)}
                  className="interactive-tile flex items-center justify-between gap-3 p-3 text-left"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="icon-badge h-9 w-9 shrink-0 bg-bd-green-soft text-bd-green text-sm">
                      <Fi name={getServiceIconName(rel.categoryBn, rel.titleEn)} />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold">{pick(lang, rel.titleBn, rel.titleEn)}</p>
                      <p className="truncate text-[10px] text-bd-muted">{pick(lang, rel.sla.bn, rel.sla.en)}</p>
                    </div>
                  </div>
                  <Fi name="angle-small-right" className="shrink-0 text-bd-green" />
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Prev / Next Inner Page Navigation */}
      <nav
        aria-label={pick(lang, 'আগের ও পরের সেবা পাতা', 'Previous and Next Service Page')}
        className="grid grid-cols-1 gap-3 sm:grid-cols-2"
      >
        <button
          type="button"
          onClick={() => openServicePage(prevService.id)}
          className="interactive-tile flex items-center gap-3 p-4 text-left"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-bd-green-soft text-bd-green">
            <Fi name="arrow-left" />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-bd-muted">{pick(lang, 'আগের সেবা পাতা', 'Previous Service')}</p>
            <p className="truncate text-sm font-bold">{pick(lang, prevService.titleBn, prevService.titleEn)}</p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => openServicePage(nextService.id)}
          className="interactive-tile flex items-center justify-end gap-3 p-4 text-right"
        >
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-bd-muted">{pick(lang, 'পরের সেবা পাতা', 'Next Service')}</p>
            <p className="truncate text-sm font-bold">{pick(lang, nextService.titleBn, nextService.titleEn)}</p>
          </div>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-bd-green-soft text-bd-green">
            <Fi name="arrow-right" />
          </span>
        </button>
      </nav>

      {/* All 28 Service Inner Pages Directory */}
      <section className="portal-card p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-base sm:text-lg font-bold">
              <span className="icon-badge h-8 w-8 bg-bd-green-soft text-bd-green text-sm">
                <Fi name="layers" />
              </span>
              {pick(lang, `সকল সেবা পাতা (${formatNum(SERVICES.length, lang)}টি)`, `All Service Pages (${SERVICES.length})`)}
            </h2>
            <p className="mt-0.5 text-xs text-bd-muted">
              {pick(lang, 'যেকোনো সেবায় ক্লিক করে সরাসরি তার পূর্ণাঙ্গ ইননার পেজে যান।', 'Jump directly to any service’s full inner page.')}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label={pick(lang, 'দ্রুত সেবা পাতা পরিবর্তন', 'Quick switch service page')}
              value={service.id}
              onChange={(e) => openServicePage(e.target.value)}
              className="rounded-xl border border-bd-border bg-bd-surface px-3 py-2 text-xs font-semibold outline-none focus:border-bd-green"
            >
              {SERVICES.map((s, idx) => (
                <option key={s.id} value={s.id}>
                  {formatNum(idx + 1, lang)}. {pick(lang, s.titleBn, s.titleEn)}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => setShowAllPages((v) => !v)}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-bd-green bg-bd-green-soft px-3 py-1.5 text-xs font-bold text-bd-green transition hover:bg-bd-green hover:text-white"
            >
              <Fi name={showAllPages ? 'angle-up' : 'angle-down'} className="text-[11px]" />
              {showAllPages ? pick(lang, 'সংকুচিত করুন', 'Collapse') : pick(lang, 'সব তালিকা দেখুন', 'Show All')}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
          {(showAllPages ? SERVICES : SERVICES.slice(0, 14)).map((s) => {
            const active = s.id === service.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => openServicePage(s.id)}
                className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 text-left text-[11px] font-semibold transition ${
                  active
                    ? 'border-bd-green bg-bd-green text-white shadow-sm'
                    : 'border-bd-border bg-bd-surface text-bd-text hover:border-bd-green hover:text-bd-green'
                }`}
              >
                <Fi name={getServiceIconName(s.categoryBn, s.titleEn)} className="shrink-0 text-xs" />
                <span className="truncate">{pick(lang, s.titleBn, s.titleEn)}</span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
