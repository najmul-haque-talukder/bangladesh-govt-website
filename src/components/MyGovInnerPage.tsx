import React, { useMemo, useState } from 'react';
import { usePortal } from '../context/PortalContext';
import { downloadTextFile, formatNum, pick } from '../utils/format';
import { Fi } from './Flaticon';
import { PortalSubNav } from './PortalSubNav';

type AppFilter = 'all' | 'processing' | 'ready';
type LockerTab = 'nid' | 'passport' | 'etin' | 'khatian';

interface ApplicationCard {
  id: string;
  code: string;
  titleBn: string;
  titleEn: string;
  statusPillBn: string;
  statusPillEn: string;
  status: 'processing' | 'ready';
  stepsBn?: string[];
  stepsEn?: string[];
  activeStepIdx?: number;
  officeBn: string;
  officeEn: string;
  metaRightBn: string;
  metaRightEn: string;
  readyNoteBn?: string;
  readyNoteEn?: string;
}

const LOCKER_DOCS: Record<
  LockerTab,
  {
    tabBn: string;
    tabEn: string;
    issuerBn: string;
    issuerEn: string;
    titleBn: string;
    titleEn: string;
    numberBn: string;
    numberEn: string;
    metaBn: string;
    metaEn: string;
    hash: string;
  }
> = {
  nid: {
    tabBn: 'স্মার্ট NID',
    tabEn: 'Smart NID',
    issuerBn: 'বাংলাদেশ নির্বাচন কমিশন',
    issuerEn: 'Bangladesh Election Commission',
    titleBn: 'স্মার্ট জাতীয় পরিচয়পত্র (NID)',
    titleEn: 'Smart National ID Card (NID)',
    numberBn: 'নম্বর: ১৯৯৪১২৩৪৫৬৭৮৯০১২',
    numberEn: 'No: 1994123456789012',
    metaBn: 'মেয়াদ: আজীবন • স্ট্যাটাস: সক্রিয়',
    metaEn: 'Validity: Lifetime • Status: Active',
    hash: 'SHA256-NID-9412-VERIFIED',
  },
  passport: {
    tabBn: 'ই-পাসপোর্ট',
    tabEn: 'e-Passport',
    issuerBn: 'ইমিগ্রেশন ও পাসপোর্ট অধিদপ্তর',
    issuerEn: 'Dept. of Immigration & Passports',
    titleBn: 'ইলেকট্রনিক পাসপোর্ট (৪৮ পৃষ্ঠা)',
    titleEn: 'Electronic Passport (48 Pages)',
    numberBn: 'নম্বর: A08472910',
    numberEn: 'No: A08472910',
    metaBn: 'মেয়াদ: ২০২৯ পর্যন্ত • স্ট্যাটাস: বৈধ',
    metaEn: 'Valid till: 2029 • Status: Valid',
    hash: 'SHA256-EP-A084-VERIFIED',
  },
  etin: {
    tabBn: 'ই-টিআইএন',
    tabEn: 'e-TIN',
    issuerBn: 'জাতীয় রাজস্ব বোর্ড (NBR)',
    issuerEn: 'National Board of Revenue (NBR)',
    titleBn: 'ই-টিআইএন করদাতা সনদ',
    titleEn: 'e-TIN Taxpayer Certificate',
    numberBn: 'নম্বর: ৫৮৪৯২০১৮৩৭৪৬',
    numberEn: 'No: 584920183746',
    metaBn: 'অর্থবছর: ২০২৬-২৭ • স্ট্যাটাস: হালনাগাদ',
    metaEn: 'FY: 2026-27 • Status: Updated',
    hash: 'SHA256-TIN-5849-VERIFIED',
  },
  khatian: {
    tabBn: 'আরএস খতিয়ান',
    tabEn: 'RS Khatian',
    issuerBn: 'ভূমি মন্ত্রণালয় (ই-পর্চা)',
    issuerEn: 'Ministry of Land (e-Porcha)',
    titleBn: 'ডিজিটাল আরএস খতিয়ান সনদ',
    titleEn: 'Digital RS Khatian Record',
    numberBn: 'খতিয়ান নং: ৪৫২ • মৌজা: বাগানবাড়ি',
    numberEn: 'Khatian No: 452 • Mouza: Baganbari',
    metaBn: 'কর: পরিশোধযোগ্য • স্ট্যাটাস: লিংকড',
    metaEn: 'Tax: Payable • Status: Linked',
    hash: 'SHA256-RS-0452-VERIFIED',
  },
};

