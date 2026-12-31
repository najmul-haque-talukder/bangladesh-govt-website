import React, { useMemo, useState } from 'react';
import { usePortal } from '../context/PortalContext';
import { HOTLINES } from '../data/hotlines';
import { DISTRICTS } from '../data/districts';
import { HotlineCategory } from '../types/portal';
import { formatNum, pick } from '../utils/format';
import { Fi } from './Flaticon';

export const EmergencyAndGRS: React.FC = () => {
  const {
    lang,
    sosOpen,
    setSosOpen,
    selectedDistrictId,
    grievances,
    addGrievance,
    showToast,
  } = usePortal();

  const [hlCategory, setHlCategory] = useState<HotlineCategory>('all');
  const [hlQuery, setHlQuery] = useState('');

  // GRS form state
  const [grsCat, setGrsCat] = useState('ভূমি সেবা');
  const [grsOffice, setGrsOffice] = useState('');
  const [grsDesc, setGrsDesc] = useState('');
  const [anonymous, setAnonymous] = useState(false);
  const [includePin, setIncludePin] = useState(true);

  const currentDistrict = DISTRICTS.find((d) => d.id === selectedDistrictId) ?? DISTRICTS[0];

  const filteredHotlines = useMemo(() => {
    const q = hlQuery.trim().toLowerCase();
    return HOTLINES.filter((h) => {
      if (hlCategory !== 'all' && h.category !== hlCategory) return false;
      if (!q) return true;
      return `${h.number} ${h.numberBn} ${h.titleBn} ${h.titleEn} ${h.keywords.join(' ')}`.toLowerCase().includes(q);
    });
  }, [hlCategory, hlQuery]);

  const handleGrsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!grsDesc.trim()) {
      showToast(pick(lang, 'অভিযোগের বিবরণ লিখুন', 'Please enter grievance details'));
      return;
    }
    addGrievance({
      category: grsCat,
      office: grsOffice || pick(lang, `${currentDistrict.nameBn} সংশ্লিষ্ট দপ্তর`, `${currentDistrict.nameEn} Office`),
      description: grsDesc,
      anonymous,
      hasPin: includePin,
    });
    setGrsOffice('');
    setGrsDesc('');
  };

  return (
    <section id="emergency" className="mx-auto max-w-portal px-4 py-8 space-y-6">
      {/* 23 Helplines Consolidated */}
      <div className="portal-card p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-bd-red">
              <span className="icon-badge h-9 w-9 bg-bd-red-soft text-bd-red text-base">
                <Fi name="phone-call" />
              </span>
              {pick(lang, 'জরুরি ও নাগরিক হটলাইন (২৩টি মূল এন্ট্রি · ১০২ একীভূত)', 'Emergency & Citizen Helplines (23 Entries · 102 Unified)')}
            </h2>
            <p className="mt-1 text-xs text-bd-muted">
              {pick(lang, 'সরাসরি কল করতে কার্ডে ক্লিক করুন অথবা নম্বর কপি করুন।', 'Tap any card to dial directly or copy the number.')}
            </p>
          </div>
          <div className="relative w-full sm:w-64">
            <Fi name="search" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs text-bd-muted" />
            <input
              type="text"
              value={hlQuery}
              onChange={(e) => setHlQuery(e.target.value)}
              placeholder={pick(lang, 'নম্বর বা সেবা খুঁজুন...', 'Search number or service...')}
              className="w-full rounded-xl border border-bd-border bg-bd-surface py-2 pl-9 pr-3 text-xs outline-none focus:border-bd-red"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {[
            { id: 'all', icon: 'apps', bn: 'সকল', en: 'All' },
            { id: 'emergency', icon: 'shield-exclamation', bn: 'জরুরি', en: 'Emergency' },
            { id: 'legal', icon: 'scale', bn: 'আইনি ও দুর্নীতি', en: 'Legal & ACC' },
            { id: 'women', icon: 'heart', bn: 'নারী ও শিশু', en: 'Women & Child' },
            { id: 'utility', icon: 'bolt', bn: 'ইউটিলিটি ও সেবা', en: 'Utility & Service' },
            { id: 'expat', icon: 'plane', bn: 'প্রবাসী', en: 'Expat' },
            { id: 'transport', icon: 'passport', bn: 'পাসপোর্ট ও পরিবহন', en: 'Passport & Transport' },
          ].map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setHlCategory(c.id as HotlineCategory)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                hlCategory === c.id ? 'bg-bd-red text-white shadow-sm' : 'border border-bd-border bg-bd-surface hover:border-bd-red'
              }`}
            >
              <Fi name={c.icon} className="text-[11px]" />
              {pick(lang, c.bn, c.en)}
            </button>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredHotlines.map((h) => (
            <div
              key={h.id}
              className="group relative flex flex-col justify-between rounded-xl border border-bd-border bg-bd-surface p-4 transition duration-200 hover:-translate-y-0.5 hover:border-bd-red hover:bg-bd-red-soft/40 hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(h.number);
                  showToast(pick(lang, `নম্বর কপি হয়েছে: ${h.numberBn}`, `Copied: ${h.number}`));
                }}
                aria-label="Copy hotline number"
                title={pick(lang, 'নম্বর কপি করুন', 'Copy number')}
                className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-lg border border-bd-border bg-bd-card text-bd-muted opacity-80 transition hover:border-bd-red hover:text-bd-red"
              >
                <Fi name="copy" className="text-[11px]" />
              </button>

              <a href={`tel:${h.number}`} className="block pr-8">
                <span className="text-2xl font-bold text-bd-red tabular-nums">
                  {pick(lang, h.numberBn, h.number)}
                </span>
                <h3 className="mt-1 text-xs sm:text-sm font-bold text-bd-text group-hover:text-bd-red">
                  {pick(lang, h.titleBn, h.titleEn)}
                </h3>
                {h.dualNote && (
                  <p className="mt-1 rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                    {pick(lang, h.dualNote.bn, h.dualNote.en)}
                  </p>
                )}
                <p className="mt-1 text-[11px] text-bd-muted line-clamp-2">
                  {pick(lang, h.description.bn, h.description.en)}
                </p>
              </a>

              <div className="mt-3 flex items-center justify-between text-[10px] font-semibold">
                <span className="text-bd-green">{pick(lang, h.hours.bn, h.hours.en)}</span>
                <a href={`tel:${h.number}`} className="inline-flex items-center gap-1 text-bd-red hover:underline">
                  <Fi name="phone-call" className="text-[10px]" />
                  {pick(lang, 'কল করুন', 'Call')}
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Geo-Located Emergency Facilities Summary */}
        <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl border border-bd-border bg-bd-surface p-4 sm:grid-cols-4 text-center text-xs">
          <div className="rounded-xl bg-bd-card p-3 border border-bd-border">
            <p className="text-bd-muted flex items-center justify-center gap-1.5 font-semibold">
              <Fi name="flame" className="text-bd-red" /> {pick(lang, 'ফায়ার স্টেশন', 'Fire Stations')}
            </p>
            <p className="mt-1 text-2xl font-bold text-bd-red">{formatNum(currentDistrict.fireStations, lang)}</p>
          </div>
          <div className="rounded-xl bg-bd-card p-3 border border-bd-border">
            <p className="text-bd-muted flex items-center justify-center gap-1.5 font-semibold">
              <Fi name="stethoscope" className="text-bd-green" /> {pick(lang, 'সরকারি হাসপাতাল', 'Govt Hospitals')}
            </p>
            <p className="mt-1 text-2xl font-bold text-bd-green">{formatNum(currentDistrict.hospitalCount, lang)}</p>
          </div>
          <div className="rounded-xl bg-bd-card p-3 border border-bd-border">
            <p className="text-bd-muted flex items-center justify-center gap-1.5 font-semibold">
              <Fi name="umbrella" className="text-bd-green" /> {pick(lang, 'আশ্রয়কেন্দ্র', 'Shelters')}
            </p>
            <p className="mt-1 text-2xl font-bold text-bd-green">{formatNum(currentDistrict.shelters, lang)}</p>
          </div>
          <div className="rounded-xl bg-bd-card p-3 border border-bd-border">
            <p className="text-bd-muted flex items-center justify-center gap-1.5 font-semibold">
              <Fi name="building" className="text-bd-green" /> {pick(lang, 'ডিজিটাল সেন্টার', 'UDC Centers')}
            </p>
            <p className="mt-1 text-2xl font-bold text-bd-green">{formatNum(currentDistrict.udcCount, lang)}</p>
          </div>
        </div>
      </div>

      {/* GRS / ACC Whistleblower + Expat Hub */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="portal-card p-5 sm:p-6 lg:col-span-7">
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <span className="icon-badge h-8 w-8 bg-bd-red-soft text-bd-red text-sm">
              <Fi name="comment-alt" />
            </span>
            {pick(lang, 'অভিযোগ প্রতিকার (GRS) ও দুদক (১০৬) পোর্টাল', 'Grievance Redress (GRS) & ACC (106) Portal')}
          </h2>

          <form onSubmit={handleGrsSubmit} className="mt-4 space-y-3 text-xs">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <select value={grsCat} onChange={(e) => setGrsCat(e.target.value)} className="rounded-xl border border-bd-border bg-bd-surface p-2.5 font-semibold">
                <option>ভূমি সেবা</option>
                <option>দুর্নীতি ও ঘুষ (১০৬)</option>
                <option>পাসপোর্ট ও ইমিগ্রেশন</option>
                <option>স্বাস্থ্য ও হাসপাতাল</option>
                <option>বিদ্যুৎ/পানি/গ্যাস</option>
              </select>
              <input
                type="text"
                value={grsOffice}
                onChange={(e) => setGrsOffice(e.target.value)}
                placeholder={pick(lang, 'দপ্তরের নাম (ঐচ্ছিক)', 'Office name (optional)')}
                className="rounded-xl border border-bd-border bg-bd-surface p-2.5"
              />
            </div>
            <textarea
              rows={3}
              value={grsDesc}
              onChange={(e) => setGrsDesc(e.target.value)}
              placeholder={pick(lang, 'অভিযোগের সংক্ষিপ্ত বিবরণ লিখুন...', 'Describe your grievance...')}
              className="w-full rounded-xl border border-bd-border bg-bd-surface p-2.5"
            />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-4">
                <label className="inline-flex items-center gap-1.5 cursor-pointer font-semibold">
                  <input type="checkbox" checked={anonymous} onChange={(e) => setAnonymous(e.target.checked)} className="accent-[#006A4E]" />
                  {pick(lang, 'অজ্ঞাতনামা অভিযোগ (Anonymous)', 'Anonymous Report')}
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" checked={includePin} onChange={(e) => setIncludePin(e.target.checked)} className="accent-[#006A4E]" />
                  {pick(lang, 'GPS অবস্থান যুক্ত করুন', 'Pin GPS Area')}
                </label>
              </div>
              <button type="submit" className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-bd-green px-5 py-2 font-bold text-white shadow transition hover:bg-bd-green-hover">
                <Fi name="paper-plane" className="text-xs" />
                {pick(lang, 'অভিযোগ জমা দিন', 'Submit Complaint')}
              </button>
            </div>
          </form>

          <div className="mt-4 space-y-2 max-h-44 overflow-y-auto">
            {grievances.map((g) => (
              <div key={g.id} className="flex items-center justify-between rounded-xl border border-bd-border bg-bd-surface p-3 text-xs">
                <div className="min-w-0">
                  <p className="font-mono font-bold text-bd-green">{g.id} · {g.category}</p>
                  <p className="truncate text-[11px] text-bd-muted">{g.office} — {g.description}</p>
                </div>
                <span className="shrink-0 rounded-full bg-bd-green-soft px-2.5 py-0.5 text-[10px] font-bold text-bd-green">
                  {g.status} ({formatNum(g.slaDaysLeft, lang)}d)
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Dedicated Expat Hub */}
        <div className="portal-card p-5 sm:p-6 lg:col-span-5">
          <h2 className="flex items-center gap-2 text-lg font-bold text-bd-green">
            <span className="icon-badge h-8 w-8 bg-bd-green-soft text-bd-green text-sm">
              <Fi name="plane" />
            </span>
            {pick(lang, 'প্রবাসী কর্নার ও রেমিট্যান্স হাব', 'Expat & Remittance Hub')}
          </h2>
          <p className="mt-1.5 text-xs text-bd-muted">
            {pick(lang, 'বিদেশগামী ও প্রবাসী কর্মীদের জন্য ২৪/৭ ১৬১৩৫ কল সেন্টার ও দূতাবাস তথ্য।', '24/7 16135 helpline, embassy finder, and remittance support.')}
          </p>
          <div className="mt-4 space-y-2.5 text-xs">
            <a href="tel:16135" className="flex items-center justify-between rounded-xl bg-bd-green-soft p-3.5 font-bold text-bd-green transition hover:bg-bd-green hover:text-white">
              <span className="inline-flex items-center gap-2">
                <Fi name="headset" />
                {pick(lang, 'প্রবাসী কল সেন্টার', 'Probashi Call Center')}
              </span>
              <span className="font-mono">{formatNum('16135', lang)}</span>
            </a>
            <div className="rounded-xl border border-bd-border bg-bd-surface p-3.5">
              <p className="flex items-center gap-1.5 font-bold">
                <Fi name="globe" className="text-bd-green" />
                {pick(lang, 'বাংলাদেশ দূতাবাস ও মিশন ডিরেক্টরি', 'Embassy & Mission Finder')}
              </p>
              <p className="mt-1 text-[11px] text-bd-muted">
                {pick(lang, 'সৌদি আরব (রিয়াদ) · সংযুক্ত আরব আমিরাত (আবুধাবি) · মালয়েশিয়া (কুয়ালালামপুর) · যুক্তরাজ্য (লন্ডন) · যুক্তরাষ্ট্র (ওয়াশিংটন)', 'Riyadh · Abu Dhabi · Kuala Lumpur · London · Washington DC')}
              </p>
            </div>
            <div className="rounded-xl border border-bd-border bg-bd-surface p-3.5">
              <p className="flex items-center gap-1.5 font-bold">
                <Fi name="coins" className="text-bd-green" />
                {pick(lang, 'বৈধ চ্যানেলে রেমিট্যান্স প্রণোদনা: ২.৫%', 'Legal Remittance Incentive: 2.5%')}
              </p>
              <p className="mt-1 text-[11px] text-bd-muted">
                {pick(lang, 'উপরে ক্যালকুলেটর সেকশনে গিয়ে তাৎক্ষণিক হিসাব দেখুন।', 'Use the Fee & Remittance Estimator above for instant calculation.')}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* One-Tap SOS Modal */}
      {sosOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setSosOpen(false)}
        >
          <div className="animate-fade-in w-full max-w-md rounded-3xl border-2 border-bd-red bg-bd-card p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between text-bd-red">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-bd-red-soft text-xl">
                  <Fi name="shield-exclamation" />
                </span>
                <h3 className="text-lg font-bold">{pick(lang, 'জরুরি SOS কল প্যানেল', 'One-Tap SOS Emergency')}</h3>
              </div>
              <button type="button" onClick={() => setSosOpen(false)} aria-label="Close" className="rounded-lg p-1 hover:bg-bd-surface">
                <Fi name="cross-small" className="text-xl" />
              </button>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {[
                { num: '999', icon: 'shield-check', bn: 'পুলিশ / অ্যাম্বুলেন্স', en: 'Police / Ambulance' },
                { num: '102', icon: 'flame', bn: 'ফায়ার ও দুর্যোগ বার্তা', en: 'Fire & Early Alert' },
                { num: '109', icon: 'heart', bn: 'নারী ও শিশু সুরক্ষা', en: 'Women & Child' },
                { num: '16111', icon: 'life-ring', bn: 'কোস্ট গার্ড', en: 'Coast Guard' },
              ].map((s) => (
                <a
                  key={s.num}
                  href={`tel:${s.num}`}
                  className="flex flex-col items-center justify-center rounded-2xl bg-bd-red p-4 text-center text-white shadow-md transition hover:scale-[1.03] hover:opacity-95"
                >
                  <Fi name={s.icon} className="text-xl mb-1" />
                  <span className="text-2xl font-bold tabular-nums">{formatNum(s.num, lang)}</span>
                  <span className="mt-0.5 text-[11px] font-medium opacity-95">{pick(lang, s.bn, s.en)}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
