import { DistrictInfo, DivisionInfo } from '../types/portal';

// Exact December 2026 baseline totals:
// 57 Ministries & Divisions + 72 Directorates + 570 Other Offices
// + 8 Divisions + 64 Districts + 502 Upazilas + 4,568 Unions = 5,841 Total Portals
export const PORTAL_STATS = [
  { id: 'ministries', value: 57, labelBn: 'মন্ত্রণালয় ও বিভাগ', labelEn: 'Ministries & Divisions' },
  { id: 'directorates', value: 72, labelBn: 'অধিদপ্তর', labelEn: 'Directorates' },
  { id: 'others', value: 570, labelBn: 'অন্যান্য অফিস', labelEn: 'Other Offices' },
  { id: 'divisions', value: 8, labelBn: 'বিভাগ', labelEn: 'Divisions' },
  { id: 'districts', value: 64, labelBn: 'জেলা', labelEn: 'Districts' },
  { id: 'upazilas', value: 502, labelBn: 'উপজেলা', labelEn: 'Upazilas' },
  { id: 'unions', value: 4568, labelBn: 'ইউনিয়ন', labelEn: 'Unions' },
];

export const DIVISIONS: DivisionInfo[] = [
  { id: 'dhaka', nameBn: 'ঢাকা', nameEn: 'Dhaka', color: '#006A4E', x: 255, y: 245, radius: 42, totalDistricts: 13, totalUpazilas: 94, totalUnions: 882, totalOffices: 1290 },
  { id: 'chattogram', nameBn: 'চট্টগ্রাম', nameEn: 'Chattogram', color: '#0B7A5D', x: 350, y: 315, radius: 40, totalDistricts: 11, totalUpazilas: 103, totalUnions: 948, totalOffices: 1065 },
  { id: 'rajshahi', nameBn: 'রাজশাহী', nameEn: 'Rajshahi', color: '#148A6B', x: 150, y: 190, radius: 34, totalDistricts: 8, totalUpazilas: 67, totalUnions: 565, totalOffices: 640 },
  { id: 'khulna', nameBn: 'খুলনা', nameEn: 'Khulna', color: '#0F6351', x: 165, y: 325, radius: 36, totalDistricts: 10, totalUpazilas: 59, totalUnions: 572, totalOffices: 675 },
  { id: 'barishal', nameBn: 'বরিশাল', nameEn: 'Barishal', color: '#1A936F', x: 245, y: 365, radius: 30, totalDistricts: 6, totalUpazilas: 42, totalUnions: 353, totalOffices: 420 },
  { id: 'sylhet', nameBn: 'সিলেট', nameEn: 'Sylhet', color: '#058C42', x: 355, y: 170, radius: 32, totalDistricts: 4, totalUpazilas: 41, totalUnions: 338, totalOffices: 410 },
  { id: 'rangpur', nameBn: 'রংপুর', nameEn: 'Rangpur', color: '#16796F', x: 160, y: 95, radius: 32, totalDistricts: 8, totalUpazilas: 58, totalUnions: 536, totalOffices: 595 },
  { id: 'mymensingh', nameBn: 'ময়মনসিংহ', nameEn: 'Mymensingh', color: '#0A6847', x: 260, y: 145, radius: 28, totalDistricts: 4, totalUpazilas: 38, totalUnions: 374, totalOffices: 386 },
];

