import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import TopGamePresentation from "@/components/TopGamePresentation";
import ImageGallery from "@/components/ImageGallery";
import BottomBar from "@/components/BottomBar";
import Footer from "@/components/Footer";
import AllGames from "@/components/AllGames";
import getTranslations from "@/getTranslations";
import { getGame, getGames } from "@/lib/games";
import { getLanguage } from "@/lib/getLanguage";
import { buildMetadata } from "@/lib/seo";

interface Props {
    params: Promise<{ id: string }>;
}

export const generateMetadata = async ({ params }: Props) => {
    const { id } = await params;
    const language = await getLanguage();
    const localization = getTranslations(language);
    const game = getGame(language, id);

    if (!game) {
        return { title: localization.game_not_found + " | Ducktracio" };
    }

    return buildMetadata({
        language,
        path: `/games/${game.id}`,
        title: game.title + " | Ducktracio",
        description: game.description,
        image: game.id,
    });
};

export const generateStaticParams = async () =>
    getGames(await getLanguage()).map((game) => ({ id: game.id }));

const GameInfo = async ({ params }: Props) => {
    const { id } = await params;
    const language = await getLanguage();
    const localization = getTranslations(language);
    const game = getGame(language, id);

    if (!game) notFound();

    return (
        <>
            <Navbar language={language} path={`/games/${game.id}`} />
            <main>
                <TopGamePresentation
                    logoPath={game.imagesPath.logo}
                    wideLogo={game.wideLogo}
                    backgroundPath={game.imagesPath.background}
                    title={game.title}
                />
                <div className="bg-white px-5 pt-2 text-black xl:px-52">
                    <p>{game.description}</p>
                    <div className="my-4 flex items-center justify-around">
                        {game.urls.playstore && (
                            <Link href={game.urls.playstore}>
                                <Image
                                    src="/img/games/playstore.png"
                                    width={200}
                                    height={0}
                                    alt={`${game.title}: ${localization.available_google_play}`}
                                    style={{ height: "auto" }}
                                />
                            </Link>
                        )}
                        {game.urls.itch && (
                            <Link href={game.urls.itch}>
                                <Image
                                    src="/img/games/itchio.png"
                                    width={200}
                                    height={0}
                                    alt={`${game.title}: ${localization.available_itch}`}
                                    style={{ height: "auto" }}
                                />
                            </Link>
                        )}
                    </div>
                    <h2 className="text-xl">{localization.information}</h2>
                    <ul className="ml-5">
                        <li>
                            <b>{localization.status}: </b>
                            {game.status}
                        </li>
                        <li>
                            <b>{localization.release}: </b>
                            {game.release}
                        </li>
                        <li>
                            <b>{localization.platforms}: </b>
                            {game.platforms}
                        </li>
                        <li>
                            <b>{localization.genre}: </b>
                            {game.genre}
                        </li>
                        <li>
                            <b>{localization.player_count}: </b>
                            {game.playerCount}
                        </li>
                        <li>
                            <b>{localization.languages}: </b>
                            {game.lang}
                        </li>
                    </ul>
                    <div className="flex justify-center">
                        <Image
                            src={game.imagesPath.groupPortrait}
                            width={500}
                            height={500}
                            alt={`${game.title}: ${localization.characters}`}
                        />
                    </div>

                    {game.urls.trailer && (
                        <>
                            <h2 className="text-xl">{localization.trailer}</h2>
                            <div className="mb-3 flex justify-center">
                                <iframe
                                    className="aspect-video w-full max-w-[560px]"
                                    src={game.urls.trailer}
                                    title={`${game.title}: ${localization.trailer}`}
                                    loading="lazy"
                                    allow="fullscreen; picture-in-picture"
                                ></iframe>
                            </div>
                        </>
                    )}

                    <h2 className="text-xl">{localization.screenshots}</h2>
                    <div className="grid grid-cols-1 place-items-center gap-3 sm:grid-cols-3">
                        {game.imagesPath.screenshots.map((path, index) => (
                            <ImageGallery
                                key={index}
                                path={path}
                                size={400}
                                alt={`${game.title}: ${localization.screenshot} ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
                <BottomBar />
                <AllGames language={language} />
            </main>
            <Footer language={language} />
        </>
    );
};

export default GameInfo;
