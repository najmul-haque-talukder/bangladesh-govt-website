import React, { useMemo, useState } from 'react';
import { usePortal } from '../context/PortalContext';
import { SAMPLE_JOBS, SAMPLE_TENDERS } from '../data/openApi';
import { downloadTextFile, formatNum, pick } from '../utils/format';
import { Fi } from './Flaticon';

interface JobDetailMeta {
  vacanciesBn: string;
  vacanciesEn: string;
  salaryBn: string;
  salaryEn: string;
  feeBn: string;
  feeEn: string;
  applyUrl: string;
  summaryBn: string;
  summaryEn: string;
  requirementsBn: string[];
  requirementsEn: string[];
  processBn: string[];
  processEn: string[];
}

const JOB_DETAILS: Record<string, JobDetailMeta> = {
  'job-1': {
    vacanciesBn: '১৮ টি পদ',
    vacanciesEn: '18 Vacancies',
    salaryBn: '৳ ২২,০০০ – ৳ ৫৩,০৬০ (জাতীয় বেতন স্কেল, ৯ম গ্রেড)',
    salaryEn: '৳22,000 – ৳53,060 (Grade 9)',
    feeBn: '৳ ৬০০ (টেলিটক সার্ভিস চার্জসহ)',
    feeEn: '৳600 (incl. Teletalk charge)',
    applyUrl: 'https://alljobs.teletalk.com.bd/',
    summaryBn: 'তথ্য ও যোগাযোগ প্রযুক্তি বিভাগের আওতাধীন ডিজিটাল সেবা প্ল্যাটফর্ম, API ইন্টিগ্রেশন ও ক্লাউড অবকাঠামো উন্নয়নে কাজ করার জন্য সহকারী প্রোগ্রামার পদে নিয়োগ বিজ্ঞপ্তি।',
    summaryEn: 'Recruitment for Assistant Programmer to develop and maintain national digital service platforms, API integrations, and cloud infrastructure under ICT Division.',
    requirementsBn: [
      'স্বীকৃত বিশ্ববিদ্যালয় হতে CSE / IT / SWE বিষয়ে কমপক্ষে ৪ বছর মেয়াদি স্নাতক ডিগ্রি।',
      'প্রোগ্রামিং (Python/TypeScript/Java), SQL ও REST API নিয়ে মৌলিক অভিজ্ঞতা।',
      'বাংলাদেশ স্ট্যান্ডার্ড টাইপ ও ইংরেজি যোগাযোগে দক্ষতা অগ্রাধিকার পাবে।',
    ],
    requirementsEn: [
      '4-year Bachelor’s degree in CSE / IT / Software Engineering from a recognized university.',
      'Foundational experience with Python/TypeScript/Java, SQL, and REST APIs.',
      'Strong written and verbal communication in Bangla and English.',
    ],
    processBn: [
      'অনলাইন আবেদন ও টেলিটক প্রিপেইড SMS-এর মাধ্যমে ফি পরিশোধ।',
      'MCQ বাছাই ও লিখিত কারিগরি পরীক্ষা।',
      'প্র্যাকটিক্যাল কোডিং টেস্ট ও মৌখিক পরীক্ষা (Viva)।',
    ],
    processEn: [
      'Online application and fee payment via Teletalk prepaid SMS.',
      'MCQ screening and written technical examination.',
      'Practical coding assessment and Viva Voce.',
    ],
  },
  'job-2': {
    vacanciesBn: '১,২০০ টি পদ (সারাদেশ)',
    vacanciesEn: '1,200 Vacancies (Nationwide)',
    salaryBn: '৳ ১৬,০০০ – ৳ ৩৮,৬৪০ (জাতীয় বেতন স্কেল, ১০ম গ্রেড)',
    salaryEn: '৳16,000 – ৳38,640 (Grade 10)',
    feeBn: '৳ ৫০০ (টেলিটক সার্ভিস চার্জসহ)',
    feeEn: '৳500 (incl. Teletalk charge)',
    applyUrl: 'https://bpsc.gov.bd/',
    summaryBn: 'স্বাস্থ্য অধিদপ্তরের অধীন সরকারি মেডিকেল কলেজ ও জেলা সদর হাসপাতালসমূহে সিনিয়র স্টাফ নার্স পদে সরাসরি নিয়োগ।',
    summaryEn: 'Direct recruitment of Senior Staff Nurses for public medical college hospitals and district sadar hospitals under DGHS.',
    requirementsBn: [
      'বিএসসি ইন নার্সিং অথবা ডিপ্লোমা ইন নার্সিং সায়েন্স অ্যান্ড মিডওয়াইফারি।',
      'বাংলাদেশ নার্সিং অ্যান্ড মিডওয়াইফারি কাউন্সিলের (BNMC) হালনাগাদ নিবন্ধন সনদ বাধ্যতামূলক।',
    ],
    requirementsEn: [
      'BSc in Nursing or Diploma in Nursing Science & Midwifery.',
      'Valid registration certificate from Bangladesh Nursing & Midwifery Council (BNMC).',
    ],
    processBn: [
      'অনলাইনে আবেদনপত্র পূরণ ও প্রবেশপত্র ডাউনলোড।',
      'MCQ ও লিখিত পরীক্ষা।',
      'মৌখিক পরীক্ষা ও BNMC সনদ যাচাই।',
    ],
    processEn: [
      'Online application submission and admit card download.',
      'MCQ and written examination.',
      'Viva Voce and BNMC registration verification.',
    ],
  },
  'job-3': {
    vacanciesBn: '১৫০ টি পদ',
    vacanciesEn: '150 Vacancies',
    salaryBn: '৳ ১৬,০০০ – ৳ ৩৮,৬৪০ (জাতীয় বেতন স্কেল, ১০ম গ্রেড)',
    salaryEn: '৳16,000 – ৳38,640 (Grade 10)',
    feeBn: '৳ ৫০০ (টেলিটক চার্জ প্রযোজ্য)',
    feeEn: '৳500 (Teletalk charge applies)',
    applyUrl: 'https://dae.gov.bd/',
    summaryBn: 'মাঠ পর্যায়ে কৃষকদের আধুনিক চাষাবাদ, ফসল সংরক্ষণ, বালাইনাশক ব্যবস্থাপনা ও আবহাওয়াভিত্তিক পরামর্শ প্রদানের জন্য উপ-সহকারী কৃষি কর্মকর্তা নিয়োগ।',
    summaryEn: 'Recruitment for Sub-Assistant Agriculture Officers to deliver modern farming, pest management, and climate-smart guidance at union level.',
    requirementsBn: [
      'স্বীকৃত কৃষি ইনস্টিটিউট হতে ৪ বছর মেয়াদি কৃষি ডিপ্লোমা।',
      'রাজশাহী ও রংপুর বিভাগের স্থায়ী বাসিন্দারা অগ্রাধিকার পাবেন।',
    ],
    requirementsEn: [
      '4-year Diploma in Agriculture from a recognized Agriculture Training Institute.',
      'Permanent residents of Rajshahi and Rangpur divisions.',
    ],
    processBn: [
      'অনলাইন আবেদন ও রঙিন ছবি/স্বাক্ষর আপলোড।',
      'লিখিত ও মৌখিক পরীক্ষা।',
      'চূড়ান্ত মেডিকেল ফিটনেস ও নিয়োগপত্র।',
    ],
    processEn: [
      'Online application with photo and signature upload.',
      'Written and oral examination.',
      'Final medical clearance and appointment letter.',
    ],
  },
  'job-4': {
    vacanciesBn: '৪২ টি পদ',
    vacanciesEn: '42 Vacancies',
    salaryBn: '৳ ৯,৩০০ – ৳ ২২,৪৯০ (জাতীয় বেতন স্কেল, ১৬তম গ্রেড)',
    salaryEn: '৳9,300 – ৳22,490 (Grade 16)',
    feeBn: '৳ ২০০ (টেলিটক চার্জ প্রযোজ্য)',
    feeEn: '৳200 (Teletalk charge applies)',
    applyUrl: 'https://minland.gov.bd/',
    summaryBn: 'ই-পর্চা, নামজারি ও ডিজিটাল খতিয়ান ডাটাবেস ব্যবস্থাপনার জন্য ভূমি মন্ত্রণালয়ে ডাটা এন্ট্রি কন্ট্রোল অপারেটর পদে নিয়োগ।',
    summaryEn: 'Recruitment of Data Entry Control Operators to support e-Porcha, e-Mutation, and digital khatian databases at the Ministry of Land.',
    requirementsBn: [
      'যেকোনো স্বীকৃত বোর্ড হতে এইচএসসি বা সমমানের পরীক্ষায় উত্তীর্ণ।',
      'কম্পিউটার মুদ্রাক্ষরে বাংলা ও ইংরেজিতে প্রতি মিনিটে ন্যূনতম ২০ শব্দের গতি।',
    ],
    requirementsEn: [
      'HSC or equivalent qualification from a recognized education board.',
      'Minimum typing speed of 20 WPM in both Bangla and English.',
    ],
    processBn: [
      'অনলাইন আবেদন ও ফি পরিশোধ।',
      'বাংলা/ইংরেজি টাইপিং স্ট্যান্ডার্ড অ্যাপটিটিউড টেস্ট।',
      'লিখিত ও মৌখিক পরীক্ষা।',
    ],
    processEn: [
      'Online application and fee payment.',
      'Bangla/English typing aptitude test.',
      'Written exam and Viva Voce.',
    ],
  },
};

