import React from 'react';
import { DetailPopupItem } from '../data/richDetails';
import { Lang, pick } from '../utils/format';
import { Fi } from './Flaticon';

interface DetailPopupModalProps {
  item: DetailPopupItem | null;
  lang: Lang;
  onClose: () => void;
}

export const DetailPopupModal: React.FC<DetailPopupModalProps> = ({ item, lang, onClose }) => {
  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[115] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={pick(lang, item.titleBn, item.titleEn)}
      onClick={onClose}
    >
      <div
        className="animate-fade-in w-full max-w-xl overflow-hidden rounded-3xl border border-bd-border bg-bd-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Visual Header */}
        <div className="relative flex min-h-[168px] flex-col justify-between overflow-hidden bg-gradient-to-br from-[#00523C] via-[#006A4E] to-[#0B3B2E] p-5 text-white">
          {item.image && (
            <img
              src={item.image}
              alt={pick(lang, item.titleBn, item.titleEn)}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
          )}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/35"
            aria-hidden="true"
          />
          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold backdrop-blur-sm">
              <Fi name="info" className="text-[11px]" />
              {pick(lang, item.categoryBn, item.categoryEn)}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label={pick(lang, 'বন্ধ করুন', 'Close')}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white transition hover:bg-black/65"
            >
              <Fi name="cross-small" className="text-xl" />
            </button>
          </div>
          <div className="relative z-10 mt-6">
            <h3 className="text-xl sm:text-2xl font-bold leading-tight drop-shadow">
              {pick(lang, item.titleBn, item.titleEn)}
            </h3>
            <p className="mt-1 text-xs text-white/90 drop-shadow">
              {pick(lang, item.subtitleBn, item.subtitleEn)}
            </p>
          </div>
        </div>

        {/* Rich Detail Body */}
        <div className="max-h-[58vh] overflow-y-auto p-5 sm:p-6 space-y-4">
          {/* Fact Cards */}
          <div className="grid grid-cols-2 gap-2.5">
            {item.facts.map((f, idx) => (
              <div key={idx} className="rounded-xl border border-bd-border bg-bd-surface p-3 text-xs">
                <p className="text-[11px] font-medium text-bd-muted">{pick(lang, f.labelBn, f.labelEn)}</p>
                <p className="mt-0.5 font-bold text-bd-green">{pick(lang, f.valueBn, f.valueEn)}</p>
              </div>
            ))}
          </div>

          {/* Description */}
          <p className="text-sm leading-relaxed text-bd-text">
            {pick(lang, item.descriptionBn, item.descriptionEn)}
          </p>

          {/* Key Highlights */}
          <div className="rounded-2xl border border-bd-border bg-bd-surface p-4">
            <h4 className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-bd-green">
              <Fi name="sparkles" />
              {pick(lang, 'মূল তথ্য ও নির্দেশনা', 'Key Highlights & Tips')}
            </h4>
            <ul className="space-y-1.5 text-xs text-bd-text">
              {(lang === 'bn' ? item.highlightsBn : item.highlightsEn).map((h, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Fi name="check-circle" solid className="mt-0.5 shrink-0 text-bd-green text-[11px]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2.5 pt-1">
            {item.hotline && (
              <a
                href={`tel:${item.hotline}`}
                className="inline-flex flex-1 min-h-[42px] items-center justify-center gap-2 rounded-xl bg-bd-red px-4 text-xs font-bold text-white shadow transition hover:opacity-95"
              >
                <Fi name="phone-call" />
                {pick(lang, `কল করুন: ${item.hotline}`, `Call: ${item.hotline}`)}
              </a>
            )}
            {item.officialUrl && (
              <a
                href={item.officialUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 min-h-[42px] items-center justify-center gap-2 rounded-xl bg-bd-green px-4 text-xs font-bold text-white shadow transition hover:bg-bd-green-hover"
              >
                <span>{pick(lang, item.officialLabelBn ?? 'অফিসিয়াল পোর্টাল', item.officialLabelEn ?? 'Official Portal')}</span>
                <Fi name="arrow-up-right-from-square" className="text-[11px]" />
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] rounded-xl border border-bd-border bg-bd-surface px-5 text-xs font-bold text-bd-text transition hover:border-bd-green"
            >
              {pick(lang, 'বন্ধ করুন', 'Close')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
