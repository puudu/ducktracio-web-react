"use client";

import Image from "next/image";
import { FC } from "react";
import { motion } from "framer-motion";

interface GamePresentation {
    logoPath: string;
    backgroundPath: string;
    title: string;
}

const TopGamePresentation: FC<GamePresentation> = ({
    logoPath,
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
                className="h-auto w-full"
                alt={title + " game background - Ducktracio"}
                style={{ zIndex: 0 }}
            />
            <motion.div
                initial={{ opacity: 0, scale: 0.8, x: "-50%", y: "-50%" }}
                animate={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="absolute left-1/2 top-1/2 w-1/4 max-w-[30%] max-sm:w-1/3 max-sm:max-w-[40%]"
                style={{ zIndex: 1 }}
            >
                <Image
                    src={logoPath}
                    width={500}
                    height={500}
                    alt={title + " game logo - Ducktracio"}
                    className="h-auto w-full"
                />
            </motion.div>
        </div>
    );
};

export default TopGamePresentation;
