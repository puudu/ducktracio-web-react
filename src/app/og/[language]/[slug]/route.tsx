import getTranslations from "@/getTranslations";
import { getGame, getGames } from "@/lib/games";
import { languages, type Language } from "@/lib/language";
import { createOgImage } from "@/lib/ogImage";

// Social images are generated at build time; any other URL is a 404.
export const dynamic = "force-static";
export const dynamicParams = false;

export const generateStaticParams = () =>
    languages.flatMap((language) =>
        ["home", ...getGames(language).map((game) => game.id)].map((slug) => ({
            language,
            slug,
        }))
    );

export const GET = async (
    _request: Request,
    { params }: { params: Promise<{ language: string; slug: string }> }
) => {
    const { language: languageParam, slug } = await params;
    // Safe: dynamicParams only allows the languages generated above.
    const language = languageParam as Language;
    const game = getGame(language, slug);

    if (game) {
        return createOgImage({
            title: game.title,
            subtitle: game.genre,
            imagePath: game.imagesPath.cover,
            imageWidth: 567,
            imageHeight: 450,
        });
    }

    return createOgImage({
        title: "Ducktracio",
        subtitle: getTranslations(language).programing_digitalart_gamedev,
        imagePath: "/img/logos/naomi2.png",
        imageWidth: 540,
        imageHeight: 540,
    });
};
