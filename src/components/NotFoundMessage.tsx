import Image from "next/image";
import Link from "next/link";
import getTranslations from "@/getTranslations";
import { localizedPath, type Language } from "@/lib/language";

interface Props {
    language: Language;
    isGame?: boolean;
}

const NotFoundMessage = ({ language, isGame = false }: Props) => {
    const localization = getTranslations(language);

    return (
        <main className="flex h-screen items-center justify-center bg-black text-center text-white">
            <div>
                <h1 className="text-2xl">ERROR 404</h1>
                <h2 className="mb-3">
                    {isGame
                        ? localization.game_not_found
                        : localization.page_not_found}
                </h2>
                <div className="mb-4 flex justify-center">
                    <Image
                        src="/img/logos/gameover_naomi.png"
                        width={300}
                        height={300}
                        alt=""
                        loading="eager"
                    />
                </div>
                <Link
                    href={localizedPath(language, "/")}
                    className="rounded-md border border-gray-200 bg-black p-2 text-white hover:bg-white hover:text-black"
                >
                    {localization.return_to_home}
                </Link>
            </div>
        </main>
    );
};

export default NotFoundMessage;
