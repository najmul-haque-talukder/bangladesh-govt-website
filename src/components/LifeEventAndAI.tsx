import React, { useEffect, useRef, useState } from 'react';
import { usePortal } from '../context/PortalContext';
import { LIFE_EVENTS, SAMPLE_LAWS, VERIFIED_MEMOS } from '../data/openApi';
import { formatNum, pick } from '../utils/format';
import { Fi } from './Flaticon';

const LIFE_ICONS = ['heart', 'graduation-cap', 'briefcase', 'passport', 'map', 'hand-holding-usd', 'plane', 'shield-check'];

interface AiMessage {
  id: string;
  role: 'user' | 'bot';
  text: string;
  time: string;
  hotline?: string;
  serviceId?: string;
  serviceLabelBn?: string;
  serviceLabelEn?: string;
  tips?: string[];
}

type Dialect = 'প্রমিত বাংলা' | 'চট্টগ্রাম' | 'সিলেট' | 'বরিশাল' | 'রংপুর';

const DIALECT_GREETING: Record<Dialect, string> = {
  'প্রমিত বাংলা': 'আসসালামু আলাইকুম! আমি আপনার বাংলা সরকারি সেবা সহকারী।',
  'চট্টগ্রাম': 'আসসালামু আলাইকুম! আঁই আঁরার বাংলা সরকারি সেবা সহকারী।',
  'সিলেট': 'আসসালামু আলাইকুম! আমি আপনারার বাংলা সরকারি সেবা সহকারী।',
  'বরিশাল': 'আসসালামু আলাইকুম! মুই আপনাগো বাংলা সরকারি সেবা সহকারী।',
  'রংপুর': 'আসসালামু আলাইকুম! মুই তোমার বাংলা সরকারি সেবা সহকারী।',
};

const QUICK_PROMPTS = [
  { icon: 'passport', labelBn: 'ই-পাসপোর্ট রিনিউ', q: 'ই-পাসপোর্ট রিনিউ করতে কী লাগবে ও ফি কত?' },
  { icon: 'map', labelBn: 'জমির নামজারি', q: 'জমির নামজারি ও খতিয়ান কীভাবে করব?' },
  { icon: 'id-badge', labelBn: 'জন্ম নিবন্ধন', q: 'জন্ম নিবন্ধন অনলাইনে কীভাবে করব?' },
  { icon: 'coins', labelBn: 'আয়কর / e-TIN', q: 'অনলাইনে আয়কর রিটার্ন ও e-TIN কীভাবে করব?' },
  { icon: 'briefcase', labelBn: 'সরকারি চাকরি', q: 'নতুন সরকারি নিয়োগ ও বিসিএস বিজ্ঞপ্তি কোথায় পাব?' },
  { icon: 'shield-check', labelBn: 'সর্বজনীন পেনশন', q: 'সর্বজনীন পেনশন স্কিমে কীভাবে নিবন্ধন করব?' },
  { icon: 'stethoscope', labelBn: 'টিকা ও স্বাস্থ্য', q: 'টিকা কার্ড ও সরকারি স্বাস্থ্যসেবা কোথায় পাব?' },
  { icon: 'phone-call', labelBn: 'জরুরি হটলাইন', q: 'জরুরি পুলিশ, ফায়ার সার্ভিস ও তথ্য হটলাইন নম্বর কী?' },
];

const getNowTime = () => {
  try {
    return new Date().toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' });
  } catch {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }
};