const QrGraphic: React.FC = () => (
  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-bd-border bg-white p-1.5 shadow-sm">
    <svg viewBox="0 0 36 36" className="h-full w-full text-slate-900" aria-label="QR Code">
      <rect x="2" y="2" width="10" height="10" rx="1.5" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <rect x="5" y="5" width="4" height="4" fill="currentColor" />
      <rect x="24" y="2" width="10" height="10" rx="1.5" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <rect x="27" y="5" width="4" height="4" fill="currentColor" />
      <rect x="2" y="24" width="10" height="10" rx="1.5" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <rect x="5" y="27" width="4" height="4" fill="currentColor" />
      <rect x="16" y="3" width="3" height="3" fill="currentColor" />
      <rect x="16" y="9" width="3" height="3" fill="currentColor" />
      <rect x="3" y="16" width="3" height="3" fill="currentColor" />
      <rect x="9" y="16" width="4" height="3" fill="currentColor" />
      <rect x="16" y="16" width="4" height="4" fill="currentColor" />
      <rect x="23" y="16" width="3" height="3" fill="currentColor" />
      <rect x="29" y="16" width="4" height="3" fill="currentColor" />
      <rect x="16" y="24" width="3" height="4" fill="currentColor" />
      <rect x="22" y="23" width="4" height="3" fill="currentColor" />
      <rect x="29" y="23" width="4" height="4" fill="currentColor" />
      <rect x="22" y="29" width="4" height="4" fill="currentColor" />
      <rect x="29" y="30" width="4" height="3" fill="currentColor" />
    </svg>
  </div>
);

