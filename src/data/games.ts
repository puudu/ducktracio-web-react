import type { Language } from "@/lib/language";

interface GameText {
    description: string;
    status: string;
    release: string;
    platforms: string;
    lang: string;
}

export interface GameData {
    /** Used in the URL: /games/<id>. */
    id: string;
    title: string;
    genre: string;
    playerCount: string;
    /** Shows the logo larger on the game page, for landscape logos. */
    wideLogo?: boolean;
    /** Leave a URL empty to hide its button or section. */
    urls: {
        playstore: string;
        itch: string;
        trailer: string;
    };
    imagesPath: {
        /** Must be a PNG (used in the social image). */
        cover: string;
        logo: string;
        background: string;
        groupPortrait: string;
        /** Images or .mp4 videos; one list, or one per language. */
        screenshots: string[] | Record<Language, string[]>;
    };
    text: Record<Language, GameText>;
}

const games: GameData[] = [
    {
        id: "sf-thread-curse",
        title: "Thread Curse",
        wideLogo: true,
        genre: "Arcade",
        playerCount: "1 - 2",
        urls: {
            playstore:
                "https://play.google.com/store/apps/details?id=com.Ducktracio.SleepingFlowersThreadCurse",
            itch: "https://ducktracio.itch.io/sleeping-flowers-thread-curse",
            trailer: "https://www.youtube.com/embed/KNunwt1rrBk",
        },
        imagesPath: {
            cover: "/img/games/sf_thread_curse/cover_v2.png",
            logo: "/img/games/sf_thread_curse/logo_v2.png",
            background: "/img/games/sf_thread_curse/func_graph.png",
            groupPortrait: "/img/games/sf_thread_curse/portd.png",
            screenshots: {
                en: [
                    "/img/games/sf_thread_curse/screenshots/en/1.png",
                    "/img/games/sf_thread_curse/screenshots/en/2.png",
                    "/img/games/sf_thread_curse/screenshots/en/3.png",
                    "/img/games/sf_thread_curse/screenshots/en/4.png",
                    "/img/games/sf_thread_curse/screenshots/en/5.png",
                    "/img/games/sf_thread_curse/screenshots/gameplay.mp4",
                ],
                es: [
                    "/img/games/sf_thread_curse/screenshots/es/1.png",
                    "/img/games/sf_thread_curse/screenshots/es/2.png",
                    "/img/games/sf_thread_curse/screenshots/es/3.png",
                    "/img/games/sf_thread_curse/screenshots/es/4.png",
                    "/img/games/sf_thread_curse/screenshots/es/5.png",
                    "/img/games/sf_thread_curse/screenshots/gameplay.mp4",
                ],
            },
        },
        text: {
            en: {
                description:
                    "An arcade game with pixel-art style graphics, where you control two characters and a thread that connects them. Be careful with the dangers and defeat the enemies that appear in each wave.",
                status: "Released",
                release: "January 7, 2023",
                platforms: "Android, Windows and Linux",
                lang: "English and Spanish",
            },
            es: {
                description:
                    "Sleeping Flowers: Thread Curse es un juego arcade con gráficos estilo pixel-art, en donde controlas a dos personajes y el hilo que les une. Ten cuidado con los peligros y derrota a los enemigos que se presentan en cada oleada.",
                status: "Publicado",
                release: "7 de enero, 2023",
                platforms: "Android, Windows y Linux",
                lang: "Español e Inglés",
            },
        },
    },
    {
        id: "sf-dahlia-dreams",
        title: "Sleeping Flowers: Dahlia Dreams",
        genre: "Shoot 'em Up, Bullet hell",
        playerCount: "1",
        urls: { playstore: "", itch: "", trailer: "" },
        imagesPath: {
            cover: "/img/games/sf_dahlia_dreams/cover.png",
            logo: "/img/games/sf_dahlia_dreams/logo.png",
            background: "/img/games/sf_dahlia_dreams/func_graph.png",
            groupPortrait: "/img/games/sf_dahlia_dreams/portd.png",
            screenshots: [
                "/img/games/sf_dahlia_dreams/screenshots/1.png",
                "/img/games/sf_dahlia_dreams/screenshots/2.png",
                "/img/games/sf_dahlia_dreams/screenshots/3.png",
                "/img/games/sf_dahlia_dreams/screenshots/4.png",
                "/img/games/sf_dahlia_dreams/screenshots/5.png",
                "/img/games/sf_dahlia_dreams/screenshots/6.png",
            ],
        },
        text: {
            en: {
                description:
                    "Embark on Stella's dreams in this Shoot 'em Up adventure. Dodge, shoot, cast spells, acquire new abilities, and face off against challenging bosses at each level.",
                status: "Not available",
                release: "August 13, 2023",
                platforms: "Windows and Linux",
                lang: "English and Spanish",
            },
            es: {
                description:
                    "Embárcate en los sueños de Stella en esta nueva aventura Shoot 'em Up. Esquiva, dispara, lanza hechizos, adquiere nuevas habilidades y enfrenta a los desafiantes jefes de cada nivel.",
                status: "No disponible",
                release: "13 de agosto, 2023",
                platforms: "Windows y Linux",
                lang: "Español e Inglés",
            },
        },
    },
    {
        id: "ricochet-girls",
        title: "Ricochet Girls",
        genre: "Arcade, Roguelite",
        playerCount: "1",
        urls: {
            playstore:
                "https://play.google.com/store/apps/details?id=com.ducktracio.ricochetgirls",
            itch: "",
            trailer: "https://www.youtube.com/embed/oj_tuw4vrqE",
        },
        imagesPath: {
            cover: "/img/games/sf_naomi/cover.png",
            logo: "/img/games/sf_naomi/logo.png",
            background: "/img/games/sf_naomi/func_graph.png",
            groupPortrait: "/img/games/sf_naomi/Illustration.png",
            screenshots: [
                "/img/games/sf_naomi/screenshots/1.jpg",
                "/img/games/sf_naomi/screenshots/2.jpg",
                "/img/games/sf_naomi/screenshots/3.jpg",
                "/img/games/sf_naomi/screenshots/4.jpg",
            ],
        },
        text: {
            en: {
                description:
                    "Ricochet Girls, the mobile game that blends casual fun with arcade action and a Roguelite twist! Sharpen your reflexes as you dive into an exhilarating challenge of aim and destruction.",
                status: "Released",
                release: "November 10, 2023",
                platforms: "Android",
                lang: "English and Spanish",
            },
            es: {
                description:
                    "Ricochet Girls, el juego móvil que combina diversión casual con acción arcade y un toque de Roguelite. Prepara tus reflejos mientras te sumerges en un emocionante desafío de puntería y destrucción.",
                status: "Publicado",
                release: "10 de noviembre, 2023",
                platforms: "Android",
                lang: "Español e Inglés",
            },
        },
    },
];

export default games;
