"use client";

import Image from "next/image";
import { FC } from "react";
import { motion } from "framer-motion";

interface GamePresentation {
    logoPath: string;
    wideLogo?: boolean;
    backgroundPath: string;
    title: string;
}

const TopGamePresentation: FC<GamePresentation> = ({
    logoPath,
    wideLogo = false,
    backgroundPath,
    title,
}) => {
    return (
        <div style={{ position: "relative" }}>
            <div
                style={{
                    position: "absolute",
                    width: "100%",
                    height: "100%",
                    backdropFilter: "blur(2px)",
                    zIndex: 0,
                }}
            />
            <Image
                src={backgroundPath}
                width="0"
                height="0"
                sizes="100vw"
                alt=""
                style={{ zIndex: 0, width: "100%", height: "auto" }}
            />
            <motion.h1
                initial={{ opacity: 0, scale: 0.8, x: "-50%", y: "-50%" }}
                animate={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className={`absolute top-1/2 left-1/2 ${
                    wideLogo
                        ? "w-2/5 max-sm:w-[55%]"
                        : "w-1/4 max-w-[30%] max-sm:w-1/3 max-sm:max-w-[40%]"
                }`}
                style={{ zIndex: 1 }}
            >
                <Image
                    src={logoPath}
                    width={wideLogo ? 800 : 500}
                    height={500}
                    alt={title}
                    className="h-auto w-full"
                />
            </motion.h1>
        </div>
    );
};

export default TopGamePresentation;
