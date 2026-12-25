import "@/app/globals.css";
import { Lexend } from "next/font/google";
import type { Language } from "@/lib/language";

const lexend = Lexend({ subsets: ["latin"] });

interface Props {
    language: Language;
    children: React.ReactNode;
}

const RootDocument = ({ language, children }: Props) => (
    <html lang={language}>
        <body className={lexend.className}>{children}</body>
    </html>
);

export default RootDocument;
