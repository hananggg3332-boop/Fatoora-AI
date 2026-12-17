import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import arTranslations from './locales/ar.json';
import enTranslations from './locales/en.json';

const savedLang = localStorage.getItem('fatoora_language') || 'ar';

export const updateDocumentDirection = (lang: string) => {
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.setAttribute('dir', dir);
  document.documentElement.setAttribute('lang', lang);
  if (lang === 'ar') {
    document.documentElement.classList.add('font-arabic');
  } else {
    document.documentElement.classList.remove('font-arabic');
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources: {
      ar: { translation: arTranslations },
      en: { translation: enTranslations },
    },
    lng: savedLang,
    fallbackLng: 'ar',
    interpolation: {
      escapeValue: false, // react handles escaping
    },
  });

// Apply document direction initially
updateDocumentDirection(savedLang);

// Listen to language changes
i18n.on('languageChanged', (lng) => {
  localStorage.setItem('fatoora_language', lng);
  updateDocumentDirection(lng);
});

export default i18n;
