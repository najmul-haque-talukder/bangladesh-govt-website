import React, { useMemo, useState } from 'react';
import { usePortal } from '../context/PortalContext';
import { DISTRICTS, DIVISIONS, SAMPLE_UPAZILAS } from '../data/districts';
import { OFFICE_TYPE_CATEGORIES } from '../data/offices';
import { SAMPLE_FORMS } from '../data/openApi';
import { downloadTextFile, formatNum, pick } from '../utils/format';
import { Fi } from './Flaticon';
import { BangladeshMap } from './BangladeshMap';

export const GisAndForms: React.FC = () => {
  const { lang, selectedDistrictId, setSelectedDistrictId, showToast } = usePortal();

  const [selectedDivId, setSelectedDivId] = useState<string>('dhaka');
  const [selectedOfficeType, setSelectedOfficeType] = useState<string>(OFFICE_TYPE_CATEGORIES[1]);
  const [portalFilterResult, setPortalFilterResult] = useState<string | null>(OFFICE_TYPE_CATEGORIES[1]);
  const [formQuery, setFormQuery] = useState('');

  // Fee Calculator state
  const [calcTab, setCalcTab] = useState<'passport' | 'land' | 'remit' | 'business'>('passport');
  const [ppPages, setPpPages] = useState<48 | 64>(48);
  const [ppYears, setPpYears] = useState<5 | 10>(5);
  const [ppDelivery, setPpDelivery] = useState<'regular' | 'express' | 'super'>('regular');

  const [landArea, setLandArea] = useState<'city' | 'municipality' | 'rural'>('city');
  const [deedValue, setDeedValue] = useState<number>(2000000);

  const [remitAmt, setRemitAmt] = useState<number>(1000);
  const [remitRate, setRemitRate] = useState<number>(119.5);

  const [bizType, setBizType] = useState<'sole' | 'ltd'>('sole');

  const activeDiv = DIVISIONS.find((d) => d.id === selectedDivId) ?? DIVISIONS[0];
  const divDistricts = useMemo(() => DISTRICTS.filter((d) => d.divisionId === selectedDivId), [selectedDivId]);
  const currentDistrict = useMemo(
    () => divDistricts.find((d) => d.id === selectedDistrictId) ?? divDistricts[0] ?? DISTRICTS[0],
    [divDistricts, selectedDistrictId]
  );
  const currentUpazilas = SAMPLE_UPAZILAS[currentDistrict.id] ?? ['সদর'];

  const handleSelectDivision = (divId: string) => {
    setSelectedDivId(divId);
    const firstDist = DISTRICTS.find((d) => d.divisionId === divId);
    if (firstDist) setSelectedDistrictId(firstDist.id);
  };
  const filteredForms = useMemo(() => {
    const q = formQuery.trim().toLowerCase();
    if (!q) return SAMPLE_FORMS;
    return SAMPLE_FORMS.filter((f) => `${f.titleBn} ${f.titleEn} ${f.officeBn} ${f.officeEn}`.toLowerCase().includes(q));
  }, [formQuery]);

  const passportFee = useMemo(() => {
    const base =
      ppPages === 48
        ? ppYears === 5
          ? { regular: 4025, express: 6325, super: 8625 }
          : { regular: 5750, express: 8050, super: 10350 }
        : ppYears === 5
        ? { regular: 6325, express: 8625, super: 12075 }
        : { regular: 8050, express: 10350, super: 13800 };
    return base[ppDelivery];
  }, [ppPages, ppYears, ppDelivery]);

  const landRegFee = useMemo(() => {
    const pct = landArea === 'city' ? 0.085 : landArea === 'municipality' ? 0.075 : 0.065;
    return Math.round(deedValue * pct);
  }, [landArea, deedValue]);

  const remitTotal = useMemo(() => {
    const baseBdt = remitAmt * remitRate;
    const incentive = baseBdt * 0.025;
    return { baseBdt: Math.round(baseBdt), incentive: Math.round(incentive), total: Math.round(baseBdt + incentive) };
  }, [remitAmt, remitRate]);

  return (
    <section id="gis-directory" className="mx-auto max-w-portal px-4 py-8 space-y-6">
      {/* Interactive GIS Map + 35-Category Portal Directory Filter */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="portal-card p-5 sm:p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="flex items-center gap-2 text-lg sm:text-xl font-bold">
                <span className="icon-badge h-9 w-9 bg-bd-green-soft text-bd-green text-base">
                  <Fi name="map" />
                </span>
                {pick(lang, 'ইন্টারেক্টিভ বাংলাদেশ GIS মানচিত্র', 'Interactive Bangladesh GIS Map')}
              </h2>
              <p className="mt-1 text-xs text-bd-muted">
                {pick(lang, '৮ বিভাগ → ৬৪ জেলা → ৫০২ উপজেলা → ৪,৫৬৮ ইউনিয়ন (নমুনা ডেটা)', '8 Divisions → 64 Districts → 502 Upazilas → 4,568 Unions')}
              </p>
            </div>
          </div>

          <div className="mt-4 space-y-4">
            <BangladeshMap
              divisions={DIVISIONS}
              selectedDivId={selectedDivId}
              onSelectDivision={handleSelectDivision}
              onSelectDistrict={setSelectedDistrictId}
              lang={lang}
            />

            <div className="grid grid-cols-1 gap-3 md:grid-cols-12 items-stretch">
              <div className="rounded-2xl border border-bd-border bg-bd-surface p-4 md:col-span-6">
                <p className="flex items-center gap-1 text-xs font-bold text-bd-green">
                  <Fi name="map-marker" className="text-xs" />
                  {pick(lang, 'নির্বাচিত বিভাগ', 'Selected Division')}
                </p>
                <h3 className="mt-1 text-lg font-bold">{pick(lang, activeDiv.nameBn, activeDiv.nameEn)}</h3>
                <div className="mt-2.5 grid grid-cols-2 gap-2 text-xs">
                  <div className="rounded-xl bg-bd-card p-2.5 border border-bd-border">
                    <span className="text-bd-muted">{pick(lang, 'জেলা', 'Districts')}: </span>
                    <strong className="text-bd-green">{formatNum(activeDiv.totalDistricts, lang)}</strong>
                  </div>
                  <div className="rounded-xl bg-bd-card p-2.5 border border-bd-border">
                    <span className="text-bd-muted">{pick(lang, 'উপজেলা', 'Upazilas')}: </span>
                    <strong className="text-bd-green">{formatNum(activeDiv.totalUpazilas, lang)}</strong>
                  </div>
                  <div className="rounded-xl bg-bd-card p-2.5 border border-bd-border">
                    <span className="text-bd-muted">{pick(lang, 'ইউনিয়ন', 'Unions')}: </span>
                    <strong className="text-bd-green">{formatNum(activeDiv.totalUnions, lang)}</strong>
                  </div>
                  <div className="rounded-xl bg-bd-card p-2.5 border border-bd-border">
                    <span className="text-bd-muted">{pick(lang, 'অফিস', 'Offices')}: </span>
                    <strong className="text-bd-green">{formatNum(activeDiv.totalOffices, lang)}</strong>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-bd-border bg-bd-surface p-4 space-y-2.5 md:col-span-6">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold text-bd-muted">
                    {pick(lang, `জেলা পোর্টাল (${formatNum(divDistricts.length, lang)}টি):`, `District Portals (${divDistricts.length}):`)}
                  </p>
                  <span className="text-[11px] font-semibold text-bd-green">
                    {pick(lang, `${currentDistrict.nameBn}: ${formatNum(currentUpazilas.length, lang)}টি উপজেলা`, `${currentDistrict.nameEn}: ${currentUpazilas.length} Upazilas`)}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto pr-1">
                  {divDistricts.map((dist) => (
                    <button
                      key={dist.id}
                      type="button"
                      onClick={() => setSelectedDistrictId(dist.id)}
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition ${
                        currentDistrict.id === dist.id ? 'bg-bd-green text-white shadow-sm' : 'border border-bd-border bg-bd-card hover:border-bd-green'
                      }`}
                    >
                      <Fi name="map-marker" className="text-[10px]" />
                      {pick(lang, dist.nameBn, dist.nameEn)}
                    </button>
                  ))}
                </div>
                <div className="border-t border-bd-border pt-2 space-y-1.5">
                  <p className="text-[11px] font-semibold text-bd-muted">
                    {pick(lang, `${currentDistrict.nameBn} — সাক্ষরতার হার ${formatNum(currentDistrict.literacyRate, lang)}% · উপজেলাসমূহ:`, `${currentDistrict.nameEn} — Literacy ${currentDistrict.literacyRate}% · Upazilas:`)}
                  </p>
                  <div className="flex flex-wrap gap-1 max-h-24 overflow-y-auto pr-1">
                    {currentUpazilas.map((upa) => (
                      <span
                        key={upa}
                        className="rounded-md border border-bd-border bg-bd-card px-2 py-0.5 text-[11px] text-bd-text"
                      >
                        {upa}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Exact 35-Category National Portal Filter */}
        <div className="portal-card flex flex-col justify-between p-5 sm:p-6 lg:col-span-5">
          <div>
            <h2 className="flex items-center gap-2 text-lg sm:text-xl font-bold">
              <span className="icon-badge h-9 w-9 bg-sky-100 text-sky-600 dark:bg-sky-900/40 dark:text-sky-300 text-base">
                <Fi name="layers" />
              </span>
              {pick(lang, 'সকল জাতীয় বাতায়ন (৩৫টি ধরন)', 'All National Portals (35 Categories)')}
            </h2>
            <p className="mt-1.5 text-xs text-bd-muted">
              {pick(
                lang,
                'মন্ত্রণালয়, অধিদপ্তর, জেলা, উপজেলা, ইউনিয়ন ও বিদেশী মিশনসহ ৩৫টি অফিস ধরন অনুযায়ী ফিল্টার করুন।',
                'Filter across all 35 exact official office type categories.'
              )}
            </p>

            <div className="mt-4 flex flex-col sm:flex-row gap-2">
              <select
                value={selectedOfficeType}
                onChange={(e) => setSelectedOfficeType(e.target.value)}
                aria-label={pick(lang, 'অফিসের ধরন নির্বাচন করুন', 'Select Office Type')}
                className="flex-1 rounded-xl border border-bd-border bg-bd-surface px-3 py-2.5 text-sm font-medium outline-none focus:border-bd-green"
              >
                {OFFICE_TYPE_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => {
                  setPortalFilterResult(selectedOfficeType);
                  showToast(pick(lang, `"${selectedOfficeType}" ক্যাটাগরির পোর্টাল লোড হয়েছে`, `Loaded "${selectedOfficeType}" portals`));
                }}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-bd-green px-6 py-2.5 text-sm font-bold text-white shadow transition hover:bg-bd-green-hover"
              >
                <Fi name="filter" className="text-xs" />
                {pick(lang, 'দেখুন', 'View')}
              </button>
            </div>

            {portalFilterResult && (
              <div className="animate-fade-in mt-4 space-y-3">
                <div className="rounded-xl border border-bd-green bg-bd-green-soft p-3.5 text-xs">
                  <p className="flex items-center gap-1.5 font-bold text-bd-green">
                    <Fi name="check-circle" solid />
                    {pick(lang, 'নির্বাচিত ধরন:', 'Selected Category:')} {portalFilterResult}
                  </p>
                  <p className="mt-1 text-bd-text">
                    {pick(
                      lang,
                      'সক্রিয় নমুনা পোর্টাল তালিকা (জাতীয় ডিরেক্টরি API-এর সাথে সংযুক্ত):',
                      'Active sample portals linked to the national directory API:'
                    )}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs">
                  {[
                    { bn: 'জনপ্রশাসন মন্ত্রণালয়', en: 'Ministry of Public Administration', url: 'https://mopa.gov.bd/', code: 'MOPA' },
                    { bn: 'অর্থ মন্ত্রণালয়', en: 'Ministry of Finance', url: 'https://mof.gov.bd/', code: 'MOF' },
                    { bn: 'স্বাস্থ্য ও পরিবার কল্যাণ মন্ত্রণালয়', en: 'Ministry of Health & Family Welfare', url: 'https://mohfw.gov.bd/', code: 'MOHFW' },
                    { bn: 'শিক্ষা মন্ত্রণালয়', en: 'Ministry of Education', url: 'https://moedu.gov.bd/', code: 'MOEDU' },
                    { bn: 'ভূমি মন্ত্রণালয়', en: 'Ministry of Land', url: 'https://minland.gov.bd/', code: 'MINLAND' },
                    { bn: 'কৃষি মন্ত্রণালয়', en: 'Ministry of Agriculture', url: 'https://moa.gov.bd/', code: 'MOA' },
                  ].map((item) => (
                    <a
                      key={item.code}
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="interactive-tile flex items-center justify-between gap-2 px-3 py-2.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-bold text-bd-text">{pick(lang, item.bn, item.en)}</p>
                        <p className="text-[10px] font-mono text-bd-muted">{item.code}</p>
                      </div>
                      <Fi name="arrow-up-right-from-square" className="shrink-0 text-[10px] text-bd-green" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-4 flex items-center gap-2 rounded-xl border border-bd-border bg-bd-surface p-3 text-xs text-bd-muted">
            <Fi name="badge-check" solid className="text-bd-green" />
            <span>
              {pick(
                lang,
                `মোট অফিস ক্যাটাগরি: ${formatNum(OFFICE_TYPE_CATEGORIES.length, lang)} টি (১০০% সংরক্ষিত)`,
                `Total Office Categories: ${OFFICE_TYPE_CATEGORIES.length} (100% preserved)`
              )}
            </span>
          </div>
        </div>
      </div>

      {/* Smart Forms Library + Interactive Fee Calculator */}
      <div id="forms-calc" className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="portal-card p-5 sm:p-6 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <span className="icon-badge h-8 w-8 bg-bd-green-soft text-bd-green text-sm">
                <Fi name="document" />
              </span>
              {pick(lang, 'স্মার্ট ফরমস লাইব্রেরি', 'Smart Forms Library')}
            </h2>
            <div className="relative w-48">
              <Fi name="search" className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-bd-muted" />
              <input
                type="text"
                value={formQuery}
                onChange={(e) => setFormQuery(e.target.value)}
                placeholder={pick(lang, 'ফরম খুঁজুন...', 'Search forms...')}
                className="w-full rounded-lg border border-bd-border bg-bd-surface py-1.5 pl-8 pr-2.5 text-xs outline-none focus:border-bd-green"
              />
            </div>
          </div>

          <div className="mt-4 space-y-2.5">
            {filteredForms.map((f) => (
              <div key={f.id} className="interactive-tile flex items-center justify-between gap-3 p-3">
                <div className="min-w-0">
                  <p className="truncate text-xs sm:text-sm font-bold">{pick(lang, f.titleBn, f.titleEn)}</p>
                  <p className="text-[11px] text-bd-muted">
                    {pick(lang, f.officeBn, f.officeEn)} · {formatNum(f.pages, lang)} {pick(lang, 'পৃষ্ঠা', 'pages')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    downloadTextFile(
                      `${f.id}.txt`,
                      `${f.titleBn}\n${f.titleEn}\nOffice: ${f.officeEn}\nNote: Sample downloadable form template from bangladesh.gov.bd Super-Portal Demo.`
                    );
                    showToast(pick(lang, 'নমুনা ফরম ডাউনলোড হয়েছে', 'Sample form downloaded'));
                  }}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-bd-green-soft px-3 py-2 text-xs font-bold text-bd-green transition hover:bg-bd-green hover:text-white"
                >
                  <Fi name="download" className="text-xs" />
                  {pick(lang, 'ডাউনলোড', 'Download')}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Fee & Cost Calculator with Interactive Sliders */}
        <div className="portal-card p-5 sm:p-6 lg:col-span-6">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <span className="icon-badge h-8 w-8 bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300 text-sm">
                <Fi name="calculator" />
              </span>
              {pick(lang, 'ইন্টারেক্টিভ ফি ক্যালকুলেটর', 'Interactive Fee Estimator')}
            </h2>
            <span className="rounded-full bg-bd-surface px-2.5 py-0.5 text-[10px] font-semibold text-bd-muted border border-bd-border">
              {pick(lang, 'আনুমানিক নমুনা', 'Illustrative')}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {[
              { id: 'passport', icon: 'passport', bn: 'পাসপোর্ট', en: 'Passport' },
              { id: 'land', icon: 'map', bn: 'জমি রেজিস্ট্রেশন', en: 'Land Reg.' },
              { id: 'remit', icon: 'plane', bn: 'রেমিট্যান্স', en: 'Remittance' },
              { id: 'business', icon: 'briefcase', bn: 'ব্যবসা/ভ্যাট', en: 'Business/VAT' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setCalcTab(t.id as typeof calcTab)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  calcTab === t.id ? 'bg-bd-green text-white shadow-sm' : 'border border-bd-border bg-bd-surface hover:border-bd-green'
                }`}
              >
                <Fi name={t.icon} className="text-[11px]" />
                {pick(lang, t.bn, t.en)}
              </button>
            ))}
          </div>

          <div className="mt-4 rounded-2xl border border-bd-border bg-bd-surface p-4 text-xs space-y-3">
            {calcTab === 'passport' && (
              <>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="font-semibold text-bd-muted">{pick(lang, 'পৃষ্ঠা', 'Pages')}</label>
                    <select value={ppPages} onChange={(e) => setPpPages(Number(e.target.value) as 48 | 64)} className="mt-1 w-full rounded-xl border border-bd-border bg-bd-card p-2 font-semibold">
                      <option value={48}>{formatNum(48, lang)}</option>
                      <option value={64}>{formatNum(64, lang)}</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-semibold text-bd-muted">{pick(lang, 'মেয়াদ', 'Validity')}</label>
                    <select value={ppYears} onChange={(e) => setPpYears(Number(e.target.value) as 5 | 10)} className="mt-1 w-full rounded-xl border border-bd-border bg-bd-card p-2 font-semibold">
                      <option value={5}>{formatNum(5, lang)} {pick(lang, 'বছর', 'yrs')}</option>
                      <option value={10}>{formatNum(10, lang)} {pick(lang, 'বছর', 'yrs')}</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-semibold text-bd-muted">{pick(lang, 'ডেলিভারি', 'Delivery')}</label>
                    <select value={ppDelivery} onChange={(e) => setPpDelivery(e.target.value as 'regular' | 'express' | 'super')} className="mt-1 w-full rounded-xl border border-bd-border bg-bd-card p-2 font-semibold">
                      <option value="regular">{pick(lang, 'সাধারণ', 'Regular')}</option>
                      <option value="express">{pick(lang, 'জরুরি', 'Express')}</option>
                      <option value="super">{pick(lang, 'অতি জরুরি', 'Super')}</option>
                    </select>
                  </div>
                </div>
                <div className="rounded-xl bg-bd-green-soft p-4 text-center border border-bd-green/20">
                  <p className="text-bd-muted">{pick(lang, 'আনুমানিক ভ্যাটসহ ফি', 'Estimated Fee incl. VAT')}</p>
                  <p className="mt-1 text-3xl font-bold text-bd-green tabular-nums">৳ {formatNum(passportFee, lang)}</p>
                </div>
              </>
            )}

            {calcTab === 'land' && (
              <>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="font-semibold text-bd-muted">{pick(lang, 'এলাকার ধরন', 'Area Type')}</label>
                    <select value={landArea} onChange={(e) => setLandArea(e.target.value as 'city' | 'municipality' | 'rural')} className="mt-1 w-full rounded-xl border border-bd-border bg-bd-card p-2 font-semibold">
                      <option value="city">{pick(lang, 'সিটি কর্পোরেশন (৮.৫%)', 'City Corp (8.5%)')}</option>
                      <option value="municipality">{pick(lang, 'পৌরসভা (৭.৫%)', 'Municipality (7.5%)')}</option>
                      <option value="rural">{pick(lang, 'ইউনিয়ন/গ্রাম (৬.৫%)', 'Rural (6.5%)')}</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-semibold text-bd-muted">{pick(lang, 'দলিল মূল্য (৳)', 'Deed Value (৳)')}</label>
                    <input type="number" value={deedValue} onChange={(e) => setDeedValue(Number(e.target.value) || 0)} className="mt-1 w-full rounded-xl border border-bd-border bg-bd-card p-2 font-mono font-semibold" />
                  </div>
                </div>
                <input
                  type="range"
                  min={500000}
                  max={20000000}
                  step={100000}
                  value={deedValue}
                  onChange={(e) => setDeedValue(Number(e.target.value))}
                  className="w-full accent-[#006A4E]"
                />
                <div className="rounded-xl bg-bd-green-soft p-4 text-center border border-bd-green/20">
                  <p className="text-bd-muted">{pick(lang, 'আনুমানিক রেজিস্ট্রেশন ও স্ট্যাম্প ডিউটি', 'Est. Stamp & Reg. Duty')}</p>
                  <p className="mt-1 text-3xl font-bold text-bd-green tabular-nums">৳ {formatNum(landRegFee, lang)}</p>
                </div>
              </>
            )}

            {calcTab === 'remit' && (
              <>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="font-semibold text-bd-muted">{pick(lang, 'পরিমাণ (বিদেশি মুদ্রা)', 'Amount (FX)')}</label>
                    <input type="number" value={remitAmt} onChange={(e) => setRemitAmt(Number(e.target.value) || 0)} className="mt-1 w-full rounded-xl border border-bd-border bg-bd-card p-2 font-mono font-semibold" />
                  </div>
                  <div>
                    <label className="font-semibold text-bd-muted">{pick(lang, 'বিনিময় হার (৳)', 'Exchange Rate (৳)')}</label>
                    <input type="number" step="0.1" value={remitRate} onChange={(e) => setRemitRate(Number(e.target.value) || 0)} className="mt-1 w-full rounded-xl border border-bd-border bg-bd-card p-2 font-mono font-semibold" />
                  </div>
                </div>
                <input
                  type="range"
                  min={100}
                  max={10000}
                  step={100}
                  value={remitAmt}
                  onChange={(e) => setRemitAmt(Number(e.target.value))}
                  className="w-full accent-[#006A4E]"
                />
                <div className="rounded-xl bg-bd-green-soft p-4 text-center border border-bd-green/20">
                  <p className="text-bd-muted">{pick(lang, `২.৫% প্রণোদনাসহ মোট (+৳ ${formatNum(remitTotal.incentive, lang)})`, `Total with 2.5% Incentive (+৳${remitTotal.incentive})`)}</p>
                  <p className="mt-1 text-3xl font-bold text-bd-green tabular-nums">৳ {formatNum(remitTotal.total, lang)}</p>
                </div>
              </>
            )}

            {calcTab === 'business' && (
              <>
                <div className="flex gap-2">
                  <button type="button" onClick={() => setBizType('sole')} className={`flex-1 rounded-xl border p-3 font-bold transition ${bizType === 'sole' ? 'border-bd-green bg-bd-green-soft text-bd-green' : 'border-bd-border bg-bd-card'}`}>
                    {pick(lang, 'একক মালিকানা (Sole)', 'Sole Proprietorship')}
                  </button>
                  <button type="button" onClick={() => setBizType('ltd')} className={`flex-1 rounded-xl border p-3 font-bold transition ${bizType === 'ltd' ? 'border-bd-green bg-bd-green-soft text-bd-green' : 'border-bd-border bg-bd-card'}`}>
                    {pick(lang, 'প্রাইভেট লিমিটেড (Ltd.)', 'Private Limited')}
                  </button>
                </div>
                <div className="rounded-xl bg-bd-green-soft p-4 text-center border border-bd-green/20">
                  <p className="text-bd-muted">{pick(lang, 'আনুমানিক প্রাথমিক সেটআপ খরচ', 'Est. Initial Setup Cost')}</p>
                  <p className="mt-1 text-3xl font-bold text-bd-green tabular-nums">
                    ৳ {formatNum(bizType === 'sole' ? 3500 : 28500, lang)}
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
