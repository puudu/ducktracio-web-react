export const languages = ["en", "es"] as const;

export type Language = (typeof languages)[number];

/** Served without prefix in the URL. */
export const defaultLanguage: Language = "en";

/** Adds the language prefix to a path written without it ("/games"). */
export const localizedPath = (language: Language, path: string) => {
    if (language === defaultLanguage) return path;
    return path === "/" ? `/${language}` : `/${language}${path}`;
};
