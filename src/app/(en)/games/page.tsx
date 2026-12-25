import BottomBar from "@/components/BottomBar";
import Footer from "@/components/Footer";
import GameList from "@/components/GameList";
import Navbar from "@/components/Navbar";
import getTranslations from "@/getTranslations";
import { buildMetadata } from "@/lib/seo";

const localization = getTranslations("en");

export const metadata = buildMetadata({
    language: "en",
    path: "/games",
    title: localization.games + " | Ducktracio",
    description: localization.games_description,
});

const AllGamesPage = () => {
    return (
        <>
            <Navbar language="en" currentUrl="/games/" />
            <main>
                {" "}
                <GameList language="en" isPageTitle />
                <BottomBar />
            </main>
            <Footer language="en" />
        </>
    );
};

export default AllGamesPage;
