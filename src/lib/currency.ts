import type { CurrencyCode, Language } from '../types';

export const supportedCurrencies: { code: CurrencyCode; label: string }[] = [
  { code: 'AED', label: 'UAE Dirham' },
  { code: 'SAR', label: 'Saudi Riyal' },
  { code: 'USD', label: 'US Dollar' },
  { code: 'EUR', label: 'Euro' },
  { code: 'EGP', label: 'Egyptian Pound' },
  { code: 'KWD', label: 'Kuwaiti Dinar' },
  { code: 'QAR', label: 'Qatari Riyal' },
  { code: 'BHD', label: 'Bahraini Dinar' },
  { code: 'OMR', label: 'Omani Rial' },
];

const localeForLanguage = (language: Language) => (language === 'ar' ? 'ar-EG' : 'en-US');

export const formatCurrency = (amount: number, currency: CurrencyCode, language: Language): string => {
  try {
    return new Intl.NumberFormat(localeForLanguage(language), {
      style: 'currency',
      currency,
      currencyDisplay: currency === 'USD' || currency === 'EUR' ? 'symbol' : 'code',
      maximumFractionDigits: ['KWD', 'BHD', 'OMR'].includes(currency) ? 3 : 2,
    }).format(Number.isFinite(amount) ? amount : 0);
  } catch {
    return `${(Number.isFinite(amount) ? amount : 0).toFixed(2)} ${currency}`;
  }
};

export const getCurrencyLabel = (currency: CurrencyCode): string => {
  const item = supportedCurrencies.find((entry) => entry.code === currency);
  return item ? `${item.code} — ${item.label}` : currency;
};

export const getCurrencyPreview = (currency: CurrencyCode, language: Language): string => {
  return formatCurrency(1250, currency, language);
};
