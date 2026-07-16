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

const socialLinks = [
    { url: "https://instagram.com/ducktracio", icon: faInstagram },
    { url: "https://twitter.com/Ducktracio", icon: faXTwitter },
    { url: "https://play.google.com/store/apps/dev?id=8767788395082451067", icon: faGooglePlay },
    { url: "https://ducktracio.itch.io/", icon: faItchIo },
    { url: "https://www.deviantart.com/ducktracio", icon: faDeviantart },
    { url: "mailto:ducktracio@gmail.com", icon: faEnvelope },
];

const Footer = () => {
    return (
        <div className="bg-black">
            <div className="grid grid-cols-6 px-10 pb-6 pt-10">
                {socialLinks.map((link) => (
                    <Link
                        key={link.url}
                        href={link.url}
                        className="flex justify-center text-gray-500 hover:text-white"
                    >
                        <motion.div
                            whileHover={{ scale: 1.2 }}
                            transition={{ type: "spring", stiffness: 400, damping: 17 }}
                        >
                            <FontAwesomeIcon icon={link.icon} width={32} height={32} />
                        </motion.div>
                    </Link>
                ))}
            </div>
            <div className="pb-3 text-center text-white">
                Copyright © 2023 - 2026 Ducktracio
            </div>
        </div>
    );
};

export default Footer;
