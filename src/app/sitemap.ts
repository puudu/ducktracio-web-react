import type { MetadataRoute } from "next";
import { getGames } from "@/lib/games";
import { languages } from "@/lib/language";
import { languageUrls } from "@/lib/seo";

const sitemap = (): MetadataRoute.Sitemap => {
    const paths = [
        "/",
        "/games",
        ...getGames("en").map((game) => `/games/${game.id}`),
        "/privacy-policy",
    ];

    return paths.flatMap((path) => {
        const urls = languageUrls(path);
        return languages.map((language) => ({
            url: urls[language],
            alternates: { languages: urls },
        }));
    });
};

export default sitemap;
