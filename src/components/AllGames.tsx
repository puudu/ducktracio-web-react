import Image from "next/image";
import Link from "next/link";
import getTranslations from "@/getTranslations";
import { getGames } from "@/lib/games";
import { localizedPath, type Language } from "@/lib/language";

interface Props {
    language: Language;
}

const AllGames = ({ language }: Props) => {
    const localization = getTranslations(language);

    return (
        <div className="bg-black">
            <h2 className="mb-3 text-center text-xl text-white">
                {localization.all_games}
            </h2>
            <div className="grid grid-cols-1 place-items-center md:grid-cols-2 lg:grid-cols-3">
                {getGames(language).map((game) => (
                    <Link
                        key={game.id}
                        href={localizedPath(language, "/games/" + game.id)}
                    >
                        <Image
                            src={game.imagesPath.cover}
                            width={300}
                            height={300}
                            alt={game.title}
                            className="rounded-md p-1 hover:bg-gray-600"
                        />
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default AllGames;
