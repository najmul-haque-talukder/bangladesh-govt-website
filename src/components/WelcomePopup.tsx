import React, { useEffect, useState } from 'react';
import { usePortal } from '../context/PortalContext';
import { formatNum, pick } from '../utils/format';
import { Fi } from './Flaticon';

type PopupTab = 'highlights' | 'notices' | 'emergency';

export const WelcomePopup: React.FC = () => {
  const { lang, scrollToSection, setCommandOpen, setVoiceOpen, showToast } = usePortal();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<PopupTab>('highlights');
  const [dontShowToday, setDontShowToday] = useState(false);
  const [feedbackRating, setFeedbackRating] = useState<number>(0);

  useEffect(() => {
    try {
      const todayKey = new Date().toISOString().slice(0, 10);
      const dismissed = localStorage.getItem('bd_welcome_dismissed_date');
      if (dismissed !== todayKey) {
        const timer = setTimeout(() => setOpen(true), 650);
        return () => clearTimeout(timer);
      }
    } catch {
      const timer = setTimeout(() => setOpen(true), 650);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    if (dontShowToday) {
      try {
        localStorage.setItem('bd_welcome_dismissed_date', new Date().toISOString().slice(0, 10));
      } catch {
        // ignore storage errors
      }
    }
    setOpen(false);
  };

  const quickJump = (sectionId: string) => {
    handleClose();
    setTimeout(() => scrollToSection(sectionId), 120);
  };

  return (
    <>
      {/* Persistent Floating Notice / Popup Re-open Button */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={pick(lang, 'জরুরি নোটিশ ও পপআপ খুলুন', 'Open Announcements & Notice Popup')}
        title={pick(lang, 'নোটিশ ও দ্রুত সেবা পপআপ', 'Notices & Quick Popup')}
        className="no-print fixed bottom-24 left-4 z-40 flex h-12 items-center gap-2 rounded-full border border-bd-border bg-bd-card px-4 text-xs font-bold text-bd-green shadow-xl transition hover:scale-105 hover:bg-bd-green hover:text-white"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-bd-red opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-bd-red" />
        </span>
        <Fi name="bell" className="text-sm" />
        <span className="hidden sm:inline">{pick(lang, 'নোটিশ বোর্ড', 'Notices')}</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={pick(lang, 'বাংলাদেশ জাতীয় তথ্য বাতায়ন — স্বাগতম ও নোটিশ', 'Bangladesh National Portal — Welcome & Notices')}
          onClick={handleClose}
        >
          <div
            className="animate-fade-in relative w-full max-w-2xl overflow-hidden rounded-3xl border border-bd-border bg-bd-card shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Banner with Real Image & Official Seal */}
            <div className="relative overflow-hidden bg-gradient-to-r from-[#00523C] via-[#006A4E] to-[#0B3B2E] px-6 py-5 text-white">
              <img
                src="/images/hero-parliament.jpg"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25"
              />
              <div className="hero-pattern pointer-events-none absolute inset-0 opacity-20" aria-hidden="true" />
              <div className="relative z-10 flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <img
                    src="/bd-govt-logo.png"
                    alt={pick(lang, 'বাংলাদেশ সরকারের লোগো', 'Government of Bangladesh Seal')}
                    className="h-14 w-14 shrink-0 rounded-full bg-white p-1 shadow-lg"
                  />
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold backdrop-blur-sm">
                      <Fi name="sparkles" className="text-amber-300" />
                      {pick(lang, 'নতুন আপডেট · v2.2', 'What’s New · v2.2')}
                    </span>
                    <h2 className="mt-1 text-lg sm:text-xl font-bold leading-tight">
                      {pick(lang, 'বাংলাদেশ জাতীয় তথ্য বাতায়নে স্বাগতম!', 'Welcome to Bangladesh National Portal!')}
                    </h2>
                    <p className="text-xs text-white/85">
                      {pick(lang, 'এক ঠিকানায় ৫,৮৪১টি সরকারি পোর্টাল, ই-সেবা ও জরুরি সহায়তা', '5,841 portals, e-services & emergency support in one place')}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label={pick(lang, 'বন্ধ করুন', 'Close')}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white transition hover:bg-white/30"
                >
                  <Fi name="cross-small" className="text-xl" />
                </button>
              </div>
            </div>

            {/* Interactive Tabs */}
            <div className="flex gap-1.5 border-b border-bd-border bg-bd-surface px-5 py-2.5">
              {[
                { id: 'highlights', icon: 'apps', bn: 'দ্রুত সেবা', en: 'Quick Access' },
                { id: 'notices', icon: 'bell', bn: 'আজকের নোটিশ (৩)', en: 'Today’s Notices (3)' },
                { id: 'emergency', icon: 'phone-call', bn: 'জরুরি হটলাইন', en: 'Emergency' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id as PopupTab)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    tab === t.id
                      ? 'bg-bd-green text-white shadow-sm'
                      : 'text-bd-muted hover:bg-bd-card hover:text-bd-green'
                  }`}
                >
                  <Fi name={t.icon} className="text-xs" />
                  <span>{pick(lang, t.bn, t.en)}</span>
                </button>
              ))}
            </div>

            {/* Body */}
            <div className="max-h-[55vh] overflow-y-auto p-5 sm:p-6">
              {tab === 'highlights' && (
                <div className="animate-fade-in space-y-4">
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {[
                      { icon: 'passport', color: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300', bn: 'ই-পাসপোর্ট সেবা', en: 'e-Passport', target: 'services' },
                      { icon: 'map', color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300', bn: 'GIS মানচিত্র', en: 'Real BD Map', target: 'gis-directory' },
                      { icon: 'shield-check', color: 'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300', bn: 'মাইগভ ভল্ট', en: 'MyGov Vault', target: 'mygov' },
                      { icon: 'calculator', color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300', bn: 'ফি ক্যালকুলেটর', en: 'Fee Estimator', target: 'forms-calc' },
                      { icon: 'briefcase', color: 'bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300', bn: 'সরকারি চাকরি', en: 'Govt Jobs', target: 'payments' },
                      { icon: 'camera', color: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300', bn: 'বাংলাদেশ ভ্রমণ', en: 'Tourism Gallery', target: 'tourism' },
                    ].map((card) => (
                      <button
                        key={card.bn}
                        type="button"
                        onClick={() => quickJump(card.target)}
                        className="group interactive-tile flex flex-col items-center gap-2 p-3.5 text-center"
                      >
                        <span className={`icon-badge h-11 w-11 text-lg transition-transform group-hover:scale-110 ${card.color}`}>
                          <Fi name={card.icon} />
                        </span>
                        <span className="text-xs font-bold group-hover:text-bd-green">
                          {pick(lang, card.bn, card.en)}
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* Quick Smart Search + AI Voice Action Row */}
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => {
                        handleClose();
                        setCommandOpen(true);
                      }}
                      className="flex items-center justify-center gap-2 rounded-xl bg-bd-green px-4 py-3 text-xs font-bold text-white shadow transition hover:bg-bd-green-hover"
                    >
                      <Fi name="search" />
                      {pick(lang, 'স্মার্ট অনুসন্ধান (Ctrl + K)', 'Smart Search (Ctrl + K)')}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        handleClose();
                        setVoiceOpen(true);
                      }}
                      className="flex items-center justify-center gap-2 rounded-xl border border-bd-green bg-bd-green-soft px-4 py-3 text-xs font-bold text-bd-green transition hover:bg-bd-green hover:text-white"
                    >
                      <Fi name="robot" />
                      {pick(lang, 'বাংলা এআই ভয়েস সহকারী', 'Bangla AI Voice Assistant')}
                    </button>
                  </div>

                  {/* Mini Experience Rating */}
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-bd-border bg-bd-surface px-4 py-2.5 text-xs">
                    <span className="font-semibold text-bd-muted">
                      {pick(lang, 'নতুন ডিজাইনটি আপনার কেমন লাগছে?', 'How do you like the new design?')}
                    </span>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          aria-label={`Rate ${star}`}
                          onClick={() => {
                            setFeedbackRating(star);
                            showToast(pick(lang, `ধন্যবাদ! আপনি ${formatNum(star, lang)} স্টার দিয়েছেন।`, `Thanks! Rated ${star} stars.`));
                          }}
                          className="text-base transition-transform hover:scale-125"
                        >
                          <Fi name="star" solid={star <= feedbackRating} className={star <= feedbackRating ? 'text-amber-400' : 'text-bd-muted/50'} />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {tab === 'notices' && (
                <div className="animate-fade-in space-y-2.5">
                  {[
                    {
                      badgeBn: 'জরুরি',
                      badgeCls: 'bg-bd-red-soft text-bd-red',
                      date: '২৮ ডিসেম্বর ২০২৬',
                      titleBn: 'ই-পাসপোর্ট নবায়নে অনলাইন ফি পরিশোধ ও ট্র্যাকিং সেবা আরও দ্রুততর করা হয়েছে',
                      titleEn: 'Faster online fee payment & live tracking enabled for e-Passport renewal',
                      target: 'mygov',
                    },
                    {
                      badgeBn: 'সেবা',
                      badgeCls: 'bg-bd-green-soft text-bd-green',
                      date: '২৬ ডিসেম্বর ২০২৬',
                      titleBn: 'স্মার্ট ভূমি সেবা (১৬১২২): অনলাইনে খতিয়ান ও ই-মিউটেশন যাচাই ২৪/৭ চালু',
                      titleEn: 'Smart Land (16122): 24/7 digital khatian & e-Mutation verification active',
                      target: 'services',
                    },
                    {
                      badgeBn: 'নিয়োগ',
                      badgeCls: 'bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300',
                      date: '২২ ডিসেম্বর ২০২৬',
                      titleBn: 'সমন্বিত সরকারি নিয়োগ বিজ্ঞপ্তি ও .ics ক্যালেন্ডার রিমাইন্ডার সুবিধা যুক্ত হয়েছে',
                      titleEn: 'Unified govt job circulars with one-click .ics calendar reminders',
                      target: 'payments',
                    },
                  ].map((n, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => quickJump(n.target)}
                      className="interactive-tile flex w-full items-start justify-between gap-3 p-3.5 text-left"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${n.badgeCls}`}>
                            {n.badgeBn}
                          </span>
                          <span className="text-[11px] text-bd-muted">{n.date}</span>
                        </div>
                        <p className="text-xs sm:text-sm font-bold text-bd-text">
                          {pick(lang, n.titleBn, n.titleEn)}
                        </p>
                      </div>
                      <Fi name="arrow-small-right" className="mt-1 shrink-0 text-bd-green" />
                    </button>
                  ))}
                </div>
              )}

              {tab === 'emergency' && (
                <div className="animate-fade-in grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { num: '999', bn: 'পুলিশ ও অ্যাম্বুলেন্স', en: 'Police / Ambulance', icon: 'shield-exclamation' },
                    { num: '333', bn: 'জাতীয় তথ্য ও সেবা', en: 'Info & Service', icon: 'headset' },
                    { num: '102', bn: 'ফায়ার সার্ভিস ও দুর্যোগ', en: 'Fire & Alert', icon: 'flame' },
                    { num: '109', bn: 'নারী ও শিশু সুরক্ষা', en: 'Women & Child', icon: 'heart' },
                  ].map((h) => (
                    <a
                      key={h.num}
                      href={`tel:${h.num}`}
                      className="flex flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-bd-red to-[#B91C1C] p-4 text-center text-white shadow-md transition hover:scale-[1.03]"
                    >
                      <Fi name={h.icon} className="mb-1 text-xl" />
                      <span className="text-2xl font-bold tabular-nums">{formatNum(h.num, lang)}</span>
                      <span className="mt-0.5 text-[11px] font-medium opacity-95">{pick(lang, h.bn, h.en)}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-bd-border bg-bd-surface px-5 py-3 text-xs">
              <label className="inline-flex cursor-pointer items-center gap-2 font-semibold text-bd-muted">
                <input
                  type="checkbox"
                  checked={dontShowToday}
                  onChange={(e) => setDontShowToday(e.target.checked)}
                  className="h-4 w-4 accent-[#006A4E]"
                />
                {pick(lang, 'আজ আর দেখাবেন না', 'Don’t show again today')}
              </label>
              <button
                type="button"
                onClick={handleClose}
                className="rounded-xl bg-bd-green px-5 py-2 font-bold text-white shadow transition hover:bg-bd-green-hover"
              >
                {pick(lang, 'পোর্টালে প্রবেশ করুন', 'Enter Portal')}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
