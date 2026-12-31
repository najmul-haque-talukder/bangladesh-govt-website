import React, { useState } from 'react';
import { usePortal } from '../context/PortalContext';
import { DISTRICTS } from '../data/districts';
import { formatNum, pick } from '../utils/format';
import { Fi } from './Flaticon';

export const MyGovDashboard: React.FC = () => {
  const {
    lang,
    loggedIn,
    setLoggedIn,
    selectedDistrictId,
    selectedUpazila,
    openMyGovPage,
    showToast,
  } = usePortal();

  const [familyMember, setFamilyMember] = useState<'self' | 'parent' | 'child'>('self');
  const [qrDoc, setQrDoc] = useState<string | null>(null);
  const [activeStageIdx, setActiveStageIdx] = useState(2);
  const [reminders, setReminders] = useState<Record<string, boolean>>({
    passport: true,
    tax: true,
    license: false,
  });

  const district = DISTRICTS.find((d) => d.id === selectedDistrictId) ?? DISTRICTS[0];

  const vaultDocs = [
    { id: 'nid', icon: 'id-badge', color: 'text-emerald-600 bg-emerald-100 dark:bg-emerald-900/40 dark:text-emerald-300', titleBn: 'জাতীয় পরিচয়পত্র (NID)', titleEn: 'National ID (NID)', statusBn: 'যাচাইকৃত', statusEn: 'Verified', num: '1994********0421' },
    { id: 'bdris', icon: 'document', color: 'text-sky-600 bg-sky-100 dark:bg-sky-900/40 dark:text-sky-300', titleBn: 'জন্ম নিবন্ধন (BDRIS)', titleEn: 'Birth Registration', statusBn: 'যাচাইকৃত', statusEn: 'Verified', num: '199426******8812' },
    { id: 'passport', icon: 'passport', color: 'text-indigo-600 bg-indigo-100 dark:bg-indigo-900/40 dark:text-indigo-300', titleBn: 'ই-পাসপোর্ট', titleEn: 'e-Passport', statusBn: 'সক্রিয় (২০২৯ পর্যন্ত)', statusEn: 'Active (til 2029)', num: 'A08****92' },
    { id: 'etin', icon: 'coins', color: 'text-amber-600 bg-amber-100 dark:bg-amber-900/40 dark:text-amber-300', titleBn: 'ই-টিআইএন (e-TIN)', titleEn: 'e-TIN Certificate', statusBn: 'হালনাগাদ', statusEn: 'Updated', num: '5421****9012' },
    { id: 'dl', icon: 'car', color: 'text-rose-600 bg-rose-100 dark:bg-rose-900/40 dark:text-rose-300', titleBn: 'ড্রাইভিং লাইসেন্স', titleEn: 'Driving License', statusBn: 'নবায়ন আসন্ন', statusEn: 'Renewal Soon', num: 'DK-04****11' },
    { id: 'khatian', icon: 'map', color: 'text-teal-600 bg-teal-100 dark:bg-teal-900/40 dark:text-teal-300', titleBn: 'জমির খতিয়ান', titleEn: 'Land Khatian', statusBn: 'ই-পর্চা যুক্ত', statusEn: 'Linked', num: 'RS-412 / সাভার' },
    { id: 'pension', icon: 'hand-holding-usd', color: 'text-violet-600 bg-violet-100 dark:bg-violet-900/40 dark:text-violet-300', titleBn: 'সর্বজনীন পেনশন', titleEn: 'Universal Pension', statusBn: 'সুরক্ষা স্কিম', statusEn: 'Surokkha Scheme', num: 'PEN-2026-***7' },
  ];

  const trackerStages = [
    { icon: 'upload', labelBn: 'জমা', labelEn: 'Submitted', done: true, detailBn: 'অনলাইনে আবেদন ও ফি গ্রহণ সম্পন্ন (১৭ ডিসেম্বর ২০২৬)।', detailEn: 'Application & fee received online (17 Dec 2026).' },
    { icon: 'shield-check', labelBn: 'যাচাই', labelEn: 'Verified', done: true, detailBn: 'পুলিশ ও NID বায়োমেট্রিক যাচাই সফলভাবে সম্পন্ন।', detailEn: 'Police & NID biometric verification completed.' },
    { icon: 'award', labelBn: 'অনুমোদন', labelEn: 'Approval', done: false, current: true, detailBn: 'আঞ্চলিক পাসপোর্ট অফিসারের চূড়ান্ত অনুমোদনের অপেক্ষায়।', detailEn: 'Awaiting final approval from regional passport officer.' },
    { icon: 'rocket', labelBn: 'ডেলিভারি', labelEn: 'Delivery', done: false, detailBn: 'মুদ্রণ শেষে SMS নোটিফিকেশনের মাধ্যমে বিতরণ।', detailEn: 'Dispatch via SMS notification after printing.' },
  ];

  return (
    <section id="mygov" className="mx-auto max-w-portal px-4 py-8">
      <div className="portal-card p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-bd-border pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-bd-green-soft px-2.5 py-0.5 text-xs font-bold text-bd-green">
                <Fi name="badge-check" solid className="text-xs" />
                MyGov
              </span>
              <span className="rounded-full bg-bd-surface px-2.5 py-0.5 text-[10px] font-semibold text-bd-muted border border-bd-border">
                {pick(lang, 'উদাহরণমূলক ডেমো ড্যাশবোর্ড', 'Illustrative Demo Dashboard')}
              </span>
            </div>
            <h2 className="mt-1.5 text-xl sm:text-2xl font-bold">
              {pick(lang, 'মাইগভ ব্যক্তিগত নাগরিক ড্যাশবোর্ড', 'MyGov Personalized Citizen Dashboard')}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={openMyGovPage}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-bd-green bg-bd-green-soft px-4 py-2 text-xs sm:text-sm font-bold text-bd-green transition hover:bg-bd-green hover:text-white"
            >
              <Fi name="expand" className="text-xs" />
              <span>{pick(lang, 'পূর্ণাঙ্গ ড্যাশবোর্ড', 'Open Full Page')}</span>
            </button>
          {!loggedIn ? (
            <button
              type="button"
              onClick={() => {
                setLoggedIn(true);
                showToast(pick(lang, 'ডেমো পাসকি / 2FA সাইন-ইন সফল!', 'Demo Passkey / 2FA sign-in successful!'));
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-bd-green px-5 py-2.5 text-sm font-bold text-white shadow-md transition hover:scale-[1.02] hover:bg-bd-green-hover"
            >
              <Fi name="fingerprint" className="text-lg" />
              <span>{pick(lang, 'পাসকি / ২FA ডেমো লগইন', 'Passkey / 2FA Demo Login')}</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <div className="flex rounded-xl border border-bd-border bg-bd-surface p-1 text-xs">
                {[
                  { id: 'self', icon: 'user', bn: 'নিজ', en: 'Self' },
                  { id: 'parent', icon: 'users', bn: 'পিতা-মাতা', en: 'Parents' },
                  { id: 'child', icon: 'smile', bn: 'সন্তান', en: 'Child' },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setFamilyMember(m.id as 'self' | 'parent' | 'child')}
                    className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 font-semibold transition ${
                      familyMember === m.id ? 'bg-bd-green text-white shadow-sm' : 'text-bd-muted hover:text-bd-text'
                    }`}
                  >
                    {pick(lang, m.bn, m.en)}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setLoggedIn(false)}
                aria-label={pick(lang, 'লগআউট', 'Logout')}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-bd-border transition hover:border-bd-red hover:bg-bd-red-soft hover:text-bd-red"
              >
                <Fi name="sign-out-alt" className="text-sm" />
              </button>
            </div>
          )}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Unified Citizen Vault */}
          <div className="lg:col-span-8 space-y-5">
            <div>
              <h3 className="mb-3 flex items-center gap-2 text-sm font-bold">
                <Fi name="shield-check" className="text-base text-bd-green" />
                {pick(lang, 'একীভূত নাগরিক ভল্ট ও QR ডকুমেন্ট লকার', 'Unified Citizen Vault & QR Document Locker')}
                <span className="text-xs font-normal text-bd-muted">
                  ({familyMember === 'self' ? pick(lang, 'নিজ', 'Self') : familyMember === 'parent' ? pick(lang, 'পিতা-মাতা', 'Parents') : pick(lang, 'সন্তান', 'Child')})
                </span>
              </h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {vaultDocs.map((doc) => (
                  <div
                    key={doc.id}
                    className="group interactive-tile flex flex-col justify-between p-3.5"
                  >
                    <div className="flex items-start gap-3">
                      <span className={`icon-badge h-10 w-10 shrink-0 text-base transition-transform duration-200 group-hover:scale-110 ${doc.color}`}>
                        <Fi name={doc.icon} />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold">{pick(lang, doc.titleBn, doc.titleEn)}</p>
                        <p className="mt-0.5 text-[11px] font-mono text-bd-muted">{doc.num}</p>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 rounded-full bg-bd-green-soft px-2 py-0.5 text-[10px] font-bold text-bd-green">
                        <Fi name="check-circle" solid className="text-[10px]" />
                        {pick(lang, doc.statusBn, doc.statusEn)}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQrDoc(pick(lang, doc.titleBn, doc.titleEn))}
                        className="inline-flex items-center gap-1 rounded-lg border border-bd-green/30 bg-bd-card px-2 py-1 text-[11px] font-bold text-bd-green transition hover:bg-bd-green hover:text-white"
                      >
                        <Fi name="qrcode" className="text-xs" />
                        QR
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Application Tracker */}
            <div className="rounded-2xl border border-bd-border bg-bd-surface p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 text-sm font-bold">
                  <Fi name="passport" className="text-bd-green" />
                  {pick(lang, 'আবেদন ট্র্যাকার: ই-পাসপোর্ট নবায়ন (#EP-2026-4410)', 'Application Tracker: e-Passport Renewal (#EP-2026-4410)')}
                </h3>
                <span className="inline-flex items-center gap-1 rounded-full bg-bd-green-soft px-2.5 py-0.5 text-xs font-bold text-bd-green">
                  <Fi name="clock" className="text-[11px]" />
                  {pick(lang, 'SLA বাকি: ৪ দিন', 'SLA Left: 4 days')}
                </span>
              </div>

              <div className="relative mt-5 grid grid-cols-4 gap-2 text-center text-xs">
                <div className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-5 h-1 rounded-full bg-bd-border">
                  <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-bd-green to-emerald-400 transition-all duration-500" />
                </div>
                {trackerStages.map((step, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveStageIdx(idx)}
                    className="group relative flex flex-col items-center focus:outline-none"
                  >
                    <div
                      className={`z-10 flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold transition-transform duration-200 group-hover:scale-110 ${
                        step.done
                          ? 'bg-bd-green text-white shadow-md'
                          : step.current
                          ? 'border-2 border-bd-green bg-bd-card text-bd-green shadow-md ring-4 ring-bd-green/15'
                          : 'border border-bd-border bg-bd-card text-bd-muted'
                      } ${activeStageIdx === idx ? 'scale-110' : ''}`}
                    >
                      <Fi name={step.icon} />
                    </div>
                    <p className={`mt-1.5 font-semibold ${activeStageIdx === idx ? 'text-bd-green' : ''}`}>
                      {pick(lang, step.labelBn, step.labelEn)}
                    </p>
                  </button>
                ))}
              </div>

              <div className="animate-fade-in mt-4 rounded-xl border border-bd-border bg-bd-card p-3 text-xs text-bd-text flex items-start gap-2">
                <Fi name="info" className="mt-0.5 text-bd-green shrink-0" />
                <span>
                  <strong>{pick(lang, trackerStages[activeStageIdx].labelBn, trackerStages[activeStageIdx].labelEn)}:</strong>{' '}
                  {pick(lang, trackerStages[activeStageIdx].detailBn, trackerStages[activeStageIdx].detailEn)}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Renewals + My Area + Consent Log */}
          <div className="lg:col-span-4 space-y-4">
            <div className="rounded-2xl border border-bd-border bg-bd-surface p-4">
              <h3 className="flex items-center gap-2 text-sm font-bold">
                <Fi name="bell" className="text-bd-red" />
                {pick(lang, 'নবায়ন ও সময়সীমা অ্যালার্ট', 'Renewal & Deadline Alerts')}
              </h3>
              <ul className="mt-3 space-y-2.5 text-xs">
                {[
                  { key: 'passport', icon: 'car', labelBn: 'ড্রাইভিং লাইসেন্স নবায়ন', labelEn: 'Driving License Renewal', dueBn: '১৮ দিন বাকি', dueEn: '18 days left' },
                  { key: 'tax', icon: 'coins', labelBn: 'আয়কর রিটার্ন দাখিল', labelEn: 'Income Tax Return Filing', dueBn: '৩৪ দিন বাকি', dueEn: '34 days left' },
                  { key: 'license', icon: 'briefcase', labelBn: 'ট্রেড লাইসেন্স নবায়ন', labelEn: 'Trade License Renewal', dueBn: '৫৮ দিন বাকি', dueEn: '58 days left' },
                ].map((r) => (
                  <li key={r.key} className="flex items-center justify-between gap-2 rounded-xl bg-bd-card p-2.5 border border-bd-border transition hover:border-bd-green">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="icon-badge h-8 w-8 shrink-0 bg-bd-red-soft text-bd-red text-xs">
                        <Fi name={r.icon} />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-bold">{pick(lang, r.labelBn, r.labelEn)}</p>
                        <p className="text-[11px] font-semibold text-bd-red">{pick(lang, r.dueBn, r.dueEn)}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const next = !reminders[r.key];
                        setReminders((prev) => ({ ...prev, [r.key]: next }));
                        showToast(next ? pick(lang, 'SMS রিমাইন্ডার চালু হয়েছে', 'SMS reminder enabled') : pick(lang, 'SMS রিমাইন্ডার বন্ধ হয়েছে', 'SMS reminder disabled'));
                      }}
                      className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold transition ${
                        reminders[r.key] ? 'bg-bd-green text-white' : 'bg-bd-surface text-bd-muted border border-bd-border'
                      }`}
                    >
                      {reminders[r.key] ? pick(lang, 'SMS চালু', 'SMS ON') : pick(lang, 'বন্ধ', 'OFF')}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-bd-border bg-bd-surface p-4">
              <h3 className="flex items-center gap-2 text-sm font-bold">
                <Fi name="map-marker" className="text-bd-green" />
                {pick(lang, 'আমার এলাকা পিন্ড উইজেট', 'My Area Pinned Widget')}
              </h3>
              <p className="mt-1 text-xs text-bd-muted">
                {pick(lang, district.nameBn, district.nameEn)} · {selectedUpazila}
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-xl bg-bd-card p-3 border border-bd-border text-center">
                  <Fi name="building" className="text-bd-green" />
                  <p className="mt-1 text-bd-muted">{pick(lang, 'ডিজিটাল সেন্টার', 'UDC Centers')}</p>
                  <p className="text-lg font-bold text-bd-green">{formatNum(district.udcCount, lang)}</p>
                </div>
                <div className="rounded-xl bg-bd-card p-3 border border-bd-border text-center">
                  <Fi name="stethoscope" className="text-bd-green" />
                  <p className="mt-1 text-bd-muted">{pick(lang, 'সরকারি হাসপাতাল', 'Govt Hospitals')}</p>
                  <p className="text-lg font-bold text-bd-green">{formatNum(district.hospitalCount, lang)}</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-bd-border bg-bd-surface p-4 text-xs">
              <p className="flex items-center gap-2 font-bold">
                <Fi name="lock" className="text-bd-green" />
                {pick(lang, 'ডেটা অ্যাক্সেস কনসেন্ট লগ', 'Data Access Consent Log')}
              </p>
              <p className="mt-1.5 text-[11px] text-bd-muted">
                {pick(
                  lang,
                  'সর্বশেষ যাচাই: পাসপোর্ট অধিদপ্তর (NID) — ২২ ডিসেম্বর ২০২৬। সক্রিয় ডিভাইস: ১টি।',
                  'Last verified: DIP (NID) — 22 Dec 2026. Active sessions: 1 device.'
                )}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* QR Verification Modal */}
      {qrDoc && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setQrDoc(null)}
        >
          <div className="animate-fade-in w-full max-w-xs rounded-2xl border border-bd-border bg-bd-card p-6 text-center shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="flex items-center gap-1.5 text-sm font-bold">
                <Fi name="qrcode" className="text-bd-green" />
                {pick(lang, 'QR যাচাইকরণ কোড', 'QR Verification Code')}
              </h3>
              <button type="button" onClick={() => setQrDoc(null)} aria-label="Close" className="rounded-lg p-1 hover:bg-bd-surface">
                <Fi name="cross-small" className="text-lg" />
              </button>
            </div>
            <p className="text-xs font-medium text-bd-muted mb-4">{qrDoc}</p>
            <div className="mx-auto flex h-40 w-40 items-center justify-center rounded-2xl border-2 border-bd-green bg-white p-3 shadow-inner">
              <svg viewBox="0 0 100 100" className="h-full w-full" aria-label="QR verification preview">
                <rect x="6" y="6" width="26" height="26" fill="none" stroke="#006A4E" strokeWidth="6" />
                <rect x="14" y="14" width="10" height="10" fill="#006A4E" />
                <rect x="68" y="6" width="26" height="26" fill="none" stroke="#006A4E" strokeWidth="6" />
                <rect x="76" y="14" width="10" height="10" fill="#006A4E" />
                <rect x="6" y="68" width="26" height="26" fill="none" stroke="#006A4E" strokeWidth="6" />
                <rect x="14" y="76" width="10" height="10" fill="#006A4E" />
                <rect x="42" y="10" width="8" height="8" fill="#0F172A" />
                <rect x="42" y="24" width="8" height="16" fill="#0F172A" />
                <rect x="52" y="42" width="16" height="8" fill="#0F172A" />
                <rect x="12" y="44" width="22" height="8" fill="#0F172A" />
                <rect x="44" y="54" width="10" height="16" fill="#0F172A" />
                <rect x="64" y="62" width="24" height="10" fill="#0F172A" />
                <rect x="58" y="80" width="14" height="12" fill="#0F172A" />
                <rect x="78" y="80" width="12" height="12" fill="#006A4E" />
              </svg>
            </div>
            <p className="mt-3 text-[11px] text-bd-muted">
              {pick(lang, 'নমুনা এনক্রিপ্টেড ভেরিফিকেশন টোকেন', 'Sample encrypted verification token')}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
