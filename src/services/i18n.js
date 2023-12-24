import { createI18n } from "vue-i18n";

import cs from "../locales/cs.json";
import en from "../locales/en.json";

const messages = {
  cs,
  en,
};

const i18n = createI18n({
  locale: "cs", // Set the initial locale
  fallbackLocale: "cs", // Set the fallback locale
  messages,
});

export default i18n;