export const MyGovInnerPage: React.FC = () => {
  const {
    lang,
    selectedUpazila,
    cart,
    completeCheckout,
    scrollToSection,
    showToast,
  } = usePortal();

  const [appFilter, setAppFilter] = useState<AppFilter>('all');
  const [lockerTab, setLockerTab] = useState<LockerTab>('nid');
  const [verifying, setVerifying] = useState(false);

  const applications = useMemo<ApplicationCard[]>(
    () => [
      {
        id: 'app-ep',
        code: 'APP-EP-2026-4910',
        titleBn: 'ই-পাসপোর্ট নবায়ন (৪৮ পৃষ্ঠা, ১০ বছর)',
        titleEn: 'e-Passport Renewal (48 Pages, 10 Years)',
        statusPillBn: 'পুলিশ ভেরিফিকেশন চলমান',
        statusPillEn: 'Police Verification Ongoing',
        status: 'processing',
        stepsBn: ['১. আবেদন জমা', '২. বায়োমেট্রিক', '৩. পুলিশ যাচাই', '৪. প্রিন্ট ও ডেলিভারি'],
        stepsEn: ['1. Submitted', '2. Biometrics', '3. Police Check', '4. Print & Delivery'],
        activeStepIdx: 2,
        officeBn: 'আগারগাঁও আঞ্চলিক পাসপোর্ট অফিস',
        officeEn: 'Agargaon Regional Passport Office',
        metaRightBn: 'সম্ভাব্য তারিখ: ০৫ জানুয়ারি ২০২৭',
        metaRightEn: 'Est. Date: 05 Jan 2027',
      },
      {
        id: 'app-mut',
        code: 'MUT-2026-88321',
        titleBn: 'ই-নামজারি (মিউটেশন) — মৌজা: বাগানবাড়ি',
        titleEn: 'e-Mutation — Mouza: Baganbari',
        statusPillBn: 'শুনানি নির্ধারিত',
        statusPillEn: 'Hearing Scheduled',
        status: 'processing',
        stepsBn: ['১. অনলাইন আবেদন', '২. তহসিলদার প্রতিবেদন', '৩. এসিল্যান্ড শুনানি', '৪. খতিয়ান অনুমোদন'],
        stepsEn: ['1. Online App', '2. Tahsildar Report', '3. AC Land Hearing', '4. Khatian Approval'],
        activeStepIdx: 2,
        officeBn: `উপজেলা ভূমি অফিস, ${selectedUpazila}`,
        officeEn: `Upazila Land Office, ${selectedUpazila}`,
        metaRightBn: 'শুনানি: ৩০ ডিসেম্বর ২০২৬, সকাল ১১টা',
        metaRightEn: 'Hearing: 30 Dec 2026, 11:00 AM',
      },
      {
        id: 'app-br',
        code: 'BR-2026-10294',
        titleBn: 'ডিজিটাল জন্ম নিবন্ধন সনদ (দ্বিভাষিক)',
        titleEn: 'Digital Birth Registration Certificate (Bilingual)',
        statusPillBn: 'ডাউনলোডের জন্য প্রস্তুত',
        statusPillEn: 'Ready for Download',
        status: 'ready',
        officeBn: 'রেজিস্ট্রার জেনারেলের কার্যালয় (BDRIS)',
        officeEn: 'Office of the Registrar General (BDRIS)',
        metaRightBn: 'ডাউনলোডের জন্য প্রস্তুত',
        metaRightEn: 'Ready',
        readyNoteBn: 'QR যাচাইকৃত পিডিএফ সনদ প্রস্তুত হয়েছে',
        readyNoteEn: 'QR-verified PDF certificate is ready',
      },
    ],
    [selectedUpazila]
  );

  const visibleApps = useMemo(() => {
    if (appFilter === 'all') return applications;
    return applications.filter((a) => a.status === appFilter);
  }, [appFilter, applications]);

  const activeDoc = LOCKER_DOCS[lockerTab];
  const cartTotal = useMemo(() => cart.reduce((sum, item) => sum + item.amount, 0), [cart]);
  const displayTotal = cart.length > 0 ? cartTotal : 450;

  const handleInstantVerify = () => {
    setVerifying(true);
    setTimeout(() => {
      setVerifying(false);
      showToast(
        pick(
          lang,
          `${activeDoc.titleBn} SHA-256 ডিজিটাল সিগনেচারে বৈধ ✓`,
          `${activeDoc.titleEn} verified with SHA-256 ✓`
        )
      );
    }, 450);
  };

  const handleDownloadCert = (app: ApplicationCard) => {
    downloadTextFile(
      `${app.code}.txt`,
      `Bangladesh National Portal (MyGov)\nCertificate Code: ${app.code}\nTitle: ${app.titleEn}\nOffice: ${app.officeEn}\nStatus: Verified & Ready\nDate: 2026-12-28\n`
    );
    showToast(pick(lang, `${app.code} সনদ ডাউনলোড হয়েছে`, `${app.code} certificate downloaded`));
  };

  const handlePayNow = () => {
    if (cart.length > 0) {
      completeCheckout('ekPay');
    } else {
      showToast(pick(lang, 'ডেমো ভূমি উন্নয়ন কর (৳ ৪৫০) পরিশোধিত!', 'Demo Land Dev Tax (৳450) paid!'));
    }
  };

  return (
    <div className="mx-auto max-w-portal px-4 pt-4 pb-12 space-y-5 animate-fade-in">
      <PortalSubNav currentPage="mygov" breadcrumbBn="মাইগভ নাগরিক ড্যাশবোর্ড" breadcrumbEn="MyGov Citizen Dashboard" />

      {/* Title Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-bd-text">
          {pick(lang, 'ইন্টিগ্রেটেড নাগরিক ড্যাশবোর্ড (MyGov)', 'Integrated Citizen Dashboard (MyGov)')}
        </h1>
        <button
          type="button"
          onClick={() => scrollToSection('services')}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-bd-green px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-md transition hover:bg-bd-green-hover"
        >
          <Fi name="plus" className="text-xs" />
          {pick(lang, 'নতুন সেবার আবেদন', 'New Service Application')}
        </button>
      </div>

      {/* Top Row: Emerald Profile Card + 4 KPI Summary Cards */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Citizen Profile Card */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#004A35] via-[#006A4E] to-[#007B59] p-5 text-white shadow-lg lg:col-span-4 flex flex-col justify-between">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15 ring-2 ring-white/40 text-xl">
                <Fi name="user" />
              </div>
              <div>
                <p className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-200">
                  <Fi name="shield-check" solid className="text-[11px]" />
                  {pick(lang, 'NID যাচাইকৃত নাগরিক', 'NID Verified Citizen')}
                </p>
                <h2 className="text-lg font-bold leading-snug">{pick(lang, 'তানভীর আহমেদ', 'Tanvir Ahmed')}</h2>
                <p className="text-[11px] text-emerald-100/90 tabular-nums">
                  NID: {formatNum('1994123456789012', lang)}
                </p>
              </div>
            </div>
            <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-bold text-white">
              {pick(lang, 'সক্রিয়', 'Active')}
            </span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/20 pt-3.5 text-xs">
            <div>
              <p className="text-[10px] text-emerald-100/80">{pick(lang, 'ই-টিন নম্বর', 'e-TIN Number')}</p>
              <p className="mt-0.5 font-bold tabular-nums">{formatNum('584920183746', lang)}</p>
            </div>
            <div>
              <p className="text-[10px] text-emerald-100/80">{pick(lang, 'ই-পাসপোর্ট', 'e-Passport')}</p>
              <p className="mt-0.5 font-bold">
                A08472910 <span className="text-[10px] font-normal text-emerald-200">({pick(lang, 'বৈধ', 'Valid')})</span>
              </p>
            </div>
          </div>
        </div>

        {/* 4 KPI Summary Cards */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-8">
          <div className="portal-card flex flex-col justify-between p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="icon-badge h-9 w-9 bg-bd-green-soft text-bd-green text-sm">
                <Fi name="document" />
              </span>
              <span className="rounded-full bg-bd-surface px-2 py-0.5 text-[10px] font-semibold text-bd-muted">
                {pick(lang, 'চলমান', 'Ongoing')}
              </span>
            </div>
            <div className="mt-4">
              <p className="text-2xl sm:text-3xl font-bold tabular-nums text-bd-text">{formatNum('03', lang)}</p>
              <p className="mt-0.5 text-xs text-bd-muted">{pick(lang, 'সক্রিয় আবেদন', 'Active Applications')}</p>
            </div>
          </div>

          <div className="portal-card flex flex-col justify-between p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="icon-badge h-9 w-9 bg-bd-green-soft text-bd-green text-sm">
                <Fi name="shield-check" />
              </span>
              <span className="rounded-full bg-bd-surface px-2 py-0.5 text-[10px] font-semibold text-bd-muted">
                {pick(lang, 'যাচাইকৃত', 'Verified')}
              </span>
            </div>
            <div className="mt-4">
              <p className="text-2xl sm:text-3xl font-bold tabular-nums text-bd-text">{formatNum('05', lang)}</p>
              <p className="mt-0.5 text-xs text-bd-muted">{pick(lang, 'ডিজিটাল ডকুমেন্ট', 'Digital Documents')}</p>
            </div>
          </div>

          <div className="portal-card flex flex-col justify-between p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="icon-badge h-9 w-9 bg-bd-red-soft text-bd-red text-sm">
                <Fi name="wallet" />
              </span>
              <span className="rounded-full bg-bd-red-soft px-2 py-0.5 text-[10px] font-bold text-bd-red">
                {pick(lang, 'বকেয়া', 'Due')}
              </span>
            </div>
            <div className="mt-4">
              <p className="text-2xl sm:text-3xl font-bold tabular-nums text-bd-text">৳ {formatNum(displayTotal, lang)}</p>
              <p className="mt-0.5 text-xs text-bd-muted">
                {pick(lang, `বিল পে কার্ট (${formatNum(Math.max(1, cart.length), lang)}টি)`, `Bill Cart (${Math.max(1, cart.length)})`)}
              </p>
            </div>
          </div>

          <div className="portal-card flex flex-col justify-between p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="icon-badge h-9 w-9 bg-bd-green-soft text-bd-green text-sm">
                <Fi name="check-circle" />
              </span>
              <span className="rounded-full bg-bd-surface px-2 py-0.5 text-[10px] font-semibold text-bd-muted">
                {pick(lang, 'সম্পন্ন', 'Completed')}
              </span>
            </div>
            <div className="mt-4">
              <p className="text-2xl sm:text-3xl font-bold tabular-nums text-bd-text">{formatNum('12', lang)}</p>
              <p className="mt-0.5 text-xs text-bd-muted">{pick(lang, 'গৃহীত ই-সেবা', 'Completed e-Services')}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Middle 2-Column Grid: Application Tracker + QR Document Locker */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Application Tracker */}
        <div className="portal-card p-5 lg:col-span-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 text-base sm:text-lg font-bold">
              <Fi name="clock" className="text-bd-green" />
              {pick(lang, 'আবেদন ট্র্যাকার', 'Application Tracker')}
            </h2>
            <div className="flex items-center gap-1.5 text-xs">
              {[
                { id: 'all', bn: 'সব (৩)', en: 'All (3)' },
                { id: 'processing', bn: 'প্রক্রিয়াধীন (২)', en: 'Processing (2)' },
                { id: 'ready', bn: 'প্রস্তুত (১)', en: 'Ready (1)' },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setAppFilter(f.id as AppFilter)}
                  className={`rounded-full px-3 py-1 font-semibold transition ${
                    appFilter === f.id
                      ? 'bg-bd-green text-white shadow-sm'
                      : 'border border-bd-border bg-bd-surface text-bd-muted hover:border-bd-green hover:text-bd-green'
                  }`}
                >
                  {pick(lang, f.bn, f.en)}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {visibleApps.map((app) => (
              <div key={app.id} className="rounded-2xl border border-bd-border bg-bd-surface p-4 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-mono font-semibold text-bd-muted">{app.code}</p>
                    <h3 className="mt-0.5 text-sm sm:text-base font-bold text-bd-text">
                      {pick(lang, app.titleBn, app.titleEn)}
                    </h3>
                  </div>
                  <span className="rounded-full bg-bd-green-soft px-3 py-1 text-[11px] font-bold text-bd-green">
                    {pick(lang, app.statusPillBn, app.statusPillEn)}
                  </span>
                </div>

                {app.stepsBn && app.stepsEn ? (
                  <>
                    <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                      {(lang === 'bn' ? app.stepsBn : app.stepsEn).map((st, idx) => {
                        const done = idx < (app.activeStepIdx ?? 0);
                        const active = idx === app.activeStepIdx;
                        return (
                          <div
                            key={st}
                            className={`rounded-lg px-2 py-1.5 text-center text-[11px] font-bold transition ${
                              done
                                ? 'bg-bd-green text-white'
                                : active
                                ? 'border border-bd-green bg-bd-green-soft text-bd-green'
                                : 'border border-bd-border bg-bd-card text-bd-muted'
                            }`}
                          >
                            {st}
                          </div>
                        );
                      })}
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-bd-muted">
                      <span>{pick(lang, app.officeBn, app.officeEn)}</span>
                      <span className="font-semibold text-bd-green">{pick(lang, app.metaRightBn, app.metaRightEn)}</span>
                    </div>
                  </>
                ) : (
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <p className="text-xs text-bd-muted">{pick(lang, app.readyNoteBn ?? '', app.readyNoteEn ?? '')}</p>
                    <button
                      type="button"
                      onClick={() => handleDownloadCert(app)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-bd-green px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-bd-green-hover"
                    >
                      <Fi name="download" className="text-[11px]" />
                      {pick(lang, 'সনদ ডাউনলোড', 'Download Certificate')}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* QR Document Locker */}
        <div className="portal-card p-5 lg:col-span-4 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 text-base font-bold">
                <Fi name="shield-check" className="text-bd-green" />
                {pick(lang, 'কিউআর ডকুমেন্ট লকার', 'QR Document Locker')}
              </h2>
              <span className="rounded-full bg-bd-green-soft px-2.5 py-0.5 text-[10px] font-bold text-bd-green">
                SHA-256 {pick(lang, 'বৈধ', 'Valid')}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(LOCKER_DOCS) as LockerTab[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setLockerTab(k)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                    lockerTab === k
                      ? 'bg-bd-green text-white'
                      : 'border border-bd-border bg-bd-surface text-bd-muted hover:border-bd-green'
                  }`}
                >
                  {pick(lang, LOCKER_DOCS[k].tabBn, LOCKER_DOCS[k].tabEn)}
                </button>
              ))}
            </div>

            <div className="rounded-2xl border border-bd-border bg-gradient-to-br from-bd-green-soft/70 to-bd-surface p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0 space-y-1">
                  <p className="text-[10px] font-semibold text-bd-muted">
                    {pick(lang, activeDoc.issuerBn, activeDoc.issuerEn)}
                  </p>
                  <p className="text-sm font-bold text-bd-text leading-snug">
                    {pick(lang, activeDoc.titleBn, activeDoc.titleEn)}
                  </p>
                  <p className="text-[11px] font-mono text-bd-text/80">
                    {pick(lang, activeDoc.numberBn, activeDoc.numberEn)}
                  </p>
                  <p className="text-[10px] font-semibold text-bd-green">
                    {pick(lang, activeDoc.metaBn, activeDoc.metaEn)}
                  </p>
                </div>
                <QrGraphic />
              </div>
              <p className="mt-3 border-t border-bd-border pt-2 font-mono text-[9px] text-bd-muted">
                {activeDoc.hash}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleInstantVerify}
              className="flex flex-1 min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-bd-green text-xs font-bold text-white shadow transition hover:bg-bd-green-hover"
            >
              <Fi name={verifying ? 'refresh' : 'check-circle'} className={verifying ? 'animate-spin' : ''} />
              {pick(lang, verifying ? 'যাচাই হচ্ছে...' : 'তাৎক্ষণিক যাচাই', verifying ? 'Verifying...' : 'Instant Verify')}
            </button>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(`https://bangladesh.gov.bd/verify/${activeDoc.hash}`).catch(() => {});
                showToast(pick(lang, 'ভেরিফিকেশন লিঙ্ক কপি হয়েছে', 'Verification link copied'));
              }}
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-bd-border bg-bd-surface px-4 text-xs font-bold text-bd-text transition hover:border-bd-green hover:text-bd-green"
            >
              <Fi name="share" className="text-xs" />
              {pick(lang, 'শেয়ার', 'Share')}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Row: Unified Fee & Bill Pay Cart */}
      <div className="portal-card p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-base font-bold">
            <Fi name="shopping-cart" className="text-bd-green" />
            {pick(lang, 'একক সরকারি ফি ও বিল পে কার্ট', 'Unified Government Fee & Bill Cart')}
          </h2>
          <span className="rounded-full bg-bd-surface px-3 py-1 text-[11px] font-semibold text-bd-muted border border-bd-border">
            {pick(lang, 'একপে (ekPay) গেটওয়ে', 'ekPay Gateway')}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-12 items-center">
          <div className="rounded-2xl border border-bd-border bg-bd-surface px-4 py-3 md:col-span-8 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-sm font-bold text-bd-text">
                {cart.length > 0
                  ? pick(lang, cart[0].titleBn, cart[0].titleEn)
                  : pick(lang, 'ভূমি উন্নয়ন কর (২০২৬-২৭ অর্থবছর)', 'Land Development Tax (FY 2026-27)')}
              </p>
              <p className="text-xs text-bd-muted">
                {cart.length > 0
                  ? `${pick(lang, 'অ্যাকাউন্ট:', 'Account:')} ${cart[0].accountNo}${cart.length > 1 ? ` · +${formatNum(cart.length - 1, lang)}টি আরো বিল` : ''}`
                  : `${pick(lang, 'খতিয়ান নং: ৪৫২ •', 'Khatian No: 452 •')} ${selectedUpazila} ${pick(lang, 'ভূমি অফিস', 'Land Office')}`}
              </p>
            </div>
            <p className="text-lg font-bold tabular-nums text-bd-green">
              ৳ {formatNum(displayTotal, lang)}.00
            </p>
          </div>

          <div className="rounded-2xl border border-bd-green/30 bg-bd-green-soft/60 px-4 py-3 md:col-span-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-[10px] font-semibold text-bd-muted">{pick(lang, 'সর্বমোট পরিশোধযোগ্য', 'Total Payable')}</p>
              <p className="text-lg font-bold tabular-nums text-bd-green">৳ {formatNum(displayTotal, lang)}.00</p>
            </div>
            <button
              type="button"
              onClick={handlePayNow}
              className="rounded-xl bg-bd-green px-4 py-2.5 text-xs font-bold text-white shadow transition hover:bg-bd-green-hover"
            >
              {pick(lang, 'পরিশোধ করুন', 'Pay Now')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