// All 64 Districts of Bangladesh grouped across 8 Divisions
export const DISTRICTS: DistrictInfo[] = [
  // ==================== Dhaka Division (13 Districts) ====================
  { id: 'dist-dhaka', nameBn: 'ঢাকা', nameEn: 'Dhaka', divisionId: 'dhaka', offices: 482, upazilas: 5, unions: 62, literacyRate: 83.2, weatherTempC: 23, weatherCondBn: 'হালকা কুয়াশা', weatherCondEn: 'Light Haze', alertLevel: 'advisory', alertBn: 'শীতকালীন ঘন কুয়াশা সতর্কতা (নমুনা)', alertEn: 'Winter fog advisory (sample)', udcCount: 89, hospitalCount: 28, fireStations: 19, shelters: 35 },
  { id: 'dist-faridpur', nameBn: 'ফরিদপুর', nameEn: 'Faridpur', divisionId: 'dhaka', offices: 96, upazilas: 9, unions: 81, literacyRate: 69.8, weatherTempC: 22, weatherCondBn: 'পরিষ্কার আকাশ', weatherCondEn: 'Clear Sky', alertLevel: 'none', udcCount: 81, hospitalCount: 9, fireStations: 9, shelters: 28 },
  { id: 'dist-gazipur', nameBn: 'গাজীপুর', nameEn: 'Gazipur', divisionId: 'dhaka', offices: 112, upazilas: 5, unions: 43, literacyRate: 78.4, weatherTempC: 22, weatherCondBn: 'পরিষ্কার আকাশ', weatherCondEn: 'Clear Sky', alertLevel: 'none', udcCount: 47, hospitalCount: 9, fireStations: 6, shelters: 18 },
  { id: 'dist-gopalganj', nameBn: 'গোপালগঞ্জ', nameEn: 'Gopalganj', divisionId: 'dhaka', offices: 84, upazilas: 5, unions: 69, literacyRate: 73.1, weatherTempC: 23, weatherCondBn: 'আংশিক মেঘলা', weatherCondEn: 'Partly Cloudy', alertLevel: 'none', udcCount: 69, hospitalCount: 7, fireStations: 5, shelters: 22 },
  { id: 'dist-kishoreganj', nameBn: 'কিশোরগঞ্জ', nameEn: 'Kishoreganj', divisionId: 'dhaka', offices: 124, upazilas: 13, unions: 108, literacyRate: 64.5, weatherTempC: 21, weatherCondBn: 'হালকা কুয়াশা', weatherCondEn: 'Light Haze', alertLevel: 'none', udcCount: 108, hospitalCount: 12, fireStations: 11, shelters: 34 },
  { id: 'dist-madaripur', nameBn: 'মাদারীপুর', nameEn: 'Madaripur', divisionId: 'dhaka', offices: 78, upazilas: 5, unions: 59, literacyRate: 68.7, weatherTempC: 23, weatherCondBn: 'পরিষ্কার আকাশ', weatherCondEn: 'Clear Sky', alertLevel: 'none', udcCount: 59, hospitalCount: 6, fireStations: 5, shelters: 24 },
  { id: 'dist-manikganj', nameBn: 'মানিকগঞ্জ', nameEn: 'Manikganj', divisionId: 'dhaka', offices: 86, upazilas: 7, unions: 65, literacyRate: 70.4, weatherTempC: 22, weatherCondBn: 'হালকা কুয়াশা', weatherCondEn: 'Light Haze', alertLevel: 'none', udcCount: 65, hospitalCount: 7, fireStations: 7, shelters: 21 },
  { id: 'dist-munshiganj', nameBn: 'মুন্সীগঞ্জ', nameEn: 'Munshiganj', divisionId: 'dhaka', offices: 82, upazilas: 6, unions: 68, literacyRate: 75.2, weatherTempC: 23, weatherCondBn: 'নদী তীরবর্তী কুয়াশা', weatherCondEn: 'River Mist', alertLevel: 'advisory', alertBn: 'মাওয়া-জাজিরা নৌপথে ঘন কুয়াশা সতর্কতা (নমুনা)', alertEn: 'Dense fog advisory on Padma river route (sample)', udcCount: 68, hospitalCount: 7, fireStations: 6, shelters: 27 },
  { id: 'dist-narayanganj', nameBn: 'নারায়ণগঞ্জ', nameEn: 'Narayanganj', divisionId: 'dhaka', offices: 98, upazilas: 5, unions: 39, literacyRate: 79.1, weatherTempC: 23, weatherCondBn: 'হালকা কুয়াশা', weatherCondEn: 'Light Haze', alertLevel: 'none', udcCount: 44, hospitalCount: 8, fireStations: 7, shelters: 16 },
  { id: 'dist-narsingdi', nameBn: 'নরসিংদী', nameEn: 'Narsingdi', divisionId: 'dhaka', offices: 88, upazilas: 6, unions: 71, literacyRate: 72.6, weatherTempC: 22, weatherCondBn: 'পরিষ্কার আকাশ', weatherCondEn: 'Clear Sky', alertLevel: 'none', udcCount: 71, hospitalCount: 8, fireStations: 6, shelters: 19 },
  { id: 'dist-rajbari', nameBn: 'রাজবাড়ী', nameEn: 'Rajbari', divisionId: 'dhaka', offices: 72, upazilas: 5, unions: 42, literacyRate: 68.3, weatherTempC: 22, weatherCondBn: 'স্বাভাবিক', weatherCondEn: 'Mild', alertLevel: 'none', udcCount: 42, hospitalCount: 5, fireStations: 5, shelters: 18 },
  { id: 'dist-shariatpur', nameBn: 'শরীয়তপুর', nameEn: 'Shariatpur', divisionId: 'dhaka', offices: 76, upazilas: 6, unions: 65, literacyRate: 67.4, weatherTempC: 23, weatherCondBn: 'হালকা কুয়াশা', weatherCondEn: 'Light Mist', alertLevel: 'none', udcCount: 65, hospitalCount: 6, fireStations: 6, shelters: 31 },
  { id: 'dist-tangail', nameBn: 'টাঙ্গাইল', nameEn: 'Tangail', divisionId: 'dhaka', offices: 138, upazilas: 12, unions: 119, literacyRate: 71.6, weatherTempC: 21, weatherCondBn: 'আংশিক মেঘলা', weatherCondEn: 'Partly Cloudy', alertLevel: 'none', udcCount: 125, hospitalCount: 14, fireStations: 12, shelters: 42 },

  // ==================== Chattogram Division (11 Districts) ====================
  { id: 'dist-bandarban', nameBn: 'বান্দরবান', nameEn: 'Bandarban', divisionId: 'chattogram', offices: 64, upazilas: 7, unions: 34, literacyRate: 58.2, weatherTempC: 20, weatherCondBn: 'পাহাড়ি কুয়াশা', weatherCondEn: 'Hill Mist', alertLevel: 'none', udcCount: 34, hospitalCount: 6, fireStations: 5, shelters: 28 },
  { id: 'dist-brahmanbaria', nameBn: 'ব্রাহ্মণবাড়িয়া', nameEn: 'Brahmanbaria', divisionId: 'chattogram', offices: 108, upazilas: 9, unions: 100, literacyRate: 68.9, weatherTempC: 22, weatherCondBn: 'পরিষ্কার আকাশ', weatherCondEn: 'Clear Sky', alertLevel: 'none', udcCount: 100, hospitalCount: 9, fireStations: 8, shelters: 26 },
  { id: 'dist-chandpur', nameBn: 'চাঁদপুর', nameEn: 'Chandpur', divisionId: 'chattogram', offices: 102, upazilas: 8, unions: 89, literacyRate: 75.4, weatherTempC: 24, weatherCondBn: 'নদী তীরবর্তী কুয়াশা', weatherCondEn: 'River Mist', alertLevel: 'advisory', alertBn: 'মেঘনা নদীতে কুয়াশা ও ধীরগতির নৌচলাচল নির্দেশনা (নমুনা)', alertEn: 'Meghna river fog slow-navigation advisory (sample)', udcCount: 89, hospitalCount: 8, fireStations: 8, shelters: 48 },
  { id: 'dist-ctg', nameBn: 'চট্টগ্রাম', nameEn: 'Chattogram', divisionId: 'chattogram', offices: 318, upazilas: 15, unions: 191, literacyRate: 80.5, weatherTempC: 25, weatherCondBn: 'রৌদ্রোজ্জ্বল', weatherCondEn: 'Sunny', alertLevel: 'advisory', alertBn: 'সমুদ্র বন্দরে ১ নম্বর সতর্ক সংকেত (নমুনা ডেটা)', alertEn: 'Cautionary signal #1 at seaport (sample)', udcCount: 205, hospitalCount: 22, fireStations: 18, shelters: 190 },
  { id: 'dist-cumilla', nameBn: 'কুমিল্লা', nameEn: 'Cumilla', divisionId: 'chattogram', offices: 194, upazilas: 17, unions: 193, literacyRate: 76.2, weatherTempC: 23, weatherCondBn: 'পরিষ্কার আকাশ', weatherCondEn: 'Clear Sky', alertLevel: 'none', udcCount: 201, hospitalCount: 18, fireStations: 14, shelters: 64 },
  { id: 'dist-coxsbazar', nameBn: 'কক্সবাজার', nameEn: 'Cox’s Bazar', divisionId: 'chattogram', offices: 124, upazilas: 9, unions: 71, literacyRate: 67.3, weatherTempC: 26, weatherCondBn: 'স্বাভাবিক', weatherCondEn: 'Pleasant', alertLevel: 'warning', alertBn: 'উপকূলীয় জোয়ার সতর্কতা — পর্যটকদের জন্য নির্দেশনা (নমুনা)', alertEn: 'Coastal high-tide advisory for tourists (sample)', udcCount: 75, hospitalCount: 11, fireStations: 9, shelters: 215 },
  { id: 'dist-feni', nameBn: 'ফেনী', nameEn: 'Feni', divisionId: 'chattogram', offices: 84, upazilas: 6, unions: 43, literacyRate: 77.8, weatherTempC: 24, weatherCondBn: 'পরিষ্কার আকাশ', weatherCondEn: 'Clear Sky', alertLevel: 'none', udcCount: 43, hospitalCount: 7, fireStations: 6, shelters: 36 },
  { id: 'dist-khagrachhari', nameBn: 'খাগড়াছড়ি', nameEn: 'Khagrachhari', divisionId: 'chattogram', offices: 68, upazilas: 9, unions: 38, literacyRate: 64.1, weatherTempC: 20, weatherCondBn: 'শীতল বাতাস', weatherCondEn: 'Cool Breeze', alertLevel: 'none', udcCount: 38, hospitalCount: 7, fireStations: 6, shelters: 22 },
  { id: 'dist-lakshmipur', nameBn: 'লক্ষ্মীপুর', nameEn: 'Lakshmipur', divisionId: 'chattogram', offices: 78, upazilas: 5, unions: 58, literacyRate: 71.2, weatherTempC: 24, weatherCondBn: 'আংশিক মেঘলা', weatherCondEn: 'Partly Cloudy', alertLevel: 'none', udcCount: 58, hospitalCount: 6, fireStations: 5, shelters: 64 },
  { id: 'dist-noakhali', nameBn: 'নোয়াখালী', nameEn: 'Noakhali', divisionId: 'chattogram', offices: 116, upazilas: 9, unions: 91, literacyRate: 73.6, weatherTempC: 25, weatherCondBn: 'উপকূলীয় বাতাস', weatherCondEn: 'Coastal Breeze', alertLevel: 'advisory', alertBn: 'হাতিয়া-নিঝুম দ্বীপ নৌপথে সতর্কতা (নমুনা)', alertEn: 'Hatiya-Nijhum Dwip route advisory (sample)', udcCount: 91, hospitalCount: 10, fireStations: 9, shelters: 135 },
  { id: 'dist-rangamati', nameBn: 'রাঙ্গামাটি', nameEn: 'Rangamati', divisionId: 'chattogram', offices: 74, upazilas: 10, unions: 50, literacyRate: 66.8, weatherTempC: 21, weatherCondBn: 'পাহাড়ি কুয়াশা', weatherCondEn: 'Hill Mist', alertLevel: 'none', udcCount: 50, hospitalCount: 8, fireStations: 7, shelters: 29 },

  // ==================== Rajshahi Division (8 Districts) ====================
  { id: 'dist-bogura', nameBn: 'বগুড়া', nameEn: 'Bogura', divisionId: 'rajshahi', offices: 146, upazilas: 12, unions: 109, literacyRate: 73.5, weatherTempC: 19, weatherCondBn: 'হালকা কুয়াশা', weatherCondEn: 'Misty', alertLevel: 'none', udcCount: 121, hospitalCount: 14, fireStations: 11, shelters: 34 },
  { id: 'dist-chapainawabganj', nameBn: 'চাঁপাইনবাবগঞ্জ', nameEn: 'Chapainawabganj', divisionId: 'rajshahi', offices: 74, upazilas: 5, unions: 45, literacyRate: 66.9, weatherTempC: 19, weatherCondBn: 'শীতল ও শুষ্ক', weatherCondEn: 'Cool & Dry', alertLevel: 'none', udcCount: 45, hospitalCount: 6, fireStations: 5, shelters: 19 },
  { id: 'dist-joypurhat', nameBn: 'জয়পুরহাট', nameEn: 'Joypurhat', divisionId: 'rajshahi', offices: 68, upazilas: 5, unions: 32, literacyRate: 72.1, weatherTempC: 18, weatherCondBn: 'হালকা কুয়াশা', weatherCondEn: 'Light Haze', alertLevel: 'none', udcCount: 32, hospitalCount: 5, fireStations: 5, shelters: 14 },
  { id: 'dist-naogaon', nameBn: 'নওগাঁ', nameEn: 'Naogaon', divisionId: 'rajshahi', offices: 118, upazilas: 11, unions: 99, literacyRate: 70.6, weatherTempC: 18, weatherCondBn: 'শীতল বাতাস', weatherCondEn: 'Cool Breeze', alertLevel: 'none', udcCount: 99, hospitalCount: 11, fireStations: 9, shelters: 26 },
  { id: 'dist-natore', nameBn: 'নাটোর', nameEn: 'Natore', divisionId: 'rajshahi', offices: 84, upazilas: 7, unions: 52, literacyRate: 70.8, weatherTempC: 19, weatherCondBn: 'পরিষ্কার আকাশ', weatherCondEn: 'Clear Sky', alertLevel: 'none', udcCount: 52, hospitalCount: 7, fireStations: 6, shelters: 18 },
  { id: 'dist-pabna', nameBn: 'পাবনা', nameEn: 'Pabna', divisionId: 'rajshahi', offices: 114, upazilas: 9, unions: 74, literacyRate: 71.2, weatherTempC: 20, weatherCondBn: 'হালকা কুয়াশা', weatherCondEn: 'Light Haze', alertLevel: 'none', udcCount: 74, hospitalCount: 10, fireStations: 9, shelters: 24 },
  { id: 'dist-rajshahi', nameBn: 'রাজশাহী', nameEn: 'Rajshahi', divisionId: 'rajshahi', offices: 178, upazilas: 9, unions: 72, literacyRate: 77.9, weatherTempC: 19, weatherCondBn: 'শীতল ও শুষ্ক', weatherCondEn: 'Cool & Dry', alertLevel: 'none', udcCount: 86, hospitalCount: 13, fireStations: 10, shelters: 29 },
  { id: 'dist-sirajganj', nameBn: 'সিরাজগঞ্জ', nameEn: 'Sirajganj', divisionId: 'rajshahi', offices: 112, upazilas: 9, unions: 83, literacyRate: 67.4, weatherTempC: 20, weatherCondBn: 'নদী তীরবর্তী কুয়াশা', weatherCondEn: 'River Mist', alertLevel: 'advisory', alertBn: 'যমুনা তীরবর্তী এলাকায় ঘন কুয়াশা সতর্কতা (নমুনা)', alertEn: 'Dense fog advisory along Jamuna bank (sample)', udcCount: 83, hospitalCount: 10, fireStations: 9, shelters: 42 },

  // ==================== Khulna Division (10 Districts) ====================
  { id: 'dist-bagerhat', nameBn: 'বাগেরহাট', nameEn: 'Bagerhat', divisionId: 'khulna', offices: 96, upazilas: 9, unions: 75, literacyRate: 74.3, weatherTempC: 24, weatherCondBn: 'উপকূলীয় বাতাস', weatherCondEn: 'Coastal Breeze', alertLevel: 'none', udcCount: 75, hospitalCount: 9, fireStations: 8, shelters: 112 },
  { id: 'dist-chuadanga', nameBn: 'চুয়াডাঙ্গা', nameEn: 'Chuadanga', divisionId: 'khulna', offices: 64, upazilas: 4, unions: 36, literacyRate: 68.7, weatherTempC: 21, weatherCondBn: 'শুষ্ক ও শীতল', weatherCondEn: 'Cool & Dry', alertLevel: 'none', udcCount: 36, hospitalCount: 5, fireStations: 4, shelters: 14 },
  { id: 'dist-jashore', nameBn: 'যশোর', nameEn: 'Jashore', divisionId: 'khulna', offices: 132, upazilas: 8, unions: 93, literacyRate: 75.8, weatherTempC: 23, weatherCondBn: 'পরিষ্কার আকাশ', weatherCondEn: 'Clear', alertLevel: 'none', udcCount: 101, hospitalCount: 10, fireStations: 9, shelters: 31 },
  { id: 'dist-jhenaidah', nameBn: 'ঝিনাইদহ', nameEn: 'Jhenaidah', divisionId: 'khulna', offices: 82, upazilas: 6, unions: 67, literacyRate: 71.1, weatherTempC: 22, weatherCondBn: 'পরিষ্কার আকাশ', weatherCondEn: 'Clear Sky', alertLevel: 'none', udcCount: 67, hospitalCount: 7, fireStations: 6, shelters: 18 },
  { id: 'dist-khulna', nameBn: 'খুলনা', nameEn: 'Khulna', divisionId: 'khulna', offices: 186, upazilas: 9, unions: 68, literacyRate: 79.4, weatherTempC: 24, weatherCondBn: 'স্বাভাবিক', weatherCondEn: 'Mild', alertLevel: 'none', udcCount: 78, hospitalCount: 15, fireStations: 12, shelters: 96 },
  { id: 'dist-kushtia', nameBn: 'কুষ্টিয়া', nameEn: 'Kushtia', divisionId: 'khulna', offices: 92, upazilas: 6, unions: 66, literacyRate: 70.9, weatherTempC: 21, weatherCondBn: 'হালকা কুয়াশা', weatherCondEn: 'Light Haze', alertLevel: 'none', udcCount: 66, hospitalCount: 8, fireStations: 6, shelters: 22 },
  { id: 'dist-magura', nameBn: 'মাগুরা', nameEn: 'Magura', divisionId: 'khulna', offices: 62, upazilas: 4, unions: 36, literacyRate: 71.4, weatherTempC: 22, weatherCondBn: 'পরিষ্কার আকাশ', weatherCondEn: 'Clear Sky', alertLevel: 'none', udcCount: 36, hospitalCount: 5, fireStations: 4, shelters: 14 },
  { id: 'dist-meherpur', nameBn: 'মেহেরপুর', nameEn: 'Meherpur', divisionId: 'khulna', offices: 56, upazilas: 3, unions: 18, literacyRate: 67.8, weatherTempC: 20, weatherCondBn: 'শীতল ও শুষ্ক', weatherCondEn: 'Cool & Dry', alertLevel: 'none', udcCount: 18, hospitalCount: 4, fireStations: 3, shelters: 11 },
  { id: 'dist-narail', nameBn: 'নড়াইল', nameEn: 'Narail', divisionId: 'khulna', offices: 60, upazilas: 3, unions: 39, literacyRate: 74.6, weatherTempC: 23, weatherCondBn: 'পরিষ্কার আকাশ', weatherCondEn: 'Clear Sky', alertLevel: 'none', udcCount: 39, hospitalCount: 4, fireStations: 3, shelters: 16 },
  { id: 'dist-satkhira', nameBn: 'সাতক্ষীরা', nameEn: 'Satkhira', divisionId: 'khulna', offices: 98, upazilas: 7, unions: 78, literacyRate: 72.5, weatherTempC: 24, weatherCondBn: 'আংশিক মেঘলা', weatherCondEn: 'Partly Cloudy', alertLevel: 'advisory', alertBn: 'সুন্দরবন উপকূলীয় এলাকায় জোয়ার সতর্কতা (নমুনা)', alertEn: 'Sundarbans coastal tide advisory (sample)', udcCount: 78, hospitalCount: 8, fireStations: 7, shelters: 118 },

  // ==================== Barishal Division (6 Districts) ====================
  { id: 'dist-barguna', nameBn: 'বরগুনা', nameEn: 'Barguna', divisionId: 'barishal', offices: 74, upazilas: 6, unions: 42, literacyRate: 76.1, weatherTempC: 24, weatherCondBn: 'উপকূলীয় বাতাস', weatherCondEn: 'Coastal Breeze', alertLevel: 'advisory', alertBn: 'বঙ্গোপসাগর উপকূলে সতর্ক সংকেত (নমুনা)', alertEn: 'Bay of Bengal coastal advisory (sample)', udcCount: 42, hospitalCount: 6, fireStations: 6, shelters: 165 },
  { id: 'dist-barishal', nameBn: 'বরিশাল', nameEn: 'Barishal', divisionId: 'barishal', offices: 154, upazilas: 10, unions: 87, literacyRate: 78.6, weatherTempC: 24, weatherCondBn: 'নদী তীরবর্তী কুয়াশা', weatherCondEn: 'River Fog', alertLevel: 'advisory', alertBn: 'নৌপথে ঘন কুয়াশার কারণে ধীরগতির নির্দেশনা (নমুনা)', alertEn: 'Dense fog slow-navigation advisory (sample)', udcCount: 95, hospitalCount: 12, fireStations: 10, shelters: 142 },
  { id: 'dist-bhola', nameBn: 'ভোলা', nameEn: 'Bhola', divisionId: 'barishal', offices: 88, upazilas: 7, unions: 68, literacyRate: 69.2, weatherTempC: 25, weatherCondBn: 'উপকূলীয় বাতাস', weatherCondEn: 'Coastal Breeze', alertLevel: 'warning', alertBn: 'ভোলা-লক্ষ্মীপুর ফেরিঘাটে ঘন কুয়াশা সতর্কতা (নমুনা)', alertEn: 'Bhola-Lakshmipur ferry dense fog alert (sample)', udcCount: 68, hospitalCount: 8, fireStations: 7, shelters: 210 },
  { id: 'dist-jhalokati', nameBn: 'ঝালকাঠি', nameEn: 'Jhalokati', divisionId: 'barishal', offices: 62, upazilas: 4, unions: 32, literacyRate: 81.2, weatherTempC: 24, weatherCondBn: 'স্বাভাবিক', weatherCondEn: 'Mild', alertLevel: 'none', udcCount: 32, hospitalCount: 5, fireStations: 4, shelters: 48 },
  { id: 'dist-patuakhali', nameBn: 'পটুয়াখালী', nameEn: 'Patuakhali', divisionId: 'barishal', offices: 96, upazilas: 8, unions: 77, literacyRate: 74.8, weatherTempC: 25, weatherCondBn: 'রৌদ্রোজ্জ্বল', weatherCondEn: 'Sunny', alertLevel: 'advisory', alertBn: 'কুয়াকাটা সৈকতে জোয়ার সতর্কতা (নমুনা)', alertEn: 'Kuakata beach high-tide advisory (sample)', udcCount: 77, hospitalCount: 9, fireStations: 8, shelters: 185 },
  { id: 'dist-pirojpur', nameBn: 'পিরোজপুর', nameEn: 'Pirojpur', divisionId: 'barishal', offices: 82, upazilas: 7, unions: 53, literacyRate: 82.4, weatherTempC: 24, weatherCondBn: 'হালকা কুয়াশা', weatherCondEn: 'Light Mist', alertLevel: 'none', udcCount: 53, hospitalCount: 7, fireStations: 7, shelters: 92 },

  // ==================== Sylhet Division (4 Districts) ====================
  { id: 'dist-habiganj', nameBn: 'হবিগঞ্জ', nameEn: 'Habiganj', divisionId: 'sylhet', offices: 98, upazilas: 9, unions: 78, literacyRate: 68.4, weatherTempC: 20, weatherCondBn: 'শীতল ও মেঘলা', weatherCondEn: 'Cool & Cloudy', alertLevel: 'none', udcCount: 78, hospitalCount: 9, fireStations: 8, shelters: 34 },
  { id: 'dist-moulvibazar', nameBn: 'মৌলভীবাজার', nameEn: 'Moulvibazar', divisionId: 'sylhet', offices: 96, upazilas: 7, unions: 67, literacyRate: 72.1, weatherTempC: 19, weatherCondBn: 'শীতল ও মেঘলা', weatherCondEn: 'Cool & Cloudy', alertLevel: 'none', udcCount: 72, hospitalCount: 8, fireStations: 7, shelters: 36 },
  { id: 'dist-sunamganj', nameBn: 'সুনামগঞ্জ', nameEn: 'Sunamganj', divisionId: 'sylhet', offices: 108, upazilas: 12, unions: 88, literacyRate: 64.2, weatherTempC: 19, weatherCondBn: 'হাওরে কুয়াশা', weatherCondEn: 'Haor Mist', alertLevel: 'advisory', alertBn: 'হাওর এলাকায় আগাম বন্যার প্রস্তুতিমূলক সতর্কতা (নমুনা)', alertEn: 'Early haor flood preparedness advisory (sample)', udcCount: 88, hospitalCount: 11, fireStations: 10, shelters: 74 },
  { id: 'dist-sylhet', nameBn: 'সিলেট', nameEn: 'Sylhet', divisionId: 'sylhet', offices: 162, upazilas: 13, unions: 105, literacyRate: 76.9, weatherTempC: 20, weatherCondBn: 'শীতল বাতাস', weatherCondEn: 'Cool Breeze', alertLevel: 'warning', alertBn: 'পাহাড়ি ঢল ও ভারী বৃষ্টির আগাম সতর্কবার্তা (নমুনা)', alertEn: 'Flash flood & heavy rain early alert (sample)', udcCount: 112, hospitalCount: 14, fireStations: 11, shelters: 88 },

  // ==================== Rangpur Division (8 Districts) ====================
  { id: 'dist-dinajpur', nameBn: 'দিনাজপুর', nameEn: 'Dinajpur', divisionId: 'rangpur', offices: 134, upazilas: 13, unions: 103, literacyRate: 74.2, weatherTempC: 16, weatherCondBn: 'ঘন কুয়াশা', weatherCondEn: 'Dense Fog', alertLevel: 'advisory', alertBn: 'সকালে ঘন কুয়াশা ও মৃদু শৈত্যপ্রবাহ (নমুনা)', alertEn: 'Morning dense fog and mild cold wave (sample)', udcCount: 112, hospitalCount: 12, fireStations: 10, shelters: 38 },
  { id: 'dist-gaibandha', nameBn: 'গাইবান্ধা', nameEn: 'Gaibandha', divisionId: 'rangpur', offices: 92, upazilas: 7, unions: 82, literacyRate: 66.8, weatherTempC: 17, weatherCondBn: 'ঘন কুয়াশা', weatherCondEn: 'Dense Fog', alertLevel: 'none', udcCount: 82, hospitalCount: 8, fireStations: 7, shelters: 44 },
  { id: 'dist-kurigram', nameBn: 'কুড়িগ্রাম', nameEn: 'Kurigram', divisionId: 'rangpur', offices: 98, upazilas: 9, unions: 73, literacyRate: 64.9, weatherTempC: 16, weatherCondBn: 'তীব্র শীত', weatherCondEn: 'Cold Wave', alertLevel: 'warning', alertBn: 'শৈত্যপ্রবাহ ও নদী তীরবর্তী ঘন কুয়াশা সতর্কতা (নমুনা)', alertEn: 'Cold wave & riverine dense fog alert (sample)', udcCount: 73, hospitalCount: 9, fireStations: 8, shelters: 56 },
  { id: 'dist-lalmonirhat', nameBn: 'লালমনিরহাট', nameEn: 'Lalmonirhat', divisionId: 'rangpur', offices: 68, upazilas: 5, unions: 45, literacyRate: 67.3, weatherTempC: 16, weatherCondBn: 'শীতল বাতাস', weatherCondEn: 'Cold Breeze', alertLevel: 'none', udcCount: 45, hospitalCount: 6, fireStations: 5, shelters: 28 },
  { id: 'dist-nilphamari', nameBn: 'নীলফামারী', nameEn: 'Nilphamari', divisionId: 'rangpur', offices: 78, upazilas: 6, unions: 61, literacyRate: 69.1, weatherTempC: 16, weatherCondBn: 'ঘন কুয়াশা', weatherCondEn: 'Dense Fog', alertLevel: 'none', udcCount: 61, hospitalCount: 7, fireStations: 6, shelters: 26 },
  { id: 'dist-panchagarh', nameBn: 'পঞ্চগড়', nameEn: 'Panchagarh', divisionId: 'rangpur', offices: 66, upazilas: 5, unions: 43, literacyRate: 71.5, weatherTempC: 14, weatherCondBn: 'তীব্র শীত', weatherCondEn: 'Severe Cold', alertLevel: 'warning', alertBn: 'তেঁতুলিয়ায় দেশের সর্বনিম্ন তাপমাত্রা — শৈত্যপ্রবাহ সতর্কতা (নমুনা)', alertEn: 'Lowest temperature in Tetulia — cold wave alert (sample)', udcCount: 43, hospitalCount: 5, fireStations: 5, shelters: 22 },
  { id: 'dist-rangpur', nameBn: 'রংপুর', nameEn: 'Rangpur', divisionId: 'rangpur', offices: 148, upazilas: 8, unions: 76, literacyRate: 72.8, weatherTempC: 17, weatherCondBn: 'তীব্র শীত', weatherCondEn: 'Cold Wave', alertLevel: 'warning', alertBn: 'শৈত্যপ্রবাহ সতর্কতা — রাতের তাপমাত্রা ১০°সে. নামতে পারে (নমুনা)', alertEn: 'Cold wave alert — night temp may drop to 10°C (sample)', udcCount: 83, hospitalCount: 11, fireStations: 9, shelters: 45 },
  { id: 'dist-thakurgaon', nameBn: 'ঠাকুরগাঁও', nameEn: 'Thakurgaon', divisionId: 'rangpur', offices: 72, upazilas: 5, unions: 53, literacyRate: 72.4, weatherTempC: 15, weatherCondBn: 'শীতল ও কুয়াশা', weatherCondEn: 'Cold & Misty', alertLevel: 'advisory', alertBn: 'ভোরের ঘন কুয়াশায় সড়ক চলাচলে সতর্কতা (নমুনা)', alertEn: 'Morning dense fog road safety advisory (sample)', udcCount: 53, hospitalCount: 6, fireStations: 5, shelters: 21 },

  // ==================== Mymensingh Division (4 Districts) ====================
  { id: 'dist-jamalpur', nameBn: 'জামালপুর', nameEn: 'Jamalpur', divisionId: 'mymensingh', offices: 94, upazilas: 7, unions: 68, literacyRate: 63.7, weatherTempC: 19, weatherCondBn: 'হালকা কুয়াশা', weatherCondEn: 'Light Mist', alertLevel: 'none', udcCount: 68, hospitalCount: 8, fireStations: 7, shelters: 36 },
  { id: 'dist-mymensingh', nameBn: 'ময়মনসিংহ', nameEn: 'Mymensingh', divisionId: 'mymensingh', offices: 172, upazilas: 13, unions: 146, literacyRate: 71.9, weatherTempC: 20, weatherCondBn: 'হালকা কুয়াশা', weatherCondEn: 'Light Mist', alertLevel: 'none', udcCount: 158, hospitalCount: 15, fireStations: 12, shelters: 49 },
  { id: 'dist-netrokona', nameBn: 'নেত্রকোণা', nameEn: 'Netrokona', divisionId: 'mymensingh', offices: 98, upazilas: 10, unions: 86, literacyRate: 66.2, weatherTempC: 19, weatherCondBn: 'শীতল বাতাস', weatherCondEn: 'Cool Breeze', alertLevel: 'none', udcCount: 86, hospitalCount: 9, fireStations: 8, shelters: 42 },
  { id: 'dist-sherpur', nameBn: 'শেরপুর', nameEn: 'Sherpur', divisionId: 'mymensingh', offices: 68, upazilas: 5, unions: 52, literacyRate: 64.5, weatherTempC: 19, weatherCondBn: 'পাহাড়ি কুয়াশা', weatherCondEn: 'Hill Mist', alertLevel: 'none', udcCount: 52, hospitalCount: 6, fireStations: 5, shelters: 24 },
];

