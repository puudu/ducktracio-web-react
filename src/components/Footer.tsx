"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
    faInstagram,
    faXTwitter,
    faGooglePlay,
    faItchIo,
    faDeviantart,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { motion } from "framer-motion";
import getTranslations from "@/getTranslations";
import type { Language } from "@/lib/language";

const socialLinks = [
    {
        url: "https://instagram.com/ducktracio",
        icon: faInstagram,
        label: "Instagram",
    },
    {
        url: "https://twitter.com/Ducktracio",
        icon: faXTwitter,
        label: "X (Twitter)",
    },
    {
        url: "https://play.google.com/store/apps/dev?id=8767788395082451067",
        icon: faGooglePlay,
        label: "Google Play",
    },
    { url: "https://ducktracio.itch.io/", icon: faItchIo, label: "itch.io" },
    {
        url: "https://www.deviantart.com/ducktracio",
        icon: faDeviantart,
        label: "DeviantArt",
    },
    { url: "mailto:ducktracio@gmail.com", icon: faEnvelope },
];

interface Props {
    language: Language;
}

const Footer = ({ language }: Props) => {
    const localization = getTranslations(language);

    return (
        <footer className="bg-black">
            <div className="grid grid-cols-6 px-10 pt-10 pb-6">
                {socialLinks.map((link) => (
                    <Link
                        key={link.url}
                        href={link.url}
                        aria-label={link.label ?? localization.email}
                        className="flex justify-center text-gray-500 hover:text-white"
                    >
                        <motion.div
                            whileHover={{ scale: 1.2 }}
                            transition={{
                                type: "spring",
                                stiffness: 400,
                                damping: 17,
                            }}
                        >
                            <FontAwesomeIcon
                                icon={link.icon}
                                width={32}
                                height={32}
                            />
                        </motion.div>
                    </Link>
                ))}
            </div>
            <div className="pb-3 text-center text-white">
                Copyright © 2023 - 2026 Ducktracio
            </div>
        </footer>
    );
};

export default Footer;
