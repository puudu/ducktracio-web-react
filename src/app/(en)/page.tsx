import Navbar from "@/components/Navbar";
import Main from "@/components/Main";
import GameList from "@/components/GameList";
import BottomBar from "@/components/BottomBar";
import Footer from "@/components/Footer";
import getTranslations from "@/getTranslations";
import { buildMetadata } from "@/lib/seo";

const localization = getTranslations("en");

export const metadata = buildMetadata({
    language: "en",
    path: "/",
    title: "Ducktracio",
    description: localization.home_description,
});

const Home = () => {
    return (
        <>
            <Navbar language="en" currentUrl="/" />
            <main>
                {" "}
                <Main language="en" />
                <GameList language="en" />
                <BottomBar />
            </main>
            <Footer language="en" />
        </>
    );
};
export default Home;
