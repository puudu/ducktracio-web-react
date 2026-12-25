export const languages = ["en", "es"] as const;

export type Language = (typeof languages)[number];

/** Adds the language prefix to a path written without it ("/games"). */
export const localizedPath = (language: Language, path: string) => {
    if (language === "en") return path;
    return path === "/" ? `/${language}` : `/${language}${path}`;
};
