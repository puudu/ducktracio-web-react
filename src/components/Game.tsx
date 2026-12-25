"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import getTranslations from "@/getTranslations";
import { localizedPath, type Language } from "@/lib/language";

interface GameSummary {
    title: string;
    description: string;
    imagePath: string;
    imageAlt: string;
    playstoreUrl: string;
    itchUrl: string;
    id: string;
    language: Language;
    titleAs: "h2" | "h3";
    index?: number;
}

const Game = ({
    title,
    description,
    imagePath,
    imageAlt,
    playstoreUrl,
    itchUrl,
    id,
    language,
    titleAs: Title,
    index = 0,
}: GameSummary) => {
    const localization = getTranslations(language);
    const gameUrl = localizedPath(language, "/games/" + id);

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            whileHover={{ scale: 1.01 }}
            className="my-3 rounded-md p-3"
        >
            <div className="grid grid-cols-4">
                <div className="col-span-4 flex items-center justify-center md:col-span-1">
                    <Link href={gameUrl}>
                        <Image
                            className="h-auto w-full rounded-md"
                            src={imagePath}
                            width="0"
                            height="0"
                            sizes="100vw"
                            alt={imageAlt}
                            style={{ width: "auto", height: "auto" }}
                        />
                    </Link>
                </div>
                <div className="col-span-4 px-3 md:col-span-3">
                    <Link href={gameUrl}>
                        <Title className="text-center text-lg">{title}</Title>
                        <p className="text-justify text-sm text-gray-600">
                            {description}
                        </p>
                    </Link>
                    <div className="my-4 flex items-center justify-around">
                        {playstoreUrl && (
                            <Link href={playstoreUrl}>
                                <Image
                                    src="/img/games/playstore.png"
                                    width={200}
                                    height={0}
                                    alt={`${title}: ${localization.available_google_play}`}
                                    style={{ height: "auto" }}
                                />
                            </Link>
                        )}
                        {itchUrl && (
                            <Link href={itchUrl}>
                                <Image
                                    src="/img/games/itchio.png"
                                    width={200}
                                    height={0}
                                    alt={`${title}: ${localization.available_itch}`}
                                    style={{ height: "auto" }}
                                />
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default Game;
