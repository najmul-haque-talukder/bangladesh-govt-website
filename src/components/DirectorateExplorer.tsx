import React, { useMemo, useState } from 'react';
import {
  DIRECTORATES_HIERARCHY,
  SubOfficeType,
  TOTAL_SUB_DIRECTORATES,
} from '../data/directoratesHierarchy';
import { formatNum, pick } from '../utils/format';
import { Fi } from './Flaticon';

interface DirectorateExplorerProps {
  lang: 'bn' | 'en';
}

const TYPE_FILTERS: ('all' | SubOfficeType)[] = [
  'all',
  'অধিদপ্তর',
  'কর্তৃপক্ষ',
  'বোর্ড',
  'ব্যুরো',
  'সংস্থা',
  'কর্পোরেশন',
  'ইনস্টিটিউট',
  'কমিশন',
  'ফাউন্ডেশন',
  'ব্যাংক',
];

const TYPE_BADGE_STYLE: Record<SubOfficeType, string> = {
  অধিদপ্তর: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300',
  কর্তৃপক্ষ: 'bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300',
  বোর্ড: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300',
  ব্যুরো: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
  সংস্থা: 'bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-300',
  কর্পোরেশন: 'bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300',
  ইনস্টিটিউট: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900/40 dark:text-cyan-300',
  কমিশন: 'bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-300',
  ফাউন্ডেশন: 'bg-lime-100 text-lime-800 dark:bg-lime-900/40 dark:text-lime-300',
  ব্যাংক: 'bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-300',
  বিভাগ: 'bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-200',
  অন্যান্য: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
};

