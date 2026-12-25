"use client";

import Image, { getImageProps } from "next/image";
import { useEffect } from "react";
import { motion } from "framer-motion";

interface Props {
    /** Image or .mp4 video. */
    path: string;
    size: number;
    alt: string;
}

// The server HTML does not include "muted", and browsers block autoplay
// without it, so set it and start the video once mounted.
const playMuted = (video: HTMLVideoElement | null) => {
    if (!video) return;
    video.muted = true;
    video.play().catch(() => {});
};

const ImageGallery: React.FC<Props> = ({ path, size, alt }) => {
    useEffect(() => {
        const script = document.createElement("script");
        script.src = "/js/fslightbox.js";
        script.async = true;
        document.body.appendChild(script);
        return () => {
            document.body.removeChild(script);
        };
    }, []);

    const isVideo = path.endsWith(".mp4");
    // Open a resized, compressed version instead of the original file.
    const fullSizeUrl = isVideo
        ? path
        : getImageProps({ src: path, width: 960, height: 540, alt }).props.src;

    return (
        <motion.a
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.4 }}
            whileHover={{ scale: 1.03 }}
            className="relative h-0 w-full rounded-md bg-black pb-[56.25%]"
            data-fslightbox="gallery"
            data-type={isVideo ? "video" : "image"}
            href={fullSizeUrl}
        >
            {isVideo ? (
                <video
                    className="absolute inset-0 h-full w-full rounded-md object-contain"
                    ref={playMuted}
                    src={path}
                    aria-label={alt}
                    autoPlay
                    muted
                    loop
                    playsInline
                />
            ) : (
                <Image
                    className="absolute inset-0 h-full w-full rounded-md object-contain"
                    src={path}
                    width={size}
                    height={size}
                    alt={alt}
                />
            )}
        </motion.a>
    );
};

export default ImageGallery;
