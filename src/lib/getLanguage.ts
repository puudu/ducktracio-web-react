import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { defaultLanguage, languages, type Language } from "./language";

const findLanguage = async () => {
    const value = await lang();
    return languages.find((language) => language === value);
};

/** Language of the current page; 404 if it is not a known one (e.g. "/ES"). */
export const getLanguage = async (): Promise<Language> =>
    (await findLanguage()) ?? notFound();

/** For layouts and not-found pages, which must render with any URL. */
export const getLanguageOrDefault = async (): Promise<Language> =>
    (await findLanguage()) ?? defaultLanguage;
