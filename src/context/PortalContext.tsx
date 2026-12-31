import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { Lang } from '../utils/format';
import { BillCartItem, GrievanceItem, ReceiptItem, UdcToken } from '../types/portal';

interface A11yState {
  fontScale: number;
  monochrome: boolean;
  invert: boolean;
  largeCursor: boolean;
  highlightLinks: boolean;
  highlightHeadings: boolean;
  readingGuide: boolean;
  dyslexia: boolean;
  sutonnyFont: boolean;
}

const DEFAULT_A11Y: A11yState = {
  fontScale: 1,
  monochrome: false,
  invert: false,
  largeCursor: false,
  highlightLinks: false,
  highlightHeadings: false,
  readingGuide: false,
  dyslexia: false,
  sutonnyFont: false,
};

const INITIAL_GRIEVANCES: GrievanceItem[] = [
  {
    id: 'GRS-2026-8412',
    date: '2026-12-22',
    category: 'ভূমি সেবা',
    office: 'উপজেলা ভূমি অফিস, সাভার',
    description: 'ই-মিউটেশন আবেদনের যাচাইকরণ ধাপে বিলম্ব (নমুনা অভিযোগ)',
    anonymous: false,
    status: 'যাচাই',
    slaDaysLeft: 6,
    hasPin: true,
  },
  {
    id: 'GRS-2026-8359',
    date: '2026-12-18',
    category: 'জন্ম ও মৃত্যু নিবন্ধন',
    office: 'ঢাকা দক্ষিণ সিটি কর্পোরেশন (অঞ্চল-১)',
    description: 'অনলাইন জন্ম সনদের নামের বানান সংশোধনের আবেদন প্রক্রিয়াধীন (নমুনা)',
    anonymous: false,
    status: 'জমা',
    slaDaysLeft: 8,
    hasPin: true,
  },
  {
    id: 'GRS-2026-8104',
    date: '2026-12-09',
    category: 'বিদ্যুৎ ও জ্বালানি',
    office: 'ডেসকো, মিরপুর জোন',
    description: 'ডিসেম্বর মাসের মিটার রিডিং সমন্বয় ও বিল আপডেট সম্পন্ন (নমুনা)',
    anonymous: false,
    status: 'সমাধান',
    slaDaysLeft: 0,
    hasPin: false,
  },
];

const INITIAL_RECEIPTS: ReceiptItem[] = [
  {
    id: 'RCP-2026-412089',
    date: '২৪ ডিসেম্বর ২০২৬, ১০:১৫ AM',
    method: 'bKash',
    total: 5750,
    items: [
      { id: 'r-pp-1', titleBn: 'ই-পাসপোর্ট এ-চালান (৪৮পৃ/১০ব)', titleEn: 'e-Passport A-Challan (48p/10y)', type: 'passport', accountNo: 'EP-88412', amount: 5750 },
    ],
  },
  {
    id: 'RCP-2026-398412',
    date: '১৯ ডিসেম্বর ২০২৬, ০২:৪০ PM',
    method: 'Nagad',
    total: 1200,
    items: [
      { id: 'r-ld-1', titleBn: 'ভূমি উন্নয়ন কর (LD Tax)', titleEn: 'Land Development Tax (LD Tax)', type: 'challan', accountNo: 'LD-55091', amount: 1200 },
    ],
  },
  {
    id: 'RCP-2026-371504',
    date: '১২ ডিসেম্বর ২০২৬, ০৯:২০ AM',
    method: 'Card',
    total: 2130,
    items: [
      { id: 'r-el-1', titleBn: 'ডেসকো বিদ্যুৎ বিল (নভেম্বর ২০২৬)', titleEn: 'DESCO Electricity Bill (Nov 2026)', type: 'utility', accountNo: '44012981', amount: 1450 },
      { id: 'r-wa-1', titleBn: 'ওয়াসা পানির বিল (নভেম্বর ২০২৬)', titleEn: 'WASA Water Bill (Nov 2026)', type: 'utility', accountNo: 'W-88210', amount: 680 },
    ],
  },
];

