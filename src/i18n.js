import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import de from "./locales/de.json";

const STORAGE_KEY = "lang";
const DEFAULT_LANGUAGE = "de";

export const LANGUAGES = ["de", "en"];

const storedLanguage = localStorage.getItem(STORAGE_KEY);

i18n.on("languageChanged", (lang) => {
  localStorage.setItem(STORAGE_KEY, lang);
  document.documentElement.lang = lang;
});

i18n.use(initReactI18next).init({
  // The locale files already nest their strings under "translation".
  resources: { en, de },
  lng: LANGUAGES.includes(storedLanguage) ? storedLanguage : DEFAULT_LANGUAGE,
  interpolation: {
    escapeValue: false, // React already escapes values
  },
});

export default i18n;
