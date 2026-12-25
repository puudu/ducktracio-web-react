import type { NextConfig } from "next";
import { defaultLanguage, languages } from "./src/lib/language";

const prefixes = languages.join("|");

const nextConfig: NextConfig = {
    // Pages live in src/app/[lang], but the default language has no prefix in
    // the URL: "/games" shows "/en/games", and "/en/games" goes to "/games".
    redirects: async () => [
        { source: `/${defaultLanguage}`, destination: "/", permanent: true },
        {
            source: `/${defaultLanguage}/:path+`,
            destination: "/:path+",
            permanent: true,
        },
    ],
    rewrites: async () => [
        { source: "/", destination: `/${defaultLanguage}` },
        {
            source: `/:path((?!(?:${prefixes})(?:/|$)|og/(?:${prefixes})/|_next/).*)`,
            destination: `/${defaultLanguage}/:path`,
        },
    ],
};

export default nextConfig;