function buildAiReply(rawText: string): AiMessage {
  const lower = rawText.toLowerCase();
  const base = { id: `bot-${Date.now()}-${Math.random()}`, role: 'bot' as const, time: getNowTime() };

  if (lower.includes('পাসপোর্ট') || lower.includes('passport') || lower.includes('ভিসা') || lower.includes('visa')) {
    return {
      ...base,
      text: `ই-পাসপোর্ট আবেদন বা নবায়নের জন্য অনলাইনে ফরম পূরণ করে সরকারি এ-চালান বা ekPay-এ ফি পরিশোধ করুন এবং নির্ধারিত তারিখে বায়োমেট্রিক দিন।`,
      tips: ['৪৮ পৃষ্ঠা ৫ বছর (সাধারণ): ৳ ৪,০২৫', '৪৮ পৃষ্ঠা ১০ বছর (সাধারণ): ৳ ৫,৭৫০', 'কাগজপত্র: NID/জন্ম সনদ ও পুরোনো পাসপোর্ট (নবায়নে)'],
      hotline: '16445',
      serviceId: 'svc-passport',
      serviceLabelBn: 'ই-পাসপোর্ট পাতা খুলুন',
      serviceLabelEn: 'Open e-Passport Page',
    };
  }
  if (lower.includes('জমি') || lower.includes('নামজারি') || lower.includes('খতিয়ান') || lower.includes('পর্চা') || lower.includes('bhumi') || lower.includes('land')) {
    return {
      ...base,
      text: `জমির ই-মিউটেশন (নামজারি) ও ই-পর্চার জন্য ভূমি পোর্টালে অনলাইনে আবেদন করা যায়। অনুমোদনের সময়সীমা সাধারণত ২৮ কার্যদিবস।`,
      tips: ['প্রয়োজনীয় কাগজ: দলিল, খতিয়ান, খাজনা রসিদ ও NID', 'অনলাইন আবেদন ও ট্র্যাকিং: mutation.land.gov.bd'],
      hotline: '16122',
      serviceId: 'svc-khatian',
      serviceLabelBn: 'ই-পর্চা ও খতিয়ান পাতা',
      serviceLabelEn: 'Open e-Porcha Page',
    };
  }
  if (lower.includes('জন্ম') || lower.includes('birth') || lower.includes('নিবন্ধন') || lower.includes('nid')) {
    return {
      ...base,
      text: `নতুন জন্ম নিবন্ধন বা সংশোধনের জন্য অনলাইন নিবন্ধন পোর্টালে আবেদন জমা দিয়ে নিকটস্থ ইউনিয়ন/পৌরসভা/সিটি কর্পোরেশনে যাচাই সম্পন্ন করুন।`,
      tips: ['কাগজপত্র: হাসপাতালের ছাড়পত্র বা টিকা কার্ড, পিতামাতার NID', 'ফি: ০–৪৫ দিন পর্যন্ত সম্পূর্ণ বিনামূল্যে'],
      hotline: '333',
      serviceId: 'svc-registration',
      serviceLabelBn: 'অনলাইন নিবন্ধন পাতা',
      serviceLabelEn: 'Open Registration Page',
    };
  }
  if (lower.includes('ট্যাক্স') || lower.includes('আয়কর') || lower.includes('tax') || lower.includes('nbr') || lower.includes('tin')) {
    return {
      ...base,
      text: `ঘরে বসেই বিনামূল্যে e-TIN সনদ গ্রহণ এবং অনলাইনে ই-রিটার্ন দাখিল করা যায়।`,
      tips: ['প্রয়োজনীয় তথ্য: NID, মোবাইল নম্বর ও আয়ের বিবরণী', 'চালান পরিশোধ: ekPay / A-Challan / ব্যাংক কার্ড'],
      hotline: '16555',
      serviceId: 'svc-tax',
      serviceLabelBn: 'আয়কর সেবা পাতা',
      serviceLabelEn: 'Open Income Tax Page',
    };
  }
  if (lower.includes('চাকরি') || lower.includes('নিয়োগ') || lower.includes('বিসিএস') || lower.includes('job') || lower.includes('bcs')) {
    return {
      ...base,
      text: `বিসিএস, নন-ক্যাডার ও সকল সরকারি চাকরির বিজ্ঞপ্তি, আবেদন লিঙ্ক, বেতন স্কেল ও শেষ তারিখ আমাদের নিয়োগ পাতায় পাবেন।`,
      tips: ['ছবি: ৩০০×৩০০ পিক্সেল | স্বাক্ষর: ৩০০×৮০ পিক্সেল', 'ফি পরিশোধ: টেলিটক / মোবাইল ব্যাংকিং'],
      hotline: '333',
      serviceId: 'svc-jobs',
      serviceLabelBn: 'নিয়োগ সংক্রান্ত পাতা',
      serviceLabelEn: 'Open Jobs Page',
    };
  }
  if (lower.includes('পেনশন') || lower.includes('pension')) {
    return {
      ...base,
      text: `সর্বজনীন পেনশন স্কিমে (প্রবাস, প্রগতি, সুরক্ষা, সমতা) ১৮–৫০ বছর বয়সী যেকোনো নাগরিক অনলাইনে নিবন্ধন করতে পারবেন।`,
      tips: ['প্রয়োজনীয়: NID নম্বর, মোবাইল নম্বর ও ব্যাংক একাউন্ট তথ্য', 'মাসিক কিস্তি: মোবাইল ব্যাংকিং বা অনলাইন ব্যাংকে জমা'],
      hotline: '333',
      serviceId: 'svc-pension',
      serviceLabelBn: 'পেনশন স্কিম পাতা',
      serviceLabelEn: 'Open Pension Page',
    };
  }
  if (lower.includes('টিকা') || lower.includes('স্বাস্থ্য') || lower.includes('tika') || lower.includes('health') || lower.includes('ডাক্তার')) {
    return {
      ...base,
      text: `ইপিআই টিকা, মাতৃসেবা ও সরকারি স্বাস্থ্য বাতায়নের জন্য ২৪/৭ ১৬২৬৩ নম্বরে বিনামূল্যে বিশেষজ্ঞ ডাক্তারের পরামর্শ নিতে পারেন।`,
      tips: ['টিকা কার্ডের জন্য জন্ম নিবন্ধন বা NID সাথে রাখুন', 'নিকটস্থ কমিউনিটি ক্লিনিক বা উপজেলা স্বাস্থ্য কমপ্লেক্স'],
      hotline: '16263',
      serviceId: 'svc-health',
      serviceLabelBn: 'স্বাস্থ্য বিষয়ক পাতা',
      serviceLabelEn: 'Open Health Page',
    };
  }
  if (lower.includes('জরুরি') || lower.includes('পুলিশ') || lower.includes('ফায়ার') || lower.includes('999') || lower.includes('হটলাইন') || lower.includes('অ্যাম্বুলেন্স')) {
    return {
      ...base,
      text: `যেকোনো জরুরি পরিস্থিতিতে ২৪ ঘণ্টা টোল-ফ্রি হটলাইনগুলোতে কল করুন:`,
      tips: ['৯৯৯ — পুলিশ, ফায়ার সার্ভিস ও অ্যাম্বুলেন্স', '৩৩৩ — জাতীয় তথ্য ও সেবা', '১০৯ — নারী ও শিশু নির্যাতন প্রতিরোধ', '১৬১২৩ — কৃষি ও মৎস্য পরামর্শ'],
      hotline: '999',
    };
  }

  return {
    ...base,
    text: `"${rawText}" সম্পর্কে সরাসরি তথ্য ও সহায়তার জন্য জাতীয় তথ্য বাতায়নের ৩৩৩ হটলাইনে কল করুন অথবা Ctrl+K চেপে স্মার্ট অনুসন্ধান ব্যবহার করুন।`,
    tips: ['পোর্টালের যেকোনো সেবার পূর্ণাঙ্গ গাইড দেখতে "পূর্ণাঙ্গ পাতা" বাটনে ক্লিক করুন', 'ভুল বা গুজব যাচাই করতে নোটিশ ভেরিফায়ার ব্যবহার করুন'],
    hotline: '333',
    serviceId: 'svc-ask',
    serviceLabelBn: 'আপনার জিজ্ঞাসা পাতা',
    serviceLabelEn: 'Open Q&A Page',
  };
}