export const PaymentsBusinessJobs: React.FC = () => {
  const {
    lang,
    cart,
    addToCart,
    removeFromCart,
    receipts,
    completeCheckout,
    showToast,
  } = usePortal();

  const [payMethod, setPayMethod] = useState<'bKash' | 'Nagad' | 'Rocket' | 'Card'>('bKash');
  const [fdiAmount, setFdiAmount] = useState(500000);
  const [jobQuery, setJobQuery] = useState('');
  const [selectedJob, setSelectedJob] = useState<(typeof SAMPLE_JOBS)[number] | null>(null);
  const [roadmapDone, setRoadmapDone] = useState<Record<number, boolean>>({ 0: true });

  const cartTotal = cart.reduce((acc, item) => acc + item.amount, 0);

  const quickBills = [
    { id: 'bill-wasa-1', icon: 'water', titleBn: 'ওয়াসা পানির বিল (নমুনা)', titleEn: 'WASA Water Bill (Sample)', type: 'utility' as const, accountNo: 'W-88210', amount: 680 },
    { id: 'bill-passport-1', icon: 'passport', titleBn: 'ই-পাসপোর্ট এ-চালান (৪৮পৃ/৫ব)', titleEn: 'e-Passport A-Challan (48p/5y)', type: 'passport' as const, accountNo: 'EP-99104', amount: 4025 },
    { id: 'bill-tax-1', icon: 'coins', titleBn: 'আয়কর রিটার্ন চালান (নমুনা)', titleEn: 'Income Tax Challan (Sample)', type: 'tax' as const, accountNo: 'TIN-5421', amount: 3000 },
  ];

  const roadmapSteps = [
    { step: '১', icon: 'check-circle', bn: 'নাম ক্লিয়ারেন্স', en: 'Name Clearance', org: 'RJSC' },
    { step: '২', icon: 'document', bn: 'ট্রেড লাইসেন্স', en: 'Trade License', org: 'City Corp / UP' },
    { step: '৩', icon: 'id-badge', bn: 'ই-টিআইএন (e-TIN)', en: 'e-TIN Registration', org: 'NBR' },
    { step: '৪', icon: 'bank', bn: 'ব্যাংক অ্যাকাউন্ট', en: 'Bank Account', org: 'Scheduled Bank' },
    { step: '৫', icon: 'receipt', bn: 'BIN / VAT নিবন্ধন', en: 'BIN / VAT', org: 'NBR' },
    { step: '৬', icon: 'shield-check', bn: 'ট্রেডমার্ক আবেদন', en: 'Trademark', org: 'DPDT' },
  ];

  const roadmapCount = Object.values(roadmapDone).filter(Boolean).length;
  const roadmapPct = Math.round((roadmapCount / roadmapSteps.length) * 100);

  const filteredJobs = useMemo(() => {
    const q = jobQuery.trim().toLowerCase();
    if (!q) return SAMPLE_JOBS;
    return SAMPLE_JOBS.filter((j) => `${j.titleBn} ${j.titleEn} ${j.orgBn} ${j.orgEn} ${j.grade}`.toLowerCase().includes(q));
  }, [jobQuery]);

  const handleSaveCalendar = (jobTitle: string, org: string, deadline: string) => {
    const dt = deadline.replace(/-/g, '');
    const ics = `BEGIN:VCALENDAR\nVERSION:2.0\nBEGIN:VEVENT\nDTSTART:${dt}T090000Z\nDTEND:${dt}T170000Z\nSUMMARY:Deadline: ${jobTitle}\nDESCRIPTION:${org}\nEND:VEVENT\nEND:VCALENDAR`;
    downloadTextFile(`job-deadline-${dt}.ics`, ics, 'text/calendar;charset=utf-8');
    showToast(pick(lang, 'ক্যালেন্ডার রিমাইন্ডার (.ics) ডাউনলোড হয়েছে', 'Calendar reminder (.ics) downloaded'));
  };

  return (
    <section id="payments" className="mx-auto max-w-portal px-4 py-8 space-y-6">
      {/* Unified Bill Pay & Digital Receipt Vault */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="portal-card p-5 sm:p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-lg sm:text-xl font-bold">
              <span className="icon-badge h-9 w-9 bg-bd-green-soft text-bd-green text-base">
                <Fi name="shopping-cart" />
              </span>
              {pick(lang, 'একীভূত বিল পে ও ট্রেজারি চালান কার্ট', 'Unified Bill Pay & Treasury Challan Cart')}
            </h2>
            <span className="rounded-full bg-bd-surface px-2.5 py-0.5 text-[10px] font-semibold text-bd-muted border border-bd-border">Demo Simulator</span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {quickBills.map((qb) => (
              <button
                key={qb.id}
                type="button"
                onClick={() => addToCart(qb)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-bd-border bg-bd-surface px-3 py-2 text-xs font-semibold transition hover:border-bd-green hover:bg-bd-green-soft hover:text-bd-green"
              >
                <Fi name={qb.icon} className="text-xs text-bd-green" />
                <span>+ {pick(lang, qb.titleBn, qb.titleEn)} (৳{formatNum(qb.amount, lang)})</span>
              </button>
            ))}
          </div>

          <div className="mt-4 space-y-2">
            {cart.length === 0 ? (
              <p className="rounded-xl border border-dashed border-bd-border p-6 text-center text-xs text-bd-muted">
                {pick(lang, 'কার্ট খালি আছে। উপরের বাটন থেকে বিল যোগ করুন।', 'Cart is empty. Add sample bills above.')}
              </p>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-2 rounded-xl border border-bd-border bg-bd-surface px-4 py-3 text-xs">
                  <div>
                    <p className="font-bold">{pick(lang, item.titleBn, item.titleEn)}</p>
                    <p className="text-[11px] text-bd-muted font-mono">{item.accountNo}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-bd-green">৳ {formatNum(item.amount, lang)}</span>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      aria-label="Remove item"
                      className="rounded-lg p-1 text-bd-muted transition hover:bg-bd-red-soft hover:text-bd-red"
                    >
                      <Fi name="trash" className="text-sm" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-bd-border pt-4">
            <div className="flex items-center gap-1.5 text-xs">
              {(['bKash', 'Nagad', 'Rocket', 'Card'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setPayMethod(m)}
                  className={`rounded-xl px-3 py-1.5 font-bold transition ${
                    payMethod === m ? 'bg-bd-green text-white shadow-sm' : 'border border-bd-border bg-bd-surface hover:border-bd-green'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>

            <button
              type="button"
              disabled={cart.length === 0}
              onClick={() => completeCheckout(payMethod)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-bd-green px-5 py-2 text-xs sm:text-sm font-bold text-white shadow transition hover:bg-bd-green-hover disabled:opacity-40"
            >
              <Fi name="credit-card" />
              {pick(lang, `মোট পরিশোধ ৳ ${formatNum(cartTotal, lang)}`, `Pay Demo Total ৳${formatNum(cartTotal, lang)}`)}
            </button>
          </div>
        </div>

        {/* Digital Receipt Vault */}
        <div className="portal-card p-5 sm:p-6 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <span className="icon-badge h-8 w-8 bg-bd-green-soft text-bd-green text-sm">
                <Fi name="receipt" />
              </span>
              {pick(lang, 'ডিজিটাল রসিদ ভল্ট', 'Digital Receipt Vault')}
            </h2>
            {receipts.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  const csv = ['ID,Date,Method,Total'].concat(receipts.map((r) => `${r.id},"${r.date}",${r.method},${r.total}`)).join('\n');
                  downloadTextFile('mygov-receipts.csv', csv, 'text/csv;charset=utf-8');
                }}
                className="inline-flex items-center gap-1 text-xs font-bold text-bd-green hover:underline"
              >
                <Fi name="download" className="text-[11px]" /> CSV
              </button>
            )}
          </div>
          <div className="mt-4 space-y-2.5 max-h-64 overflow-y-auto">
            {receipts.length === 0 ? (
              <p className="rounded-xl border border-dashed border-bd-border p-6 text-center text-xs text-bd-muted">
                {pick(lang, 'এখনো কোনো ডেমো পেমেন্ট সম্পন্ন হয়নি।', 'No demo receipts yet. Complete a checkout to save here.')}
              </p>
            ) : (
              receipts.map((r) => (
                <div key={r.id} className="rounded-xl border border-bd-border bg-bd-surface p-3 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-bd-green">{r.id}</span>
                    <span className="font-bold">৳ {formatNum(r.total, lang)}</span>
                  </div>
                  <p className="mt-1 text-[11px] text-bd-muted">
                    {r.method} · {r.date} · {formatNum(r.items.length, lang)} {pick(lang, 'আইটেম', 'items')}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Interactive Startup Roadmap + Canonical FDI Hub */}
      <div id="fdi-hub" className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="portal-card p-5 sm:p-6 lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <span className="icon-badge h-8 w-8 bg-bd-green-soft text-bd-green text-sm">
                <Fi name="briefcase" />
              </span>
              {pick(lang, 'স্টার্টআপ ও ব্যবসা সেটআপ রোডম্যাপ', 'Startup & Business Setup Roadmap')}
            </h2>
            <span className="rounded-full bg-bd-green-soft px-2.5 py-0.5 text-xs font-bold text-bd-green">
              {formatNum(roadmapPct, lang)}%
            </span>
          </div>
          <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-bd-border">
            <div className="h-full bg-bd-green transition-all duration-300" style={{ width: `${roadmapPct}%` }} />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 text-xs">
            {roadmapSteps.map((s, idx) => {
              const checked = !!roadmapDone[idx];
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setRoadmapDone((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                  className={`interactive-tile p-3 text-left ${checked ? 'border-bd-green bg-bd-green-soft/60' : ''}`}
                >
                  <div className="flex items-center gap-1.5 font-bold text-bd-green">
                    <Fi name={checked ? 'check-circle' : s.icon} solid={checked} className="text-sm" />
                    <span>{pick(lang, s.step, String(idx + 1))}. {pick(lang, s.bn, s.en)}</span>
                  </div>
                  <p className="mt-1 text-[11px] text-bd-muted">{s.org}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-bd-green/40 bg-gradient-to-br from-bd-green-soft to-bd-card p-5 sm:p-6 shadow-sm lg:col-span-5">
          <h2 className="flex items-center gap-2 text-lg font-bold text-bd-green">
            <Fi name="globe" />
            {pick(lang, 'বৈদেশিক বিনিয়োগ (ক্যানোনিক্যাল FDI হাব)', 'Canonical FDI Hub (BIDA)')}
          </h2>
          <p className="mt-1 text-xs text-bd-text">
            {pick(
              lang,
              'অডিট সংশোধন: ডুপ্লিকেট নেভিগেশন সরিয়ে একক বিডা ওয়ান-স্টপ সার্ভিস হাব।',
              'Audit fix: Single canonical FDI Hub consolidating duplicate menu entries.'
            )}
          </p>
          <div className="mt-3 space-y-2 text-xs">
            <label className="block font-semibold">{pick(lang, 'বিনিয়োগের পরিমাণ (USD)', 'Investment Amount (USD)')}</label>
            <input
              type="number"
              value={fdiAmount}
              onChange={(e) => setFdiAmount(Number(e.target.value) || 0)}
              className="w-full rounded-xl border border-bd-border bg-bd-card px-3 py-2 font-mono font-semibold"
            />
            <div className="rounded-xl bg-bd-card p-3 border border-bd-border">
              <p className="text-bd-muted">{pick(lang, 'আনুমানিক BDT সমতুল্য ও প্রণোদনা স্কিম', 'Est. BDT Equivalent & Incentive Eligibility')}</p>
              <p className="mt-1 text-xl font-bold text-bd-green tabular-nums">৳ {formatNum(Math.round(fdiAmount * 119.5), lang)}</p>
              <p className="text-[11px] text-bd-muted">
                {pick(lang, 'যোগ্যতা: হাই-টেক পার্ক/ইপিজেড ট্যাক্স হলিডে (৫–১০ বছর, নমুনা)', 'Eligible: Hi-Tech Park / EPZ tax holiday (5–10 yrs sample)')}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Jobs Portal + e-GP Tenders */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="portal-card p-5 sm:p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <Fi name="users-alt" className="text-bd-green" />
              {pick(lang, 'একীভূত সরকারি নিয়োগ বিজ্ঞপ্তি', 'Unified Govt Jobs Portal')}
            </h2>
            <div className="relative w-44">
              <Fi name="search" className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[11px] text-bd-muted" />
              <input
                type="text"
                value={jobQuery}
                onChange={(e) => setJobQuery(e.target.value)}
                placeholder={pick(lang, 'পদ খুঁজুন...', 'Filter jobs...')}
                className="w-full rounded-lg border border-bd-border bg-bd-surface py-1.5 pl-8 pr-2 text-xs outline-none focus:border-bd-green"
              />
            </div>
          </div>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-bd-border bg-bd-surface text-bd-muted">
                <tr>
                  <th className="p-2.5">{pick(lang, 'পদ ও দপ্তর', 'Post & Agency')}</th>
                  <th className="p-2.5">{pick(lang, 'গ্রেড', 'Grade')}</th>
                  <th className="p-2.5">{pick(lang, 'শেষ তারিখ', 'Deadline')}</th>
                  <th className="p-2.5 text-right">{pick(lang, 'ক্যালেন্ডার', 'Save')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-bd-border">
                {filteredJobs.map((job) => (
                  <tr
                    key={job.id}
                    onClick={() => setSelectedJob(job)}
                    className="group cursor-pointer transition hover:bg-bd-green-soft/60"
                  >
                    <td className="p-2.5">
                      <p className="font-bold group-hover:text-bd-green">{pick(lang, job.titleBn, job.titleEn)}</p>
                      <p className="text-[11px] text-bd-muted">{pick(lang, job.orgBn, job.orgEn)} · {pick(lang, job.eduBn, job.eduEn)}</p>
                    </td>
                    <td className="p-2.5 font-semibold">{job.grade}</td>
                    <td className="p-2.5 font-mono font-semibold text-bd-red">{job.deadline}</td>
                    <td className="p-2.5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedJob(job);
                        }}
                        className="mr-1.5 inline-flex items-center gap-1 rounded-lg border border-bd-green/40 bg-bd-card px-2 py-1.5 text-[11px] font-bold text-bd-green transition hover:bg-bd-green hover:text-white"
                      >
                        <Fi name="eye" className="text-[10px]" />
                        {pick(lang, 'বিস্তারিত', 'Details')}
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSaveCalendar(job.titleEn, job.orgEn, job.deadline);
                        }}
                        aria-label="Save to calendar"
                        className="inline-flex items-center gap-1 rounded-lg bg-bd-green-soft px-2 py-1.5 font-bold text-bd-green transition hover:bg-bd-green hover:text-white"
                      >
                        <Fi name="calendar-plus" className="text-[11px]" /> .ics
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="portal-card p-5 sm:p-6 lg:col-span-5">
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <Fi name="handshake" className="text-bd-green" />
            {pick(lang, 'ই-জিপি টেন্ডার ও নিলাম বোর্ড', 'e-GP Tenders & Auctions')}
          </h2>
          <div className="mt-4 space-y-2.5">
            {SAMPLE_TENDERS.map((td) => (
              <div key={td.id} className="interactive-tile p-3.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-bd-green">{td.id}</span>
                  <span className="text-[11px] font-semibold text-bd-red">{td.deadline}</span>
                </div>
                <p className="mt-1 font-bold">{pick(lang, td.titleBn, td.titleEn)}</p>
                <p className="mt-1 text-[11px] text-bd-muted">
                  {pick(lang, td.entityBn, td.entityEn)} · {pick(lang, td.valueBn, td.valueEn)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Job Circular Detail Modal */}
      {selectedJob && (() => {
        const meta = JOB_DETAILS[selectedJob.id];
        return (
          <div
            className="fixed inset-0 z-[115] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={pick(lang, selectedJob.titleBn, selectedJob.titleEn)}
            onClick={() => setSelectedJob(null)}
          >
            <div
              className="animate-fade-in w-full max-w-xl overflow-hidden rounded-3xl border border-bd-border bg-bd-card shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Emerald Header */}
              <div className="bg-gradient-to-br from-[#004431] via-[#006A4E] to-[#0B5A43] p-5 text-white">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold">
                      <Fi name="briefcase" className="text-[11px] text-amber-300" />
                      {pick(lang, `গ্রেড ${selectedJob.grade} · নিয়োগ বিজ্ঞপ্তি`, `Grade ${selectedJob.grade} · Circular`)}
                    </span>
                    <h3 className="mt-2.5 text-lg sm:text-xl font-bold leading-snug">
                      {pick(lang, selectedJob.titleBn, selectedJob.titleEn)}
                    </h3>
                    <p className="mt-1 text-xs text-emerald-100">
                      {pick(lang, selectedJob.orgBn, selectedJob.orgEn)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedJob(null)}
                    aria-label={pick(lang, 'বন্ধ করুন', 'Close')}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-black/30 text-white transition hover:bg-black/55"
                  >
                    <Fi name="cross-small" className="text-xl" />
                  </button>
                </div>
              </div>

              {/* Body */}
              <div className="max-h-[62vh] overflow-y-auto p-5 space-y-4 text-xs">
                {/* Key Fact Tiles */}
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl border border-bd-border bg-bd-surface p-3">
                    <p className="text-[11px] text-bd-muted">{pick(lang, 'পদের সংখ্যা', 'Vacancies')}</p>
                    <p className="mt-0.5 font-bold text-bd-green">{meta ? pick(lang, meta.vacanciesBn, meta.vacanciesEn) : '—'}</p>
                  </div>
                  <div className="rounded-xl border border-bd-border bg-bd-surface p-3">
                    <p className="text-[11px] text-bd-muted">{pick(lang, 'আবেদনের শেষ তারিখ', 'Deadline')}</p>
                    <p className="mt-0.5 font-mono font-bold text-bd-red">{selectedJob.deadline}</p>
                  </div>
                  <div className="rounded-xl border border-bd-border bg-bd-surface p-3">
                    <p className="text-[11px] text-bd-muted">{pick(lang, 'বয়সসীমা ও জেলা', 'Age & Districts')}</p>
                    <p className="mt-0.5 font-bold">{selectedJob.age} {pick(lang, 'বছর', 'yrs')} · {pick(lang, selectedJob.districtBn, selectedJob.districtEn)}</p>
                  </div>
                  <div className="rounded-xl border border-bd-border bg-bd-surface p-3">
                    <p className="text-[11px] text-bd-muted">{pick(lang, 'আবেদন ফি', 'Application Fee')}</p>
                    <p className="mt-0.5 font-bold text-bd-green">{meta ? pick(lang, meta.feeBn, meta.feeEn) : '—'}</p>
                  </div>
                </div>

                {meta && (
                  <>
                    <div className="rounded-xl border border-bd-green/25 bg-bd-green-soft/60 p-3">
                      <p className="text-[11px] font-semibold text-bd-muted">{pick(lang, 'বেতন স্কেল', 'Pay Scale')}</p>
                      <p className="mt-0.5 text-sm font-bold text-bd-green">{pick(lang, meta.salaryBn, meta.salaryEn)}</p>
                    </div>

                    <p className="text-sm leading-relaxed text-bd-text">
                      {pick(lang, meta.summaryBn, meta.summaryEn)}
                    </p>

                    <div className="rounded-2xl border border-bd-border bg-bd-surface p-4 space-y-2">
                      <h4 className="flex items-center gap-1.5 font-bold text-bd-green">
                        <Fi name="graduation-cap" />
                        {pick(lang, 'শিক্ষাগত ও অন্যান্য যোগ্যতা', 'Eligibility & Requirements')}
                      </h4>
                      <ul className="space-y-1.5 text-bd-text">
                        {(lang === 'bn' ? meta.requirementsBn : meta.requirementsEn).map((r, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <Fi name="check-circle" solid className="mt-0.5 shrink-0 text-bd-green text-[11px]" />
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-bd-border bg-bd-surface p-4 space-y-2">
                      <h4 className="flex items-center gap-1.5 font-bold text-bd-green">
                        <Fi name="list-check" />
                        {pick(lang, 'বাছাই ও আবেদন প্রক্রিয়া', 'Selection Process')}
                      </h4>
                      <ol className="space-y-1.5 text-bd-text">
                        {(lang === 'bn' ? meta.processBn : meta.processEn).map((p, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-bd-green text-[10px] font-bold text-white">
                              {formatNum(i + 1, lang)}
                            </span>
                            <span>{p}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </>
                )}

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => handleSaveCalendar(selectedJob.titleEn, selectedJob.orgEn, selectedJob.deadline)}
                    className="inline-flex flex-1 min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-bd-green bg-bd-green-soft px-3 font-bold text-bd-green transition hover:bg-bd-green hover:text-white"
                  >
                    <Fi name="calendar-plus" />
                    {pick(lang, 'রিমাইন্ডার (.ics)', 'Save (.ics)')}
                  </button>
                  {meta && (
                    <a
                      href={meta.applyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex flex-1 min-h-[42px] items-center justify-center gap-2 rounded-xl bg-bd-green px-4 font-bold text-white shadow transition hover:bg-bd-green-hover"
                    >
                      <span>{pick(lang, 'অনলাইনে আবেদন', 'Apply Online')}</span>
                      <Fi name="arrow-up-right-from-square" className="text-[11px]" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedJob(null)}
                    className="min-h-[42px] rounded-xl border border-bd-border bg-bd-surface px-4 font-bold transition hover:border-bd-green"
                  >
                    {pick(lang, 'বন্ধ করুন', 'Close')}
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </section>
  );
};
