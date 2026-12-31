import React, { useMemo, useState } from 'react';
import { usePortal } from '../context/PortalContext';
import { MOBILE_SERVICE_MODULES, SERVICES } from '../data/services';
import { CANONICAL_OFFICES } from '../data/offices';
import { AudienceTag, OfficeGroup, ServiceItem } from '../types/portal';
import { formatNum, pick } from '../utils/format';
import { Fi, getServiceIconName } from './Flaticon';
import { DirectorateExplorer } from './DirectorateExplorer';
import { TOTAL_SUB_DIRECTORATES } from '../data/directoratesHierarchy';

type TabKey = 'popular' | 'new' | 'mobile' | 'office' | 'directorates' | 'all';

const AUDIENCES: AudienceTag[] = ['নাগরিক', 'ব্যবসায়ী', 'শিক্ষার্থী', 'কৃষক', 'প্রবাসী', 'সরকারি কর্মচারী'];

export const ServicesHub: React.FC = () => {
  const {
    lang,
    activeServiceId,
    setActiveServiceId,
    openServicePage,
    pinnedServiceIds,
    togglePinService,
    scrollToSection,
    setVoiceOpen,
    speakText,
    showToast,
  } = usePortal();

  const [activeTab, setActiveTab] = useState<TabKey>('popular');
  const [expanded, setExpanded] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [officeGroup, setOfficeGroup] = useState<'all' | OfficeGroup>('all');
  const [officeQuery, setOfficeQuery] = useState('');
  const [azQuery, setAzQuery] = useState('');
  const [selectedAudience, setSelectedAudience] = useState<'all' | AudienceTag>('all');
  const [userRating, setUserRating] = useState<Record<string, number>>({});

  const popularList = useMemo(
    () => SERVICES.filter((s) => s.popularityRank).sort((a, b) => (a.popularityRank ?? 99) - (b.popularityRank ?? 99)),
    []
  );
  const newList = useMemo(() => SERVICES.filter((s) => s.isNew), []);
  const mobileServices = useMemo(() => SERVICES.filter((s) => s.isMobile), []);

  const filteredOffices = useMemo(() => {
    const q = officeQuery.trim().toLowerCase();
    return CANONICAL_OFFICES.filter((o) => {
      if (officeGroup !== 'all' && o.group !== officeGroup) return false;
      if (!q) return true;
      return `${o.nameBn} ${o.nameEn} ${o.code} ${o.hotline ?? ''}`.toLowerCase().includes(q);
    });
  }, [officeGroup, officeQuery]);

  const azCatalog = useMemo(() => {
    const q = azQuery.trim().toLowerCase();
    return [...SERVICES]
      .filter((s) => {
        if (selectedAudience !== 'all' && !s.audiences.includes(selectedAudience)) return false;
        if (!q) return true;
        return `${s.titleBn} ${s.titleEn} ${s.categoryBn} ${s.categoryEn} ${s.keywords.join(' ')}`.toLowerCase().includes(q);
      })
      .sort((a, b) => a.titleBn.localeCompare(b.titleBn, 'bn'));
  }, [azQuery, selectedAudience]);

  const activeService: ServiceItem | undefined = SERVICES.find((s) => s.id === activeServiceId);
  const visiblePopular = expanded ? popularList : popularList.slice(0, 12);

  const officeGroupLabel = (g: 'all' | OfficeGroup) => {
    if (g === 'all') return `${pick(lang, 'সকল', 'All')} (${formatNum(CANONICAL_OFFICES.length, lang)})`;
    if (g === 'ministry') return `${pick(lang, 'মন্ত্রণালয়', 'Ministries')} (${formatNum(30, lang)})`;
    if (g === 'division') return `${pick(lang, 'বিভাগ', 'Divisions')} (${formatNum(5, lang)})`;
    if (g === 'directorate') return `${pick(lang, 'অধিদপ্তর/ব্যুরো', 'Directorates')} (${formatNum(11, lang)})`;
    if (g === 'authority') return `${pick(lang, 'কর্তৃপক্ষ/বোর্ড', 'Authorities')} (${formatNum(14, lang)})`;
    return `${pick(lang, 'ইউটিলিটি/নিরাপত্তা', 'Utilities & Safety')} (${formatNum(7, lang)})`;
  };

  return (
    <section id="services" className="mx-auto max-w-portal px-4 py-8">
      <div className="portal-card p-5 sm:p-7">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold">
              <span className="icon-badge h-9 w-9 bg-bd-green-soft text-bd-green text-base">
                <Fi name="apps" />
              </span>
              {pick(lang, 'সরকারি সেবাসমূহ', 'Government Services')}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-bd-muted">
              {pick(
                lang,
                'ডিটারমিনিস্টিক র‍্যাংকিং ও ডুপ্লিকেটমুক্ত ৬৭টি ক্যানোনিক্যাল দপ্তর — প্রতিটি কার্ডে ক্লিক করে কুইক-ভিউ দেখুন।',
                'Deterministic sorting & 67 deduplicated canonical offices — click any card for an in-place quick-view.'
              )}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {activeTab === 'popular' && (
              <div className="flex rounded-xl border border-bd-border bg-bd-surface p-0.5">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid view"
                  className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs transition ${
                    viewMode === 'grid' ? 'bg-bd-green text-white shadow-sm' : 'text-bd-muted hover:text-bd-green'
                  }`}
                >
                  <Fi name="grid" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-label="List view"
                  className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs transition ${
                    viewMode === 'list' ? 'bg-bd-green text-white shadow-sm' : 'text-bd-muted hover:text-bd-green'
                  }`}
                >
                  <Fi name="list" />
                </button>
              </div>
            )}
            <span className="inline-flex items-center gap-1 rounded-full bg-bd-green-soft px-3 py-1 text-xs font-bold text-bd-green">
              <Fi name="badge-check" solid className="text-xs" />
              {pick(lang, 'অডিট সংশোধিত', 'Audit Fixed')}
            </span>
          </div>
        </div>

        {/* 5 Tabs */}
        <div className="mt-5 flex flex-wrap gap-2 border-b border-bd-border pb-3" role="tablist">
          {[
            { key: 'popular', icon: 'star', bn: 'জনপ্রিয় সেবা (২৪)', en: 'Popular (24)' },
            { key: 'new', icon: 'sparkles', bn: 'নতুন সেবা (১২)', en: 'New (12)' },
            { key: 'mobile', icon: 'smartphone', bn: 'মোবাইল সেবা', en: 'Mobile Services' },
            { key: 'office', icon: 'building', bn: 'দপ্তর সেবা (৬৭)', en: 'Office Services (67)' },
            { key: 'directorates', icon: 'layers', bn: `অধিদপ্তর ও অধীনস্থ (${formatNum(TOTAL_SUB_DIRECTORATES, lang)})`, en: `Directorates Tree (${TOTAL_SUB_DIRECTORATES})` },
            { key: 'all', icon: 'search-alt', bn: 'সকল ই-সেবা (A–Z)', en: 'All e-Services (A–Z)' },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.key}
              onClick={() => setActiveTab(tab.key as TabKey)}
              className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition ${
                activeTab === tab.key
                  ? 'bg-bd-green text-white shadow-md'
                  : 'border border-bd-border bg-bd-surface text-bd-text hover:border-bd-green hover:bg-bd-green-soft/60'
              }`}
            >
              <Fi name={tab.icon} className="text-xs" />
              <span>{pick(lang, tab.bn, tab.en)}</span>
            </button>
          ))}
        </div>

        {/* Tab 1: Popular (24 ranked) */}
        {activeTab === 'popular' && (
          <div className="mt-5 animate-fade-in">
            <div className={viewMode === 'grid' ? 'grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' : 'space-y-2'}>
              {visiblePopular.map((s) => {
                const isPinned = pinnedServiceIds.includes(s.id);
                const iconName = getServiceIconName(s.categoryBn, s.titleEn);
                if (viewMode === 'list') {
                  return (
                    <div
                      key={s.id}
                      className="interactive-tile flex items-center justify-between gap-3 px-4 py-3"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveServiceId(s.id)}
                        className="flex flex-1 items-center gap-3 text-left min-w-0"
                      >
                        <span className="icon-badge h-9 w-9 shrink-0 bg-bd-green-soft text-bd-green text-sm">
                          <Fi name={iconName} />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold">{pick(lang, s.titleBn, s.titleEn)}</p>
                          <p className="truncate text-[11px] text-bd-muted">{pick(lang, s.office.bn, s.office.en)} · {pick(lang, s.sla.bn, s.sla.en)}</p>
                        </div>
                      </button>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-600">
                          <Fi name="star" solid className="text-[11px]" />
                          {formatNum(s.rating, lang)}
                        </span>
                        <button
                          type="button"
                          onClick={() => openServicePage(s.id)}
                          className="inline-flex h-8 items-center gap-1 rounded-lg border border-bd-green bg-bd-green-soft px-2.5 text-[11px] font-bold text-bd-green transition hover:bg-bd-green hover:text-white"
                        >
                          <Fi name="expand" className="text-[10px]" />
                          {pick(lang, 'পাতা', 'Page')}
                        </button>
                        <button
                          type="button"
                          onClick={() => togglePinService(s.id)}
                          aria-label={isPinned ? 'Unpin' : 'Pin'}
                          className={`flex h-8 w-8 items-center justify-center rounded-lg border transition ${
                            isPinned ? 'border-bd-green bg-bd-green text-white' : 'border-bd-border bg-bd-card text-bd-muted hover:text-bd-green'
                          }`}
                        >
                          <Fi name="thumbtack" className="text-xs" />
                        </button>
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={s.id}
                    className="group interactive-tile relative flex flex-col justify-between p-4"
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        togglePinService(s.id);
                      }}
                      title={isPinned ? pick(lang, 'পিন সরান', 'Unpin') : pick(lang, 'হোমপেজে পিন করুন', 'Pin to Home')}
                      className={`absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-lg border transition ${
                        isPinned
                          ? 'border-bd-green bg-bd-green text-white opacity-100'
                          : 'border-bd-border bg-bd-card text-bd-muted opacity-0 group-hover:opacity-100 hover:border-bd-green hover:text-bd-green'
                      }`}
                    >
                      <Fi name="thumbtack" className="text-[11px]" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveServiceId(s.id)}
                      className="text-left focus:outline-none"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="icon-badge h-10 w-10 shrink-0 bg-bd-green-soft text-bd-green text-lg transition-transform duration-200 group-hover:scale-110 group-hover:bg-bd-green group-hover:text-white">
                          <Fi name={iconName} />
                        </span>
                        <div className="min-w-0 pr-6">
                          <span className="rounded bg-bd-card px-1.5 py-0.5 text-[10px] font-bold text-bd-green border border-bd-border">
                            #{formatNum(s.popularityRank ?? 1, lang)}
                          </span>
                          <span className="ml-1.5 text-[11px] font-medium text-bd-muted">{s.usageStat}</span>
                        </div>
                      </div>
                      <h3 className="mt-3 text-sm font-bold group-hover:text-bd-green">
                        {pick(lang, s.titleBn, s.titleEn)}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs text-bd-muted">
                        {pick(lang, s.description.bn, s.description.en)}
                      </p>
                      <div className="mt-3 flex items-center justify-between text-[11px] text-bd-muted">
                        <span className="inline-flex items-center gap-1">
                          <Fi name="clock" className="text-[10px]" />
                          {pick(lang, s.sla.bn, s.sla.en)}
                        </span>
                        <span className="inline-flex items-center gap-1 font-bold text-amber-600">
                          <Fi name="star" solid className="text-[10px] text-amber-400" />
                          {formatNum(s.rating, lang)}
                        </span>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openServicePage(s.id);
                      }}
                      className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-bd-border bg-bd-card py-1.5 text-[11px] font-bold text-bd-green transition hover:border-bd-green hover:bg-bd-green hover:text-white"
                    >
                      <Fi name="expand" className="text-[10px]" />
                      {pick(lang, 'পূর্ণাঙ্গ পাতা খুলুন', 'Open Inner Page')}
                    </button>
                  </div>
                );
              })}
            </div>
            <div className="mt-5 text-center">
              <button
                type="button"
                onClick={() => setExpanded((e) => !e)}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border-2 border-bd-green px-6 py-2 text-sm font-bold text-bd-green transition hover:bg-bd-green hover:text-white"
              >
                {expanded ? (
                  <>
                    <span>{pick(lang, 'কম দেখুন', 'Show Less')}</span>
                    <Fi name="angle-up" className="text-xs" />
                  </>
                ) : (
                  <>
                    <span>{pick(lang, 'আরো দেখুন (সকল ২৪টি)', 'Show More (All 24)')}</span>
                    <Fi name="angle-down" className="text-xs" />
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Tab 2: New (12 categories) */}
        {activeTab === 'new' && (
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 animate-fade-in">
            {newList.map((s) => (
              <div
                key={s.id}
                className="group interactive-tile flex flex-col justify-between p-4 text-left"
              >
                <button type="button" onClick={() => setActiveServiceId(s.id)} className="text-left">
                  <div className="flex items-center justify-between">
                    <span className="icon-badge h-9 w-9 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300 text-base">
                      <Fi name={getServiceIconName(s.categoryBn, s.titleEn)} />
                    </span>
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                      {pick(lang, 'নতুন', 'NEW')}
                    </span>
                  </div>
                  <h3 className="mt-3 text-sm font-bold group-hover:text-bd-green">{pick(lang, s.titleBn, s.titleEn)}</h3>
                  <p className="mt-1 line-clamp-2 text-xs text-bd-muted">{pick(lang, s.office.bn, s.office.en)}</p>
                  <p className="mt-2.5 text-[11px] font-bold text-bd-green">{pick(lang, s.fee.bn, s.fee.en)}</p>
                </button>
                <button
                  type="button"
                  onClick={() => openServicePage(s.id)}
                  className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-bd-border bg-bd-card py-1.5 text-[11px] font-bold text-bd-green transition hover:border-bd-green hover:bg-bd-green hover:text-white"
                >
                  <Fi name="expand" className="text-[10px]" />
                  {pick(lang, 'পূর্ণাঙ্গ পাতা খুলুন', 'Open Inner Page')}
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Mobile Services */}
        {activeTab === 'mobile' && (
          <div className="mt-5 space-y-5 animate-fade-in">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {MOBILE_SERVICE_MODULES.map((mod, idx) => (
                <div key={mod.id} className="interactive-tile p-5">
                  <div
                    role="img"
                    aria-label={mod.altText}
                    title={mod.altText}
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-bd-green-soft text-bd-green text-2xl"
                  >
                    <Fi name={idx === 0 ? 'smartphone' : idx === 1 ? 'phone-call' : 'headset'} />
                  </div>
                  <h3 className="mt-3 text-sm font-bold">{pick(lang, mod.titleBn, mod.titleEn)}</h3>
                  <p className="mt-1.5 text-xs text-bd-muted">{pick(lang, mod.descBn, mod.descEn)}</p>
                  <button
                    type="button"
                    onClick={() => {
                      if (idx === 1) scrollToSection('emergency');
                      else if (idx === 2) setVoiceOpen(true);
                      else showToast(pick(lang, 'সরকারি মোবাইল অ্যাপস ডিরেক্টরি প্রস্তুত', 'Official mobile apps directory ready'));
                    }}
                    className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-bd-green hover:underline"
                  >
                    {pick(lang, mod.actionBn, mod.actionEn)}
                    <Fi name="arrow-small-right" />
                  </button>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {mobileServices.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveServiceId(s.id)}
                  className="interactive-tile flex items-center justify-between p-4 text-left"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="icon-badge h-10 w-10 shrink-0 bg-bd-green-soft text-bd-green text-base">
                      <Fi name={getServiceIconName(s.categoryBn, s.titleEn)} />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold">{pick(lang, s.titleBn, s.titleEn)}</p>
                      <p className="truncate text-xs text-bd-muted">{pick(lang, s.description.bn, s.description.en)}</p>
                    </div>
                  </div>
                  <Fi name="sparkles" className="text-lg shrink-0 text-bd-green" />
                </button>
              ))}
            </div>

            <div className="rounded-2xl border border-dashed border-bd-green bg-bd-green-soft p-4 text-xs flex items-start gap-3">
              <Fi name="phone-flip" className="text-lg text-bd-green shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-bd-green">
                  {pick(lang, 'ফিচার ফোন / অফলাইন ব্যবহারকারীদের জন্য USSD, SMS ও ৩৩৩ গাইড', 'USSD, SMS & 333 Guide for Feature-Phone Users')}
                </p>
                <p className="mt-1 text-bd-text">
                  {pick(
                    lang,
                    'ইন্টারনেট ছাড়াই ৩৩৩ নম্বরে কল করে তথ্য জানুন। পরীক্ষার ফলাফল পেতে SSC <বোর্ড> <রোল> <বছর> লিখে ১৬২২২ নম্বরে SMS করুন। জরুরি সহায়তায় ৯৯৯ (টোল ফ্রি)।',
                    'Call 333 without internet for info. For exam results, SMS SSC <Board> <Roll> <Year> to 16222. Emergencies: 999 (toll free).'
                  )}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Office Services (67 Canonical Unique Entries) */}
        {activeTab === 'office' && (
          <div className="mt-5 space-y-4 animate-fade-in">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-bd-green/30 bg-bd-green-soft/60 px-4 py-3 text-xs">
              <p className="font-semibold text-bd-text">
                {pick(
                  lang,
                  'প্রতিটি মন্ত্রণালয়ের ভেতরের সব অধীনস্থ অধিদপ্তর, বোর্ড ও সংস্থা একসাথে দেখতে চান?',
                  'Want to browse every ministry with all its subordinate directorates & boards?'
                )}
              </p>
              <button
                type="button"
                onClick={() => setActiveTab('directorates')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-bd-green px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-bd-green-hover"
              >
                <Fi name="layers" className="text-[11px]" />
                {pick(lang, `অধিদপ্তর ট্রি দেখুন (${formatNum(TOTAL_SUB_DIRECTORATES, lang)}টি)`, `Open Directorates Tree (${TOTAL_SUB_DIRECTORATES})`)}
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {(['all', 'ministry', 'division', 'directorate', 'authority', 'utility'] as const).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setOfficeGroup(g)}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                      officeGroup === g ? 'bg-bd-green text-white shadow-sm' : 'border border-bd-border bg-bd-surface hover:border-bd-green'
                    }`}
                  >
                    {officeGroupLabel(g)}
                  </button>
                ))}
              </div>
              <div className="relative w-full sm:w-64">
                <Fi name="search" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs text-bd-muted" />
                <input
                  type="text"
                  value={officeQuery}
                  onChange={(e) => setOfficeQuery(e.target.value)}
                  placeholder={pick(lang, 'দপ্তর খুঁজুন...', 'Filter offices...')}
                  className="w-full rounded-xl border border-bd-border bg-bd-surface py-2 pl-9 pr-3 text-xs outline-none focus:border-bd-green"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredOffices.map((o) => (
                <div key={o.id} className="interactive-tile flex flex-col justify-between p-3.5">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-xs font-bold">
                        <Fi name="building" className="text-sm shrink-0 text-bd-green" />
                        {pick(lang, o.nameBn, o.nameEn)}
                      </span>
                      <span className="shrink-0 rounded bg-bd-card px-1.5 py-0.5 text-[10px] font-mono font-semibold text-bd-muted border border-bd-border">
                        {o.code}
                      </span>
                    </div>
                    {o.note && (
                      <p className="mt-1.5 rounded bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-800 dark:bg-amber-900/30 dark:text-amber-200">
                        {pick(lang, o.note.bn, o.note.en)}
                      </p>
                    )}
                    {o.subDivisions && (
                      <p className="mt-1 text-[10px] text-bd-muted">{o.subDivisions.join(' · ')}</p>
                    )}
                  </div>
                  <div className="mt-2.5 flex items-center justify-between text-[11px] text-bd-muted">
                    <span className="inline-flex items-center gap-1">
                      <Fi name={o.hotline ? 'phone-call' : 'clock'} className="text-[10px]" />
                      {o.hotline ? formatNum(o.hotline, lang) : `SLA ${formatNum(o.avgDays, lang)}d`}
                    </span>
                    <a
                      href={o.portalUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-bd-green hover:underline"
                    >
                      {pick(lang, 'পোর্টাল', 'Portal')}
                      <Fi name="arrow-up-right-from-square" className="text-[10px]" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: Hierarchical Directorates & Subordinate Agencies */}
        {activeTab === 'directorates' && (
          <div className="mt-5">
            <DirectorateExplorer lang={lang} />
          </div>
        )}

        {/* Tab 6: Distinct A–Z All e-Services Catalog */}
        {activeTab === 'all' && (
          <div className="mt-5 space-y-4 animate-fade-in">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedAudience('all')}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                    selectedAudience === 'all' ? 'bg-bd-green text-white' : 'border border-bd-border bg-bd-surface hover:border-bd-green'
                  }`}
                >
                  {pick(lang, 'সকল নাগরিক', 'All Audiences')}
                </button>
                {AUDIENCES.map((aud) => (
                  <button
                    key={aud}
                    type="button"
                    onClick={() => setSelectedAudience(aud)}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                      selectedAudience === aud ? 'bg-bd-green text-white' : 'border border-bd-border bg-bd-surface hover:border-bd-green'
                    }`}
                  >
                    {aud}
                  </button>
                ))}
              </div>
              <div className="relative w-full sm:w-64">
                <Fi name="search" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs text-bd-muted" />
                <input
                  type="text"
                  value={azQuery}
                  onChange={(e) => setAzQuery(e.target.value)}
                  placeholder={pick(lang, 'A–Z সেবা খুঁজুন...', 'Search A–Z catalog...')}
                  className="w-full rounded-xl border border-bd-border bg-bd-surface py-2 pl-9 pr-3 text-xs outline-none focus:border-bd-green"
                />
              </div>
            </div>

            <div className="divide-y divide-bd-border overflow-hidden rounded-2xl border border-bd-border bg-bd-surface">
              {azCatalog.map((s) => (
                <div
                  key={s.id}
                  className="flex w-full flex-wrap items-center justify-between gap-2 px-4 py-3 text-left transition hover:bg-bd-green-soft/60"
                >
                  <button
                    type="button"
                    onClick={() => setActiveServiceId(s.id)}
                    className="flex items-center gap-3 text-left min-w-0 flex-1"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-bd-card text-sm font-bold text-bd-green border border-bd-border">
                      {s.letterBn}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold">{pick(lang, s.titleBn, s.titleEn)}</p>
                      <p className="truncate text-[11px] text-bd-muted">{pick(lang, s.categoryBn, s.categoryEn)} · {pick(lang, s.office.bn, s.office.en)}</p>
                    </div>
                  </button>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {s.audiences.map((a) => (
                      <span key={a} className="hidden sm:inline rounded-full bg-bd-card px-2.5 py-0.5 text-[10px] font-semibold border border-bd-border">
                        {a}
                      </span>
                    ))}
                    <button
                      type="button"
                      onClick={() => openServicePage(s.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-bd-green bg-bd-green-soft px-2.5 py-1 text-[11px] font-bold text-bd-green transition hover:bg-bd-green hover:text-white"
                    >
                      <Fi name="expand" className="text-[10px]" />
                      {pick(lang, 'পাতা', 'Page')}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* In-Place Quick-View Side Drawer */}
      {activeService && (
        <div
          className="fixed inset-0 z-[95] flex justify-end bg-black/45 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveServiceId(null)}
        >
          <div
            className="animate-fade-in h-full w-full max-w-md overflow-y-auto border-l border-bd-border bg-bd-card p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-bd-border pb-4">
              <div className="flex items-start gap-3">
                <span className="icon-badge h-12 w-12 shrink-0 bg-bd-green-soft text-bd-green text-2xl">
                  <Fi name={getServiceIconName(activeService.categoryBn, activeService.titleEn)} />
                </span>
                <div>
                  <span className="rounded-full bg-bd-green-soft px-2.5 py-0.5 text-[11px] font-bold text-bd-green">
                    {pick(lang, activeService.categoryBn, activeService.categoryEn)}
                  </span>
                  <h3 className="mt-1.5 text-lg font-bold">
                    {pick(lang, activeService.titleBn, activeService.titleEn)}
                  </h3>
                  <p className="text-xs text-bd-muted">
                    {pick(lang, activeService.office.bn, activeService.office.en)}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveServiceId(null)}
                aria-label="Close"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-bd-border hover:bg-bd-surface"
              >
                <Fi name="cross-small" className="text-lg" />
              </button>
            </div>

            <p className="mt-4 text-sm text-bd-text">
              {pick(lang, activeService.description.bn, activeService.description.en)}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-xl border border-bd-border bg-bd-surface p-3">
                <p className="flex items-center gap-1 text-bd-muted">
                  <Fi name="coins" className="text-[11px]" />
                  {pick(lang, 'আনুমানিক ফি', 'Estimated Fee')}
                </p>
                <p className="mt-1 font-bold text-bd-green">{pick(lang, activeService.fee.bn, activeService.fee.en)}</p>
              </div>
              <div className="rounded-xl border border-bd-border bg-bd-surface p-3">
                <p className="flex items-center gap-1 text-bd-muted">
                  <Fi name="clock" className="text-[11px]" />
                  {pick(lang, 'সময়সীমা (SLA)', 'Processing SLA')}
                </p>
                <p className="mt-1 font-bold">{pick(lang, activeService.sla.bn, activeService.sla.en)}</p>
              </div>
            </div>

            <div className="mt-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-bd-muted">
                {pick(lang, 'ধাপে ধাপে প্রক্রিয়া', 'Step-by-Step Process')}
              </h4>
              <ol className="mt-2 space-y-2 text-sm">
                {activeService.steps.map((st, idx) => (
                  <li key={idx} className="flex gap-2.5 rounded-xl bg-bd-surface p-2.5 border border-bd-border">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-bd-green text-[11px] font-bold text-white">
                      {formatNum(idx + 1, lang)}
                    </span>
                    <span className="text-xs">{pick(lang, st.bn, st.en)}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-bd-muted">
                {pick(lang, 'প্রয়োজনীয় কাগজপত্র', 'Required Documents')}
              </h4>
              <ul className="mt-2 space-y-1.5 text-xs">
                {activeService.requiredDocs.map((d, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Fi name="check-circle" className="mt-0.5 text-bd-green shrink-0" />
                    <span>{pick(lang, d.bn, d.en)}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Rating */}
            <div className="mt-5 rounded-xl border border-bd-border bg-bd-surface p-3.5">
              <p className="text-xs font-bold">{pick(lang, 'এই সেবাটি আপনার কেমন লেগেছে?', 'Rate this service')}</p>
              <div className="mt-2 flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => {
                  const filled = star <= (userRating[activeService.id] ?? 0);
                  return (
                    <button
                      key={star}
                      type="button"
                      onClick={() => {
                        setUserRating((prev) => ({ ...prev, [activeService.id]: star }));
                        showToast(pick(lang, `ধন্যবাদ! আপনি ${formatNum(star, lang)} স্টার দিয়েছেন।`, `Thanks! You rated ${star} stars.`));
                      }}
                      aria-label={`Rate ${star} stars`}
                      className="text-xl transition-transform hover:scale-125"
                    >
                      <Fi name="star" solid={filled} className={filled ? 'text-amber-400' : 'text-bd-muted/60'} />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-5">
              <button
                type="button"
                onClick={() => openServicePage(activeService.id)}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00523C] to-[#006A4E] text-xs font-bold text-white shadow-md transition hover:opacity-95"
              >
                <Fi name="expand" className="text-xs" />
                <span>{pick(lang, 'পূর্ণাঙ্গ সেবা পাতা দেখুন (Inner Page)', 'Open Full Service Page')}</span>
              </button>
            </div>

            <div className="mt-2.5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => togglePinService(activeService.id)}
                className={`flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border text-xs font-bold transition ${
                  pinnedServiceIds.includes(activeService.id)
                    ? 'border-bd-green bg-bd-green-soft text-bd-green'
                    : 'border-bd-border bg-bd-surface hover:border-bd-green'
                }`}
              >
                <Fi name="thumbtack" solid={pinnedServiceIds.includes(activeService.id)} />
                {pinnedServiceIds.includes(activeService.id) ? pick(lang, 'পিন করা আছে', 'Pinned') : pick(lang, 'পিন করুন', 'Pin Shortcut')}
              </button>
              <button
                type="button"
                onClick={() => speakText(`${pick(lang, activeService.titleBn, activeService.titleEn)}. ${pick(lang, activeService.description.bn, activeService.description.en)}`)}
                className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-bd-border bg-bd-surface text-xs font-bold transition hover:border-bd-green"
              >
                <Fi name="volume" className="text-bd-green" />
                {pick(lang, 'শুনে নিন (TTS)', 'Read Aloud')}
              </button>
            </div>

            <div className="mt-2.5 flex gap-2.5">
              <a
                href={activeService.url}
                target="_blank"
                rel="noreferrer"
                className="flex flex-1 min-h-[44px] items-center justify-center gap-2 rounded-xl bg-bd-green text-xs font-bold text-white shadow transition hover:bg-bd-green-hover"
              >
                <span>{pick(lang, 'অফিসিয়াল পোর্টালে যান', 'Open Official Portal')}</span>
                <Fi name="arrow-up-right-from-square" className="text-[11px]" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setActiveServiceId(null);
                  scrollToSection('emergency');
                }}
                className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-bd-red px-3.5 text-xs font-bold text-bd-red transition hover:bg-bd-red-soft"
              >
                <Fi name="comment-alt" />
                {pick(lang, 'অভিযোগ', 'Report')}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
