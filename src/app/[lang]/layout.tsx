import "@/app/globals.css";
import { Lexend } from "next/font/google";
import { getLanguageOrDefault } from "@/lib/getLanguage";
import { languages } from "@/lib/language";

const lexend = Lexend({ subsets: ["latin"] });

export const generateStaticParams = () => languages.map((lang) => ({ lang }));

const RootLayout = async ({ children }: { children: React.ReactNode }) => (
    <html lang={await getLanguageOrDefault()}>
        <body className={lexend.className}>{children}</body>
    </html>
);

export default RootLayout;