export const DirectorateExplorer: React.FC<DirectorateExplorerProps> = ({ lang }) => {
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | SubOfficeType>('all');
  const [expandedIds, setExpandedIds] = useState<string[]>(['h-home', 'h-edu', 'h-health']);

  const filteredTree = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DIRECTORATES_HIERARCHY.map((min) => {
      const parentMatch =
        !q ||
        `${min.nameBn} ${min.nameEn} ${min.code} ${(min.subDivisions ?? []).join(' ')}`
          .toLowerCase()
          .includes(q);

      const children = min.children.filter((c) => {
        if (typeFilter !== 'all' && c.typeBn !== typeFilter) return false;
        if (!q || parentMatch) return true;
        return `${c.nameBn} ${c.nameEn} ${c.code} ${c.typeBn} ${c.hotline ?? ''}`
          .toLowerCase()
          .includes(q);
      });

      if (children.length === 0) return null;
      return { ...min, children };
    }).filter((x): x is NonNullable<typeof x> => x !== null);
  }, [query, typeFilter]);

  const matchingSubCount = useMemo(
    () => filteredTree.reduce((sum, m) => sum + m.children.length, 0),
    [filteredTree]
  );

  const toggleOne = (id: string) => {
    setExpandedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const expandAll = () => setExpandedIds(DIRECTORATES_HIERARCHY.map((m) => m.id));
  const collapseAll = () => setExpandedIds([]);

  const isExpanded = (id: string) =>
    query.trim().length > 0 || typeFilter !== 'all' || expandedIds.includes(id);

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Header Stats Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-bd-green/25 bg-bd-green-soft/60 p-4">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-bd-green text-white text-lg">
            <Fi name="layers" />
          </span>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-bd-green">
              {pick(lang, 'সকল মন্ত্রণালয়, অধিদপ্তর ও অধীনস্থ সংস্থাসমূহ', 'All Ministries, Directorates & Subordinate Agencies')}
            </h3>
            <p className="text-[11px] text-bd-muted">
              {pick(
                lang,
                `${formatNum(DIRECTORATES_HIERARCHY.length, lang)}টি মন্ত্রণালয় গ্রুপ · মোট ${formatNum(TOTAL_SUB_DIRECTORATES, lang)}টি অধীনস্থ অধিদপ্তর/বোর্ড/সংস্থা (প্রদর্শিত: ${formatNum(matchingSubCount, lang)}টি)`,
                `${DIRECTORATES_HIERARCHY.length} Ministry groups · ${TOTAL_SUB_DIRECTORATES} subordinate offices (showing ${matchingSubCount})`
              )}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={expandAll}
            className="inline-flex items-center gap-1 rounded-xl border border-bd-green bg-bd-card px-3 py-1.5 text-xs font-bold text-bd-green transition hover:bg-bd-green hover:text-white"
          >
            <Fi name="angle-down" className="text-[10px]" />
            {pick(lang, 'সব খুলুন', 'Expand All')}
          </button>
          <button
            type="button"
            onClick={collapseAll}
            className="inline-flex items-center gap-1 rounded-xl border border-bd-border bg-bd-card px-3 py-1.5 text-xs font-bold text-bd-muted transition hover:border-bd-green hover:text-bd-green"
          >
            <Fi name="angle-up" className="text-[10px]" />
            {pick(lang, 'সব বন্ধ করুন', 'Collapse All')}
          </button>
        </div>
      </div>

      {/* Search & Type Filter */}
      <div className="space-y-2.5">
        <div className="relative">
          <Fi name="search" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-bd-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={pick(
              lang,
              'মন্ত্রণালয় বা অধীনস্থ অধিদপ্তর খুঁজুন... (যেমন: পুলিশ, পাসপোর্ট, মাউশি, BRTA, BSTI, DGHS, NBR)',
              'Search ministry or sub-directorate... (e.g., Police, Passport, DSHE, BRTA, BSTI, NBR)'
            )}
            className="w-full rounded-xl border border-bd-border bg-bd-surface py-2.5 pl-10 pr-4 text-xs sm:text-sm outline-none transition focus:border-bd-green focus:ring-2 focus:ring-bd-green/15"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {TYPE_FILTERS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTypeFilter(t)}
              className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                typeFilter === t
                  ? 'bg-bd-green text-white shadow-sm'
                  : 'border border-bd-border bg-bd-surface text-bd-text hover:border-bd-green hover:text-bd-green'
              }`}
            >
              {t === 'all' ? pick(lang, 'সব ধরন', 'All Types') : t}
            </button>
          ))}
        </div>
      </div>

      {/* Accordion Hierarchy */}
      <div className="space-y-2.5">
        {filteredTree.length === 0 ? (
          <div className="rounded-2xl border border-bd-border bg-bd-surface p-8 text-center text-xs text-bd-muted">
            {pick(lang, 'কোনো অধিদপ্তর পাওয়া যায়নি। অন্য কীওয়ার্ড দিয়ে চেষ্টা করুন।', 'No matching directorates found.')}
          </div>
        ) : (
          filteredTree.map((min) => {
            const open = isExpanded(min.id);
            return (
              <div
                key={min.id}
                className={`overflow-hidden rounded-2xl border transition ${
                  open ? 'border-bd-green/40 bg-bd-card shadow-sm' : 'border-bd-border bg-bd-surface hover:border-bd-green/35'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleOne(min.id)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition hover:bg-bd-green-soft/30"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="icon-badge h-10 w-10 shrink-0 bg-bd-green-soft text-bd-green text-base">
                      <Fi name={min.icon} />
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-bold text-bd-text">{pick(lang, min.nameBn, min.nameEn)}</p>
                        <span className="rounded bg-bd-card px-1.5 py-0.5 text-[10px] font-mono font-semibold text-bd-muted border border-bd-border">
                          {min.code}
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-bd-muted">
                        {min.subDivisions && min.subDivisions.length > 0
                          ? `${pick(lang, 'বিভাগ:', 'Divisions:')} ${min.subDivisions.join(' · ')} — `
                          : ''}
                        <strong className="text-bd-green">
                          {formatNum(min.children.length, lang)} {pick(lang, 'টি অধীনস্থ দপ্তর/সংস্থা', 'subordinate offices')}
                        </strong>
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <a
                      href={min.url}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-bd-border bg-bd-card px-2.5 py-1 text-[10px] font-bold text-bd-green hover:bg-bd-green hover:text-white"
                    >
                      {pick(lang, 'পোর্টাল', 'Portal')}
                      <Fi name="arrow-up-right-from-square" className="text-[9px]" />
                    </a>
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-bd-card border border-bd-border text-bd-green">
                      <Fi name={open ? 'angle-up' : 'angle-down'} className="text-xs" />
                    </span>
                  </div>
                </button>

                {open && (
                  <div className="border-t border-bd-border bg-bd-surface/50 p-3.5 sm:p-4">
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                      {min.children.map((sub) => (
                        <a
                          key={sub.id}
                          href={sub.url}
                          target="_blank"
                          rel="noreferrer"
                          className="group interactive-tile flex flex-col justify-between gap-2 p-3"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${TYPE_BADGE_STYLE[sub.typeBn]}`}>
                              {sub.typeBn}
                            </span>
                            <span className="text-[10px] font-mono text-bd-muted">{sub.code}</span>
                          </div>
                          <div>
                            <p className="text-xs font-bold leading-snug group-hover:text-bd-green">
                              {pick(lang, sub.nameBn, sub.nameEn)}
                            </p>
                            <p className="mt-0.5 truncate text-[10px] text-bd-muted">{sub.nameEn}</p>
                          </div>
                          <div className="flex items-center justify-between pt-1 text-[10px] font-semibold">
                            {sub.hotline ? (
                              <span className="inline-flex items-center gap-1 text-bd-red">
                                <Fi name="phone-call" className="text-[9px]" />
                                {sub.hotline}
                              </span>
                            ) : (
                              <span className="text-bd-muted">{sub.url.replace(/^https?:\/\//, '')}</span>
                            )}
                            <span className="inline-flex items-center gap-1 text-bd-green">
                              {pick(lang, 'ভিজিট', 'Visit')}
                              <Fi name="arrow-up-right-from-square" className="text-[9px]" />
                            </span>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
