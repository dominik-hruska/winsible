import { createI18n } from "vue-i18n";

import cs from "../locales/cs/cs.js";
import en from "../locales/en/en.js";

const messages = {
  cs,
  en,
};

const i18n = createI18n({
  legacy: false,
  locale: "cs", // Set the initial locale
  fallbackLocale: "cs", // Set the fallback locale
  messages,
});

export default i18n;
