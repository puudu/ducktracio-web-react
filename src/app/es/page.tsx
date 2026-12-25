import Navbar from "@/components/Navbar";
import Main from "@/components/Main";
import GameList from "@/components/GameList";
import BottomBar from "@/components/BottomBar";
import Footer from "@/components/Footer";
import getTranslations from "@/getTranslations";
import { buildMetadata } from "@/lib/seo";

const localization = getTranslations("es");

export const metadata = buildMetadata({
    language: "es",
    path: "/",
    title: "Ducktracio",
    description: localization.home_description,
});

const Home = () => {
    return (
        <>
            <Navbar language="es" currentUrl={"/es/"} />
            <main>
                {" "}
                <Main language="es" />
                <GameList language="es" />
                <BottomBar />
            </main>
            <Footer language="es" />
        </>
    );
};
export default Home;
