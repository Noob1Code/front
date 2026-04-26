import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Como o seu site já está em português, criamos um objeto vazio só para não dar erro
const messages = {
  pt: { translation: {} },
  en: { translation: {} }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    lng: 'pt', // Definindo o padrão como Português
    fallbackLng: 'pt',
    debug: false,
    resources: messages,
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;