import type { Metadata } from "next";
import { localizedPath, type Language } from "./language";

export const SITE_URL = "https://ducktracio.vercel.app";

/** Canonical and alternate URLs for a path written without language prefix. */
export const languageUrls = (path: string) => ({
    en: SITE_URL + localizedPath("en", path),
    es: SITE_URL + localizedPath("es", path),
});

interface PageSeo {
    language: Language;
    /** Path without language prefix, e.g. "/games". */
    path: string;
    title: string;
    description: string;
    /** Social image: "home" or a game id (see src/app/og). */
    image?: string;
}

export const buildMetadata = ({
    language,
    path,
    title,
    description,
    image = "home",
}: PageSeo): Metadata => {
    const urls = languageUrls(path);

    return {
        metadataBase: new URL(SITE_URL),
        title,
        description,
        alternates: {
            canonical: urls[language],
            languages: { ...urls, "x-default": urls.en },
        },
        openGraph: {
            type: "website",
            siteName: "Ducktracio",
            locale: language === "en" ? "en_US" : "es_ES",
            url: urls[language],
            title,
            description,
            images: [
                {
                    url: `/og/${language}/${image}`,
                    width: 1200,
                    height: 630,
                    alt: title,
                },
            ],
        },
        twitter: { card: "summary_large_image" },
    };
};
