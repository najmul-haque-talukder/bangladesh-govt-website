import React from 'react';

interface FlaticonProps {
  name: string;
  solid?: boolean;
  className?: string;
  title?: string;
}

/**
 * Renders a genuine Flaticon UIcon glyph using the bundled @flaticon/flaticon-uicons package.
 * All icons inherit font-size and color from parent utility classes (e.g. text-lg text-bd-green).
 */
export const Fi: React.FC<FlaticonProps> = ({ name, solid = false, className = '', title }) => {
  const prefix = solid ? 'fi-sr' : 'fi-rr';
  return (
    <i
      className={`fi ${prefix}-${name} inline-flex items-center justify-center leading-none ${className}`}
      aria-hidden={title ? undefined : true}
      title={title}
    />
  );
};

/**
 * Maps a service category (Bengali or English) to an appropriate verified Flaticon UIcon name.
 */
export function getServiceIconName(categoryBn: string, titleEn: string): string {
  const text = `${categoryBn} ${titleEn}`.toLowerCase();
  if (text.includes('ডিজিটাল সেন্টার') || text.includes('udc')) return 'building';
  if (text.includes('পাসপোর্ট') || text.includes('passport') || text.includes('ভিসা') || text.includes('visa') || text.includes('ইমিগ্রেশন') || text.includes('immigration')) return 'passport';
  if (text.includes('ভূমি') || text.includes('land') || text.includes('খতিয়ান') || text.includes('khatian') || text.includes('মিউটেশন') || text.includes('mutation') || text.includes('নামজারি')) return 'map';
  if (text.includes('স্বাস্থ্য') || text.includes('health') || text.includes('টিকা') || text.includes('tika') || text.includes('medical') || text.includes('হাসপাতাল') || text.includes('telemedicine')) return 'stethoscope';
  if (text.includes('শিক্ষা') || text.includes('education') || text.includes('পরীক্ষা') || text.includes('exam') || text.includes('বৃত্তি') || text.includes('scholarship') || text.includes('ফলাফল') || text.includes('result')) return 'graduation-cap';
  if (text.includes('কর') || text.includes('tax') || text.includes('tin') || text.includes('ভ্যাট') || text.includes('vat') || text.includes('চালান') || text.includes('challan') || text.includes('রাজস্ব')) return 'coins';
  if (text.includes('ব্যাংক') || text.includes('bank') || text.includes('ঋণ') || text.includes('loan')) return 'bank';
  if (text.includes('ব্যবসা') || text.includes('business') || text.includes('ট্রেড') || text.includes('trade') || text.includes('লাইসেন্স') || text.includes('license')) return 'briefcase';
  if (text.includes('যানবাহন') || text.includes('ড্রাইভিং') || text.includes('driving') || text.includes('brta') || text.includes('vehicle') || text.includes('পরিবহন') || text.includes('transport') || text.includes('রেল') || text.includes('train')) return 'car';
  if (text.includes('কৃষি') || text.includes('agri') || text.includes('farm') || text.includes('মৎস্য') || text.includes('fish') || text.includes('প্রাণিসম্পদ')) return 'seedling';
  if (text.includes('পানি') || text.includes('water') || text.includes('ওয়াসা') || text.includes('wasa')) return 'water';
  if (text.includes('গ্যাস') || text.includes('gas')) return 'flame';
  if (text.includes('ইউটিলিটি') || text.includes('utility') || text.includes('বিদ্যুৎ') || text.includes('electric') || text.includes('desco') || text.includes('বিল') || text.includes('bill')) return 'bolt';
  if (text.includes('প্রবাসী') || text.includes('expat') || text.includes('রেমিট্যান্স') || text.includes('remit') || text.includes('বিদেশ')) return 'plane';
  if (text.includes('জন্ম') || text.includes('birth') || text.includes('nid') || text.includes('পরিচয়') || text.includes('identity') || text.includes('নিবন্ধন')) return 'id-badge';
  if (text.includes('পুলিশ') || text.includes('police') || text.includes('gd') || text.includes('নিরাপত্তা') || text.includes('safety')) return 'shield-check';
  if (text.includes('আইন') || text.includes('law') || text.includes('বিচার') || text.includes('court') || text.includes('legal')) return 'scale';
  if (text.includes('চাকরি') || text.includes('job') || text.includes('career') || text.includes('নিয়োগ')) return 'users-alt';
  if (text.includes('পেনশন') || text.includes('pension') || text.includes('ভাতা') || text.includes('allowance')) return 'hand-holding-usd';
  if (text.includes('অভিযোগ') || text.includes('grs') || text.includes('complaint') || text.includes('দুদক')) return 'comment-alt';
  if (text.includes('আবহাওয়া') || text.includes('weather') || text.includes('দুর্যোগ') || text.includes('disaster')) return 'cloud-sun';
  if (text.includes('তথ্য') || text.includes('info') || text.includes('form') || text.includes('ফরম')) return 'document';
  if (text.includes('ট্যুর') || text.includes('ভ্রমণ') || text.includes('tourism')) return 'camera';
  return 'apps';
}
