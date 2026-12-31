import { MegaMenuItem } from '../types/portal';

export const MEGA_MENU_ITEMS: MegaMenuItem[] = [
  {
    id: 'about-bd',
    label: { bn: 'বাংলাদেশ সম্পর্কিত', en: 'About Bangladesh' },
    icon: 'Landmark',
    sectionId: 'gis-directory',
    columns: {
      items: [
        { id: 'president', label: { bn: 'রাষ্ট্রপতির কার্যালয়', en: 'Office of the President' }, targetSection: 'services' },
        { id: 'pmo', label: { bn: 'প্রধানমন্ত্রীর কার্যালয়', en: 'Prime Minister’s Office' }, targetSection: 'services' },
        { id: 'parliament', label: { bn: 'জাতীয় সংসদ', en: 'Jatiya Sangsad (Parliament)' }, targetSection: 'transparency' },
        { id: 'cabinet', label: { bn: 'মন্ত্রিপরিষদ বিভাগ', en: 'Cabinet Division' }, targetSection: 'services' },
        { id: 'directorates', label: { bn: 'অধিদপ্তরসমূহ ও অন্যান্য অফিস', en: 'Directorates & Other Offices' }, targetSection: 'gis-directory' },
        { id: 'statistics', label: { bn: 'বাংলাদেশের পরিসংখ্যান', en: 'Statistics of Bangladesh' }, targetSection: 'transparency' },
        { id: 'tourism-board', label: { bn: 'বাংলাদেশ ট্যুরিজম বোর্ড', en: 'Bangladesh Tourism Board' }, targetSection: 'tourism' },
        { id: 'parjatan', label: { bn: 'বাংলাদেশ পর্যটন করপোরেশন', en: 'Bangladesh Parjatan Corporation' }, targetSection: 'tourism' },
        { id: 'bd-code', label: { bn: 'বাংলাদেশ কোড', en: 'Bangladesh Code' }, targetSection: 'transparency' },
        { id: 'geocode', label: { bn: 'বাংলাদেশ জিওকোড', en: 'Bangladesh Geocode' }, targetSection: 'gis-directory' },
        { id: 'national-budget', label: { bn: 'জাতীয় বাজেট', en: 'National Budget' }, targetSection: 'transparency' },
      ],
      topTasks: [
        {
          title: { bn: 'জেলা ও উপজেলা পোর্টাল অনুসন্ধান', en: 'Explore District & Upazila Portals' },
          docs: { bn: 'কোনো কাগজপত্র প্রয়োজন নেই', en: 'No documents required' },
          feeTime: { bn: 'বিনামূল্যে · তাৎক্ষণিক', en: 'Free · Instant' },
        },
        {
          title: { bn: 'বাজেট বরাদ্দ তুলনামূলক বিশ্লেষণ', en: 'Compare National Budget Allocations' },
          docs: { bn: 'খাতভিত্তিক ওপেন ডেটা', en: 'Sector-wise open data' },
          feeTime: { bn: 'বিনামূল্যে · ইন্টারেক্টিভ', en: 'Free · Interactive' },
        },
      ],
      featured: {
        hotline: '333',
        hotlineLabel: { bn: '৩৩৩ (তথ্য ও সেবা)', en: '333 (Info & Service)' },
        title: { bn: '৫,৮৪১টি সরকারি পোর্টাল এক ঠিকানায়', en: '5,841 Government Portals in One Place' },
        description: {
          bn: 'ইন্টারেক্টিভ GIS মানচিত্রে বিভাগ, জেলা, উপজেলা ও ইউনিয়ন তথ্য দেখুন।',
          en: 'Explore divisions, districts, upazilas, and unions on the interactive GIS map.',
        },
        ctaLabel: { bn: 'GIS মানচিত্র খুলুন', en: 'Open GIS Map' },
        ctaSection: 'gis-directory',
      },
    },
  },
  {
    id: 'e-services',
    label: { bn: 'ই-সেবাসমূহ', en: 'e-Services' },
    icon: 'Layers',
    sectionId: 'services',
    columns: {
      items: [
        { id: 'popular-svc', label: { bn: 'জনপ্রিয় সেবা (শীর্ষ ২৪)', en: 'Popular Services (Top 24)' }, targetSection: 'services' },
        { id: 'new-svc', label: { bn: 'নতুন সেবা (১২টি)', en: 'New Services (12)' }, targetSection: 'services' },
        { id: 'all-svc', label: { bn: 'সকল ই-সেবা (A–Z ডিরেক্টরি)', en: 'All e-Services (A–Z Directory)' }, targetSection: 'services' },
        { id: 'life-events', label: { bn: 'জীবন-ঘটনা গাইডেড উইজার্ড', en: 'Life-Event Guided Wizard' }, targetSection: 'life-events' },
        { id: 'forms-lib', label: { bn: 'স্মার্ট ফরমস লাইব্রেরি', en: 'Smart Forms Library' }, targetSection: 'forms-calc' },
        { id: 'udc-booking', label: { bn: 'ডিজিটাল সেন্টার টোকেন বুকিং', en: 'UDC Token Booking' }, targetSection: 'sectors' },
      ],
      topTasks: [
        {
          title: { bn: 'ই-পাসপোর্ট নবায়ন ও আবেদন', en: 'e-Passport Renewal & Application' },
          docs: { bn: 'জাতীয় পরিচয়পত্র, পুরোনো পাসপোর্ট', en: 'NID, Previous Passport' },
          feeTime: { bn: '৳ ৪,০২৫ থেকে · ৭–২১ দিন', en: 'From ৳4,025 · 7–21 days' },
        },
        {
          title: { bn: 'অনলাইন জমির নামজারি (ই-মিউটেশন)', en: 'Online Land Mutation (e-Mutation)' },
          docs: { bn: 'দলিল, খতিয়ান, ছবি, NID', en: 'Deed, Khatian, Photo, NID' },
          feeTime: { bn: '৳ ১,১৭০ (নমুনা) · ২৮ দিন', en: '৳1,170 (sample) · 28 days' },
        },
      ],
      featured: {
        hotline: '16122',
        hotlineLabel: { bn: '১৬১২২ (স্মার্ট ভূমি সেবা)', en: '16122 (Smart Land)' },
        title: { bn: 'জীবন-ঘটনা ভিত্তিক সহজ গাইড', en: 'Guided Life-Event Journeys' },
        description: {
          bn: 'দপ্তরের নাম না জেনেও জন্ম থেকে পেনশন পর্যন্ত ধাপে ধাপে সেবা নিন।',
          en: 'Complete citizen tasks step-by-step from birth to pension without guessing ministry names.',
        },
        ctaLabel: { bn: 'উইজার্ড শুরু করুন', en: 'Start Wizard' },
        ctaSection: 'life-events',
      },
    },
  },
  {
    id: 'sectors',
    label: { bn: 'সেবাখাত', en: 'Sectors' },
    icon: 'LayoutGrid',
    sectionId: 'sectors',
    columns: {
      items: [
        { id: 'sec-health', label: { bn: 'স্বাস্থ্য ও টেলিমেডিসিন', en: 'Health & Telemedicine' }, targetSection: 'sectors' },
        { id: 'sec-edu', label: { bn: 'শিক্ষা, ফলাফল ও বৃত্তি', en: 'Education, Results & Scholarships' }, targetSection: 'sectors' },
        { id: 'sec-agri', label: { bn: 'স্মার্ট কৃষি, মৎস্য ও প্রাণিসম্পদ', en: 'Smart Agriculture & Fisheries' }, targetSection: 'sectors' },
        { id: 'sec-land', label: { bn: 'ভূমি ও নামজারি সেবা', en: 'Land & Mutation Services' }, targetSection: 'forms-calc' },
        { id: 'sec-law', label: { bn: 'আইন ও বিচার সহায়তা', en: 'Law & Legal Aid' }, targetSection: 'emergency' },
        { id: 'sec-transport', label: { bn: 'পরিবহন ও যানবাহন', en: 'Transport & Vehicles' }, targetSection: 'services' },
        { id: 'sec-utility', label: { bn: 'বিদ্যুৎ, গ্যাস ও পানি', en: 'Utilities (Power, Gas, Water)' }, targetSection: 'payments' },
        { id: 'sec-social', label: { bn: 'সামাজিক নিরাপত্তা ও পেনশন', en: 'Social Safety Net & Pension' }, targetSection: 'mygov' },
      ],
      topTasks: [
        {
          title: { bn: 'সরকারি হাসপাতালের ডাক্তার ও রক্তদাতা খুঁজুন', en: 'Find Hospital Doctors & Blood Donors' },
          docs: { bn: 'জেলা নির্বাচন করুন', en: 'Select your district' },
          feeTime: { bn: 'বিনামূল্যে · ২৪/৭', en: 'Free · 24/7' },
        },
        {
          title: { bn: 'ফসলের রোগ শনাক্তকরণ (AI ডেমো)', en: 'AI Crop Disease Demo Check' },
          docs: { bn: 'পাতার/ফসলের ছবি', en: 'Photo of affected crop/leaf' },
          feeTime: { bn: 'বিনামূল্যে · তাৎক্ষণিক', en: 'Free · Instant' },
        },
      ],
      featured: {
        hotline: '16699',
        hotlineLabel: { bn: '১৬৬৯৯ (লিগ্যাল এইড)', en: '16699 (Legal Aid)' },
        title: { bn: 'খাতভিত্তিক নাগরিক হাব', en: 'Dedicated Sector Hubs' },
        description: {
          bn: 'স্বাস্থ্য, কৃষি, শিক্ষা ও ইউডিসি টোকেন বুকিং এক জায়গায়।',
          en: 'Access health, agriculture, education, and UDC token booking in one place.',
        },
        ctaLabel: { bn: 'সেবাখাত দেখুন', en: 'Explore Sectors' },
        ctaSection: 'sectors',
      },
    },
  },
  {
    id: 'business',
    label: { bn: 'ব্যবসা-বাণিজ্য', en: 'Business & Trade' },
    icon: 'Briefcase',
    sectionId: 'payments',
    columns: {
      items: [
        { id: 'new-entrepreneur', label: { bn: 'নতুন উদ্যোক্তা', en: 'New Entrepreneurs' }, targetSection: 'payments' },
        { id: 'trade-license', label: { bn: 'ট্রেড লাইসেন্স', en: 'Trade License' }, targetSection: 'payments' },
        { id: 'tcb', label: { bn: 'ট্রেডিং কর্পোরেশন অফ বাংলাদেশ (TCB)', en: 'Trading Corporation of Bangladesh (TCB)' }, targetSection: 'market-ticker' },
        {
          id: 'fdi-crosslink',
          label: { bn: 'বৈদেশিক বিনিয়োগ', en: 'Foreign Investment' },
          targetSection: 'fdi-hub',
          crossLinkBadge: { bn: 'ক্যানোনিক্যাল হাব ↗', en: 'Canonical Hub ↗' },
        },
        { id: 'new-business', label: { bn: 'নতুন ব্যবসা', en: 'Starting a New Business' }, targetSection: 'payments' },
        { id: 'bank-account', label: { bn: 'ব্যাংক হিসাব খোলা', en: 'Opening a Bank Account' }, targetSection: 'payments' },
        { id: 'stock-market', label: { bn: 'শেয়ার মার্কেট', en: 'Stock Market' }, targetSection: 'market-ticker' },
        { id: 'business-orgs', label: { bn: 'বাংলাদেশের ব্যবসায়িক সংগঠনসমূহ', en: 'Business Associations of Bangladesh' }, targetSection: 'gis-directory' },
      ],
      topTasks: [
        {
          title: { bn: 'স্টার্টআপ ও ব্যবসা শুরুর রোডম্যাপ', en: 'Startup & Business Setup Roadmap' },
          docs: { bn: 'NID, ছবি, ভাড়ার চুক্তিপত্র', en: 'NID, Photo, Lease Agreement' },
          feeTime: { bn: '৬ ধাপ · গাইডেড', en: '6 Steps · Guided' },
        },
        {
          title: { bn: 'ই-জিপি টেন্ডার ও সরকারি নিলাম', en: 'e-GP Tenders & Govt Auctions' },
          docs: { bn: 'ট্রেড লাইসেন্স, TIN, BIN', en: 'Trade License, TIN, BIN' },
          feeTime: { bn: 'অনলাইন · রিয়েল-টাইম ডেমো', en: 'Online · Demo Feed' },
        },
      ],
      featured: {
        hotline: '16575',
        hotlineLabel: { bn: '১৬৫৭৫ (ই-জিপি হটলাইন)', en: '16575 (e-GP Hotline)' },
        title: { bn: 'ট্রেজারি চালান ও বিল পেমেন্ট', en: 'Unified Bill Pay & Treasury Challan' },
        description: {
          bn: 'ইউটিলিটি বিল, আয়কর ও চালান একটি কার্টে জমা দিন।',
          en: 'Combine utility bills, tax, and treasury challans into one unified cart.',
        },
        ctaLabel: { bn: 'পেমেন্ট হাবে যান', en: 'Go to Payments' },
        ctaSection: 'payments',
      },
    },
  },
  {
    id: 'fdi',
    label: { bn: 'বৈদেশিক বিনিয়োগ', en: 'Foreign Investment' },
    icon: 'Globe2',
    sectionId: 'fdi-hub',
    columns: {
      items: [
        { id: 'bida-oss', label: { bn: 'বিডা ওয়ান-স্টপ সার্ভিস (OSS)', en: 'BIDA One-Stop Service (OSS)' }, targetSection: 'fdi-hub' },
        { id: 'sector-incentives', label: { bn: 'খাতভিত্তিক প্রণোদনা', en: 'Sector Incentives' }, targetSection: 'fdi-hub' },
        { id: 'work-permit', label: { bn: 'ভিসা ও ওয়ার্ক পারমিট', en: 'Visa & Work Permit' }, targetSection: 'fdi-hub' },
        { id: 'investment-calc', label: { bn: 'বিনিয়োগ ক্যালকুলেটর', en: 'Investment Estimator' }, targetSection: 'forms-calc' },
      ],
      topTasks: [
        {
          title: { bn: 'বিদেশি বিনিয়োগকারী নিবন্ধন (FDI)', en: 'Foreign Investor Registration (FDI)' },
          docs: { bn: 'পাসপোর্ট, কোম্পানির স্মারকলিপি', en: 'Passport, MOA/AOA' },
          feeTime: { bn: 'অনলাইন · OSS ট্র্যাকিং', en: 'Online · OSS Tracking' },
        },
      ],
      featured: {
        hotline: '16135',
        hotlineLabel: { bn: '১৬১৩৫ (প্রবাসী ও বিনিয়োগ)', en: '16135 (Expat & FDI)' },
        title: { bn: 'ক্যানোনিক্যাল FDI হাব (ডুপ্লিকেটমুক্ত)', en: 'Canonical FDI Hub (Deduplicated)' },
        description: {
          bn: 'অডিট সংশোধন: ব্যবসা-বাণিজ্য মেনু থেকে ডুপ্লিকেট রুট সরিয়ে একক ক্যানোনিক্যাল হাবে সংযুক্ত করা হয়েছে।',
          en: 'Audit fix: Consolidated into one canonical FDI route cross-linked cleanly from Business & Trade.',
        },
        ctaLabel: { bn: 'FDI হাব দেখুন', en: 'Open FDI Hub' },
        ctaSection: 'fdi-hub',
      },
    },
  },
  {
    id: 'laws',
    label: { bn: 'আইন-বিধি', en: 'Laws & Rules' },
    icon: 'Scale',
    sectionId: 'ai-tools',
    columns: {
      items: [
        { id: 'acts-search', label: { bn: 'আইন ও বিধিমালা অনুসন্ধান', en: 'Search Acts & Rules' }, targetSection: 'ai-tools' },
        { id: 'bd-code-law', label: { bn: 'বাংলাদেশ কোড', en: 'Bangladesh Code' }, targetSection: 'transparency' },
        { id: 'ai-summarizer', label: { bn: 'AI আইন ও গেজেট সারসংক্ষেপ', en: 'AI Law & Gazette Summarizer' }, targetSection: 'ai-tools' },
        { id: 'rumor-verifier', label: { bn: 'গুজব ও নোটিশ ভেরিফায়ার', en: 'Official Notice & Rumor Verifier' }, targetSection: 'ai-tools' },
        { id: 'public-polls', label: { bn: 'খসড়া আইনে নাগরিক মতামত', en: 'Public Consultation Polls' }, targetSection: 'transparency' },
      ],
      topTasks: [
        {
          title: { bn: 'জটিল গেজেট সহজ বাংলায় পড়ুন', en: 'Read Complex Gazettes in Simple Bangla' },
          docs: { bn: 'নমুনা গেজেট বা আইন নির্বাচন করুন', en: 'Select a sample law or gazette' },
          feeTime: { bn: 'বিনামূল্যে · ৫টি মূল পয়েন্ট', en: 'Free · 5 Key Points' },
        },
      ],
      featured: {
        hotline: '103',
        hotlineLabel: { bn: '১০৩ (সুপ্রীম কোর্ট হেল্পলাইন)', en: '103 (Supreme Court Helpline)' },
        title: { bn: 'খসড়া নীতিমালায় ভোট দিন', en: 'Vote on Draft Public Policies' },
        description: {
          bn: 'নাগরিক মতামত ও অংশগ্রহণমূলক ডিজিটাল নীতি প্রণয়নে যুক্ত হোন।',
          en: 'Participate in public consultations on draft laws and digital policies.',
        },
        ctaLabel: { bn: 'মতামত পোল দেখুন', en: 'View Public Polls' },
        ctaSection: 'transparency',
      },
    },
  },
  {
    id: 'portal-info',
    label: { bn: 'তথ্য বাতায়ন', en: 'Portal Info' },
    icon: 'Compass',
    sectionId: 'ai-tools',
    columns: {
      items: [
        { id: 'district-portal', label: { bn: 'জেলা বাতায়ন', en: 'District Portals' }, targetSection: 'gis-directory' },
        { id: 'govt-office-info', label: { bn: 'সরকারি অফিসের তথ্য', en: 'Government Office Info' }, targetSection: 'gis-directory' },
        { id: 'bangla-ai', label: { bn: 'বাংলা এআই টুলস', en: 'Bangla AI Tools' }, targetSection: 'ai-tools' },
        { id: 'new-website-req', label: { bn: 'সরকারি অফিসের নতুন ওয়েবসাইটের আবেদন', en: 'Request New Govt Website' }, targetSection: 'open-data' },
      ],
      topTasks: [
        {
          title: { bn: 'ওপেন ডেটা ও REST API ব্যবহার', en: 'Explore Open Data & REST API' },
          docs: { bn: 'JSON / CSV ডাউনলোড রেডি', en: 'JSON / CSV ready to download' },
          feeTime: { bn: 'বিনামূল্যে · পাবলিক ডেটা', en: 'Free · Public Data' },
        },
      ],
      featured: {
        hotline: '106',
        hotlineLabel: { bn: '১০৬ (দুদক হটলাইন)', en: '106 (ACC Hotline)' },
        title: { bn: 'বাংলা এআই টুলস ও ভেরিফায়ার', en: 'Bangla AI Tools & Verifier' },
        description: {
          bn: 'ভয়েস সহকারী, ডকুমেন্ট প্রি-চেকার ও নোটিশ যাচাই এক জায়গায়।',
          en: 'Voice assistant, document pre-checker, and rumor verifier in one suite.',
        },
        ctaLabel: { bn: 'এআই টুলস খুলুন', en: 'Open AI Suite' },
        ctaSection: 'ai-tools',
      },
    },
  },
];
