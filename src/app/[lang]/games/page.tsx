import BottomBar from "@/components/BottomBar";
import Footer from "@/components/Footer";
import GameList from "@/components/GameList";
import Navbar from "@/components/Navbar";
import getTranslations from "@/getTranslations";
import { getLanguage } from "@/lib/getLanguage";
import { buildMetadata } from "@/lib/seo";

export const generateMetadata = async () => {
    const language = await getLanguage();
    const localization = getTranslations(language);

    return buildMetadata({
        language,
        path: "/games",
        title: localization.games + " | Ducktracio",
        description: localization.games_description,
    });
};

const AllGamesPage = async () => {
    const language = await getLanguage();

    return (
        <>
            <Navbar language={language} path="/games" />
            <main>
                <GameList language={language} isPageTitle />
                <BottomBar />
            </main>
            <Footer language={language} />
        </>
    );
};

export default AllGamesPage;
