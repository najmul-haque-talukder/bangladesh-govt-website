import React, { useMemo, useState, useEffect, useRef } from 'react';
import { usePortal } from '../context/PortalContext';
import { SERVICES } from '../data/services';
import { CANONICAL_OFFICES } from '../data/offices';
import { HOTLINES } from '../data/hotlines';
import { LIFE_EVENTS, SAMPLE_FORMS } from '../data/openApi';
import { pick } from '../utils/format';
import { Fi } from './Flaticon';

interface SearchEntry {
  id: string;
  group: 'service' | 'office' | 'hotline' | 'form' | 'life';
  title: string;
  subtitle: string;
  keywords: string;
  action: () => void;
}

export const CommandPalette: React.FC = () => {
  const {
    lang,
    commandOpen,
    setCommandOpen,
    openServicePage,
    setVoiceOpen,
    scrollToSection,
  } = usePortal();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (commandOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
      setQuery('');
      setSelectedIndex(0);
    }
  }, [commandOpen]);

  const allEntries = useMemo<SearchEntry[]>(() => {
    const svcs: SearchEntry[] = SERVICES.map((s) => ({
      id: s.id,
      group: 'service',
      title: pick(lang, s.titleBn, s.titleEn),
      subtitle: pick(lang, s.office.bn, s.office.en),
      keywords: `${s.titleBn} ${s.titleEn} ${s.categoryBn} ${s.categoryEn} ${s.keywords.join(' ')}`.toLowerCase(),
      action: () => {
        setCommandOpen(false);
        openServicePage(s.id);
      },
    }));

    const offices: SearchEntry[] = CANONICAL_OFFICES.map((o) => ({
      id: o.id,
      group: 'office',
      title: pick(lang, o.nameBn, o.nameEn),
      subtitle: o.hotline ? `${o.code} · Hotline ${o.hotline}` : o.code,
      keywords: `${o.nameBn} ${o.nameEn} ${o.code} ${o.hotline ?? ''}`.toLowerCase(),
      action: () => {
        setCommandOpen(false);
        scrollToSection('services');
      },
    }));

    const hls: SearchEntry[] = HOTLINES.map((h) => ({
      id: h.id,
      group: 'hotline',
      title: `${pick(lang, h.numberBn, h.number)} — ${pick(lang, h.titleBn, h.titleEn)}`,
      subtitle: pick(lang, h.hours.bn, h.hours.en),
      keywords: `${h.number} ${h.numberBn} ${h.titleBn} ${h.titleEn} ${h.keywords.join(' ')}`.toLowerCase(),
      action: () => {
        setCommandOpen(false);
        scrollToSection('emergency');
      },
    }));

    const forms: SearchEntry[] = SAMPLE_FORMS.map((f) => ({
      id: f.id,
      group: 'form',
      title: pick(lang, f.titleBn, f.titleEn),
      subtitle: pick(lang, f.officeBn, f.officeEn),
      keywords: `${f.titleBn} ${f.titleEn} ${f.category} form`.toLowerCase(),
      action: () => {
        setCommandOpen(false);
        scrollToSection('forms-calc');
      },
    }));

    const les: SearchEntry[] = LIFE_EVENTS.map((le) => ({
      id: le.id,
      group: 'life',
      title: pick(lang, le.titleBn, le.titleEn),
      subtitle: pick(lang, 'জীবন-ঘটনা গাইডেড উইজার্ড', 'Life-Event Guided Wizard'),
      keywords: `${le.titleBn} ${le.titleEn} life event wizard`.toLowerCase(),
      action: () => {
        setCommandOpen(false);
        scrollToSection('life-events');
      },
    }));

    return [...svcs, ...hls, ...offices, ...forms, ...les];
  }, [lang, openServicePage, setCommandOpen, scrollToSection]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allEntries.slice(0, 12);
    return allEntries.filter((e) => e.keywords.includes(q) || e.title.toLowerCase().includes(q)).slice(0, 18);
  }, [allEntries, query]);

  if (!commandOpen) return null;

  const groupLabel = (g: SearchEntry['group']) => {
    if (g === 'service') return pick(lang, 'ই-সেবা', 'Service');
    if (g === 'office') return pick(lang, 'দপ্তর/মন্ত্রণালয়', 'Office');
    if (g === 'hotline') return pick(lang, 'হটলাইন', 'Hotline');
    if (g === 'form') return pick(lang, 'ফরম', 'Form');
    return pick(lang, 'জীবন-ঘটনা', 'Life Event');
  };

  const groupIcon = (g: SearchEntry['group']) => {
    if (g === 'service') return <Fi name="sparkles" className="text-bd-green" />;
    if (g === 'office') return <Fi name="building" className="text-sky-600" />;
    if (g === 'hotline') return <Fi name="phone-call" className="text-bd-red" />;
    if (g === 'form') return <Fi name="document" className="text-amber-600" />;
    return <Fi name="compass-alt" className="text-emerald-600" />;
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-black/50 p-4 pt-16 backdrop-blur-[3px]"
      role="dialog"
      aria-modal="true"
      aria-label={pick(lang, 'স্মার্ট অনুসন্ধান কমান্ড প্যালেট', 'Smart Search Command Palette')}
      onClick={() => setCommandOpen(false)}
    >
      <div
        className="animate-fade-in w-full max-w-2xl overflow-hidden rounded-3xl border border-bd-border bg-bd-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-bd-border px-4 py-3.5">
          <Fi name="search" className="text-lg text-bd-green" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setSelectedIndex((i) => Math.min(filtered.length - 1, i + 1));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setSelectedIndex((i) => Math.max(0, i - 1));
              } else if (e.key === 'Enter' && filtered[selectedIndex]) {
                filtered[selectedIndex].action();
              }
            }}
            placeholder={pick(
              lang,
              'বাংলা বা Banglish লিখুন: যেমন bhumi, tika, passport, nbr, 16122...',
              'Search Bangla or Banglish: bhumi, tika, passport, nbr, 16122...'
            )}
            className="w-full bg-transparent text-base outline-none placeholder:text-bd-muted"
          />
          <button
            type="button"
            onClick={() => {
              setCommandOpen(false);
              setVoiceOpen(true);
            }}
            aria-label={pick(lang, 'ভয়েস অনুসন্ধান', 'Voice Search')}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-bd-green-soft text-bd-green transition hover:bg-bd-green hover:text-white"
          >
            <Fi name="microphone" />
          </button>
          <button
            type="button"
            onClick={() => setCommandOpen(false)}
            aria-label={pick(lang, 'বন্ধ করুন', 'Close')}
            className="flex h-9 w-9 items-center justify-center rounded-xl hover:bg-bd-surface"
          >
            <Fi name="cross-small" className="text-xl" />
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5 border-b border-bd-border bg-bd-surface px-4 py-2 text-xs">
          {['bhumi', 'passport', 'tika', 'nbr', '16122', 'khobor'].map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setQuery(tag)}
              className="rounded-full border border-bd-border bg-bd-card px-2.5 py-1 font-semibold transition hover:border-bd-green hover:text-bd-green"
            >
              {tag}
            </button>
          ))}
        </div>

        <ul className="max-h-96 overflow-y-auto p-2" role="listbox">
          {filtered.length === 0 ? (
            <li className="px-4 py-10 text-center text-sm text-bd-muted">
              {pick(lang, 'কোনো ফলাফল পাওয়া যায়নি। অন্য কীওয়ার্ড দিয়ে চেষ্টা করুন।', 'No results found. Try another keyword.')}
            </li>
          ) : (
            filtered.map((item, idx) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={item.action}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition ${
                    idx === selectedIndex ? 'bg-bd-green-soft' : 'hover:bg-bd-surface'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-bd-card border border-bd-border text-sm">
                      {groupIcon(item.group)}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold">{item.title}</p>
                      <p className="truncate text-xs text-bd-muted">{item.subtitle}</p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-bd-border bg-bd-card px-2.5 py-0.5 text-[11px] font-semibold text-bd-muted">
                    {groupLabel(item.group)}
                  </span>
                </button>
              </li>
            ))
          )}
        </ul>

        <div className="flex items-center justify-between border-t border-bd-border bg-bd-surface px-4 py-2 text-[11px] text-bd-muted">
          <span>↑↓ {pick(lang, 'নির্বাচন', 'Navigate')} · Enter {pick(lang, 'খুলুন', 'Open')} · Esc {pick(lang, 'বন্ধ', 'Close')}</span>
          <span>{pick(lang, 'বাংলা ও Banglish ফাজি সার্চ সক্রিয়', 'Bangla & Banglish search active')}</span>
        </div>
      </div>
    </div>
  );
};