const INITIAL_UDC_TOKENS: UdcToken[] = [
  {
    id: 'UDC-418',
    location: 'ঢাকা - ধানমন্ডি',
    service: 'জন্ম নিবন্ধন',
    date: '2026-12-30',
    slot: '10:00 AM',
    createdAt: '১০:১২ AM',
  },
  {
    id: 'UDC-309',
    location: 'ঢাকা - সাভার',
    service: 'ই-পর্চা আবেদন',
    date: '2026-12-31',
    slot: '11:30 AM',
    createdAt: '০৯:৪৫ AM',
  },
];

export type PortalPage = 'home' | 'mygov' | 'services' | 'budget' | 'jobs' | 'map' | 'emergency' | 'service';

interface PortalContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggleLang: () => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  liteMode: boolean;
  toggleLiteMode: () => void;
  a11y: A11yState;
  setA11y: React.Dispatch<React.SetStateAction<A11yState>>;
  resetA11y: () => void;
  selectedDistrictId: string;
  setSelectedDistrictId: (id: string) => void;
  selectedUpazila: string;
  setSelectedUpazila: (u: string) => void;
  pinnedServiceIds: string[];
  togglePinService: (id: string) => void;
  cart: BillCartItem[];
  addToCart: (item: BillCartItem) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  receipts: ReceiptItem[];
  completeCheckout: (method: string) => ReceiptItem | null;
  grievances: GrievanceItem[];
  addGrievance: (item: Omit<GrievanceItem, 'id' | 'date' | 'status' | 'slaDaysLeft'>) => GrievanceItem;
  udcTokens: UdcToken[];
  addUdcToken: (token: Omit<UdcToken, 'id' | 'createdAt'>) => UdcToken;
  pollVotes: Record<string, string>;
  votePoll: (pollId: string, optionId: string) => void;
  loggedIn: boolean;
  setLoggedIn: (v: boolean) => void;
  commandOpen: boolean;
  setCommandOpen: (v: boolean) => void;
  a11yOpen: boolean;
  setA11yOpen: (v: boolean) => void;
  voiceOpen: boolean;
  setVoiceOpen: (v: boolean) => void;
  sosOpen: boolean;
  setSosOpen: (v: boolean) => void;
  screenReaderModal: boolean;
  setScreenReaderModal: (v: boolean) => void;
  activeServiceId: string | null;
  setActiveServiceId: (id: string | null) => void;
  innerServiceId: string | null;
  openServicePage: (id: string) => void;
  closeServicePage: () => void;
  mygovPageOpen: boolean;
  openMyGovPage: () => void;
  closeMyGovPage: () => void;
  activePage: PortalPage;
  navigatePage: (page: PortalPage) => void;
  toast: string | null;
  showToast: (msg: string) => void;
  scrollToSection: (id: string) => void;
  speakText: (text: string) => void;
}

