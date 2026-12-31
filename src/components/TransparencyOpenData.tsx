import React, { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { usePortal } from '../context/PortalContext';
import { BUDGET_DATA, OPEN_API_ENDPOINTS } from '../data/openApi';
import { CANONICAL_OFFICES } from '../data/offices';
import { downloadTextFile, formatNum, pick } from '../utils/format';
import { Fi } from './Flaticon';

export const TransparencyOpenData: React.FC = () => {
  const { lang, pollVotes, votePoll, showToast } = usePortal();
  const [selectedEndpointId, setSelectedEndpointId] = useState(OPEN_API_ENDPOINTS[0].id);

  const activeEndpoint =
    OPEN_API_ENDPOINTS.find((e) => e.id === selectedEndpointId) ?? OPEN_API_ENDPOINTS[0];

  const topPerf = [...CANONICAL_OFFICES]
    .sort((a, b) => b.resolvedCount - a.resolvedCount)
    .slice(0, 6)
    .map((o) => ({
      name: o.code,
      resolved: Math.round(o.resolvedCount / 1000),
    }));

  const budgetChartData = BUDGET_DATA.map((b) => ({
    name: pick(lang, b.sectorBn.split(' ')[0], b.sectorEn.split(' ')[0]),
    FY25: b.fy25,
    FY26: b.fy26,
  }));

  const pollOptions = [
    { id: 'opt-ai', icon: 'robot', bn: 'বাংলা ভয়েস ও এআই সেবা সম্প্রসারণ', en: 'Expand Bangla Voice & AI Services', base: 42 },
    { id: 'opt-land', icon: 'map', bn: 'দ্রুত ই-মিউটেশন ও খতিয়ান যাচাই', en: 'Faster e-Mutation & Land Records', base: 34 },
    { id: 'opt-pay', icon: 'credit-card', bn: 'একক বিল পে ও ট্যাক্স অটো-ফিল', en: 'Single Bill Pay & Tax Auto-Fill', base: 24 },
  ];

  const voted = pollVotes['poll-2026'];

  return (
    <section id="transparency" className="mx-auto max-w-portal px-4 py-8 space-y-6">
      {/* Budget Explorer & Ministry Performance Charts */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="portal-card p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <span className="icon-badge h-8 w-8 bg-bd-green-soft text-bd-green text-sm">
                <Fi name="chart-histogram" />
              </span>
              {pick(lang, 'ইন্টারেক্টিভ জাতীয় বাজেট এক্সপ্লোরার', 'Interactive National Budget Explorer')}
            </h2>
            <span className="rounded-full bg-bd-surface px-2.5 py-0.5 text-[10px] font-semibold text-bd-muted border border-bd-border">
              {pick(lang, 'নমুনা (হাজার কোটি ৳)', 'Sample (B BDT)')}
            </span>
          </div>
          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={budgetChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.4} />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="FY25" fill="#94a3b8" radius={[6, 6, 0, 0]} />
                <Bar dataKey="FY26" fill="#006A4E" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="portal-card p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <span className="icon-badge h-8 w-8 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300 text-sm">
                <Fi name="award" />
              </span>
              {pick(lang, 'সেবা নিষ্পত্তি পারফরম্যান্স (শীর্ষ ৬ দপ্তর)', 'Service Performance (Top 6 Agencies)')}
            </h2>
            <span className="rounded-full bg-bd-surface px-2.5 py-0.5 text-[10px] font-semibold text-bd-muted border border-bd-border">
              {pick(lang, 'নমুনা (হাজার আবেদন)', 'Sample (K Apps)')}
            </span>
          </div>
          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topPerf}>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.4} />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="resolved" fill="#22B58E" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Open Data REST API Portal + Public Consultation Poll */}
      <div id="open-data" className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="portal-card p-5 sm:p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <span className="icon-badge h-8 w-8 bg-bd-green-soft text-bd-green text-sm">
                <Fi name="code-simple" />
              </span>
              {pick(lang, 'ওপেন ডেটা ও পাবলিক REST API পোর্টাল', 'Open Data & Public REST API Portal')}
            </h2>
            <div className="flex gap-1.5">
              {OPEN_API_ENDPOINTS.map((ep) => (
                <button
                  key={ep.id}
                  type="button"
                  onClick={() => setSelectedEndpointId(ep.id)}
                  className={`rounded-xl px-3 py-1 text-[11px] font-mono font-semibold transition ${
                    selectedEndpointId === ep.id ? 'bg-bd-green text-white shadow-sm' : 'border border-bd-border bg-bd-surface hover:border-bd-green'
                  }`}
                >
                  {ep.path.replace('/api/v1/', '')}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-bd-muted">
            <span className="font-mono font-semibold text-bd-green">GET https://bangladesh.gov.bd{activeEndpoint.path}</span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(`curl -s https://bangladesh.gov.bd${activeEndpoint.path}`);
                  showToast(pick(lang, 'cURL কমান্ড কপি করা হয়েছে', 'cURL snippet copied'));
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-bd-border px-2.5 py-1 font-semibold transition hover:border-bd-green"
              >
                <Fi name="copy" className="text-[11px]" /> cURL
              </button>
              <button
                type="button"
                onClick={() => {
                  downloadTextFile(
                    `${activeEndpoint.id}.json`,
                    JSON.stringify(activeEndpoint.payload, null, 2),
                    'application/json'
                  );
                  showToast(pick(lang, 'JSON ডেটাসেট ডাউনলোড হয়েছে', 'JSON dataset downloaded'));
                }}
                className="inline-flex items-center gap-1 rounded-lg bg-bd-green-soft px-2.5 py-1 font-bold text-bd-green transition hover:bg-bd-green hover:text-white"
              >
                <Fi name="download" className="text-[11px]" /> JSON
              </button>
            </div>
          </div>

          <pre className="mt-3 max-h-52 overflow-auto rounded-2xl bg-[#0F172A] p-4 text-[11px] text-emerald-300 font-mono shadow-inner">
            {JSON.stringify(activeEndpoint.payload, null, 2)}
          </pre>
        </div>

        <div className="portal-card p-5 sm:p-6 lg:col-span-5">
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <span className="icon-badge h-8 w-8 bg-bd-green-soft text-bd-green text-sm">
              <Fi name="vote-yea" />
            </span>
            {pick(lang, 'নাগরিক মতামত ও পাবলিক পোল', 'Public Consultation & Citizen Poll')}
          </h2>
          <p className="mt-1.5 text-xs text-bd-muted">
            {pick(
              lang,
              '২০২৭ সালে জাতীয় পোর্টালে কোন ফিচারটিকে অগ্রাধিকার দেওয়া উচিত?',
              'Which feature should be prioritized on the national portal next?'
            )}
          </p>
          <div className="mt-4 space-y-2.5">
            {pollOptions.map((opt) => {
              const isChosen = voted === opt.id;
              const pct = voted ? opt.base + (isChosen ? 4 : -2) : opt.base;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => votePoll('poll-2026', opt.id)}
                  className={`interactive-tile w-full p-3.5 text-left text-xs ${
                    isChosen ? 'border-bd-green bg-bd-green-soft shadow-sm' : ''
                  }`}
                >
                  <div className="flex items-center justify-between font-bold">
                    <span className="inline-flex items-center gap-2">
                      <Fi name={opt.icon} className="text-bd-green" />
                      {pick(lang, opt.bn, opt.en)}
                    </span>
                    {voted && <span className="text-bd-green">{formatNum(pct, lang)}%</span>}
                  </div>
                  {voted && (
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-bd-border">
                      <div className="h-full rounded-full bg-gradient-to-r from-bd-green to-emerald-400 transition-all duration-500" style={{ width: `${pct}%` }} />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
