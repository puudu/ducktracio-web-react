import BottomBar from "@/components/BottomBar";
import Footer from "@/components/Footer";
import GameList from "@/components/GameList";
import Navbar from "@/components/Navbar";
import getTranslations from "@/getTranslations";
import { buildMetadata } from "@/lib/seo";

const localization = getTranslations("es");

export const metadata = buildMetadata({
    language: "es",
    path: "/games",
    title: localization.games + " | Ducktracio",
    description: localization.games_description,
});

const AllGamesPage = () => {
    return (
        <>
            <Navbar language="es" currentUrl="/es/games/" />
            <main>
                {" "}
                <GameList language="es" isPageTitle />
                <BottomBar />
            </main>
            <Footer language="es" />
        </>
    );
};

export default AllGamesPage;