const PortalContext = createContext<PortalContextValue | undefined>(undefined);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export const PortalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Lang>(() => readStorage<Lang>('bd_lang', 'bn'));
  const [darkMode, setDarkMode] = useState<boolean>(() =>
    readStorage<boolean>('bd_dark', typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches)
  );
  const [liteMode, setLiteMode] = useState<boolean>(() => readStorage<boolean>('bd_lite', false));
  const [a11y, setA11y] = useState<A11yState>(() => readStorage<A11yState>('bd_a11y', DEFAULT_A11Y));
  const [selectedDistrictId, setSelectedDistrictIdState] = useState<string>(() => readStorage<string>('bd_district', 'dist-dhaka'));
  const [selectedUpazila, setSelectedUpazilaState] = useState<string>(() => readStorage<string>('bd_upazila', 'ধানমন্ডি'));
  const [pinnedServiceIds, setPinnedServiceIds] = useState<string[]>(() =>
    readStorage<string[]>('bd_pinned', ['svc-passport', 'svc-utility', 'svc-khatian'])
  );
  const [cart, setCart] = useState<BillCartItem[]>(() =>
    readStorage<BillCartItem[]>('bd_cart', [
      { id: 'bill-desco-1', titleBn: 'ডেসকো বিদ্যুৎ বিল (ডিসেম্বর ২০২৬)', titleEn: 'DESCO Electricity Bill (Dec 2026)', type: 'utility', accountNo: '44012981', amount: 1450 },
      { id: 'bill-wasa-init', titleBn: 'ওয়াসা পানির বিল (ডিসেম্বর ২০২৬)', titleEn: 'WASA Water Bill (Dec 2026)', type: 'utility', accountNo: 'W-88210', amount: 680 },
    ])
  );
  const [receipts, setReceipts] = useState<ReceiptItem[]>(() => readStorage<ReceiptItem[]>('bd_receipts', INITIAL_RECEIPTS));
  const [grievances, setGrievances] = useState<GrievanceItem[]>(() => readStorage<GrievanceItem[]>('bd_grievances', INITIAL_GRIEVANCES));
  const [udcTokens, setUdcTokens] = useState<UdcToken[]>(() => readStorage<UdcToken[]>('bd_tokens', INITIAL_UDC_TOKENS));
  const [pollVotes, setPollVotes] = useState<Record<string, string>>(() => readStorage<Record<string, string>>('bd_polls', {}));
  const [loggedIn, setLoggedIn] = useState<boolean>(() => readStorage<boolean>('bd_logged', false));

  const [commandOpen, setCommandOpen] = useState(false);
  const [a11yOpen, setA11yOpen] = useState(false);
  const [voiceOpen, setVoiceOpen] = useState(false);
  const [sosOpen, setSosOpen] = useState(false);
  const [screenReaderModal, setScreenReaderModal] = useState(false);
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);
  const [innerServiceId, setInnerServiceId] = useState<string | null>(null);
  const [mygovPageOpen, setMygovPageOpen] = useState(false);
  const [activePage, setActivePage] = useState<PortalPage>('home');
  const [toast, setToast] = useState<string | null>(null);
  const [guideY, setGuideY] = useState(200);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3200);
  }, []);

  // Persist changes & apply DOM classes
  useEffect(() => {
    localStorage.setItem('bd_lang', JSON.stringify(lang));
    document.documentElement.setAttribute('lang', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('bd_dark', JSON.stringify(darkMode));
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('bd_lite', JSON.stringify(liteMode));
    document.documentElement.classList.toggle('lite-mode', liteMode);
  }, [liteMode]);

  useEffect(() => {
    localStorage.setItem('bd_a11y', JSON.stringify(a11y));
    const root = document.documentElement;
    root.style.setProperty('--bd-font-scale', String(a11y.fontScale));
    root.classList.toggle('a11y-monochrome', a11y.monochrome);
    root.classList.toggle('a11y-invert', a11y.invert);
    root.classList.toggle('a11y-large-cursor', a11y.largeCursor);
    root.classList.toggle('a11y-highlight-links', a11y.highlightLinks);
    root.classList.toggle('a11y-highlight-headings', a11y.highlightHeadings);
    root.classList.toggle('a11y-dyslexia', a11y.dyslexia);
    root.classList.toggle('font-sutonny-mode', a11y.sutonnyFont);
  }, [a11y]);

  useEffect(() => {
    localStorage.setItem('bd_district', JSON.stringify(selectedDistrictId));
  }, [selectedDistrictId]);

  useEffect(() => {
    localStorage.setItem('bd_upazila', JSON.stringify(selectedUpazila));
  }, [selectedUpazila]);

  useEffect(() => {
    localStorage.setItem('bd_pinned', JSON.stringify(pinnedServiceIds));
  }, [pinnedServiceIds]);

  useEffect(() => {
    localStorage.setItem('bd_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('bd_receipts', JSON.stringify(receipts));
  }, [receipts]);

  useEffect(() => {
    localStorage.setItem('bd_grievances', JSON.stringify(grievances));
  }, [grievances]);

  useEffect(() => {
    localStorage.setItem('bd_tokens', JSON.stringify(udcTokens));
  }, [udcTokens]);

  useEffect(() => {
    localStorage.setItem('bd_polls', JSON.stringify(pollVotes));
  }, [pollVotes]);

  useEffect(() => {
    localStorage.setItem('bd_logged', JSON.stringify(loggedIn));
  }, [loggedIn]);

  // Global keyboard shortcuts (Ctrl+K / Cmd+K & Escape)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((o) => !o);
      } else if (e.key === 'Escape') {
        setCommandOpen(false);
        setA11yOpen(false);
        setVoiceOpen(false);
        setSosOpen(false);
        setScreenReaderModal(false);
        setActiveServiceId(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Reading guide pointer tracking
  useEffect(() => {
    if (!a11y.readingGuide) return;
    const onMove = (e: MouseEvent) => setGuideY(e.clientY);
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [a11y.readingGuide]);

  const setLang = (l: Lang) => setLangState(l);
  const toggleLang = () => setLangState((prev) => (prev === 'bn' ? 'en' : 'bn'));
  const toggleDarkMode = () => setDarkMode((prev) => !prev);
  const toggleLiteMode = () => {
    setLiteMode((prev) => {
      showToast(!prev ? (lang === 'bn' ? 'লাইট/লো-ব্যান্ডউইথ মোড চালু হয়েছে' : 'Lite / Low-Bandwidth mode enabled') : lang === 'bn' ? 'স্বাভাবিক মোডে ফিরে এসেছে' : 'Standard mode restored');
      return !prev;
    });
  };
  const resetA11y = () => {
    setA11y(DEFAULT_A11Y);
    showToast(lang === 'bn' ? 'সকল এক্সেসিবিলিটি সেটিং রিসেট করা হয়েছে' : 'Accessibility settings reset');
  };

  const setSelectedDistrictId = (id: string) => setSelectedDistrictIdState(id);
  const setSelectedUpazila = (u: string) => setSelectedUpazilaState(u);

  const togglePinService = (id: string) => {
    setPinnedServiceIds((prev) => {
      const exists = prev.includes(id);
      showToast(
        exists
          ? lang === 'bn' ? 'শর্টকাট থেকে সরানো হয়েছে' : 'Removed from pinned shortcuts'
          : lang === 'bn' ? 'হোমপেজ শর্টকাটে পিন করা হয়েছে' : 'Pinned to homepage shortcuts'
      );
      return exists ? prev.filter((x) => x !== id) : [id, ...prev];
    });
  };

  const addToCart = (item: BillCartItem) => {
    setCart((prev) => {
      if (prev.some((x) => x.id === item.id)) {
        showToast(lang === 'bn' ? 'এই বিলটি ইতিমধ্যে কার্টে আছে' : 'Item already in cart');
        return prev;
      }
      showToast(lang === 'bn' ? 'পেমেন্ট কার্টে যোগ করা হয়েছে' : 'Added to payment cart');
      return [...prev, item];
    });
  };

  const removeFromCart = (id: string) => setCart((prev) => prev.filter((x) => x.id !== id));
  const clearCart = () => setCart([]);

  const completeCheckout = (method: string): ReceiptItem | null => {
    if (cart.length === 0) return null;
    const total = cart.reduce((acc, item) => acc + item.amount, 0);
    const receipt: ReceiptItem = {
      id: `RCP-2026-${Math.floor(100000 + Math.random() * 899999)}`,
      date: new Date().toLocaleString(lang === 'bn' ? 'bn-BD' : 'en-GB'),
      items: [...cart],
      total,
      method,
    };
    setReceipts((prev) => [receipt, ...prev]);
    setCart([]);
    showToast(lang === 'bn' ? `ডেমো পেমেন্ট সফল! রসিদ: ${receipt.id}` : `Demo payment complete! Receipt: ${receipt.id}`);
    return receipt;
  };

  const addGrievance = (item: Omit<GrievanceItem, 'id' | 'date' | 'status' | 'slaDaysLeft'>) => {
    const created: GrievanceItem = {
      ...item,
      id: `GRS-2026-${Math.floor(1000 + Math.random() * 8999)}`,
      date: new Date().toISOString().slice(0, 10),
      status: 'জমা',
      slaDaysLeft: 10,
    };
    setGrievances((prev) => [created, ...prev]);
    showToast(lang === 'bn' ? `অভিযোগ নিবন্ধিত হয়েছে: ${created.id}` : `Grievance logged: ${created.id}`);
    return created;
  };

  const addUdcToken = (token: Omit<UdcToken, 'id' | 'createdAt'>) => {
    const created: UdcToken = {
      ...token,
      id: `UDC-${Math.floor(100 + Math.random() * 899)}`,
      createdAt: new Date().toLocaleTimeString(lang === 'bn' ? 'bn-BD' : 'en-GB'),
    };
    setUdcTokens((prev) => [created, ...prev]);
    showToast(lang === 'bn' ? `ডিজিটাল টোকেন তৈরি হয়েছে: ${created.id}` : `Queue token generated: ${created.id}`);
    return created;
  };

  const votePoll = (pollId: string, optionId: string) => {
    setPollVotes((prev) => ({ ...prev, [pollId]: optionId }));
    showToast(lang === 'bn' ? 'আপনার মতামত সফলভাবে সংরক্ষিত হয়েছে' : 'Your vote has been recorded');
  };

  const navigatePage = useCallback((page: PortalPage) => {
    setActiveServiceId(null);
    setActivePage(page);
    setMygovPageOpen(page === 'mygov');
    if (page !== 'service') setInnerServiceId(null);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: liteMode ? 'auto' : 'smooth' });
    }
  }, [liteMode]);

  const openServicePage = useCallback((id: string) => {
    setActiveServiceId(null);
    setMygovPageOpen(false);
    setInnerServiceId(id);
    setActivePage('service');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: liteMode ? 'auto' : 'smooth' });
    }
  }, [liteMode]);

  const closeServicePage = useCallback(() => {
    setInnerServiceId(null);
    setActivePage('home');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: liteMode ? 'auto' : 'smooth' });
    }
  }, [liteMode]);

  const openMyGovPage = useCallback(() => {
    setActiveServiceId(null);
    setInnerServiceId(null);
    setMygovPageOpen(true);
    setActivePage('mygov');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: liteMode ? 'auto' : 'smooth' });
    }
  }, [liteMode]);

  const closeMyGovPage = useCallback(() => {
    setMygovPageOpen(false);
    setActivePage('home');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: liteMode ? 'auto' : 'smooth' });
    }
  }, [liteMode]);

  const scrollToSection = (id: string) => {
    if (activePage !== 'home' || innerServiceId || mygovPageOpen) {
      setInnerServiceId(null);
      setMygovPageOpen(false);
      setActivePage('home');
      setTimeout(() => {
        const targetEl = document.getElementById(id);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: liteMode ? 'auto' : 'smooth', block: 'start' });
        }
      }, 60);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: liteMode ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const speakText = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = lang === 'bn' ? 'bn-BD' : 'en-US';
      window.speechSynthesis.speak(utter);
      showToast(lang === 'bn' ? 'পাঠ করে শোনানো হচ্ছে (TTS)...' : 'Reading aloud (TTS)...');
    } else {
      showToast(lang === 'bn' ? 'আপনার ব্রাউজার TTS সমর্থন করে না' : 'Speech synthesis not supported');
    }
  };

  return (
    <PortalContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        darkMode,
        toggleDarkMode,
        liteMode,
        toggleLiteMode,
        a11y,
        setA11y,
        resetA11y,
        selectedDistrictId,
        setSelectedDistrictId,
        selectedUpazila,
        setSelectedUpazila,
        pinnedServiceIds,
        togglePinService,
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        receipts,
        completeCheckout,
        grievances,
        addGrievance,
        udcTokens,
        addUdcToken,
        pollVotes,
        votePoll,
        loggedIn,
        setLoggedIn,
        commandOpen,
        setCommandOpen,
        a11yOpen,
        setA11yOpen,
        voiceOpen,
        setVoiceOpen,
        sosOpen,
        setSosOpen,
        screenReaderModal,
        setScreenReaderModal,
        activeServiceId,
        setActiveServiceId,
        innerServiceId,
        openServicePage,
        closeServicePage,
        mygovPageOpen,
        openMyGovPage,
        closeMyGovPage,
        activePage,
        navigatePage,
        toast,
        showToast,
        scrollToSection,
        speakText,
      }}
    >
      {children}
      {a11y.readingGuide && <div className="reading-guide-bar" style={{ top: guideY }} aria-hidden="true" />}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-fade-in fixed bottom-20 left-1/2 z-[120] flex -translate-x-1/2 items-center gap-2.5 rounded-2xl border border-emerald-500/30 bg-[#0F172A]/95 px-5 py-3 text-sm font-semibold text-white shadow-2xl backdrop-blur-md dark:bg-[#22B58E] dark:text-[#09111B]"
        >
          <i className="fi fi-sr-check-circle inline-flex text-base text-emerald-400 dark:text-[#09111B]" aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}
    </PortalContext.Provider>
  );
};

export function usePortal() {
  const ctx = useContext(PortalContext);
  if (!ctx) throw new Error('usePortal must be used inside PortalProvider');
  return ctx;
}
