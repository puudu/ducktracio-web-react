"use client";

import Image from "next/image";
import SocialMediaButton from "./SocialMediaButton";
import {
    faInstagram,
    faXTwitter,
    faGooglePlay,
    faItchIo,
    faDeviantart,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";

import React, { FC } from "react";
import getTranslations from "@/getTranslations";
import { motion } from "framer-motion";
import type { Language } from "@/lib/language";

interface Props {
    language: Language;
}

const socialLinks = [
    {
        url: "https://instagram.com/ducktracio",
        isPink: true,
        icon: faInstagram,
        label: "Instagram",
        width: 20,
    },
    {
        url: "https://twitter.com/Ducktracio",
        isPink: false,
        icon: faXTwitter,
        label: "X (Twitter)",
        width: 20,
    },
    {
        url: "https://play.google.com/store/apps/dev?id=8767788395082451067",
        isPink: true,
        icon: faGooglePlay,
        label: "Google Play",
        width: 20,
    },
    {
        url: "https://ducktracio.itch.io/",
        isPink: false,
        icon: faItchIo,
        label: "itch.io",
        width: 20,
    },
    {
        url: "https://www.deviantart.com/ducktracio",
        isPink: true,
        icon: faDeviantart,
        label: "DeviantArt",
        width: 12,
    },
    {
        url: "mailto:ducktracio@gmail.com",
        isPink: false,
        icon: faEnvelope,
        width: 20,
    },
];

const Main: FC<Props> = ({ language }) => {
    const localization = getTranslations(language);

    return (
        <div className="bg-black">
            <div className="grid grid-cols-12">
                <div className="col-span-4 hidden justify-center lg:flex">
                    <Image
                        src="/img/logos/naomi2.png"
                        width={420}
                        height={420}
                        alt=""
                    />
                </div>
                <div className="col-span-12 my-auto text-center lg:col-span-8">
                    <h1 className="mb-2 text-4xl text-white md:text-6xl">
                        Ducktracio
                    </h1>
                    <p className="text-l mb-8 text-gray-400 md:text-2xl">
                        {localization.programing_digitalart_gamedev}
                    </p>
                    <div className="mx-10 mb-5 grid grid-cols-3 content-center gap-4 lg:grid-cols-6">
                        {socialLinks.map((link, i) => (
                            <motion.div
                                key={link.url}
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{
                                    duration: 0.3,
                                    delay: 0.5 + i * 0.08,
                                }}
                            >
                                <SocialMediaButton
                                    url={link.url}
                                    label={link.label ?? localization.email}
                                    isPink={link.isPink}
                                    icon={link.icon}
                                    width={link.width}
                                />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Main;
