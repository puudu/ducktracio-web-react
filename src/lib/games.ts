import games, { type GameData } from "@/data/games";
import type { Language } from "./language";

const localizeGame = (
    { text, imagesPath, ...game }: GameData,
    language: Language
) => {
    const { screenshots } = imagesPath;

    return {
        ...game,
        ...text[language],
        imagesPath: {
            ...imagesPath,
            screenshots: Array.isArray(screenshots)
                ? screenshots
                : screenshots[language],
        },
    };
};

/** A game with its texts in one language. */
export type Game = ReturnType<typeof localizeGame>;

export const getGames = (language: Language): Game[] =>
    games.map((game) => localizeGame(game, language));

export const getGame = (language: Language, id: string) =>
    getGames(language).find((game) => game.id === id);