export const LifeEventAndAI: React.FC = () => {
  const { lang, voiceOpen, setVoiceOpen, openServicePage, speakText, showToast } = usePortal();

  const [selectedEventId, setSelectedEventId] = useState(LIFE_EVENTS[0].id);
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});
  const [selectedLawId, setSelectedLawId] = useState(SAMPLE_LAWS[0].id);
  const [memoInput, setMemoInput] = useState('BD-2026-1042');
  const [verifyResult, setVerifyResult] = useState<(typeof VERIFIED_MEMOS)[string] | 'not_found' | null>(null);
  const [uploadedInfo, setUploadedInfo] = useState<{ name: string; sizeKb: number; ok: boolean } | null>(null);

  // Voice assistant state
  const [dialect, setDialect] = useState<Dialect>('প্রমিত বাংলা');
  const [voiceInput, setVoiceInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const [chatHistory, setChatHistory] = useState<AiMessage[]>([
    {
      id: 'welcome-1',
      role: 'bot',
      time: getNowTime(),
      text: `${DIALECT_GREETING['প্রমিত বাংলা']} পাসপোর্ট, জমি, জন্ম নিবন্ধন, আয়কর, পেনশন বা যেকোনো সরকারি সেবা সম্পর্কে বাংলায় বা Banglish-এ প্রশ্ন করুন।`,
      tips: ['নিচের কুইক বাটনে ট্যাপ করুন', 'মাইক বাটনে ক্লিক করে মুখে বলেও প্রশ্ন করতে পারবেন'],
      hotline: '333',
    },
  ]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isTyping, voiceOpen]);

  const activeEvent = LIFE_EVENTS.find((e) => e.id === selectedEventId) ?? LIFE_EVENTS[0];
  const activeLaw = SAMPLE_LAWS.find((l) => l.id === selectedLawId) ?? SAMPLE_LAWS[0];
  const stepsList = lang === 'bn' ? activeEvent.stepsBn : activeEvent.stepsEn;

  const doneCount = stepsList.filter((_, idx) => checkedSteps[`${activeEvent.id}-${idx}`]).length;
  const progressPct = Math.round((doneCount / stepsList.length) * 100);

  const toggleStep = (idx: number) => {
    const key = `${activeEvent.id}-${idx}`;
    setCheckedSteps((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      const count = stepsList.filter((_, i) => next[`${activeEvent.id}-${i}`]).length;
      if (count === stepsList.length) {
        showToast(pick(lang, 'অভিনন্দন! এই জীবন-ঘটনার সকল ধাপ সম্পন্ন!', 'Awesome! All checklist steps completed!'));
      }
      return next;
    });
  };

  const handleVerifyMemo = () => {
    const key = memoInput.trim().toUpperCase();
    setVerifyResult(VERIFIED_MEMOS[key] ?? 'not_found');
  };

  const handleFileCheck = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const sizeKb = Math.round(f.size / 1024);
    const ok = sizeKb <= 2048;
    setUploadedInfo({ name: f.name, sizeKb, ok });
  };

  const handleVoiceSubmit = (q?: string) => {
    const text = (q ?? voiceInput).trim();
    if (!text) return;
    const userMsg: AiMessage = { id: `usr-${Date.now()}`, role: 'user', text, time: getNowTime() };
    setChatHistory((prev) => [...prev, userMsg]);
    setVoiceInput('');
    setIsTyping(true);

    setTimeout(() => {
      setChatHistory((prev) => [...prev, buildAiReply(text)]);
      setIsTyping(false);
    }, 420);
  };

  const handleMicCapture = () => {
    const win = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
      };
    };
    const SR = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SR) {
      setIsListening(true);
      showToast(pick(lang, 'ভয়েস ডেমো সিমুলেশন চলছে...', 'Voice demo simulation active...'));
      setTimeout(() => {
        setIsListening(false);
        handleVoiceSubmit('ই-পাসপোর্ট রিনিউ করতে কী লাগবে ও ফি কত?');
      }, 900);
      return;
    }
    try {
      const rec = new SR();
      rec.lang = lang === 'bn' ? 'bn-BD' : 'en-US';
      rec.interimResults = false;
      setIsListening(true);
      rec.onresult = (e) => {
        const transcript = e.results?.[0]?.[0]?.transcript ?? '';
        if (transcript) handleVoiceSubmit(transcript);
      };
      rec.onerror = () => {
        setIsListening(false);
        showToast(pick(lang, 'মাইক্রোফোন অ্যাক্সেস পাওয়া যায়নি', 'Microphone access unavailable'));
      };
      rec.onend = () => setIsListening(false);
      rec.start();
    } catch {
      setIsListening(false);
      handleVoiceSubmit('ই-পাসপোর্ট রিনিউ করতে কী লাগবে ও ফি কত?');
    }
  };

  const handleCopyText = async (txt: string) => {
    try {
      await navigator.clipboard.writeText(txt);
      showToast(pick(lang, 'উত্তর কপি করা হয়েছে!', 'Reply copied!'));
    } catch {
      showToast(pick(lang, 'কপি করা সম্ভব হয়নি', 'Could not copy'));
    }
  };

  const handleResetChat = () => {
    setChatHistory([
      {
        id: `welcome-${Date.now()}`,
        role: 'bot',
        time: getNowTime(),
        text: `${DIALECT_GREETING[dialect]} নতুন প্রশ্ন করুন অথবা নিচের কুইক অপশন বেছে নিন।`,
        tips: ['পাসপোর্ট, জমি, জন্ম নিবন্ধন, আয়কর, পেনশন ও চাকরি সম্পর্কে জিজ্ঞাসা করুন'],
        hotline: '333',
      },
    ]);
  };

  return (
    <>
      {/* Life-Event Guided Journey Wizard */}
      <section id="life-events" className="mx-auto max-w-portal px-4 py-8">
        <div className="portal-card p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-bold">
                <span className="icon-badge h-9 w-9 bg-bd-green-soft text-bd-green text-base">
                  <Fi name="compass-alt" />
                </span>
                {pick(lang, 'জীবন-ঘটনা গাইডেড উইজার্ড', 'Life-Event Guided Journey Wizard')}
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-bd-muted">
                {pick(
                  lang,
                  'দপ্তরের নাম না জেনেও জীবনের প্রতিটি ধাপে টিক চিহ্ন দিয়ে অগ্রগতি ট্র্যাক করুন।',
                  'Navigate every major life stage and tick off steps to track your progress.'
                )}
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-bd-border bg-bd-surface px-3.5 py-1.5 text-xs font-bold">
              <Fi name="badge-check" solid={progressPct === 100} className={progressPct === 100 ? 'text-emerald-500' : 'text-bd-green'} />
              <span>{pick(lang, 'অগ্রগতি:', 'Progress:')} {formatNum(progressPct, lang)}%</span>
            </div>
          </div>

          <div className="mt-5 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {LIFE_EVENTS.map((ev, idx) => (
              <button
                key={ev.id}
                type="button"
                onClick={() => setSelectedEventId(ev.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition ${
                  selectedEventId === ev.id
                    ? 'bg-bd-green text-white shadow-md scale-[1.02]'
                    : 'border border-bd-border bg-bd-surface hover:border-bd-green hover:bg-bd-green-soft/60'
                }`}
              >
                <Fi name={LIFE_ICONS[idx % LIFE_ICONS.length]} className="text-xs" />
                <span>{formatNum(idx + 1, lang)}. {pick(lang, ev.titleBn, ev.titleEn)}</span>
              </button>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 rounded-2xl border border-bd-border bg-bd-surface p-5 md:grid-cols-12">
            <div className="md:col-span-8">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-bd-green">
                  {pick(lang, activeEvent.titleBn, activeEvent.titleEn)} — {pick(lang, 'ইন্টারেক্টিভ চেকলিস্ট', 'Interactive Checklist')}
                </h3>
                <span className="text-xs font-bold text-bd-muted">
                  {formatNum(doneCount, lang)} / {formatNum(stepsList.length, lang)}
                </span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-bd-border">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-bd-green to-emerald-400 transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              <ol className="mt-4 space-y-2">
                {stepsList.map((st, idx) => {
                  const checked = !!checkedSteps[`${activeEvent.id}-${idx}`];
                  return (
                    <li key={idx}>
                      <button
                        type="button"
                        onClick={() => toggleStep(idx)}
                        className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left text-sm transition ${
                          checked
                            ? 'border-bd-green/40 bg-bd-green-soft text-bd-green line-through opacity-90'
                            : 'border-bd-border bg-bd-card hover:border-bd-green'
                        }`}
                      >
                        <Fi name={checked ? 'check-circle' : 'checkbox'} solid={checked} className={`mt-0.5 text-base shrink-0 ${checked ? 'text-bd-green' : 'text-bd-muted'}`} />
                        <span>{st}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
            <div className="flex flex-col justify-between gap-3 rounded-xl border border-bd-border bg-bd-card p-4 md:col-span-4 text-xs">
              <div>
                <p className="flex items-center gap-1.5 text-bd-muted font-semibold">
                  <Fi name="building" className="text-bd-green" />
                  {pick(lang, 'সংশ্লিষ্ট দপ্তর', 'Responsible Offices')}
                </p>
                <p className="mt-1 font-bold text-sm">{pick(lang, activeEvent.officesBn, activeEvent.officesEn)}</p>
              </div>
              <div>
                <p className="flex items-center gap-1.5 text-bd-muted font-semibold">
                  <Fi name="coins" className="text-bd-green" />
                  {pick(lang, 'আনুমানিক ফি', 'Estimated Fee')}
                </p>
                <p className="mt-1 text-base font-bold text-bd-green">{pick(lang, activeEvent.feeBn, activeEvent.feeEn)}</p>
              </div>
              <button
                type="button"
                onClick={() => speakText(stepsList.join('. '))}
                className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl bg-bd-green-soft font-bold text-bd-green transition hover:bg-bd-green hover:text-white"
              >
                <Fi name="volume" />
                {pick(lang, 'নির্দেশিকা শুনুন (TTS)', 'Listen Guide (TTS)')}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Bangla AI Tools Suite */}
      <section id="ai-tools" className="mx-auto max-w-portal px-4 py-4 space-y-4">
        {/* Highlight Banner for Bangla AI Assistant */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#004633] via-[#006A4E] to-[#0D9488] p-5 sm:p-6 text-white shadow-lg">
          <div className="hero-pattern pointer-events-none absolute inset-0 opacity-15" aria-hidden="true" />
          <div className="relative z-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-3.5">
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-2xl ring-1 ring-white/25">
                <Fi name="robot" />
                <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-[#00523C]" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg sm:text-xl font-bold">
                    {pick(lang, 'বাংলা এআই নাগরিক সহকারী ও স্মার্ট টুলস', 'Bangla AI Citizen Assistant & Smart Tools')}
                  </h2>
                  <span className="rounded-full bg-amber-300 px-2.5 py-0.5 text-[10px] font-bold text-slate-900">
                    {pick(lang, '২৪/৭ সক্রিয়', '24/7 Active')}
                  </span>
                </div>
                <p className="mt-1 text-xs sm:text-sm text-emerald-50/90">
                  {pick(
                    lang,
                    'প্রমিত ও আঞ্চলিক বাংলায় ভয়েস/টেক্সট প্রশ্ন, ডকুমেন্ট প্রি-চেক, আইন সারসংক্ষেপ ও গুজব যাচাই — সব এক জায়গায়।',
                    'Voice & text Q&A in standard/regional Bangla, document pre-check, law summarizer & notice verifier.'
                  )}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setVoiceOpen(true)}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs sm:text-sm font-bold text-[#00523C] shadow-md transition hover:bg-amber-300 hover:text-slate-900"
              >
                <Fi name="sparkles" />
                {pick(lang, 'এআই চ্যাট শুরু করুন', 'Start AI Chat')}
              </button>
              <button
                type="button"
                onClick={() => {
                  setVoiceOpen(true);
                  handleMicCapture();
                }}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/30 bg-white/15 px-4 py-2 text-xs sm:text-sm font-bold text-white transition hover:bg-white/25"
              >
                <Fi name="microphone" />
                {pick(lang, 'ভয়েসে বলুন', 'Voice Ask')}
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* 1. AI Document Pre-Checker */}
          <div className="portal-card p-5">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-base font-bold">
                <span className="icon-badge h-8 w-8 bg-bd-green-soft text-bd-green text-sm">
                  <Fi name="upload" />
                </span>
                {pick(lang, 'AI ডকুমেন্ট প্রি-চেকার', 'AI Document Pre-Checker')}
              </h3>
              <span className="rounded-full bg-bd-surface px-2 py-0.5 text-[10px] font-semibold text-bd-muted border border-bd-border">Demo</span>
            </div>
            <p className="mt-1.5 text-xs text-bd-muted">
              {pick(lang, 'NID, ছবি বা বিলের ফাইল আপলোড করে লোকালি সাইজ ও প্রস্তুতি যাচাই করুন।', 'Check file type & size locally before official submission.')}
            </p>
            <label className="group mt-4 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-bd-border bg-bd-surface p-6 text-center transition hover:border-bd-green hover:bg-bd-green-soft/40">
              <span className="icon-badge h-12 w-12 rounded-full bg-bd-card text-bd-green text-xl shadow-sm transition-transform group-hover:scale-110">
                <Fi name="upload" />
              </span>
              <span className="mt-2.5 text-xs font-bold">{pick(lang, 'ফাইল নির্বাচন করুন (JPG/PNG/PDF)', 'Choose File (JPG/PNG/PDF)')}</span>
              <input type="file" onChange={handleFileCheck} className="hidden" />
            </label>
            {uploadedInfo && (
              <div className={`animate-fade-in mt-3 rounded-xl p-3 text-xs flex items-start gap-2 ${uploadedInfo.ok ? 'bg-bd-green-soft text-bd-green' : 'bg-bd-red-soft text-bd-red'}`}>
                <Fi name={uploadedInfo.ok ? 'check-circle' : 'triangle-warning'} className="mt-0.5 text-base shrink-0" />
                <div>
                  <p className="font-bold">{uploadedInfo.name} ({formatNum(uploadedInfo.sizeKb, lang)} KB)</p>
                  <p className="mt-0.5">
                    {uploadedInfo.ok
                      ? pick(lang, 'প্রস্তুতি স্কোর: ৯৬% — জমা দেওয়ার উপযোগী!', 'Readiness Score: 96% — Ready to submit!')
                      : pick(lang, 'সতর্কতা: ফাইলটি ২MB-এর বড়। কম্প্রেস করুন।', 'Warning: File exceeds 2MB limit.')}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* 2. Simple Bangla Law & Gazette Summarizer */}
          <div className="portal-card p-5">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-base font-bold">
                <span className="icon-badge h-8 w-8 bg-sky-100 text-sky-600 dark:bg-sky-900/40 dark:text-sky-300 text-sm">
                  <Fi name="search-alt" />
                </span>
                {pick(lang, 'সহজ বাংলায় আইন সারসংক্ষেপ', 'Simple Bangla Law Summarizer')}
              </h3>
              <span className="rounded-full bg-bd-surface px-2 py-0.5 text-[10px] font-semibold text-bd-muted border border-bd-border">AI Demo</span>
            </div>
            <select
              value={selectedLawId}
              onChange={(e) => setSelectedLawId(e.target.value)}
              aria-label={pick(lang, 'গেজেট নির্বাচন করুন', 'Select gazette')}
              className="mt-3 w-full rounded-xl border border-bd-border bg-bd-surface px-3 py-2.5 text-xs font-semibold outline-none focus:border-bd-green"
            >
              {SAMPLE_LAWS.map((l) => (
                <option key={l.id} value={l.id}>{pick(lang, l.titleBn, l.titleEn)}</option>
              ))}
            </select>
            <ul className="mt-3 space-y-2 text-xs">
              {(lang === 'bn' ? activeLaw.bulletsBn : activeLaw.bulletsEn).map((b, i) => (
                <li key={i} className="flex gap-2 rounded-xl bg-bd-surface p-2.5 border border-bd-border">
                  <Fi name="sparkles" className="mt-0.5 shrink-0 text-bd-green" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Official Notice & Rumor Verifier */}
          <div className="portal-card p-5">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-base font-bold">
                <span className="icon-badge h-8 w-8 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300 text-sm">
                  <Fi name="shield-check" />
                </span>
                {pick(lang, 'গুজব ও নোটিশ ভেরিফায়ার', 'Official Notice Verifier')}
              </h3>
              <span className="rounded-full bg-bd-surface px-2 py-0.5 text-[10px] font-semibold text-bd-muted border border-bd-border">Demo</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1">
              {['BD-2026-1042', 'MOPA-2026-088', 'FAKE-999-X'].map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setMemoInput(id)}
                  className="rounded-full border border-bd-border bg-bd-surface px-2 py-0.5 text-[10px] font-mono font-semibold hover:border-bd-green hover:text-bd-green"
                >
                  {id}
                </button>
              ))}
            </div>
            <div className="mt-3 flex gap-2">
              <input
                type="text"
                value={memoInput}
                onChange={(e) => setMemoInput(e.target.value)}
                placeholder="BD-2026-1042"
                className="flex-1 rounded-xl border border-bd-border bg-bd-surface px-3 py-2 text-xs font-mono outline-none focus:border-bd-green"
              />
              <button
                type="button"
                onClick={handleVerifyMemo}
                className="inline-flex items-center gap-1.5 rounded-xl bg-bd-green px-4 py-2 text-xs font-bold text-white shadow transition hover:bg-bd-green-hover"
              >
                <Fi name="search" className="text-[11px]" />
                {pick(lang, 'যাচাই', 'Verify')}
              </button>
            </div>
            {verifyResult && (
              <div
                className={`animate-fade-in mt-3 rounded-xl p-3 text-xs ${
                  verifyResult === 'not_found'
                    ? 'bg-amber-50 text-amber-800 dark:bg-amber-900/30 dark:text-amber-200'
                    : verifyResult.status === 'valid'
                    ? 'bg-bd-green-soft text-bd-green'
                    : 'bg-bd-red-soft text-bd-red'
                }`}
              >
                {verifyResult === 'not_found' ? (
                  <p className="flex items-center gap-1.5 font-semibold">
                    <Fi name="exclamation" />
                    {pick(lang, 'তথ্য পাওয়া যায়নি — সতর্ক থাকুন।', 'Memo ID not found — proceed with caution.')}
                  </p>
                ) : (
                  <>
                    <p className="flex items-center gap-1.5 font-bold">
                      <Fi name={verifyResult.status === 'valid' ? 'shield-check' : 'shield-exclamation'} />
                      {pick(lang, verifyResult.titleBn, verifyResult.titleEn)}
                    </p>
                    <p className="mt-1 opacity-90">{verifyResult.issuerBn} · {verifyResult.date}</p>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Floating 24/7 Bangla Voice Assistant Trigger */}
      <button
        type="button"
        onClick={() => setVoiceOpen(true)}
        aria-label={pick(lang, 'বাংলা এআই ভয়েস সহকারী খুলুন', 'Open Bangla AI Voice Assistant')}
        className="animate-float no-print fixed bottom-6 right-4 z-50 flex h-14 items-center gap-2.5 rounded-full bg-gradient-to-r from-[#00523C] via-[#006A4E] to-[#0D9488] px-5 text-sm font-bold text-white shadow-2xl ring-2 ring-white/40 transition hover:scale-105"
      >
        <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-white/15">
          <Fi name="robot" className="text-lg" />
          <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse ring-2 ring-[#00523C]" />
        </span>
        <span className="hidden sm:inline">{pick(lang, 'বাংলা এআই', 'Bangla AI')}</span>
      </button>

      {/* Upgraded Bangla AI Voice Assistant Modal */}
      {voiceOpen && (
        <div
          className="fixed inset-0 z-[95] flex items-end justify-end bg-black/50 p-3 sm:p-4 backdrop-blur-sm sm:items-center sm:justify-center"
          role="dialog"
          aria-modal="true"
          onClick={() => setVoiceOpen(false)}
        >
          <div
            className="animate-fade-in flex max-h-[88vh] w-full max-w-xl flex-col overflow-hidden rounded-3xl border border-bd-border bg-bd-card shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-gradient-to-r from-[#004633] via-[#006A4E] to-[#0D9488] p-4 text-white">
              <div className="flex items-center gap-3">
                <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-xl ring-1 ring-white/25">
                  <Fi name="robot" />
                  <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-[#00523C]" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold leading-tight">
                    {pick(lang, 'বাংলা এআই সরকারি সহকারী', 'Bangla AI Govt Assistant')}
                  </h3>
                  <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-emerald-100">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 animate-pulse" />
                    {pick(lang, `সক্রিয় · ভাষা: ${dialect}`, `Online · Mode: ${dialect}`)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleResetChat}
                  title={pick(lang, 'নতুন চ্যাট', 'New Chat')}
                  className="inline-flex h-9 items-center gap-1 rounded-xl bg-white/15 px-2.5 text-[11px] font-bold transition hover:bg-white/25"
                >
                  <Fi name="refresh" className="text-[11px]" />
                  <span className="hidden sm:inline">{pick(lang, 'রিসেট', 'Reset')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setVoiceOpen(false)}
                  aria-label="Close"
                  className="flex h-9 w-9 items-center justify-center rounded-xl transition hover:bg-white/20"
                >
                  <Fi name="cross-small" className="text-xl" />
                </button>
              </div>
            </div>

            {/* Dialect Switcher */}
            <div className="flex items-center gap-1.5 overflow-x-auto border-b border-bd-border bg-bd-surface px-4 py-2 text-xs no-scrollbar">
              <span className="shrink-0 text-[11px] font-bold text-bd-muted">{pick(lang, 'ভাষা:', 'Dialect:')}</span>
              {(['প্রমিত বাংলা', 'চট্টগ্রাম', 'সিলেট', 'বরিশাল', 'রংপুর'] as Dialect[]).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => {
                    setDialect(d);
                    showToast(pick(lang, `ভাষা পরিবর্তন: ${d}`, `Dialect: ${d}`));
                  }}
                  className={`shrink-0 rounded-full px-3 py-1 font-semibold transition ${
                    dialect === d ? 'bg-bd-green text-white shadow-sm' : 'border border-bd-border bg-bd-card text-bd-text hover:border-bd-green'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>

            {/* Chat Feed */}
            <div className="flex-1 space-y-3 overflow-y-auto bg-gradient-to-b from-bd-surface/40 to-bd-card p-4 text-xs">
              {chatHistory.map((m) => (
                <div key={m.id} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`animate-fade-in max-w-[88%] rounded-2xl px-4 py-3 leading-relaxed ${
                      m.role === 'user'
                        ? 'rounded-br-sm bg-gradient-to-r from-[#006A4E] to-[#0B7A5D] text-white shadow-sm'
                        : 'rounded-bl-sm border border-bd-border bg-bd-card text-bd-text shadow-sm'
                    }`}
                  >
                    <p className="font-medium">{m.text}</p>

                    {m.tips && m.tips.length > 0 && (
                      <ul className="mt-2.5 space-y-1 rounded-xl bg-bd-surface p-2.5 text-[11px] text-bd-text border border-bd-border/70">
                        {m.tips.map((t, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <Fi name="check-circle" solid className="mt-0.5 shrink-0 text-[11px] text-bd-green" />
                            <span>{t}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {m.role === 'bot' && (
                      <div className="mt-2.5 flex flex-wrap items-center gap-1.5 border-t border-bd-border/60 pt-2">
                        {m.serviceId && (
                          <button
                            type="button"
                            onClick={() => {
                              setVoiceOpen(false);
                              openServicePage(m.serviceId!);
                            }}
                            className="inline-flex items-center gap-1 rounded-lg bg-bd-green px-2.5 py-1 text-[10px] font-bold text-white transition hover:bg-bd-green-hover"
                          >
                            <Fi name="expand" className="text-[10px]" />
                            {pick(lang, m.serviceLabelBn ?? 'সেবা পাতা', m.serviceLabelEn ?? 'Open Page')}
                          </button>
                        )}
                        {m.hotline && (
                          <a
                            href={`tel:${m.hotline}`}
                            className="inline-flex items-center gap-1 rounded-lg border border-bd-green/40 bg-bd-green-soft px-2.5 py-1 text-[10px] font-bold text-bd-green hover:bg-bd-green hover:text-white"
                          >
                            <Fi name="phone-call" className="text-[10px]" />
                            {m.hotline}
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => speakText(m.text)}
                          className="inline-flex items-center gap-1 rounded-lg border border-bd-border bg-bd-surface px-2 py-1 text-[10px] font-semibold text-bd-muted hover:border-bd-green hover:text-bd-green"
                        >
                          <Fi name="volume" className="text-[10px]" />
                          {pick(lang, 'শুনুন', 'Listen')}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCopyText(m.text)}
                          className="inline-flex items-center gap-1 rounded-lg border border-bd-border bg-bd-surface px-2 py-1 text-[10px] font-semibold text-bd-muted hover:border-bd-green hover:text-bd-green"
                        >
                          <Fi name="copy" className="text-[10px]" />
                          {pick(lang, 'কপি', 'Copy')}
                        </button>
                      </div>
                    )}
                  </div>
                  <span className="mt-1 px-1 text-[10px] text-bd-muted">{m.time}</span>
                </div>
              ))}

              {isTyping && (
                <div className="inline-flex items-center gap-2 rounded-2xl border border-bd-border bg-bd-card px-4 py-2.5 text-bd-muted shadow-sm">
                  <Fi name="sparkles" className="text-bd-green" />
                  <span>{pick(lang, 'বাংলা এআই উত্তর তৈরি করছে', 'Thinking')}</span>
                  <span className="flex gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-bd-green animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="h-1.5 w-1.5 rounded-full bg-bd-green animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="h-1.5 w-1.5 rounded-full bg-bd-green animate-bounce" style={{ animationDelay: '300ms' }} />
                  </span>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Prompt Chips & Input Composer */}
            <div className="border-t border-bd-border bg-bd-surface p-3 space-y-2.5">
              <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                {QUICK_PROMPTS.map((item) => (
                  <button
                    key={item.labelBn}
                    type="button"
                    onClick={() => handleVoiceSubmit(item.q)}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-bd-border bg-bd-card px-3 py-1 text-[11px] font-semibold text-bd-text transition hover:border-bd-green hover:bg-bd-green-soft hover:text-bd-green"
                  >
                    <Fi name={item.icon} className="text-[10px] text-bd-green" />
                    {item.labelBn}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={voiceInput}
                  onChange={(e) => setVoiceInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleVoiceSubmit()}
                  placeholder={pick(lang, 'বাংলা বা Banglish-এ প্রশ্ন লিখুন...', 'Ask in Bangla or Banglish...')}
                  className="flex-1 rounded-xl border border-bd-border bg-bd-card px-3.5 py-2.5 text-xs font-medium outline-none transition focus:border-bd-green focus:ring-2 focus:ring-bd-green/15"
                />
                <button
                  type="button"
                  onClick={handleMicCapture}
                  aria-label="Voice input"
                  title={pick(lang, 'ভয়েস দিয়ে বলুন', 'Speak with mic')}
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition ${
                    isListening
                      ? 'bg-bd-red text-white animate-pulse shadow-md'
                      : 'bg-bd-green-soft text-bd-green hover:bg-bd-green hover:text-white'
                  }`}
                >
                  <Fi name="microphone" />
                </button>
                <button
                  type="button"
                  onClick={() => handleVoiceSubmit()}
                  className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-bd-green px-4 text-xs font-bold text-white shadow transition hover:bg-bd-green-hover"
                >
                  <Fi name="paper-plane" className="text-[11px]" />
                  <span className="hidden sm:inline">{pick(lang, 'পাঠান', 'Send')}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
