import React, { createContext, useContext, useState, useEffect } from 'react';
import { Country, SUPPORTED_COUNTRIES, DEFAULT_COUNTRY, getCountryByCode } from '../data/countries';
import { useTranslation } from 'react-i18next';

interface CountryContextType {
  country: Country;
  setCountryCode: (code: string) => void;
  customCurrency: string;
  setCustomCurrency: (curr: string) => void;
  formatCurrency: (amount: number) => string;
  calcVat: (subtotal: number) => { subtotal: number; vatAmount: number; totalAmount: number };
  recalculateInvoiceForCountry: (subtotal: number) => { subtotal: number; vatRate: number; vatAmount: number; totalAmount: number };
  supportedCountries: Country[];
}

const CountryContext = createContext<CountryContextType>({
  country: DEFAULT_COUNTRY,
  setCountryCode: () => {},
  customCurrency: '',
  setCustomCurrency: () => {},
  formatCurrency: (val) => `${val}`,
  calcVat: (val) => ({ subtotal: val, vatAmount: 0, totalAmount: val }),
  recalculateInvoiceForCountry: (val) => ({ subtotal: val, vatRate: 0, vatAmount: 0, totalAmount: val }),
  supportedCountries: SUPPORTED_COUNTRIES,
});

export const CountryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { i18n } = useTranslation();
  const [country, setCountry] = useState<Country>(() => {
    const saved = localStorage.getItem('fatoora_country');
    return saved ? getCountryByCode(saved) : DEFAULT_COUNTRY;
  });

  const [customCurrency, setCustomCurrencyState] = useState<string>(() => {
    return localStorage.getItem('fatoora_custom_currency') || '';
  });

  const setCountryCode = (code: string) => {
    const selected = getCountryByCode(code);
    setCountry(selected);
    localStorage.setItem('fatoora_country', code);
  };

  const setCustomCurrency = (curr: string) => {
    setCustomCurrencyState(curr);
    if (curr) {
      localStorage.setItem('fatoora_custom_currency', curr);
    } else {
      localStorage.removeItem('fatoora_custom_currency');
    }
  };

  const formatCurrency = (amount: number): string => {
    const formatted = Number(amount || 0).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    const effectiveCurrency = customCurrency || (i18n.language === 'ar' ? country.currencyAr : country.currency);
    return i18n.language === 'ar' ? `${formatted} ${effectiveCurrency}` : `${effectiveCurrency} ${formatted}`;
  };

  const calcVat = (subtotal: number) => {
    const vatAmount = Math.round((subtotal * (country.vatRate / 100)) * 100) / 100;
    const totalAmount = Math.round((subtotal + vatAmount) * 100) / 100;
    return { subtotal, vatAmount, totalAmount };
  };

  const recalculateInvoiceForCountry = (subtotal: number) => {
    const vatRate = country.vatRate;
    const vatAmount = Math.round((subtotal * (vatRate / 100)) * 100) / 100;
    const totalAmount = Math.round((subtotal + vatAmount) * 100) / 100;
    return { subtotal, vatRate, vatAmount, totalAmount };
  };

  return (
    <CountryContext.Provider
      value={{
        country,
        setCountryCode,
        customCurrency,
        setCustomCurrency,
        formatCurrency,
        calcVat,
        recalculateInvoiceForCountry,
        supportedCountries: SUPPORTED_COUNTRIES,
      }}
    >
      {children}
    </CountryContext.Provider>
  );
};

export const useCountry = () => useContext(CountryContext);
