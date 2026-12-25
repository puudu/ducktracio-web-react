import gamesEn from "../../public/locales/gamesInfo_en.json";
import gamesEs from "../../public/locales/gamesInfo_es.json";
import type { Language } from "./language";

export interface Game {
    id: string;
    title: string;
    description: string;
    status: string;
    release: string;
    platforms: string;
    genre: string;
    playerCount: string;
    lang: string;
    urls: {
        page: string;
        playstore: string;
        itch: string;
        trailer: string;
    };
    imagesPath: {
        cover: string;
        logo: string;
        background: string;
        groupPortrait: string;
        /** Images, or .mp4 videos. */
        screenshots: string[];
    };
}

const games: Record<Language, Game[]> = {
    en: gamesEn.games,
    es: gamesEs.games,
};

export const getGames = (language: Language) => games[language];

export const getGame = (language: Language, id: string) =>
    games[language].find((game) => game.id === id);
