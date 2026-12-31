export type SubOfficeType =
  | 'অধিদপ্তর'
  | 'বিভাগ'
  | 'সংস্থা'
  | 'কর্তৃপক্ষ'
  | 'বোর্ড'
  | 'ব্যুরো'
  | 'কর্পোরেশন'
  | 'ইনস্টিটিউট'
  | 'কমিশন'
  | 'ব্যাংক'
  | 'ফাউন্ডেশন'
  | 'অন্যান্য';

export interface SubDirectorate {
  id: string;
  nameBn: string;
  nameEn: string;
  code: string;
  typeBn: SubOfficeType;
  url: string;
  hotline?: string;
}

export interface MinistryHierarchy {
  id: string;
  nameBn: string;
  nameEn: string;
  code: string;
  icon: string;
  url: string;
  hotline?: string;
  subDivisions?: string[];
  children: SubDirectorate[];
}

// Comprehensive hierarchy of Ministries & their subordinate Directorates, Departments, Boards & Agencies
export const DIRECTORATES_HIERARCHY: MinistryHierarchy[] = [
  {
    id: 'h-home',
    nameBn: 'স্বরাষ্ট্র মন্ত্রণালয়',
    nameEn: 'Ministry of Home Affairs',
    code: 'MOHA',
    icon: 'shield-check',
    url: 'https://mha.gov.bd',
    hotline: '999',
    subDivisions: ['জননিরাপত্তা বিভাগ', 'সুরক্ষা সেবা বিভাগ'],
    children: [
      { id: 'sh-police', nameBn: 'বাংলাদেশ পুলিশ', nameEn: 'Bangladesh Police', code: 'BP', typeBn: 'অধিদপ্তর', url: 'https://police.gov.bd', hotline: '999' },
      { id: 'sh-dip', nameBn: 'ইমিগ্রেশন ও পাসপোর্ট অধিদপ্তর', nameEn: 'Dept. of Immigration & Passports', code: 'DIP', typeBn: 'অধিদপ্তর', url: 'https://dip.gov.bd', hotline: '16445' },
      { id: 'sh-fire', nameBn: 'ফায়ার সার্ভিস ও সিভিল ডিফেন্স অধিদপ্তর', nameEn: 'Fire Service & Civil Defence', code: 'FSCD', typeBn: 'অধিদপ্তর', url: 'https://fireservice.gov.bd', hotline: '102' },
      { id: 'sh-prison', nameBn: 'কারা অধিদপ্তর', nameEn: 'Department of Prisons', code: 'PRISON', typeBn: 'অধিদপ্তর', url: 'https://prison.gov.bd' },
      { id: 'sh-dnc', nameBn: 'মাদকদ্রব্য নিয়ন্ত্রণ অধিদপ্তর', nameEn: 'Dept. of Narcotics Control', code: 'DNC', typeBn: 'অধিদপ্তর', url: 'https://dnc.gov.bd', hotline: '10921' },
      { id: 'sh-ansar', nameBn: 'বাংলাদেশ আনসার ও গ্রাম প্রতিরক্ষা বাহিনী', nameEn: 'Bangladesh Ansar & VDP', code: 'ANSAR', typeBn: 'অন্যান্য', url: 'https://ansarvdp.gov.bd' },
      { id: 'sh-bgb', nameBn: 'বর্ডার গার্ড বাংলাদেশ (বিজিবি)', nameEn: 'Border Guard Bangladesh', code: 'BGB', typeBn: 'অন্যান্য', url: 'https://bgb.gov.bd' },
      { id: 'sh-bcg', nameBn: 'বাংলাদেশ কোস্ট গার্ড', nameEn: 'Bangladesh Coast Guard', code: 'BCG', typeBn: 'সংস্থা', url: 'https://coastguard.gov.bd', hotline: '16111' },
      { id: 'sh-ntmc', nameBn: 'ন্যাশনাল টেলিকমিউনিকেশন মনিটরিং সেন্টার', nameEn: 'NTMC', code: 'NTMC', typeBn: 'সংস্থা', url: 'https://ntmc.gov.bd' },
    ],
  },
  {
    id: 'h-edu',
    nameBn: 'শিক্ষা মন্ত্রণালয়',
    nameEn: 'Ministry of Education',
    code: 'MOE',
    icon: 'graduation-cap',
    url: 'https://moedu.gov.bd',
    subDivisions: ['মাধ্যমিক ও উচ্চ শিক্ষা বিভাগ', 'কারিগরি ও মাদ্রাসা শিক্ষা বিভাগ'],
    children: [
      { id: 'se-dshe', nameBn: 'মাধ্যমিক ও উচ্চ শিক্ষা অধিদপ্তর (মাউশি)', nameEn: 'Directorate of Secondary & Higher Education', code: 'DSHE', typeBn: 'অধিদপ্তর', url: 'https://dshe.gov.bd' },
      { id: 'se-dte', nameBn: 'কারিগরি শিক্ষা অধিদপ্তর', nameEn: 'Directorate of Technical Education', code: 'DTE', typeBn: 'অধিদপ্তর', url: 'https://techedu.gov.bd' },
      { id: 'se-dme', nameBn: 'মাদ্রাসা শিক্ষা অধিদপ্তর', nameEn: 'Directorate of Madrasah Education', code: 'DME', typeBn: 'অধিদপ্তর', url: 'https://dme.gov.bd' },
      { id: 'se-dia', nameBn: 'পরিদর্শন ও নিরীক্ষা অধিদপ্তর', nameEn: 'Directorate of Inspection and Audit', code: 'DIA', typeBn: 'অধিদপ্তর', url: 'https://dia.gov.bd' },
      { id: 'se-eed', nameBn: 'শিক্ষা প্রকৌশল অধিদপ্তর', nameEn: 'Education Engineering Department', code: 'EED', typeBn: 'অধিদপ্তর', url: 'https://eedmoe.gov.bd' },
      { id: 'se-nctb', nameBn: 'জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড (এনসিটিবি)', nameEn: 'NCTB', code: 'NCTB', typeBn: 'বোর্ড', url: 'https://nctb.gov.bd' },
      { id: 'se-banbeis', nameBn: 'ব্যানবেইস (BANBEIS)', nameEn: 'Bangladesh Bureau of Educational Info & Statistics', code: 'BANBEIS', typeBn: 'ব্যুরো', url: 'https://banbeis.gov.bd' },
      { id: 'se-ugc', nameBn: 'বাংলাদেশ বিশ্ববিদ্যালয় মঞ্জুরী কমিশন', nameEn: 'University Grants Commission', code: 'UGC', typeBn: 'কমিশন', url: 'https://ugc.gov.bd' },
      { id: 'se-bise', nameBn: 'মাধ্যমিক ও উচ্চ মাধ্যমিক শিক্ষা বোর্ড, ঢাকা', nameEn: 'Dhaka Education Board', code: 'BISE-D', typeBn: 'বোর্ড', url: 'https://dhakaeducationboard.gov.bd' },
      { id: 'se-bteb', nameBn: 'বাংলাদেশ কারিগরি শিক্ষা বোর্ড', nameEn: 'Bangladesh Technical Education Board', code: 'BTEB', typeBn: 'বোর্ড', url: 'https://bteb.gov.bd' },
      { id: 'se-ntrca', nameBn: 'বেসরকারি শিক্ষক নিবন্ধন ও প্রত্যয়ন কর্তৃপক্ষ (এনটিআরসিএ)', nameEn: 'NTRCA', code: 'NTRCA', typeBn: 'কর্তৃপক্ষ', url: 'https://ntrca.gov.bd' },
      { id: 'se-naem', nameBn: 'জাতীয় শিক্ষা ব্যবস্থাপনা একাডেমি (নায়েম)', nameEn: 'NAEM', code: 'NAEM', typeBn: 'ইনস্টিটিউট', url: 'https://naem.gov.bd' },
    ],
  },
  {
    id: 'h-primary',
    nameBn: 'প্রাথমিক ও গণশিক্ষা মন্ত্রণালয়',
    nameEn: 'Ministry of Primary and Mass Education',
    code: 'MOPME',
    icon: 'book-open-cover',
    url: 'https://mopme.gov.bd',
    children: [
      { id: 'sp-dpe', nameBn: 'প্রাথমিক শিক্ষা অধিদপ্তর', nameEn: 'Directorate of Primary Education', code: 'DPE', typeBn: 'অধিদপ্তর', url: 'https://dpe.gov.bd' },
      { id: 'sp-bnfe', nameBn: 'উপানুষ্ঠানিক শিক্ষা ব্যুরো', nameEn: 'Bureau of Non-Formal Education', code: 'BNFE', typeBn: 'ব্যুরো', url: 'https://bnfe.gov.bd' },
      { id: 'sp-nape', nameBn: 'জাতীয় প্রাথমিক শিক্ষা একাডেমি (নেপ)', nameEn: 'National Academy for Primary Education', code: 'NAPE', typeBn: 'ইনস্টিটিউট', url: 'https://nape.gov.bd' },
      { id: 'sp-sttrust', nameBn: 'শিশু কল্যাণ ট্রাস্ট', nameEn: 'Shishu Kalyan Trust', code: 'SKT', typeBn: 'সংস্থা', url: 'https://skt.gov.bd' },
    ],
  },
  {
    id: 'h-health',
    nameBn: 'স্বাস্থ্য ও পরিবার কল্যাণ মন্ত্রণালয়',
    nameEn: 'Ministry of Health and Family Welfare',
    code: 'MOHFW',
    icon: 'stethoscope',
    url: 'https://mohfw.gov.bd',
    hotline: '16263',
    subDivisions: ['স্বাস্থ্য সেবা বিভাগ', 'স্বাস্থ্য শিক্ষা ও পরিবার কল্যাণ বিভাগ'],
    children: [
      { id: 'shl-dghs', nameBn: 'স্বাস্থ্য অধিদপ্তর (DGHS)', nameEn: 'Directorate General of Health Services', code: 'DGHS', typeBn: 'অধিদপ্তর', url: 'https://dghs.gov.bd', hotline: '16263' },
      { id: 'shl-dgfp', nameBn: 'পরিবার পরিকল্পনা অধিদপ্তর', nameEn: 'Directorate General of Family Planning', code: 'DGFP', typeBn: 'অধিদপ্তর', url: 'https://dgfp.gov.bd' },
      { id: 'shl-dgme', nameBn: 'স্বাস্থ্য শিক্ষা অধিদপ্তর', nameEn: 'Directorate General of Medical Education', code: 'DGME', typeBn: 'অধিদপ্তর', url: 'https://dgme.gov.bd' },
      { id: 'shl-dgda', nameBn: 'ঔষধ প্রশাসন অধিদপ্তর', nameEn: 'Directorate General of Drug Administration', code: 'DGDA', typeBn: 'অধিদপ্তর', url: 'https://dgda.gov.bd' },
      { id: 'shl-dgnm', nameBn: 'নার্সিং ও মিডওয়াইফারি অধিদপ্তর', nameEn: 'Directorate General of Nursing & Midwifery', code: 'DGNM', typeBn: 'অধিদপ্তর', url: 'https://dgnm.gov.bd' },
      { id: 'shl-hed', nameBn: 'স্বাস্থ্য প্রকৌশল অধিদপ্তর', nameEn: 'Health Engineering Department', code: 'HED', typeBn: 'অধিদপ্তর', url: 'https://hed.gov.bd' },
      { id: 'shl-iedcr', nameBn: 'আইইডিসিআর (IEDCR)', nameEn: 'Inst. of Epidemiology, Disease Control & Research', code: 'IEDCR', typeBn: 'ইনস্টিটিউট', url: 'https://iedcr.gov.bd' },
      { id: 'shl-nipsom', nameBn: 'নিপসম (NIPSOM)', nameEn: 'National Inst. of Preventive & Social Medicine', code: 'NIPSOM', typeBn: 'ইনস্টিটিউট', url: 'https://nipsom.gov.bd' },
      { id: 'shl-edcl', nameBn: 'এসেনসিয়াল ড্রাগস কোম্পানি লিমিটেড (ইডিসিএল)', nameEn: 'Essential Drugs Company Ltd.', code: 'EDCL', typeBn: 'কর্পোরেশন', url: 'https://edcl.gov.bd' },
    ],
  },
  {
    id: 'h-agri',
    nameBn: 'কৃষি মন্ত্রণালয়',
    nameEn: 'Ministry of Agriculture',
    code: 'MOA',
    icon: 'seedling',
    url: 'https://moa.gov.bd',
    hotline: '16123',
    children: [
      { id: 'sa-dae', nameBn: 'কৃষি সম্প্রসারণ অধিদপ্তর (ডিএই)', nameEn: 'Dept. of Agricultural Extension', code: 'DAE', typeBn: 'অধিদপ্তর', url: 'https://dae.gov.bd', hotline: '16123' },
      { id: 'sa-dam', nameBn: 'কৃষি বিপণন অধিদপ্তর', nameEn: 'Dept. of Agricultural Marketing', code: 'DAM', typeBn: 'অধিদপ্তর', url: 'https://dam.gov.bd' },
      { id: 'sa-bari', nameBn: 'বাংলাদেশ কৃষি গবেষণা ইনস্টিটিউট (বারি)', nameEn: 'Bangladesh Agricultural Research Institute', code: 'BARI', typeBn: 'ইনস্টিটিউট', url: 'https://bari.gov.bd' },
      { id: 'sa-brri', nameBn: 'বাংলাদেশ ধান গবেষণা ইনস্টিটিউট (ব্রি)', nameEn: 'Bangladesh Rice Research Institute', code: 'BRRI', typeBn: 'ইনস্টিটিউট', url: 'https://brri.gov.bd' },
      { id: 'sa-badc', nameBn: 'বাংলাদেশ কৃষি উন্নয়ন কর্পোরেশন (বিএডিসি)', nameEn: 'Bangladesh Agricultural Development Corp.', code: 'BADC', typeBn: 'কর্পোরেশন', url: 'https://badc.gov.bd' },
      { id: 'sa-srdi', nameBn: 'মৃত্তিকা সম্পদ উন্নয়ন ইনস্টিটিউট', nameEn: 'Soil Resource Development Institute', code: 'SRDI', typeBn: 'ইনস্টিটিউট', url: 'https://srdi.gov.bd' },
      { id: 'sa-ais', nameBn: 'কৃষি তথ্য সার্ভিস (এআইএস)', nameEn: 'Agriculture Information Service', code: 'AIS', typeBn: 'সংস্থা', url: 'https://ais.gov.bd', hotline: '16123' },
      { id: 'sa-bina', nameBn: 'বাংলাদেশ পরমাণু কৃষি গবেষণা ইনস্টিটিউট (বিনা)', nameEn: 'BINA', code: 'BINA', typeBn: 'ইনস্টিটিউট', url: 'https://bina.gov.bd' },
    ],
  },
  {
    id: 'h-land',
    nameBn: 'ভূমি মন্ত্রণালয়',
    nameEn: 'Ministry of Land',
    code: 'MOL',
    icon: 'map',
    url: 'https://minland.gov.bd',
    hotline: '16122',
    children: [
      { id: 'sl-dlrs', nameBn: 'ভূমি রেকর্ড ও জরিপ অধিদপ্তর', nameEn: 'Dept. of Land Records & Surveys', code: 'DLRS', typeBn: 'অধিদপ্তর', url: 'https://dlrs.gov.bd' },
      { id: 'sl-lrb', nameBn: 'ভূমি সংস্কার বোর্ড', nameEn: 'Land Reforms Board', code: 'LRB', typeBn: 'বোর্ড', url: 'https://lrb.gov.bd', hotline: '16122' },
      { id: 'sl-lab', nameBn: 'ভূমি আপিল বোর্ড', nameEn: 'Land Appeal Board', code: 'LAB', typeBn: 'বোর্ড', url: 'https://lab.gov.bd' },
      { id: 'sl-latc', nameBn: 'ভূমি প্রশাসন প্রশিক্ষণ কেন্দ্র', nameEn: 'Land Administration Training Centre', code: 'LATC', typeBn: 'ইনস্টিটিউট', url: 'https://latc.gov.bd' },
    ],
  },
  {
    id: 'h-lgd',
    nameBn: 'স্থানীয় সরকার, পল্লী উন্নয়ন ও সমবায় মন্ত্রণালয়',
    nameEn: 'Ministry of LGRD & Cooperatives',
    code: 'MOLGRD',
    icon: 'building',
    url: 'https://lgd.gov.bd',
    subDivisions: ['স্থানীয় সরকার বিভাগ', 'পল্লী উন্নয়ন ও সমবায় বিভাগ'],
    children: [
      { id: 'slg-lged', nameBn: 'স্থানীয় সরকার প্রকৌশল অধিদপ্তর (এলজিইডি)', nameEn: 'Local Government Engineering Dept.', code: 'LGED', typeBn: 'অধিদপ্তর', url: 'https://lged.gov.bd' },
      { id: 'slg-dphe', nameBn: 'জনস্বাস্থ্য প্রকৌশল অধিদপ্তর (ডিপিএইচই)', nameEn: 'Dept. of Public Health Engineering', code: 'DPHE', typeBn: 'অধিদপ্তর', url: 'https://dphe.gov.bd' },
      { id: 'slg-coop', nameBn: 'সমবায় অধিদপ্তর', nameEn: 'Department of Cooperatives', code: 'DOC', typeBn: 'অধিদপ্তর', url: 'https://coop.gov.bd' },
      { id: 'slg-org', nameBn: 'জন্ম ও মৃত্যু নিবন্ধন রেজিস্ট্রার জেনারেলের কার্যালয়', nameEn: 'Office of Registrar General (BDRIS)', code: 'BDRIS', typeBn: 'সংস্থা', url: 'https://bdris.gov.bd' },
      { id: 'slg-brdb', nameBn: 'বাংলাদেশ পল্লী উন্নয়ন বোর্ড (বিআরডিবি)', nameEn: 'Bangladesh Rural Development Board', code: 'BRDB', typeBn: 'বোর্ড', url: 'https://brdb.gov.bd' },
      { id: 'slg-nilg', nameBn: 'জাতীয় স্থানীয় সরকার ইনস্টিটিউট', nameEn: 'National Institute of Local Government', code: 'NILG', typeBn: 'ইনস্টিটিউট', url: 'https://nilg.gov.bd' },
      { id: 'slg-wasa', nameBn: 'ঢাকা ওয়াসা', nameEn: 'Dhaka WASA', code: 'DWASA', typeBn: 'কর্তৃপক্ষ', url: 'https://dwasa.org.bd' },
    ],
  },
  {
    id: 'h-finance',
    nameBn: 'অর্থ মন্ত্রণালয়',
    nameEn: 'Ministry of Finance',
    code: 'MOF',
    icon: 'coins',
    url: 'https://mof.gov.bd',
    subDivisions: ['অর্থ বিভাগ', 'অভ্যন্তরীণ সম্পদ বিভাগ', 'আর্থিক প্রতিষ্ঠান বিভাগ', 'অর্থনৈতিক সম্পর্ক বিভাগ'],
    children: [
      { id: 'sf-nbr', nameBn: 'জাতীয় রাজস্ব বোর্ড (NBR)', nameEn: 'National Board of Revenue', code: 'NBR', typeBn: 'বোর্ড', url: 'https://nbr.gov.bd', hotline: '16555' },
      { id: 'sf-bb', nameBn: 'বাংলাদেশ ব্যাংক', nameEn: 'Bangladesh Bank', code: 'BB', typeBn: 'ব্যাংক', url: 'https://bb.org.bd', hotline: '16236' },
      { id: 'sf-nsd', nameBn: 'জাতীয় সঞ্চয় অধিদপ্তর', nameEn: 'Dept. of National Savings', code: 'NSD', typeBn: 'অধিদপ্তর', url: 'https://nationalsavings.gov.bd' },
      { id: 'sf-cga', nameBn: 'হিসাব মহানিয়ন্ত্রকের কার্যালয় (CGA)', nameEn: 'Controller General of Accounts', code: 'CGA', typeBn: 'সংস্থা', url: 'https://cga.gov.bd' },
      { id: 'sf-sec', nameBn: 'বাংলাদেশ সিকিউরিটিজ অ্যান্ড এক্সচেঞ্জ কমিশন (BSEC)', nameEn: 'BSEC', code: 'BSEC', typeBn: 'কমিশন', url: 'https://sec.gov.bd' },
      { id: 'sf-idra', nameBn: 'বীমা উন্নয়ন ও নিয়ন্ত্রণ কর্তৃপক্ষ (IDRA)', nameEn: 'IDRA', code: 'IDRA', typeBn: 'কর্তৃপক্ষ', url: 'https://idra.org.bd' },
    ],
  },
  {
    id: 'h-ict',
    nameBn: 'ডাক, টেলিযোগাযোগ ও তথ্যপ্রযুক্তি মন্ত্রণালয়',
    nameEn: 'Ministry of Posts, Telecom & IT',
    code: 'MOPTI',
    icon: 'microchip',
    url: 'https://ictd.gov.bd',
    subDivisions: ['তথ্য ও যোগাযোগ প্রযুক্তি বিভাগ', 'ডাক ও টেলিযোগাযোগ বিভাগ'],
    children: [
      { id: 'si-doict', nameBn: 'তথ্য ও যোগাযোগ প্রযুক্তি অধিদপ্তর', nameEn: 'Dept. of ICT', code: 'DoICT', typeBn: 'অধিদপ্তর', url: 'https://doict.gov.bd' },
      { id: 'si-bpo', nameBn: 'ডাক অধিদপ্তর (বাংলাদেশ ডাক বিভাগ)', nameEn: 'Bangladesh Post Office', code: 'BPO', typeBn: 'অধিদপ্তর', url: 'https://bdpost.gov.bd' },
      { id: 'si-dot', nameBn: 'টেলিযোগাযোগ অধিদপ্তর', nameEn: 'Dept. of Telecommunications', code: 'DOT', typeBn: 'অধিদপ্তর', url: 'https://telecomdept.gov.bd' },
      { id: 'si-a2i', nameBn: 'এটুআই (a2i — Aspire to Innovate)', nameEn: 'a2i Programme', code: 'A2I', typeBn: 'সংস্থা', url: 'https://a2i.gov.bd', hotline: '333' },
      { id: 'si-bcc', nameBn: 'বাংলাদেশ কম্পিউটার কাউন্সিল (BCC)', nameEn: 'Bangladesh Computer Council', code: 'BCC', typeBn: 'সংস্থা', url: 'https://bcc.gov.bd' },
      { id: 'si-btrc', nameBn: 'বাংলাদেশ টেলিযোগাযোগ নিয়ন্ত্রণ কমিশন (BTRC)', nameEn: 'BTRC', code: 'BTRC', typeBn: 'কমিশন', url: 'https://btrc.gov.bd', hotline: '100' },
      { id: 'si-htp', nameBn: 'বাংলাদেশ হাই-টেক পার্ক কর্তৃপক্ষ', nameEn: 'Bangladesh Hi-Tech Park Authority', code: 'BHTPA', typeBn: 'কর্তৃপক্ষ', url: 'https://bhtpa.gov.bd' },
      { id: 'si-btcl', nameBn: 'বাংলাদেশ টেলিকমিউনিকেশনস কোম্পানি লিমিটেড (BTCL)', nameEn: 'BTCL', code: 'BTCL', typeBn: 'কর্পোরেশন', url: 'https://btcl.gov.bd' },
    ],
  },
  {
    id: 'h-road',
    nameBn: 'সড়ক পরিবহন ও সেতু মন্ত্রণালয়',
    nameEn: 'Ministry of Road Transport and Bridges',
    code: 'MORTB',
    icon: 'car',
    url: 'https://rthd.gov.bd',
    subDivisions: ['সড়ক পরিবহন ও মহাসড়ক বিভাগ', 'সেতু বিভাগ'],
    children: [
      { id: 'sr-rhd', nameBn: 'সড়ক ও জনপথ অধিদপ্তর (RHD)', nameEn: 'Roads and Highways Department', code: 'RHD', typeBn: 'অধিদপ্তর', url: 'https://rhd.gov.bd' },
      { id: 'sr-brta', nameBn: 'বাংলাদেশ সড়ক পরিবহন কর্তৃপক্ষ (BRTA)', nameEn: 'Bangladesh Road Transport Authority', code: 'BRTA', typeBn: 'কর্তৃপক্ষ', url: 'https://brta.gov.bd', hotline: '16107' },
      { id: 'sr-brtc', nameBn: 'বাংলাদেশ সড়ক পরিবহন কর্পোরেশন (BRTC)', nameEn: 'BRTC', code: 'BRTC', typeBn: 'কর্পোরেশন', url: 'https://brtc.gov.bd' },
      { id: 'sr-bba', nameBn: 'বাংলাদেশ সেতু কর্তৃপক্ষ (BBA)', nameEn: 'Bangladesh Bridge Authority', code: 'BBA', typeBn: 'কর্তৃপক্ষ', url: 'https://bba.gov.bd' },
      { id: 'sr-dmtcl', nameBn: 'ঢাকা ম্যাস ট্রানজিট কোম্পানি (মেট্রোরেল)', nameEn: 'DMTCL (Metro Rail)', code: 'DMTCL', typeBn: 'কর্পোরেশন', url: 'https://dmtcl.gov.bd' },
      { id: 'sr-dtca', nameBn: 'ঢাকা পরিবহন সমন্বয় কর্তৃপক্ষ (DTCA)', nameEn: 'DTCA', code: 'DTCA', typeBn: 'কর্তৃপক্ষ', url: 'https://dtca.gov.bd' },
    ],
  },
  {
    id: 'h-power',
    nameBn: 'বিদ্যুৎ, জ্বালানি ও খনিজ সম্পদ মন্ত্রণালয়',
    nameEn: 'Ministry of Power, Energy & Mineral Resources',
    code: 'MPEMR',
    icon: 'bolt',
    url: 'https://mpemr.gov.bd',
    hotline: '16999',
    subDivisions: ['বিদ্যুৎ বিভাগ', 'জ্বালানি ও খনিজ সম্পদ বিভাগ'],
    children: [
      { id: 'spw-bpdb', nameBn: 'বাংলাদেশ বিদ্যুৎ উন্নয়ন বোর্ড (BPDB)', nameEn: 'Bangladesh Power Development Board', code: 'BPDB', typeBn: 'বোর্ড', url: 'https://bpdb.gov.bd', hotline: '16117' },
      { id: 'spw-breb', nameBn: 'বাংলাদেশ পল্লী বিদ্যুতায়ন বোর্ড (BREB)', nameEn: 'Rural Electrification Board', code: 'BREB', typeBn: 'বোর্ড', url: 'https://reb.gov.bd', hotline: '16899' },
      { id: 'spw-desco', nameBn: 'ডেসকো (DESCO)', nameEn: 'Dhaka Electric Supply Company', code: 'DESCO', typeBn: 'কর্পোরেশন', url: 'https://desco.gov.bd', hotline: '16999' },
      { id: 'spw-dpdc', nameBn: 'ডিপিডিসি (DPDC)', nameEn: 'Dhaka Power Distribution Company', code: 'DPDC', typeBn: 'কর্পোরেশন', url: 'https://dpdc.gov.bd', hotline: '16116' },
      { id: 'spw-pgcb', nameBn: 'পাওয়ার গ্রিড বাংলাদেশ (PGCB)', nameEn: 'Power Grid Bangladesh', code: 'PGCB', typeBn: 'কর্পোরেশন', url: 'https://pgcb.gov.bd' },
      { id: 'spw-petro', nameBn: 'পেট্রোবাংলা', nameEn: 'Petrobangla', code: 'PETRO', typeBn: 'কর্পোরেশন', url: 'https://petrobangla.org.bd' },
      { id: 'spw-bpc', nameBn: 'বাংলাদেশ পেট্রোলিয়াম কর্পোরেশন (BPC)', nameEn: 'Bangladesh Petroleum Corp.', code: 'BPC', typeBn: 'কর্পোরেশন', url: 'https://bpc.gov.bd' },
      { id: 'spw-expl', nameBn: 'বিস্ফোরক পরিদপ্তর', nameEn: 'Department of Explosives', code: 'EXPL', typeBn: 'অধিদপ্তর', url: 'https://explosives.gov.bd' },
    ],
  },
  {
    id: 'h-commerce',
    nameBn: 'বাণিজ্য মন্ত্রণালয়',
    nameEn: 'Ministry of Commerce',
    code: 'MOC',
    icon: 'shopping-cart',
    url: 'https://mincom.gov.bd',
    children: [
      { id: 'sc-dncrp', nameBn: 'জাতীয় ভোক্তা অধিকার সংরক্ষণ অধিদপ্তর', nameEn: 'DNCRP', code: 'DNCRP', typeBn: 'অধিদপ্তর', url: 'https://dncrp.gov.bd', hotline: '16121' },
      { id: 'sc-rjsc', nameBn: 'যৌথমূলধন কোম্পানি ও ফার্মসমূহের পরিদপ্তর (RJSC)', nameEn: 'RJSC', code: 'RJSC', typeBn: 'অধিদপ্তর', url: 'https://roc.gov.bd' },
      { id: 'sc-cci', nameBn: 'আমদানি ও রপ্তানি প্রধান নিয়ন্ত্রকের দপ্তর', nameEn: 'CCIE', code: 'CCIE', typeBn: 'অধিদপ্তর', url: 'https://ccie.gov.bd' },
      { id: 'sc-tcb', nameBn: 'ট্রেডিং কর্পোরেশন অব বাংলাদেশ (TCB)', nameEn: 'TCB', code: 'TCB', typeBn: 'কর্পোরেশন', url: 'https://tcb.gov.bd' },
      { id: 'sc-epb', nameBn: 'রপ্তানি উন্নয়ন ব্যুরো (EPB)', nameEn: 'Export Promotion Bureau', code: 'EPB', typeBn: 'ব্যুরো', url: 'https://epb.gov.bd' },
      { id: 'sc-btc', nameBn: 'বাংলাদেশ ট্রেড অ্যান্ড ট্যারিফ কমিশন', nameEn: 'BTTC', code: 'BTTC', typeBn: 'কমিশন', url: 'https://btc.gov.bd' },
    ],
  },
  {
    id: 'h-expat',
    nameBn: 'প্রবাসী কল্যাণ ও বৈদেশিক কর্মসংস্থান মন্ত্রণালয়',
    nameEn: 'Ministry of Expatriates’ Welfare',
    code: 'MOEWOE',
    icon: 'plane',
    url: 'https://probashi.gov.bd',
    hotline: '16135',
    children: [
      { id: 'sx-bmet', nameBn: 'জনশক্তি কর্মসংস্থান ও প্রশিক্ষণ ব্যুরো (বিএমইটি)', nameEn: 'BMET', code: 'BMET', typeBn: 'ব্যুরো', url: 'https://bmet.gov.bd', hotline: '16135' },
      { id: 'sx-boesl', nameBn: 'বোয়েসেল (BOESL)', nameEn: 'Bangladesh Overseas Employment & Services', code: 'BOESL', typeBn: 'কর্পোরেশন', url: 'https://boesl.gov.bd' },
      { id: 'sx-wewb', nameBn: 'ওয়েজ আর্নার্স কল্যাণ বোর্ড', nameEn: 'Wage Earners’ Welfare Board', code: 'WEWB', typeBn: 'বোর্ড', url: 'https://wewb.gov.bd' },
      { id: 'sx-pkb', nameBn: 'প্রবাসী কল্যাণ ব্যাংক', nameEn: 'Probashi Kallyan Bank', code: 'PKB', typeBn: 'ব্যাংক', url: 'https://pkb.gov.bd' },
    ],
  },
  {
    id: 'h-fish',
    nameBn: 'মৎস্য ও প্রাণিসম্পদ মন্ত্রণালয়',
    nameEn: 'Ministry of Fisheries & Livestock',
    code: 'MOFL',
    icon: 'fish',
    url: 'https://mofl.gov.bd',
    children: [
      { id: 'sfl-dof', nameBn: 'মৎস্য অধিদপ্তর', nameEn: 'Department of Fisheries', code: 'DOF', typeBn: 'অধিদপ্তর', url: 'https://fisheries.gov.bd' },
      { id: 'sfl-dls', nameBn: 'প্রাণিসম্পদ অধিদপ্তর', nameEn: 'Department of Livestock Services', code: 'DLS', typeBn: 'অধিদপ্তর', url: 'https://dls.gov.bd' },
      { id: 'sfl-bfri', nameBn: 'বাংলাদেশ মৎস্য গবেষণা ইনস্টিটিউট', nameEn: 'BFRI', code: 'BFRI', typeBn: 'ইনস্টিটিউট', url: 'https://fri.gov.bd' },
      { id: 'sfl-blri', nameBn: 'বাংলাদেশ প্রাণিসম্পদ গবেষণা ইনস্টিটিউট', nameEn: 'BLRI', code: 'BLRI', typeBn: 'ইনস্টিটিউট', url: 'https://blri.gov.bd' },
      { id: 'sfl-bfdc', nameBn: 'বাংলাদেশ মৎস্য উন্নয়ন কর্পোরেশন (BFDC)', nameEn: 'BFDC', code: 'BFDC', typeBn: 'কর্পোরেশন', url: 'https://bfdc.gov.bd' },
    ],
  },
  {
    id: 'h-industries',
    nameBn: 'শিল্প মন্ত্রণালয়',
    nameEn: 'Ministry of Industries',
    code: 'MOIND',
    icon: 'industry-windows',
    url: 'https://moind.gov.bd',
    children: [
      { id: 'sin-bscic', nameBn: 'বাংলাদেশ ক্ষুদ্র ও কুটির শিল্প কর্পোরেশন (বিসিক)', nameEn: 'BSCIC', code: 'BSCIC', typeBn: 'কর্পোরেশন', url: 'https://bscic.gov.bd' },
      { id: 'sin-bsti', nameBn: 'বাংলাদেশ স্ট্যান্ডার্ডস অ্যান্ড টেস্টিং ইনস্টিটিউশন (BSTI)', nameEn: 'BSTI', code: 'BSTI', typeBn: 'ইনস্টিটিউট', url: 'https://bsti.gov.bd' },
      { id: 'sin-dpdt', nameBn: 'পেটেন্ট, শিল্প-নকশা ও ট্রেডমার্কস অধিদপ্তর (DPDT)', nameEn: 'DPDT', code: 'DPDT', typeBn: 'অধিদপ্তর', url: 'https://dpdt.gov.bd' },
      { id: 'sin-bcic', nameBn: 'বাংলাদেশ কেমিক্যাল ইন্ডাস্ট্রিজ কর্পোরেশন (BCIC)', nameEn: 'BCIC', code: 'BCIC', typeBn: 'কর্পোরেশন', url: 'https://bcic.gov.bd' },
      { id: 'sin-sme', nameBn: 'এসএমই ফাউন্ডেশন', nameEn: 'SME Foundation', code: 'SMEF', typeBn: 'ফাউন্ডেশন', url: 'https://smef.gov.bd' },
      { id: 'sin-npo', nameBn: 'ন্যাশনাল প্রোডাক্টিভিটি অর্গানাইজেশন (NPO)', nameEn: 'NPO', code: 'NPO', typeBn: 'সংস্থা', url: 'https://npo.gov.bd' },
    ],
  },
  {
    id: 'h-social',
    nameBn: 'সমাজকল্যাণ ও মহিলা-শিশু বিষয়ক',
    nameEn: 'Social Welfare & Women Affairs',
    code: 'MOSW',
    icon: 'heart',
    url: 'https://msw.gov.bd',
    hotline: '109',
    children: [
      { id: 'ssw-dss', nameBn: 'সমাজসেবা অধিদপ্তর (DSS)', nameEn: 'Department of Social Services', code: 'DSS', typeBn: 'অধিদপ্তর', url: 'https://dss.gov.bd', hotline: '1098' },
      { id: 'ssw-dwa', nameBn: 'মহিলা বিষয়ক অধিদপ্তর', nameEn: 'Department of Women Affairs', code: 'DWA', typeBn: 'অধিদপ্তর', url: 'https://dwa.gov.bd', hotline: '109' },
      { id: 'ssw-jpuf', nameBn: 'জাতীয় প্রতিবন্ধী উন্নয়ন ফাউন্ডেশন', nameEn: 'JPUF', code: 'JPUF', typeBn: 'ফাউন্ডেশন', url: 'https://jpuf.gov.bd' },
      { id: 'ssw-shishu', nameBn: 'বাংলাদেশ শিশু একাডেমি', nameEn: 'Bangladesh Shishu Academy', code: 'BSA', typeBn: 'ইনস্টিটিউট', url: 'https://shishuacademy.gov.bd' },
      { id: 'ssw-joyeeta', nameBn: 'জয়িতা ফাউন্ডেশন', nameEn: 'Joyeeta Foundation', code: 'JF', typeBn: 'ফাউন্ডেশন', url: 'https://joyeeta.gov.bd' },
    ],
  },
  {
    id: 'h-env',
    nameBn: 'পরিবেশ, বন ও পানিসম্পদ',
    nameEn: 'Environment, Forest & Water Resources',
    code: 'MOEFCC',
    icon: 'tree',
    url: 'https://moef.gov.bd',
    children: [
      { id: 'sev-doe', nameBn: 'পরিবেশ অধিদপ্তর', nameEn: 'Department of Environment', code: 'DOE', typeBn: 'অধিদপ্তর', url: 'https://doe.gov.bd' },
      { id: 'sev-bfd', nameBn: 'বন অধিদপ্তর', nameEn: 'Bangladesh Forest Department', code: 'BFD', typeBn: 'অধিদপ্তর', url: 'https://bforest.gov.bd' },
      { id: 'sev-bwdb', nameBn: 'বাংলাদেশ পানি উন্নয়ন বোর্ড (BWDB)', nameEn: 'Bangladesh Water Development Board', code: 'BWDB', typeBn: 'বোর্ড', url: 'https://bwdb.gov.bd' },
      { id: 'sev-bcct', nameBn: 'বাংলাদেশ জলবায়ু পরিবর্তন ট্রাস্ট', nameEn: 'BCCT', code: 'BCCT', typeBn: 'সংস্থা', url: 'https://bcct.gov.bd' },
      { id: 'sev-haor', nameBn: 'বাংলাদেশ হাওর ও জলাভূমি উন্নয়ন অধিদপ্তর', nameEn: 'Haor & Wetland Development Dept.', code: 'DBHW', typeBn: 'অধিদপ্তর', url: 'https://dbhwd.gov.bd' },
    ],
  },
  {
    id: 'h-food',
    nameBn: 'খাদ্য ও দুর্যোগ ব্যবস্থাপনা',
    nameEn: 'Food & Disaster Management',
    code: 'MOFD',
    icon: 'wheat',
    url: 'https://mofood.gov.bd',
    hotline: '1090',
    children: [
      { id: 'sfd-dgf', nameBn: 'খাদ্য অধিদপ্তর', nameEn: 'Directorate General of Food', code: 'DGF', typeBn: 'অধিদপ্তর', url: 'https://dgfood.gov.bd' },
      { id: 'sfd-bfsa', nameBn: 'বাংলাদেশ নিরাপদ খাদ্য কর্তৃপক্ষ (BFSA)', nameEn: 'Bangladesh Food Safety Authority', code: 'BFSA', typeBn: 'কর্তৃপক্ষ', url: 'https://bfsa.gov.bd', hotline: '16155' },
      { id: 'sfd-ddm', nameBn: 'দুর্যোগ ব্যবস্থাপনা অধিদপ্তর (DDM)', nameEn: 'Dept. of Disaster Management', code: 'DDM', typeBn: 'অধিদপ্তর', url: 'https://ddm.gov.bd', hotline: '1090' },
      { id: 'sfd-cpp', nameBn: 'ঘূর্ণিঝড় প্রস্তুতি কর্মসূচি (CPP)', nameEn: 'Cyclone Preparedness Programme', code: 'CPP', typeBn: 'সংস্থা', url: 'https://cpp.gov.bd' },
    ],
  },
  {
    id: 'h-housing',
    nameBn: 'গৃহায়ণ ও গণপূর্ত মন্ত্রণালয়',
    nameEn: 'Ministry of Housing & Public Works',
    code: 'MOHPW',
    icon: 'city',
    url: 'https://mohpw.gov.bd',
    children: [
      { id: 'shg-pwd', nameBn: 'গণপূর্ত অধিদপ্তর (PWD)', nameEn: 'Public Works Department', code: 'PWD', typeBn: 'অধিদপ্তর', url: 'https://pwd.gov.bd' },
      { id: 'shg-rajuk', nameBn: 'রাজধানী উন্নয়ন কর্তৃপক্ষ (রাজউক)', nameEn: 'RAJUK', code: 'RAJUK', typeBn: 'কর্তৃপক্ষ', url: 'https://rajuk.gov.bd' },
      { id: 'shg-nha', nameBn: 'জাতীয় গৃহায়ণ কর্তৃপক্ষ (NHA)', nameEn: 'National Housing Authority', code: 'NHA', typeBn: 'কর্তৃপক্ষ', url: 'https://nha.gov.bd' },
      { id: 'shg-cda', nameBn: 'চট্টগ্রাম উন্নয়ন কর্তৃপক্ষ (সিডিএ)', nameEn: 'CDA', code: 'CDA', typeBn: 'কর্তৃপক্ষ', url: 'https://cda.gov.bd' },
      { id: 'shg-arch', nameBn: 'স্থাপত্য অধিদপ্তর', nameEn: 'Department of Architecture', code: 'DOA', typeBn: 'অধিদপ্তর', url: 'https://architecture.gov.bd' },
    ],
  },
  {
    id: 'h-info',
    nameBn: 'তথ্য, সংস্কৃতি ও ধর্ম বিষয়ক',
    nameEn: 'Information, Culture & Religion',
    code: 'MOIB',
    icon: 'landmark-alt',
    url: 'https://moi.gov.bd',
    children: [
      { id: 'sih-pid', nameBn: 'তথ্য অধিদপ্তর (PID)', nameEn: 'Press Information Department', code: 'PID', typeBn: 'অধিদপ্তর', url: 'https://pressinform.gov.bd' },
      { id: 'sih-btv', nameBn: 'বাংলাদেশ টেলিভিশন (BTV)', nameEn: 'Bangladesh Television', code: 'BTV', typeBn: 'সংস্থা', url: 'https://btv.gov.bd' },
      { id: 'sih-betar', nameBn: 'বাংলাদেশ বেতার', nameEn: 'Bangladesh Betar', code: 'BETAR', typeBn: 'সংস্থা', url: 'https://betar.gov.bd' },
      { id: 'sih-dpl', nameBn: 'গণগ্রন্থাগার অধিদপ্তর', nameEn: 'Dept. of Public Libraries', code: 'DPL', typeBn: 'অধিদপ্তর', url: 'https://publiclibrary.gov.bd' },
      { id: 'sih-bna', nameBn: 'বাংলা একাডেমি', nameEn: 'Bangla Academy', code: 'BA', typeBn: 'ইনস্টিটিউট', url: 'https://banglaacademy.gov.bd' },
      { id: 'sih-shilpa', nameBn: 'বাংলাদেশ শিল্পকলা একাডেমি', nameEn: 'Bangladesh Shilpakala Academy', code: 'BSA', typeBn: 'ইনস্টিটিউট', url: 'https://shilpakala.gov.bd' },
      { id: 'sih-arch', nameBn: 'প্রত্নতত্ত্ব অধিদপ্তর', nameEn: 'Dept. of Archaeology', code: 'DOARCH', typeBn: 'অধিদপ্তর', url: 'https://archaeology.gov.bd' },
      { id: 'sih-if', nameBn: 'ইসলামিক ফাউন্ডেশন', nameEn: 'Islamic Foundation Bangladesh', code: 'IFB', typeBn: 'ফাউন্ডেশন', url: 'https://islamicfoundation.gov.bd' },
      { id: 'sih-nimc', nameBn: 'জাতীয় গণযোগাযোগ ইনস্টিটিউট (NIMC)', nameEn: 'NIMC', code: 'NIMC', typeBn: 'ইনস্টিটিউট', url: 'https://nimc.gov.bd' },
    ],
  },
  {
    id: 'h-shipping',
    nameBn: 'নৌ-পরিবহন, রেল ও বেসামরিক বিমান',
    nameEn: 'Shipping, Railways & Aviation',
    code: 'MOS-MOR',
    icon: 'ship',
    url: 'https://mos.gov.bd',
    hotline: '16113',
    children: [
      { id: 'ssr-biwta', nameBn: 'বাংলাদেশ অভ্যন্তরীণ নৌ-পরিবহন কর্তৃপক্ষ (BIWTA)', nameEn: 'BIWTA', code: 'BIWTA', typeBn: 'কর্তৃপক্ষ', url: 'https://biwta.gov.bd', hotline: '16113' },
      { id: 'ssr-dos', nameBn: 'নৌ-পরিবহন অধিদপ্তর', nameEn: 'Department of Shipping', code: 'DOS', typeBn: 'অধিদপ্তর', url: 'https://dos.gov.bd' },
      { id: 'ssr-cpa', nameBn: 'চট্টগ্রাম বন্দর কর্তৃপক্ষ', nameEn: 'Chattogram Port Authority', code: 'CPA', typeBn: 'কর্তৃপক্ষ', url: 'https://cpa.gov.bd' },
      { id: 'ssr-br', nameBn: 'বাংলাদেশ রেলওয়ে', nameEn: 'Bangladesh Railway', code: 'BR', typeBn: 'সংস্থা', url: 'https://railway.gov.bd', hotline: '131' },
      { id: 'ssr-caab', nameBn: 'বেসামরিক বিমান চলাচল কর্তৃপক্ষ (বেবিচক)', nameEn: 'CAAB', code: 'CAAB', typeBn: 'কর্তৃপক্ষ', url: 'https://caab.gov.bd' },
      { id: 'ssr-btb', nameBn: 'বাংলাদেশ ট্যুরিজম বোর্ড', nameEn: 'Bangladesh Tourism Board', code: 'BTB', typeBn: 'বোর্ড', url: 'https://tourismboard.gov.bd' },
      { id: 'ssr-bpc', nameBn: 'বাংলাদেশ পর্যটন কর্পোরেশন', nameEn: 'Bangladesh Parjatan Corp.', code: 'BPC', typeBn: 'কর্পোরেশন', url: 'https://parjatan.gov.bd' },
    ],
  },
  {
    id: 'h-law-admin',
    nameBn: 'আইন, জনপ্রশাসন, পরিকল্পনা ও বিজ্ঞান',
    nameEn: 'Law, Admin, Planning & Science',
    code: 'MOPA-MOP',
    icon: 'scale',
    url: 'https://mopa.gov.bd',
    children: [
      { id: 'sla-bpsc', nameBn: 'বাংলাদেশ সরকারি কর্ম কমিশন (বিপিএসসি)', nameEn: 'BPSC', code: 'BPSC', typeBn: 'কমিশন', url: 'https://bpsc.gov.bd' },
      { id: 'sla-bpatc', nameBn: 'বাংলাদেশ লোক-প্রশাসন প্রশিক্ষণ কেন্দ্র (BPATC)', nameEn: 'BPATC', code: 'BPATC', typeBn: 'ইনস্টিটিউট', url: 'https://bpatc.org.bd' },
      { id: 'sla-reg', nameBn: 'নিবন্ধন অধিদপ্তর', nameEn: 'Directorate of Registration', code: 'DOR', typeBn: 'অধিদপ্তর', url: 'https://registration.gov.bd' },
      { id: 'sla-nlaso', nameBn: 'জাতীয় আইনগত সহায়তা প্রদান সংস্থা', nameEn: 'NLASO (Legal Aid)', code: 'NLASO', typeBn: 'সংস্থা', url: 'https://nlaso.gov.bd', hotline: '16699' },
      { id: 'sla-bbs', nameBn: 'বাংলাদেশ পরিসংখ্যান ব্যুরো (BBS)', nameEn: 'Bangladesh Bureau of Statistics', code: 'BBS', typeBn: 'ব্যুরো', url: 'https://bbs.gov.bd' },
      { id: 'sla-cptu', nameBn: 'বাংলাদেশ পাবলিক প্রকিউরমেন্ট অথরিটি (BPPA/CPTU)', nameEn: 'BPPA / CPTU', code: 'BPPA', typeBn: 'কর্তৃপক্ষ', url: 'https://cptu.gov.bd', hotline: '16575' },
      { id: 'sla-bcsir', nameBn: 'বিসিএসআইআর (সায়েন্স ল্যাব)', nameEn: 'BCSIR', code: 'BCSIR', typeBn: 'ইনস্টিটিউট', url: 'https://bcsir.gov.bd' },
      { id: 'sla-baec', nameBn: 'বাংলাদেশ পরমাণু শক্তি কমিশন', nameEn: 'BAEC', code: 'BAEC', typeBn: 'কমিশন', url: 'https://baec.gov.bd' },
      { id: 'sla-dyd', nameBn: 'যুব উন্নয়ন অধিদপ্তর', nameEn: 'Department of Youth Development', code: 'DYD', typeBn: 'অধিদপ্তর', url: 'https://dyd.gov.bd' },
      { id: 'sla-dife', nameBn: 'কলকারখানা ও প্রতিষ্ঠান পরিদর্শন অধিদপ্তর', nameEn: 'DIFE', code: 'DIFE', typeBn: 'অধিদপ্তর', url: 'https://dife.gov.bd', hotline: '16357' },
      { id: 'sla-dol', nameBn: 'শ্রম অধিদপ্তর', nameEn: 'Department of Labour', code: 'DOL', typeBn: 'অধিদপ্তর', url: 'https://dol.gov.bd' },
    ],
  },
];

export const TOTAL_SUB_DIRECTORATES = DIRECTORATES_HIERARCHY.reduce((sum, m) => sum + m.children.length, 0);
