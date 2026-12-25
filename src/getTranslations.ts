import type { Language } from "./lib/language";
import en, { type Localization } from "./locales/en";
import es from "./locales/es";

const localizations: Record<Language, Localization> = { en, es };

const getTranslations = (language: Language) => localizations[language];

export default getTranslations;
