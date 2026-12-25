"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { motion } from "framer-motion";

interface SocialMediaButtonProps {
    url: string;
    label: string;
    isPink: boolean;
    icon: IconDefinition;
    width: number;
}

const SocialMediaButton: React.FC<SocialMediaButtonProps> = ({
    url,
    label,
    isPink,
    icon,
    width,
}) => {
    const bgColorClass = isPink ? "bg-pink-400" : "bg-cyan-400";

    return (
        <div className="col-span-1 flex items-center justify-center">
            <a href={url} aria-label={label}>
                <motion.div
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    className={`flex h-12 w-12 items-center justify-center rounded-full ${bgColorClass} border-x-white p-2 hover:text-white`}
                >
                    <FontAwesomeIcon icon={icon} width={width} />
                </motion.div>
            </a>
        </div>
    );
};

export default SocialMediaButton;
