export interface LocalizedText {
  bn: string;
  en: string;
}

export interface MegaMenuSubItem {
  id: string;
  label: LocalizedText;
  targetSection?: string;
  crossLinkBadge?: LocalizedText;
  url?: string;
}

export interface MegaMenuItem {
  id: string;
  label: LocalizedText;
  icon: string;
  sectionId: string;
  columns: {
    items: MegaMenuSubItem[];
    topTasks: {
      title: LocalizedText;
      docs: LocalizedText;
      feeTime: LocalizedText;
    }[];
    featured: {
      hotline: string;
      hotlineLabel: LocalizedText;
      title: LocalizedText;
      description: LocalizedText;
      ctaLabel: LocalizedText;
      ctaSection: string;
    };
  };
}

export type OfficeGroup =
  | 'ministry'
  | 'division'
  | 'directorate'
  | 'authority'
  | 'utility';

export interface OfficeEntry {
  id: string;
  nameBn: string;
  nameEn: string;
  group: OfficeGroup;
  code: string;
  portalUrl: string;
  hotline?: string;
  note?: LocalizedText;
  subDivisions?: string[];
  resolvedCount: number;
  avgDays: number;
  rating: number;
}

export type AudienceTag =
  | 'নাগরিক'
  | 'ব্যবসায়ী'
  | 'শিক্ষার্থী'
  | 'কৃষক'
  | 'প্রবাসী'
  | 'সরকারি কর্মচারী';

export interface ServiceItem {
  id: string;
  titleBn: string;
  titleEn: string;
  categoryBn: string;
  categoryEn: string;
  popularityRank?: number;
  isNew?: boolean;
  isMobile?: boolean;
  usageStat: string;
  fee: LocalizedText;
  sla: LocalizedText;
  office: LocalizedText;
  description: LocalizedText;
  steps: LocalizedText[];
  requiredDocs: LocalizedText[];
  audiences: AudienceTag[];
  url: string;
  keywords: string[];
  rating: number;
  letterBn: string;
}

export type HotlineCategory =
  | 'all'
  | 'emergency'
  | 'legal'
  | 'women'
  | 'utility'
  | 'expat'
  | 'transport';

export interface HotlineItem {
  id: string;
  number: string;
  numberBn: string;
  titleBn: string;
  titleEn: string;
  category: Exclude<HotlineCategory, 'all'>;
  dualNote?: LocalizedText;
  hours: LocalizedText;
  description: LocalizedText;
  keywords: string[];
}

export interface DistrictInfo {
  id: string;
  nameBn: string;
  nameEn: string;
  divisionId: string;
  offices: number;
  upazilas: number;
  unions: number;
  literacyRate: number;
  weatherTempC: number;
  weatherCondBn: string;
  weatherCondEn: string;
  alertLevel: 'none' | 'advisory' | 'warning';
  alertBn?: string;
  alertEn?: string;
  udcCount: number;
  hospitalCount: number;
  fireStations: number;
  shelters: number;
}

export interface DivisionInfo {
  id: string;
  nameBn: string;
  nameEn: string;
  color: string;
  x: number;
  y: number;
  radius: number;
  totalDistricts: number;
  totalUpazilas: number;
  totalUnions: number;
  totalOffices: number;
}

export interface BillCartItem {
  id: string;
  titleBn: string;
  titleEn: string;
  type: 'utility' | 'tax' | 'passport' | 'challan';
  accountNo: string;
  amount: number;
}

export interface ReceiptItem {
  id: string;
  date: string;
  items: BillCartItem[];
  total: number;
  method: string;
}

export interface GrievanceItem {
  id: string;
  date: string;
  category: string;
  office: string;
  description: string;
  anonymous: boolean;
  status: 'জমা' | 'যাচাই' | 'অনুমোদন' | 'সমাধান';
  slaDaysLeft: number;
  hasPin: boolean;
}

export interface UdcToken {
  id: string;
  location: string;
  service: string;
  date: string;
  slot: string;
  createdAt: string;
}
