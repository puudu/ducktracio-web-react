import Navbar from "@/components/Navbar";
import Main from "@/components/Main";
import GameList from "@/components/GameList";
import BottomBar from "@/components/BottomBar";
import Footer from "@/components/Footer";
import getTranslations from "@/getTranslations";
import { getLanguage } from "@/lib/getLanguage";
import { buildMetadata } from "@/lib/seo";

export const generateMetadata = async () => {
    const language = await getLanguage();
    const localization = getTranslations(language);

    return buildMetadata({
        language,
        path: "/",
        title: "Ducktracio",
        description: localization.home_description,
    });
};

const Home = async () => {
    const language = await getLanguage();

    return (
        <>
            <Navbar language={language} path="/" />
            <main>
                <Main language={language} />
                <GameList language={language} />
                <BottomBar />
            </main>
            <Footer language={language} />
        </>
    );
};
export default Home;
