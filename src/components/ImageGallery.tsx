"use client";

import Image from "next/image";
import { useEffect } from "react";
import { motion } from "framer-motion";

interface Props {
    screenshotPath: string;
    size: number;
    alt: string;
}

const ImageGallery: React.FC<Props> = ({ screenshotPath, size, alt }) => {
    useEffect(() => {
        const script = document.createElement("script");
        script.src = "/js/fslightbox.js";
        script.async = true;
        document.body.appendChild(script);
        return () => {
            document.body.removeChild(script);
        };
    }, []);

    return (
        <motion.a
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.4 }}
            whileHover={{ scale: 1.03 }}
            className="relative h-0 w-full rounded-md bg-black pb-[56.25%]"
            data-fslightbox="gallery"
            href={screenshotPath}
        >
            <Image
                className="absolute inset-0 h-full w-full rounded-md object-contain"
                src={screenshotPath}
                width={size}
                height={size}
                alt={alt}
            />
        </motion.a>
    );
};

export default ImageGallery;
