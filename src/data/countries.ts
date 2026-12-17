export interface Country {
  code: string;
  flag: string;
  nameAr: string;
  nameEn: string;
  vatRate: number; // e.g. 14 for 14%
  currency: string; // e.g. EGP, SAR
  currencyAr: string; // e.g. ج.م, ر.س
  taxAuthorityAr: string;
  taxAuthorityEn: string;
  taxIdLabelAr: string;
  taxIdLabelEn: string;
  taxIdFormat: string;
}

export const SUPPORTED_COUNTRIES: Country[] = [
  {
    code: 'EG',
    flag: '🇪🇬',
    nameAr: 'مصر',
    nameEn: 'Egypt',
    vatRate: 14,
    currency: 'EGP',
    currencyAr: 'ج.م',
    taxAuthorityAr: 'مصلحة الضرائب المصرية (ETA)',
    taxAuthorityEn: 'Egyptian Tax Authority (ETA)',
    taxIdLabelAr: 'الرقم التسجيلي الضريبي',
    taxIdLabelEn: 'Tax Registration Number',
    taxIdFormat: '100-293-847',
  },
  {
    code: 'SA',
    flag: '🇸🇦',
    nameAr: 'السعودية',
    nameEn: 'Saudi Arabia',
    vatRate: 15,
    currency: 'SAR',
    currencyAr: 'ر.س',
    taxAuthorityAr: 'هيئة الزكاة والضريبة والجمارك (ZATCA)',
    taxAuthorityEn: 'Zakat, Tax and Customs Authority (ZATCA)',
    taxIdLabelAr: 'الرقم الضريبي (TRN)',
    taxIdLabelEn: 'VAT Registration Number',
    taxIdFormat: '310928374100003',
  },
  {
    code: 'AE',
    flag: '🇦🇪',
    nameAr: 'الإمارات',
    nameEn: 'UAE',
    vatRate: 5,
    currency: 'AED',
    currencyAr: 'د.إ',
    taxAuthorityAr: 'الهيئة الاتحادية للضرائب (FTA)',
    taxAuthorityEn: 'Federal Tax Authority (FTA)',
    taxIdLabelAr: 'رقم التسجيل الضريبي (TRN)',
    taxIdLabelEn: 'Tax Registration Number (TRN)',
    taxIdFormat: '100029384700003',
  },
  {
    code: 'KW',
    flag: '🇰🇼',
    nameAr: 'الكويت',
    nameEn: 'Kuwait',
    vatRate: 0,
    currency: 'KWD',
    currencyAr: 'د.ك',
    taxAuthorityAr: 'وزارة المالية - الإدارة الضريبية',
    taxAuthorityEn: 'Ministry of Finance - Tax Dept',
    taxIdLabelAr: 'الرقم الضريبي / الملف الضريبي',
    taxIdLabelEn: 'Tax Identification Number',
    taxIdFormat: 'KW-948201',
  },
  {
    code: 'QA',
    flag: '🇶🇦',
    nameAr: 'قطر',
    nameEn: 'Qatar',
    vatRate: 0,
    currency: 'QAR',
    currencyAr: 'ر.ق',
    taxAuthorityAr: 'الهيئة العامة للضرائب (GTA)',
    taxAuthorityEn: 'General Tax Authority (GTA)',
    taxIdLabelAr: 'الرقم الضريبي (TIN)',
    taxIdLabelEn: 'Tax Identification Number (TIN)',
    taxIdFormat: 'QA-883012',
  },
  {
    code: 'BH',
    flag: '🇧🇭',
    nameAr: 'البحرين',
    nameEn: 'Bahrain',
    vatRate: 10,
    currency: 'BHD',
    currencyAr: 'د.ب',
    taxAuthorityAr: 'الجهاز الوطني للإيرادات (NBR)',
    taxAuthorityEn: 'National Bureau for Revenue (NBR)',
    taxIdLabelAr: 'رقم القيمة المضافة',
    taxIdLabelEn: 'VAT Account Number',
    taxIdFormat: '220001928300001',
  },
  {
    code: 'OM',
    flag: '🇴🇲',
    nameAr: 'عمان',
    nameEn: 'Oman',
    vatRate: 5,
    currency: 'OMR',
    currencyAr: 'ر.ع',
    taxAuthorityAr: 'جهاز الضرائب العماني',
    taxAuthorityEn: 'Oman Tax Authority',
    taxIdLabelAr: 'رقم التسجيل الضريبي',
    taxIdLabelEn: 'VAT Registration Number',
    taxIdFormat: 'OM-10293847',
  },
  {
    code: 'JO',
    flag: '🇯🇴',
    nameAr: 'الأردن',
    nameEn: 'Jordan',
    vatRate: 16,
    currency: 'JOD',
    currencyAr: 'د.أ',
    taxAuthorityAr: 'دائرة ضريبة الدخل والمبيعات (ISTD)',
    taxAuthorityEn: 'Income and Sales Tax Dept (ISTD)',
    taxIdLabelAr: 'الرقم الضريبي الموحد',
    taxIdLabelEn: 'Taxpayer Identification Number',
    taxIdFormat: 'JO-09182374',
  },
  {
    code: 'IQ',
    flag: '🇮🇶',
    nameAr: 'العراق',
    nameEn: 'Iraq',
    vatRate: 0,
    currency: 'IQD',
    currencyAr: 'ع.د',
    taxAuthorityAr: 'الهيئة العامة للضرائب العراقية (GCT)',
    taxAuthorityEn: 'General Commission for Taxes (GCT)',
    taxIdLabelAr: 'الرقم الضريبي المؤسسي',
    taxIdLabelEn: 'Corporate Tax Registration',
    taxIdFormat: 'IQ-7738201',
  },
  {
    code: 'US',
    flag: '🇺🇸',
    nameAr: 'الولايات المتحدة',
    nameEn: 'United States',
    vatRate: 0,
    currency: 'USD',
    currencyAr: '$',
    taxAuthorityAr: 'مصلحة الإيرادات الداخلية (IRS)',
    taxAuthorityEn: 'Internal Revenue Service (IRS)',
    taxIdLabelAr: 'رقم تعريف صاحب العمل (EIN)',
    taxIdLabelEn: 'Employer Identification Number (EIN)',
    taxIdFormat: '12-3456789',
  },
  {
    code: 'GB',
    flag: '🇬🇧',
    nameAr: 'المملكة المتحدة',
    nameEn: 'United Kingdom',
    vatRate: 20,
    currency: 'GBP',
    currencyAr: '£',
    taxAuthorityAr: 'هيئة الإيرادات والجمارك الملكية (HMRC)',
    taxAuthorityEn: 'HM Revenue & Customs (HMRC)',
    taxIdLabelAr: 'رقم التسجيل في ضريبة القيمة المضافة',
    taxIdLabelEn: 'VAT Registration Number',
    taxIdFormat: 'GB 123 4567 89',
  },
];

export const DEFAULT_COUNTRY = SUPPORTED_COUNTRIES[0]; // Egypt as default, or SA/AE depending on initial

export function getCountryByCode(code: string): Country {
  const found = SUPPORTED_COUNTRIES.find((c) => c.code === code);
  return found || DEFAULT_COUNTRY;
}
