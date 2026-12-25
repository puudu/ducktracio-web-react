import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

interface OgImage {
    title: string;
    subtitle: string;
    /** Path inside public/, must be a PNG. */
    imagePath: string;
    imageWidth: number;
    imageHeight: number;
}

const font = (weight: 400 | 700) =>
    readFile(join(process.cwd(), "src/assets", `Lexend-${weight}.ttf`));

export const createOgImage = async ({
    title,
    subtitle,
    imagePath,
    imageWidth,
    imageHeight,
}: OgImage) => {
    const [regular, bold, image] = await Promise.all([
        font(400),
        font(700),
        readFile(join(process.cwd(), "public", imagePath)),
    ]);

    return new ImageResponse(
        <div
            style={{
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                backgroundColor: "black",
                color: "white",
                fontFamily: "Lexend",
            }}
        >
            <div
                style={{
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0 56px",
                }}
            >
                <div
                    style={{
                        width: 500,
                        display: "flex",
                        flexDirection: "column",
                    }}
                >
                    <div
                        style={{
                            fontSize: title.length > 20 ? 54 : 72,
                            fontWeight: 700,
                            lineHeight: 1.1,
                        }}
                    >
                        {title}
                    </div>
                    <div
                        style={{
                            marginTop: 24,
                            fontSize: 32,
                            color: "#d1d5db",
                        }}
                    >
                        {subtitle}
                    </div>
                    <div
                        style={{
                            marginTop: 40,
                            fontSize: 28,
                            color: "#f472b6",
                        }}
                    >
                        ducktracio.vercel.app
                    </div>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src={`data:image/png;base64,${image.toString("base64")}`}
                    width={imageWidth}
                    height={imageHeight}
                    style={{ borderRadius: 16 }}
                    alt=""
                />
            </div>
            <div style={{ display: "flex", height: 16 }}>
                <div style={{ flex: 1, backgroundColor: "#f472b6" }} />
                <div style={{ flex: 1, backgroundColor: "#22d3ee" }} />
            </div>
        </div>,
        {
            width: 1200,
            height: 630,
            fonts: [
                { name: "Lexend", data: regular, weight: 400 },
                { name: "Lexend", data: bold, weight: 700 },
            ],
        }
    );
};
