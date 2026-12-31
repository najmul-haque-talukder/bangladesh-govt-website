import React, { useState } from 'react';
import { usePortal } from '../context/PortalContext';
import { DISTRICTS, SAMPLE_UPAZILAS } from '../data/districts';
import { TOURISM_ITEMS } from '../data/openApi';
import { TOURISM_DETAILS, SECTOR_DETAILS, DetailPopupItem } from '../data/richDetails';
import { DetailPopupModal } from './DetailPopupModal';
import { formatNum, pick } from '../utils/format';
import { Fi } from './Flaticon';

export const SectorsAndTourism: React.FC = () => {
  const { lang, selectedDistrictId, selectedUpazila, udcTokens, addUdcToken } = usePortal();
  const [udcService, setUdcService] = useState('জন্ম নিবন্ধন');
  const [udcDate, setUdcDate] = useState('2026-12-30');
  const [udcSlot, setUdcSlot] = useState('10:00 AM');
  const [mediaTab, setMediaTab] = useState<'photo' | 'video'>('photo');
  const [detailItem, setDetailItem] = useState<DetailPopupItem | null>(null);

  const currentDistrict = DISTRICTS.find((d) => d.id === selectedDistrictId) ?? DISTRICTS[0];

  const handleBookToken = (e: React.FormEvent) => {
    e.preventDefault();
    addUdcToken({
      location: `${pick(lang, currentDistrict.nameBn, currentDistrict.nameEn)} - ${selectedUpazila || (SAMPLE_UPAZILAS[currentDistrict.id]?.[0] ?? 'সদর')}`,
      service: udcService,
      date: udcDate,
      slot: udcSlot,
    });
  };

  return (
    <section id="sectors" className="mx-auto max-w-portal px-4 py-8 space-y-6">
      {/* Sector Value-Add Hubs */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <button
          type="button"
          onClick={() => setDetailItem(SECTOR_DETAILS.health)}
          className="group portal-card flex flex-col justify-between p-5 text-left transition hover:-translate-y-0.5 hover:border-bd-red/50 hover:shadow-md"
        >
          <div>
            <span className="icon-badge h-11 w-11 bg-bd-red-soft text-bd-red text-xl transition-transform group-hover:scale-110">
              <Fi name="pulse" />
            </span>
            <h3 className="mt-3 text-sm font-bold group-hover:text-bd-red">{pick(lang, 'টেলিমেডিসিন ও স্বাস্থ্য ডিরেক্টরি', 'Telemedicine & Health Hub')}</h3>
            <p className="mt-1.5 text-xs text-bd-muted">
              {pick(
                lang,
                `${currentDistrict.nameBn} জেলায় ${formatNum(currentDistrict.hospitalCount, lang)}টি সরকারি হাসপাতাল, ICU ও রক্তদাতা নেটওয়ার্ক (নমুনা)।`,
                `${currentDistrict.hospitalCount} govt hospitals, ICU & blood donor network in ${currentDistrict.nameEn}.`
              )}
            </p>
          </div>
          <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-bd-red">
            {pick(lang, 'বিস্তারিত তথ্য ও হটলাইন', 'Details & Hotline')}
            <Fi name="arrow-small-right" />
          </span>
        </button>

        <button
          type="button"
          onClick={() => setDetailItem(SECTOR_DETAILS.agri)}
          className="group portal-card flex flex-col justify-between p-5 text-left transition hover:-translate-y-0.5 hover:border-bd-green/60 hover:shadow-md"
        >
          <div>
            <span className="icon-badge h-11 w-11 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300 text-xl transition-transform group-hover:scale-110">
              <Fi name="seedling" />
            </span>
            <h3 className="mt-3 text-sm font-bold group-hover:text-bd-green">{pick(lang, 'স্মার্ট কৃষি, মৎস্য ও প্রাণিসম্পদ', 'Smart Agriculture Zone')}</h3>
            <p className="mt-1.5 text-xs text-bd-muted">
              {pick(
                lang,
                'ফসলের রোগ শনাক্তকরণ AI ডেমো, সার/বীজ বরাদ্দ ও আবহাওয়া ভিত্তিক সেচ পরামর্শ।',
                'Crop disease AI demo, fertilizer/seed allocations & weather-based farm tips.'
              )}
            </p>
          </div>
          <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-bd-green">
            {pick(lang, 'বিস্তারিত তথ্য ও ১৬১২৩', 'Details & 16123')}
            <Fi name="arrow-small-right" />
          </span>
        </button>

        <button
          type="button"
          onClick={() => setDetailItem(SECTOR_DETAILS.edu)}
          className="group portal-card flex flex-col justify-between p-5 text-left transition hover:-translate-y-0.5 hover:border-sky-500/60 hover:shadow-md"
        >
          <div>
            <span className="icon-badge h-11 w-11 bg-sky-100 text-sky-600 dark:bg-sky-900/40 dark:text-sky-300 text-xl transition-transform group-hover:scale-110">
              <Fi name="graduation-cap" />
            </span>
            <h3 className="mt-3 text-sm font-bold group-hover:text-sky-600 dark:group-hover:text-sky-400">{pick(lang, 'শিক্ষা, ফলাফল ও বৃত্তি হাব', 'Education & Scholarships')}</h3>
            <p className="mt-1.5 text-xs text-bd-muted">
              {pick(
                lang,
                'সকল বোর্ড পরীক্ষার ফলাফল, দেশি-বিদেশি বৃত্তি ও বিনামূল্যে সরকারি দক্ষতা কোর্স।',
                'Unified board results, domestic/foreign scholarships & free skill courses.'
              )}
            </p>
          </div>
          <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-sky-600 dark:text-sky-400">
            {pick(lang, 'বিস্তারিত তথ্য ও ১৬২২২', 'Details & 16222')}
            <Fi name="arrow-small-right" />
          </span>
        </button>

        {/* UDC Token Booking Mini-Widget */}
        <div className="rounded-2xl border border-bd-green/40 bg-gradient-to-br from-bd-green-soft to-bd-card p-5 shadow-sm">
          <h3 className="flex items-center gap-2 text-sm font-bold text-bd-green">
            <Fi name="ticket" className="text-base" />
            {pick(lang, 'ইউডিসি (UDC) সিরিয়াল টোকেন', 'UDC Queue Token Booking')}
          </h3>
          <form onSubmit={handleBookToken} className="mt-3 space-y-2 text-xs">
            <select value={udcService} onChange={(e) => setUdcService(e.target.value)} className="w-full rounded-xl border border-bd-border bg-bd-card p-2 font-semibold">
              <option>জন্ম নিবন্ধন</option>
              <option>ই-পর্চা আবেদন</option>
              <option>পাসপোর্ট ফরম পূরণ</option>
              <option>নাগরিকত্ব সনদ</option>
            </select>
            <div className="grid grid-cols-2 gap-1.5">
              <input type="date" value={udcDate} onChange={(e) => setUdcDate(e.target.value)} className="rounded-xl border border-bd-border bg-bd-card p-1.5" />
              <select value={udcSlot} onChange={(e) => setUdcSlot(e.target.value)} className="rounded-xl border border-bd-border bg-bd-card p-1.5 font-semibold">
                <option>10:00 AM</option>
                <option>11:30 AM</option>
                <option>02:30 PM</option>
              </select>
            </div>
            <button type="submit" className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-bd-green py-2.5 font-bold text-white shadow transition hover:bg-bd-green-hover">
              <Fi name="ticket" className="text-xs" />
              {pick(lang, 'ডিজিটাল টোকেন নিন', 'Generate Token')}
            </button>
          </form>
          {udcTokens.length > 0 && (
            <p className="mt-2.5 flex items-center gap-1 text-[11px] font-bold text-bd-green">
              <Fi name="check-circle" solid />
              {pick(lang, 'সর্বশেষ টোকেন:', 'Latest Token:')} {udcTokens[0].id} ({udcTokens[0].slot})
            </p>
          )}
        </div>
      </div>

      {/* Photo & Video Tourism Gallery: Beautiful Bangladesh - Land Of Stories */}
      <div id="tourism" className="portal-card p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold">
              <span className="icon-badge h-9 w-9 bg-bd-green-soft text-bd-green text-base">
                <Fi name="camera" />
              </span>
              Beautiful Bangladesh — Land Of Stories
            </h2>
            <p className="mt-1 text-xs text-bd-muted">
              {pick(lang, 'ভ্রমণ গ্যালারি, ৩৬০° ভার্চুয়াল ট্যুর ব্যাজ ও মৌসুমি ভ্রমণ পরিকল্পনা।', 'Featured destinations, 360° virtual tour badges & itinerary planning.')}
            </p>
          </div>
          <div className="flex gap-1 rounded-xl border border-bd-border bg-bd-surface p-1 text-xs">
            <button
              type="button"
              onClick={() => setMediaTab('photo')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-semibold transition ${
                mediaTab === 'photo' ? 'bg-bd-green text-white shadow-sm' : 'hover:text-bd-green'
              }`}
            >
              <Fi name="camera" className="text-xs" /> {pick(lang, 'ছবি', 'Photos')}
            </button>
            <button
              type="button"
              onClick={() => setMediaTab('video')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-semibold transition ${
                mediaTab === 'video' ? 'bg-bd-green text-white shadow-sm' : 'hover:text-bd-green'
              }`}
            >
              <Fi name="video-camera-alt" className="text-xs" /> {pick(lang, 'ভিডিও', 'Videos')}
            </button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {TOURISM_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                const rich = TOURISM_DETAILS[item.id];
                if (rich) setDetailItem(rich);
              }}
              className={`group relative flex h-56 flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br ${item.gradient} p-4 text-left text-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl`}
            >
              <img
                src={item.image}
                alt={pick(lang, item.nameBn, item.nameEn)}
                loading="lazy"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/35" aria-hidden="true" />
              <div className="relative z-10 flex items-center justify-between">
                {item.has360 ? (
                  <span className="rounded-full bg-black/45 px-2.5 py-0.5 text-[10px] font-bold backdrop-blur-sm">
                    360° Tour
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-black/40 px-2.5 py-0.5 text-[10px] font-semibold backdrop-blur-sm">
                    <Fi name={mediaTab === 'photo' ? 'camera' : 'video-camera-alt'} className="text-[10px]" />
                    {mediaTab === 'photo' ? pick(lang, 'ফটো', 'Photo') : pick(lang, 'ভিডিও', 'Video')}
                  </span>
                )}
                <Fi name="expand" className="text-xs opacity-80 transition group-hover:opacity-100" />
              </div>
              <div className="relative z-10">
                <h3 className="text-base font-bold drop-shadow">{pick(lang, item.nameBn, item.nameEn)}</h3>
                <p className="text-[11px] opacity-95 drop-shadow">{pick(lang, item.tagBn, item.tagEn)}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Rich Detail Popup Modal for Tourism & Sectors */}
      <DetailPopupModal item={detailItem} lang={lang} onClose={() => setDetailItem(null)} />
    </section>
  );
};
