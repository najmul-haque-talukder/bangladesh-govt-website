import React from 'react';
import { usePortal } from '../context/PortalContext';
import { pick } from '../utils/format';
import { PortalSubNav } from './PortalSubNav';
import { ServicesHub } from './ServicesHub';
import { LifeEventAndAI } from './LifeEventAndAI';
import { GisAndForms } from './GisAndForms';
import { PaymentsBusinessJobs } from './PaymentsBusinessJobs';
import { EmergencyAndGRS } from './EmergencyAndGRS';
import { TransparencyOpenData } from './TransparencyOpenData';
import { Fi } from './Flaticon';

interface PageHeroProps {
  icon: string;
  badgeBn: string;
  badgeEn: string;
  titleBn: string;
  titleEn: string;
  descBn: string;
  descEn: string;
}

const PageHero: React.FC<PageHeroProps> = ({ icon, badgeBn, badgeEn, titleBn, titleEn, descBn, descEn }) => {
  const { lang } = usePortal();
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#004633] via-[#006A4E] to-[#0B7A5D] p-6 sm:p-8 text-white shadow-lg">
      <div className="hero-pattern pointer-events-none absolute inset-0 opacity-15" aria-hidden="true" />
      <div className="relative z-10 flex items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/30 text-2xl">
          <Fi name={icon} />
        </span>
        <div className="space-y-1.5">
          <span className="inline-block rounded-full bg-white/20 px-3 py-0.5 text-[11px] font-bold">
            {pick(lang, badgeBn, badgeEn)}
          </span>
          <h1 className="text-xl sm:text-3xl font-bold leading-snug">{pick(lang, titleBn, titleEn)}</h1>
          <p className="max-w-3xl text-xs sm:text-sm text-white/90">{pick(lang, descBn, descEn)}</p>
        </div>
      </div>
    </div>
  );
};

export const ServicesInnerPage: React.FC = () => (
  <div className="animate-fade-in">
    <div className="mx-auto max-w-portal px-4 pt-4 space-y-4">
      <PortalSubNav currentPage="services" breadcrumbBn="ই-সেবাসমূহ ও অধিদপ্তর" breadcrumbEn="e-Services & Directorates" />
      <PageHero
        icon="apps"
        badgeBn="সরকারি সেবা ডিরেক্টরি"
        badgeEn="Service Directory"
        titleBn="সকল সরকারি ই-সেবা, দপ্তর ও অধিদপ্তর ট্রি"
        titleEn="All e-Services, Offices & Directorates Tree"
        descBn="২৮টি সেবার পূর্ণাঙ্গ পাতা, ৬৭টি ক্যানোনিক্যাল দপ্তর এবং ২২টি মন্ত্রণালয়ের অধীনস্থ ১৪৮টি অধিদপ্তর ও সংস্থা এক জায়গায়।"
        descEn="28 dedicated service pages, 67 canonical offices & 148 subordinate directorates under 22 ministry groups."
      />
    </div>
    <ServicesHub />
    <LifeEventAndAI />
  </div>
);

export const MapInnerPage: React.FC = () => (
  <div className="animate-fade-in">
    <div className="mx-auto max-w-portal px-4 pt-4 space-y-4">
      <PortalSubNav currentPage="map" breadcrumbBn="GIS মানচিত্র ও ৬৪ জেলা" breadcrumbEn="GIS Map & 64 Districts" />
      <PageHero
        icon="map-marker"
        badgeBn="রিয়েল স্যাটেলাইট GIS মানচিত্র"
        badgeEn="Real Satellite GIS Map"
        titleBn="বাংলাদেশের ৮ বিভাগ, ৬৪ জেলা ও ৪৯৫ উপজেলা"
        titleEn="8 Divisions, 64 Districts & 495 Upazilas"
        descBn="স্যাটেলাইট ম্যাপ, ফরমস লাইব্রেরি, ফি ক্যালকুলেটর এবং ৩৫টি ক্যাটাগরির জাতীয় তথ্য বাতায়ন ডিরেক্টরি।"
        descEn="Interactive satellite map, smart forms library, fee calculator & 35 official portal categories."
      />
    </div>
    <GisAndForms />
  </div>
);

export const JobsInnerPage: React.FC = () => (
  <div className="animate-fade-in">
    <div className="mx-auto max-w-portal px-4 pt-4 space-y-4">
      <PortalSubNav currentPage="jobs" breadcrumbBn="সরকারি চাকরি, পেমেন্ট ও ব্যবসা" breadcrumbEn="Jobs, Payments & Business" />
      <PageHero
        icon="briefcase"
        badgeBn="ক্যারিয়ার, ব্যবসা ও বিল পে"
        badgeEn="Career, Business & Payments"
        titleBn="সরকারি নিয়োগ বিজ্ঞপ্তি, ই-জিপি টেন্ডার ও একক বিল পে"
        titleEn="Govt Job Circulars, e-GP Tenders & Bill Pay"
        descBn="বিসিএস ও সকল সরকারি চাকরির বিস্তারিত তথ্য, বেতন স্কেল, ব্যবসা সেটআপ রোডম্যাপ ও ডিজিটাল রসিদ ভল্ট।"
        descEn="BCS & government job details, salary scales, startup roadmap, FDI hub & unified bill payment."
      />
    </div>
    <PaymentsBusinessJobs />
  </div>
);

export const BudgetInnerPage: React.FC = () => (
  <div className="animate-fade-in">
    <div className="mx-auto max-w-portal px-4 pt-4 space-y-4">
      <PortalSubNav currentPage="budget" breadcrumbBn="বাজেট ও ওপেন ডেটা API" breadcrumbEn="Budget & Open Data API" />
      <PageHero
        icon="chart-histogram"
        badgeBn="স্বচ্ছতা ও ওপেন ডেটা"
        badgeEn="Transparency & Open Data"
        titleBn="ইন্টারেক্টিভ জাতীয় বাজেট, SLA পারফরম্যান্স ও REST API"
        titleEn="Interactive National Budget, SLA & REST API"
        descBn="খাতওয়ারি বাজেট বরাদ্দ তুলনা, শীর্ষ ৬টি দপ্তরের SLA হার, ওপেন ডেটা JSON এন্ডপয়েন্ট এবং নাগরিক পোল।"
        descEn="Sector budget comparison, top 6 office SLA performance, open data REST endpoints & civic polls."
      />
    </div>
    <TransparencyOpenData />
  </div>
);

export const EmergencyInnerPage: React.FC = () => (
  <div className="animate-fade-in">
    <div className="mx-auto max-w-portal px-4 pt-4 space-y-4">
      <PortalSubNav currentPage="emergency" breadcrumbBn="জরুরি SOS, হটলাইন ও GRS" breadcrumbEn="Emergency SOS & GRS" />
      <PageHero
        icon="phone-call"
        badgeBn="২৪/৭ জরুরি সহায়তা ও অভিযোগ প্রতিকার"
        badgeEn="24/7 Emergency Support & GRS"
        titleBn="জাতীয় জরুরি হটলাইন, অভিযোগ প্রতিকার (GRS) ও প্রবাসী কর্নার"
        titleEn="National Hotlines, Grievance Redress & Expat Hub"
        descBn="৯৯৯, ৩৩৩, ১০৬, ১০৯ ও ১৬১২২ সহ সকল জরুরি নম্বর, অনলাইন অভিযোগ জমা ও ট্র্যাকিং এবং দূতাবাস ডিরেক্টরি।"
        descEn="All emergency hotlines, online grievance submission/tracking & Bangladesh embassy directory."
      />
    </div>
    <EmergencyAndGRS />
  </div>
);
