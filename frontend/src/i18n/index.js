import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import fr from './fr.json';
import ar from './ar.json';
import en from './en.json';

const savedLang = localStorage.getItem('fiit-lang') || 'fr';

i18n.use(initReactI18next).init({
    resources: {
        fr: { translation: fr },
        ar: { translation: ar },
        en: { translation: en }
    },
    lng: savedLang,
    fallbackLng: 'fr',
    interpolation: {
        escapeValue: false
    }
});

// Set document direction for Arabic
document.documentElement.dir = savedLang === 'ar' ? 'rtl' : 'ltr';
document.documentElement.lang = savedLang;

i18n.on('languageChanged', (lng) => {
    document.documentElement.dir = lng === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lng;
    localStorage.setItem('fiit-lang', lng);
});

export default i18n;
