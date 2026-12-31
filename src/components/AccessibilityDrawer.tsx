import React from 'react';
import { usePortal } from '../context/PortalContext';
import { pick } from '../utils/format';
import { Fi } from './Flaticon';

export const AccessibilityDrawer: React.FC = () => {
  const {
    lang,
    a11y,
    setA11y,
    resetA11y,
    a11yOpen,
    setA11yOpen,
    darkMode,
    toggleDarkMode,
    liteMode,
    toggleLiteMode,
    screenReaderModal,
    setScreenReaderModal,
  } = usePortal();

  return (
    <>
      {/* Floating trigger */}
      <button
        id="a11y-floating-btn"
        type="button"
        onClick={() => setA11yOpen(true)}
        aria-label={pick(lang, 'এক্সেসিবিলিটি মেনু খুলুন', 'Open Accessibility Menu')}
        className="no-print fixed bottom-24 right-4 z-50 flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-bd-green text-xl text-white shadow-xl transition hover:scale-110 hover:bg-bd-green-hover focus:outline-none"
      >
        <Fi name="wheelchair" />
      </button>

      {/* Drawer */}
      {a11yOpen && (
        <div
          className="fixed inset-0 z-[90] flex justify-end bg-black/45 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={pick(lang, 'এক্সেসিবিলিটি কন্ট্রোল প্যানেল', 'Accessibility Control Panel')}
          onClick={() => setA11yOpen(false)}
        >
          <div
            className="animate-fade-in h-full w-full max-w-sm overflow-y-auto border-l border-bd-border bg-bd-card p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between border-b border-bd-border pb-3">
              <div className="flex items-center gap-2">
                <span className="icon-badge h-9 w-9 bg-bd-green-soft text-bd-green text-lg">
                  <Fi name="wheelchair" />
                </span>
                <h2 className="text-lg font-bold">
                  {pick(lang, 'এক্সেসিবিলিটি ও লাইট কন্ট্রোল', 'Accessibility & Lite Controls')}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setA11yOpen(false)}
                aria-label={pick(lang, 'বন্ধ করুন', 'Close')}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-bd-border hover:bg-bd-green-soft"
              >
                <Fi name="cross-small" className="text-xl" />
              </button>
            </div>

            <p className="mb-4 text-xs text-bd-muted">
              {pick(
                lang,
                'WCAG 2.1 AA মানদণ্ড অনুযায়ী ১০টি মূল কন্ট্রোল ও আধুনিক সুবিধাসমূহ।',
                '10 core controls plus modern enhancements aligned with WCAG 2.1 AA.'
              )}
            </p>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setA11y((s) => ({ ...s, fontScale: Math.min(1.4, Number((s.fontScale + 0.1).toFixed(1))) }))}
                className="interactive-tile flex min-h-[54px] flex-col items-center justify-center gap-1 p-3 text-xs font-bold"
              >
                <Fi name="zoom-in" className="text-base text-bd-green" />
                <span>{pick(lang, 'ফন্ট বৃদ্ধি', 'Increase Font')}</span>
              </button>
              <button
                type="button"
                onClick={() => setA11y((s) => ({ ...s, fontScale: Math.max(0.85, Number((s.fontScale - 0.1).toFixed(1))) }))}
                className="interactive-tile flex min-h-[54px] flex-col items-center justify-center gap-1 p-3 text-xs font-bold"
              >
                <Fi name="zoom-out" className="text-base text-bd-green" />
                <span>{pick(lang, 'ফন্ট হ্রাস', 'Decrease Font')}</span>
              </button>

              <button
                type="button"
                onClick={() => setA11y((s) => ({ ...s, monochrome: !s.monochrome }))}
                aria-pressed={a11y.monochrome}
                className={`flex min-h-[54px] flex-col items-center justify-center gap-1 rounded-xl border p-3 text-xs font-bold transition ${
                  a11y.monochrome ? 'border-bd-green bg-bd-green-soft text-bd-green' : 'border-bd-border bg-bd-surface hover:border-bd-green'
                }`}
              >
                <Fi name="eye" className="text-base" />
                <span>{pick(lang, 'মনোক্রোম', 'Monochrome')}</span>
              </button>
              <button
                type="button"
                onClick={() => setA11y((s) => ({ ...s, invert: !s.invert }))}
                aria-pressed={a11y.invert}
                className={`flex min-h-[54px] flex-col items-center justify-center gap-1 rounded-xl border p-3 text-xs font-bold transition ${
                  a11y.invert ? 'border-bd-green bg-bd-green-soft text-bd-green' : 'border-bd-border bg-bd-surface hover:border-bd-green'
                }`}
              >
                <Fi name="brightness" className="text-base" />
                <span>{pick(lang, 'ইনভার্ট', 'Invert Colors')}</span>
              </button>

              <button
                type="button"
                onClick={() => setA11y((s) => ({ ...s, largeCursor: !s.largeCursor }))}
                aria-pressed={a11y.largeCursor}
                className={`flex min-h-[54px] flex-col items-center justify-center gap-1 rounded-xl border p-3 text-xs font-bold transition ${
                  a11y.largeCursor ? 'border-bd-green bg-bd-green-soft text-bd-green' : 'border-bd-border bg-bd-surface hover:border-bd-green'
                }`}
              >
                <Fi name="cursor-finger" className="text-base" />
                <span>{pick(lang, 'বড় কার্সর', 'Large Cursor')}</span>
              </button>
              <button
                type="button"
                onClick={() => setA11y((s) => ({ ...s, highlightLinks: !s.highlightLinks }))}
                aria-pressed={a11y.highlightLinks}
                className={`flex min-h-[54px] flex-col items-center justify-center gap-1 rounded-xl border p-3 text-xs font-bold transition ${
                  a11y.highlightLinks ? 'border-bd-green bg-bd-green-soft text-bd-green' : 'border-bd-border bg-bd-surface hover:border-bd-green'
                }`}
              >
                <Fi name="link-alt" className="text-base" />
                <span>{pick(lang, 'লিঙ্ক হাইলাইট', 'Highlight Links')}</span>
              </button>

              <button
                type="button"
                onClick={() => setA11y((s) => ({ ...s, highlightHeadings: !s.highlightHeadings }))}
                aria-pressed={a11y.highlightHeadings}
                className={`flex min-h-[54px] flex-col items-center justify-center gap-1 rounded-xl border p-3 text-xs font-bold transition ${
                  a11y.highlightHeadings ? 'border-bd-green bg-bd-green-soft text-bd-green' : 'border-bd-border bg-bd-surface hover:border-bd-green'
                }`}
              >
                <Fi name="heading" className="text-base" />
                <span>{pick(lang, 'শিরোনাম হাইলাইট', 'Highlight Headings')}</span>
              </button>
              <button
                type="button"
                onClick={() => setA11y((s) => ({ ...s, readingGuide: !s.readingGuide }))}
                aria-pressed={a11y.readingGuide}
                className={`flex min-h-[54px] flex-col items-center justify-center gap-1 rounded-xl border p-3 text-xs font-bold transition ${
                  a11y.readingGuide ? 'border-bd-green bg-bd-green-soft text-bd-green' : 'border-bd-border bg-bd-surface hover:border-bd-green'
                }`}
              >
                <Fi name="expand" className="text-base" />
                <span>{pick(lang, 'পড়ার গাইড', 'Reading Guide')}</span>
              </button>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={resetA11y}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-bd-border bg-bd-surface px-3 py-2 text-xs font-bold transition hover:border-bd-red hover:text-bd-red"
              >
                <Fi name="rotate-left" />
                <span>{pick(lang, 'রিসেট', 'Reset All')}</span>
              </button>
              <button
                type="button"
                onClick={() => setScreenReaderModal(true)}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-bd-green bg-bd-green-soft px-3 py-2 text-xs font-bold text-bd-green transition hover:bg-bd-green hover:text-white"
              >
                <Fi name="volume" />
                <span>{pick(lang, 'স্ক্রিন রিডার', 'Screen Reader')}</span>
              </button>
            </div>

            <div className="mt-5 space-y-2.5 border-t border-bd-border pt-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-bd-muted">
                {pick(lang, 'আধুনিক সুবিধাসমূহ', 'Modern Enhancements')}
              </h3>
              <button
                type="button"
                onClick={toggleDarkMode}
                className="interactive-tile flex w-full items-center justify-between px-4 py-3 text-sm font-semibold"
              >
                <span className="flex items-center gap-2.5">
                  <Fi name={darkMode ? 'sun' : 'moon'} className={darkMode ? 'text-amber-400' : 'text-bd-green'} />
                  {pick(lang, 'ডার্ক মোড', 'Dark Mode')}
                </span>
                <span className="text-xs font-bold text-bd-green">
                  {darkMode ? pick(lang, 'চালু', 'ON') : pick(lang, 'বন্ধ', 'OFF')}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setA11y((s) => ({ ...s, dyslexia: !s.dyslexia }))}
                className="interactive-tile flex w-full items-center justify-between px-4 py-3 text-sm font-semibold"
              >
                <span className="flex items-center gap-2.5">
                  <Fi name="text" className="text-bd-green" />
                  {pick(lang, 'ডিসলেক্সিয়া বান্ধব স্পেসিং', 'Dyslexia-Friendly Spacing')}
                </span>
                <span className="text-xs font-bold text-bd-green">
                  {a11y.dyslexia ? pick(lang, 'চালু', 'ON') : pick(lang, 'বন্ধ', 'OFF')}
                </span>
              </button>

              <button
                type="button"
                onClick={toggleLiteMode}
                className="interactive-tile flex w-full items-center justify-between px-4 py-3 text-sm font-semibold"
              >
                <span className="flex items-center gap-2.5">
                  <Fi name="wifi-slash" className="text-bd-green" />
                  {pick(lang, 'লাইট / লো-ব্যান্ডউইথ মোড', 'Lite / Low-Bandwidth Mode')}
                </span>
                <span className="text-xs font-bold text-bd-green">
                  {liteMode ? pick(lang, 'চালু', 'ON') : pick(lang, 'বন্ধ', 'OFF')}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setA11y((s) => ({ ...s, sutonnyFont: !s.sutonnyFont }))}
                className={`interactive-tile flex w-full items-center justify-between px-4 py-3 text-sm font-semibold ${
                  a11y.sutonnyFont ? 'border-bd-green bg-bd-green-soft' : ''
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Fi name="text" className="text-bd-green" />
                  {pick(lang, 'SutonnyMJ (বিজয়) ফন্ট মোড', 'SutonnyMJ (Bijoy) Font')}
                </span>
                <span className="text-xs font-bold text-bd-green">
                  {a11y.sutonnyFont ? pick(lang, 'চালু', 'ON') : pick(lang, 'বন্ধ', 'OFF')}
                </span>
              </button>
            </div>

            <div className="mt-5 rounded-xl border border-bd-border bg-bd-surface p-3.5 text-xs text-bd-muted space-y-1.5">
              <p className="font-bold text-bd-text">
                {pick(lang, 'SutonnyMJ ফন্ট প্রিভিউ (Bijoy ANSI)', 'SutonnyMJ Font Preview (Bijoy ANSI)')}
              </p>
              <p className="rounded-lg bg-bd-card px-2.5 py-1.5 text-base font-sutonny-preview text-bd-green border border-bd-border">
                evsjv‡`k RvZxq Z_¨ evZvqb
              </p>
              <p>
                {pick(
                  lang,
                  'আপনার সংযুক্ত SutonnyMJ_Regular.ttf ফন্টটি লিগ্যাসি বিজয় (ANSI) এনকোডিংয়ের জন্য বান্ডেল ও সক্রিয় রয়েছে। ইউনিকোড বাংলার ডিফল্ট ফন্ট হিসেবে Anek Bangla (Regular/Medium/SemiBold/Bold) সেট করা হয়েছে।',
                  'Your SutonnyMJ_Regular.ttf is bundled & selectable above. Default Unicode Bengali uses your uploaded Anek Bangla font family.'
                )}
              </p>
            </div>
          </div>
        </div>
      )}

      {screenReaderModal && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setScreenReaderModal(false)}
        >
          <div className="animate-fade-in w-full max-w-md rounded-2xl border border-bd-border bg-bd-card p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-bold">
              {pick(lang, 'স্ক্রিন রিডার ডাউনলোড করুন', 'Download Screen Reader')}
            </h3>
            <p className="mt-2 text-sm text-bd-muted">
              {pick(
                lang,
                'দৃষ্টিপ্রতিবন্ধী নাগরিকদের জন্য বাংলা ও ইংরেজি স্ক্রিন রিডার সফটওয়্যারের সুপারিশকৃত তালিকা:',
                'Recommended screen reader tools supporting Bangla & English navigation:'
              )}
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li className="flex items-center justify-between rounded-xl border border-bd-border p-3">
                <span className="font-semibold">NVDA (Windows — Free)</span>
                <a href="https://www.nvaccess.org/" target="_blank" rel="noreferrer" className="text-xs font-bold text-bd-green underline">
                  nvaccess.org
                </a>
              </li>
              <li className="flex items-center justify-between rounded-xl border border-bd-border p-3">
                <span className="font-semibold">TalkBack (Android)</span>
                <span className="text-xs text-bd-muted">{pick(lang, 'বিল্ট-ইন', 'Built-in')}</span>
              </li>
              <li className="flex items-center justify-between rounded-xl border border-bd-border p-3">
                <span className="font-semibold">VoiceOver (macOS / iOS)</span>
                <span className="text-xs text-bd-muted">{pick(lang, 'বিল্ট-ইন', 'Built-in')}</span>
              </li>
            </ul>
            <button
              type="button"
              onClick={() => setScreenReaderModal(false)}
              className="mt-5 w-full rounded-xl bg-bd-green py-2.5 text-sm font-bold text-white shadow hover:bg-bd-green-hover"
            >
              {pick(lang, 'বন্ধ করুন', 'Close')}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
