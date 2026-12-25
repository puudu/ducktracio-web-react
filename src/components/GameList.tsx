import Image from "next/image";
import Game from "./Game";
import getTranslations from "@/getTranslations";
import { getGames } from "@/lib/games";
import type { Language } from "@/lib/language";

interface Props {
    language: Language;
    /** Whether the list heading is the main title of the page. */
    isPageTitle?: boolean;
}

const GameList = ({ language, isPageTitle = false }: Props) => {
    const localization = getTranslations(language);
    const Heading = isPageTitle ? "h1" : "h2";

    return (
        <div className="bg-white">
            <div className="grid grid-cols-12">
                <div className="col-span-12 px-10 py-2 xl:col-span-9">
                    <Heading className="text-center text-xl font-bold">
                        {localization.games}
                    </Heading>
                    {getGames(language).map((game, index) => (
                        <Game
                            key={game.id}
                            title={game.title}
                            description={game.description}
                            imagePath={game.imagesPath.cover}
                            imageAlt={game.title}
                            id={game.id}
                            playstoreUrl={game.urls.playstore}
                            itchUrl={game.urls.itch}
                            language={language}
                            index={index}
                            titleAs={isPageTitle ? "h2" : "h3"}
                        />
                    ))}
                </div>
                <div className="invisible col-span-3 mx-24 xl:visible">
                    <Image
                        src="/img/logos/cable.png"
                        width={500}
                        height={500}
                        alt=""
                    />
                </div>
            </div>
        </div>
    );
};

export default GameList;
