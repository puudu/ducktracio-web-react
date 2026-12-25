"use client";

import Image from "next/image";
import Link from "next/link";
import { FC } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRepeat } from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import getTranslations from "@/getTranslations";
import type { Language } from "@/lib/language";

interface Props {
    language: Language;
    currentUrl: string;
}

const Navbar: FC<Props> = ({ language, currentUrl }) => {
    let homeUrl = "/";
    let switchLanguageUrl = "/es" + currentUrl;
    let switchLanguageText = "Español";

    if (language !== "en") {
        homeUrl += language;
        if (currentUrl) switchLanguageUrl = currentUrl.slice(3);
        switchLanguageText = "English";
    }
    return (
        <nav className="flex items-center justify-between bg-black p-4">
            <Link href={homeUrl}>
                <Image
                    src="/img/logos/logo_nobg.png"
                    alt={getTranslations(language).home_link}
                    width={50}
                    height={50}
                />
            </Link>
            <Link
                href={switchLanguageUrl}
                hrefLang={language === "en" ? "es" : "en"}
                lang={language === "en" ? "es" : "en"}
                className="flex items-center space-x-2 rounded-sm bg-white px-4 py-2 text-black"
            >
                <motion.div
                    whileHover={{ rotate: 180 }}
                    transition={{ duration: 0.3 }}
                >
                    <FontAwesomeIcon
                        icon={faRepeat}
                        width={17}
                        className="mr-1"
                    />
                </motion.div>
                {switchLanguageText}
            </Link>
        </nav>
    );
};

export default Navbar;