// Complete Upazila list (495+ Upazilas) for all 64 Districts of Bangladesh
export const SAMPLE_UPAZILAS: Record<string, string[]> = {
  // Dhaka Division (13 Districts)
  'dist-dhaka': ['ধামরাই', 'দোহার', 'কেরানীগঞ্জ', 'নবাবগঞ্জ', 'সাভার'],
  'dist-faridpur': ['আলফাডাঙ্গা', 'ভাঙ্গা', 'বোয়ালমারী', 'চরভদ্রাসন', 'ফরিদপুর সদর', 'মধুখালী', 'নগরকান্দা', 'সদরপুর', 'সালথা'],
  'dist-gazipur': ['গাজীপুর সদর', 'কালিয়াকৈর', 'কালীগঞ্জ', 'কাপাসিয়া', 'শ্রীপুর'],
  'dist-gopalganj': ['গোপালগঞ্জ সদর', 'কাশিয়ানী', 'কোটালীপাড়া', 'মুকসুদপুর', 'টুঙ্গিপাড়া'],
  'dist-kishoreganj': ['অষ্টগ্রাম', 'বাজিতপুর', 'ভৈরব', 'হোসেনপুর', 'ইটনা', 'করিমগঞ্জ', 'কটিয়াদী', 'কিশোরগঞ্জ সদর', 'কুলিয়ারচর', 'মিঠামইন', 'নিকলী', 'পাকুন্দিয়া', 'তাড়াইল'],
  'dist-madaripur': ['ডাসার', 'কালকিনি', 'মাদারীপুর সদর', 'রাজৈর', 'শিবচর'],
  'dist-manikganj': ['দৌলতপুর', 'ঘিওর', 'হরিরামপুর', 'মানিকগঞ্জ সদর', 'সাটুরিয়া', 'শিবালয়', 'সিংগাইর'],
  'dist-munshiganj': ['গজারিয়া', 'লৌহজং', 'মুন্সীগঞ্জ সদর', 'সিরাজদিখান', 'শ্রীনগর', 'টঙ্গীবাড়ী'],
  'dist-narayanganj': ['আড়াইহাজার', 'বন্দর', 'নারায়ণগঞ্জ সদর', 'রূপগঞ্জ', 'সোনারগাঁও'],
  'dist-narsingdi': ['বেলাবো', 'মনোহরদী', 'নরসিংদী সদর', 'পলাশ', 'রায়পুরা', 'শিবপুর'],
  'dist-rajbari': ['বালিয়াকান্দি', 'গোয়ালন্দ', 'কালুখালী', 'পাংশা', 'রাজবাড়ী সদর'],
  'dist-shariatpur': ['ভেদরগঞ্জ', 'ডামুড্যা', 'গোসাইরহাট', 'নড়িয়া', 'শরীয়তপুর সদর', 'জাজিরা'],
  'dist-tangail': ['বাসাইল', 'ভুয়াপুর', 'দেলদুয়ার', 'ধনবাড়ী', 'ঘাটাইল', 'গোপালপুর', 'কালিহাতী', 'মধুপুর', 'মির্জাপুর', 'নাগরপুর', 'সখীপুর', 'টাঙ্গাইল সদর'],

  // Chattogram Division (11 Districts)
  'dist-bandarban': ['আলীকদম', 'বান্দরবান সদর', 'লামা', 'নাইক্ষ্যংছড়ি', 'রোয়াংছড়ি', 'রুমা', 'থানচি'],
  'dist-brahmanbaria': ['আখাউড়া', 'আশুগঞ্জ', 'বাঞ্ছারামপুর', 'বিজয়নগর', 'ব্রাহ্মণবাড়িয়া সদর', 'কসবা', 'নবীনগর', 'নাসিরনগর', 'সরাইল'],
  'dist-chandpur': ['চাঁদপুর সদর', 'ফরিদগঞ্জ', 'হাইমচর', 'হাজীগঞ্জ', 'কচুয়া', 'মতলব দক্ষিণ', 'মতলব উত্তর', 'শাহরাস্তি'],
  'dist-ctg': ['আনোয়ারা', 'বাঁশখালী', 'বোয়ালখালী', 'চন্দনাইশ', 'ফটিকছড়ি', 'হাটহাজারী', 'কর্ণফুলী', 'লোহাগাড়া', 'মীরসরাই', 'পটিয়া', 'রাঙ্গুনিয়া', 'রাউজান', 'সন্দ্বীপ', 'সাতকানিয়া', 'সীতাকুণ্ড'],
  'dist-cumilla': ['বরুড়া', 'ব্রাহ্মণপাড়া', 'বুড়িচং', 'চান্দিনা', 'চৌদ্দগ্রাম', 'কুমিল্লা আদর্শ সদর', 'কুমিল্লা সদর দক্ষিণ', 'দাউদকান্দি', 'দেবিদ্বার', 'হোমনা', 'লাকসাম', 'লালমাই', 'মনোহরগঞ্জ', 'মেঘনা', 'মুরাদনগর', 'নাঙ্গলকোট', 'তিতাস'],
  'dist-coxsbazar': ['চকরিয়া', 'কক্সবাজার সদর', 'ঈদগাঁও', 'কুতুবদিয়া', 'মহেশখালী', 'পেকুয়া', 'রামু', 'টেকনাফ', 'উখিয়া'],
  'dist-feni': ['ছাগলনাইয়া', 'দাগনভূঞা', 'ফেনী সদর', 'ফুলগাজী', 'পরশুরাম', 'সোনাগাজী'],
  'dist-khagrachhari': ['দীঘিনালা', 'গুইমারা', 'খাগড়াছড়ি সদর', 'লক্ষ্মীছড়ি', 'মহালছড়ি', 'মানিকছড়ি', 'মাটিরাঙ্গা', 'পানছড়ি', 'রামগড়'],
  'dist-lakshmipur': ['কমলনগর', 'লক্ষ্মীপুর সদর', 'রায়পুর', 'রামগঞ্জ', 'রামগতি'],
  'dist-noakhali': ['বেগমগঞ্জ', 'চাটখিল', 'কোম্পানীগঞ্জ', 'হাতিয়া', 'কবিরহাট', 'নোয়াখালী সদর', 'সেনবাগ', 'সোনাইমুড়ী', 'সুবর্ণচর'],
  'dist-rangamati': ['বাঘাইছড়ি', 'বরকল', 'বেলাইছড়ি', 'জুরাছড়ি', 'কাপ্তাই', 'কাউখালী', 'লংগদু', 'নানিয়ারচর', 'রাজস্থলী', 'রাঙ্গামাটি সদর'],

  // Rajshahi Division (8 Districts)
  'dist-bogura': ['আদমদীঘি', 'বগুড়া সদর', 'ধুনট', 'দুপচাঁচিয়া', 'গাবতলী', 'কাহালু', 'নন্দীগ্রাম', 'সারিয়াকান্দি', 'শাজাহানপুর', 'শেরপুর', 'শিবগঞ্জ', 'সোনাতলা'],
  'dist-chapainawabganj': ['ভোলাহাট', 'চাঁপাইনবাবগঞ্জ সদর', 'গোমস্তাপুর', 'নাচোল', 'শিবগঞ্জ'],
  'dist-joypurhat': ['আক্কেলপুর', 'জয়পুরহাট সদর', 'কালাই', 'ক্ষেতলাল', 'পাঁচবিবি'],
  'dist-naogaon': ['আত্রাই', 'বদলগাছী', 'ধামইরহাট', 'মান্দা', 'মহাদেবপুর', 'নওগাঁ সদর', 'নিয়ামতপুর', 'পত্নীতলা', 'পোরশা', 'রাণীনগর', 'সাপাহার'],
  'dist-natore': ['বাগাতিপাড়া', 'বড়াইগ্রাম', 'গুরুদাসপুর', 'লালপুর', 'নলডাঙ্গা', 'নাটোর সদর', 'সিংড়া'],
  'dist-pabna': ['আটঘরিয়া', 'বেড়া', 'ভাঙ্গুড়া', 'চাটমোহর', 'ফরিদপুর', 'ঈশ্বরদী', 'পাবনা সদর', 'সাঁথিয়া', 'সুজানগর'],
  'dist-rajshahi': ['বাঘা', 'বাগমারা', 'চারঘাট', 'দুর্গাপুর', 'গোদাগাড়ী', 'মোহনপুর', 'পবা', 'পুঠিয়া', 'তানোর'],
  'dist-sirajganj': ['বেলকুচি', 'চৌহালী', 'কামারখন্দ', 'কাজীপুর', 'রায়গঞ্জ', 'শাহজাদপুর', 'সিরাজগঞ্জ সদর', 'তাড়াশ', 'উল্লাপাড়া'],

  // Khulna Division (10 Districts)
  'dist-bagerhat': ['বাগেরহাট সদর', 'চিতলমারী', 'ফকিরহাট', 'কচুয়া', 'মোল্লাহাট', 'মোংলা', 'মোড়েলগঞ্জ', 'রামপাল', 'শরণখোলা'],
  'dist-chuadanga': ['আলমডাঙ্গা', 'চুয়াডাঙ্গা সদর', 'দামুড়হুদা', 'জীবননগর'],
  'dist-jashore': ['অভয়নগর', 'বাঘারপাড়া', 'চৌগাছা', 'ঝিকরগাছা', 'কেশবপুর', 'যশোর সদর', 'মণিরামপুর', 'শার্শা'],
  'dist-jhenaidah': ['হরিণাকুণ্ডু', 'ঝিনাইদহ সদর', 'কালীগঞ্জ', 'কোটচাঁদপুর', 'মহেশপুর', 'শৈলকুপা'],
  'dist-khulna': ['বটিয়াঘাটা', 'দাকোপ', 'দিঘলিয়া', 'ডুমুরিয়া', 'কয়রা', 'পাইকগাছা', 'ফুলতলা', 'রূপসা', 'তেরখাদা'],
  'dist-kushtia': ['ভেড়ামারা', 'দৌলতপুর', 'খোকসা', 'কুমারখালী', 'কুষ্টিয়া সদর', 'মিরপুর'],
  'dist-magura': ['মাগুরা সদর', 'মহম্মদপুর', 'শালিখা', 'শ্রীপুর'],
  'dist-meherpur': ['গাংনী', 'মেহেরপুর সদর', 'মুজিবনগর'],
  'dist-narail': ['কালিয়া', 'লোহাগড়া', 'নড়াইল সদর'],
  'dist-satkhira': ['আশাশুনি', 'দেবহাটা', 'কলারোয়া', 'কালীগঞ্জ', 'সাতক্ষীরা সদর', 'শ্যামনগর', 'তালা'],

  // Barishal Division (6 Districts)
  'dist-barguna': ['আমতলী', 'বামনা', 'বরগুনা সদর', 'বেতাগী', 'পাথরঘাটা', 'তালতলী'],
  'dist-barishal': ['আগৈলঝাড়া', 'বাবুগঞ্জ', 'বাকেরগঞ্জ', 'বানারীপাড়া', 'বরিশাল সদর', 'গৌরনদী', 'হিজলা', 'মেহেন্দিগঞ্জ', 'মুলাদী', 'উজিরপুর'],
  'dist-bhola': ['ভোলা সদর', 'বোরহানউদ্দিন', 'চরফ্যাশন', 'দৌলতখান', 'লালমোহন', 'মনপুরা', 'তজুমদ্দিন'],
  'dist-jhalokati': ['ঝালকাঠি সদর', 'কাঁঠালিয়া', 'নলছিটি', 'রাজাপুর'],
  'dist-patuakhali': ['বাউফল', 'দশমিনা', 'দুমকি', 'গলাচিপা', 'কলাপাড়া', 'মির্জাগঞ্জ', 'পটুয়াখালী সদর', 'রাঙ্গাবালী'],
  'dist-pirojpur': ['ভান্ডারিয়া', 'ইন্দুরকানী', 'কাউখালী', 'মঠবাড়িয়া', 'নাজিরপুর', 'নেছারাবাদ (স্বরূপকাঠি)', 'পিরোজপুর সদর'],

  // Sylhet Division (4 Districts)
  'dist-habiganj': ['আজমিরীগঞ্জ', 'বাহুবল', 'বানিয়াচং', 'চুনারুঘাট', 'হবিগঞ্জ সদর', 'লাখাই', 'মাধবপুর', 'নবীগঞ্জ', 'শায়েস্তাগঞ্জ'],
  'dist-moulvibazar': ['বড়লেখা', 'জুড়ী', 'কমলগঞ্জ', 'কুলাউড়া', 'মৌলভীবাজার সদর', 'রাজনগর', 'শ্রীমঙ্গল'],
  'dist-sunamganj': ['বিশ্বম্ভরপুর', 'ছাতক', 'দক্ষিণ সুনামগঞ্জ (শান্তিগঞ্জ)', 'দিরাই', 'ধর্মপাশা', 'দোয়ারাবাজার', 'জগন্নাথপুর', 'জামালগঞ্জ', 'মধ্যনগর', 'সাল্লা', 'সুনামগঞ্জ সদর', 'তাহিরপুর'],
  'dist-sylhet': ['বালাগঞ্জ', 'বিয়ানীবাজার', 'বিশ্বনাথ', 'কোম্পানীগঞ্জ', 'ফেঞ্চুগঞ্জ', 'গোলাপগঞ্জ', 'গোয়াইনঘাট', 'জৈন্তাপুর', 'কানাইঘাট', 'ওসমানীনগর', 'সিলেট সদর', 'দক্ষিণ সুরমা', 'জকিগঞ্জ'],

  // Rangpur Division (8 Districts)
  'dist-dinajpur': ['বিরামপুর', 'বীরগঞ্জ', 'বিরল', 'বোচাগঞ্জ', 'চিরিরবন্দর', 'দিনাজপুর সদর', 'ফুলবাড়ী', 'ঘোড়াঘাট', 'হাকিমপুর', 'কাহারোল', 'খানসামা', 'নবাবগঞ্জ', 'পার্বতীপুর'],
  'dist-gaibandha': ['ফুলছড়ি', 'গাইবান্ধা সদর', 'গোবিন্দগঞ্জ', 'পলাশবাড়ী', 'সাদুল্লাপুর', 'সাঘাটা', 'সুন্দরগঞ্জ'],
  'dist-kurigram': ['ভুরুঙ্গামারী', 'চর রাজিবপুর', 'চিলমারী', 'কুড়িগ্রাম সদর', 'নাগেশ্বরী', 'ফুলবাড়ী', 'রাজারহাট', 'রৌমারী', 'উলিপুর'],
  'dist-lalmonirhat': ['আদিতমারী', 'হাতীবান্ধা', 'কালীগঞ্জ', 'লালমনিরহাট সদর', 'পাটগ্রাম'],
  'dist-nilphamari': ['ডিমলা', 'ডোমার', 'জলঢাকা', 'কিশোরগঞ্জ', 'নীলফামারী সদর', 'সৈয়দপুর'],
  'dist-panchagarh': ['আটোয়ারী', 'বোদা', 'দেবীগঞ্জ', 'পঞ্চগড় সদর', 'তেঁতুলিয়া'],
  'dist-rangpur': ['বদরগঞ্জ', 'গঙ্গাচড়া', 'কাউনিয়া', 'মিঠাপুকুর', 'পীরগাছা', 'পীরগঞ্জ', 'রংপুর সদর', 'তারাগঞ্জ'],
  'dist-thakurgaon': ['বালিয়াডাঙ্গী', 'হরিপুর', 'পীরগঞ্জ', 'রাণীশংকৈল', 'ঠাকুরগাঁও সদর'],

  // Mymensingh Division (4 Districts)
  'dist-jamalpur': ['বকশীগঞ্জ', 'দেওয়ানগঞ্জ', 'ইসলামপুর', 'জামালপুর সদর', 'মাদারগঞ্জ', 'মেলান্দহ', 'সরিষাবাড়ী'],
  'dist-mymensingh': ['ভালুকা', 'ধোবাউড়া', 'ফুলবাড়ীয়া', 'গফরগাঁও', 'গৌরীপুর', 'হালুয়াঘাট', 'ঈশ্বরগঞ্জ', 'ময়মনসিংহ সদর', 'মুক্তাগাছা', 'নান্দাইল', 'ফুলপুর', 'তারাকান্দা', 'ত্রিশাল'],
  'dist-netrokona': ['আটপাড়া', 'বারহাট্টা', 'দুর্গাপুর', 'খালিয়াজুরী', 'কলমাকান্দা', 'কেন্দুয়া', 'মদন', 'মোহনগঞ্জ', 'নেত্রকোণা সদর', 'পূর্বধলা'],
  'dist-sherpur': ['ঝিনাইগাতী', 'নকলা', 'নালিতাবাড়ী', 'শেরপুর সদর', 'শ্রীবরদী'],
};
