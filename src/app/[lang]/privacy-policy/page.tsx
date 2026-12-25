import BottomBar from "@/components/BottomBar";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import getTranslations from "@/getTranslations";
import { getLanguage } from "@/lib/getLanguage";
import { buildMetadata } from "@/lib/seo";

export const generateMetadata = async () => {
    const language = await getLanguage();
    const localization = getTranslations(language);

    return buildMetadata({
        language,
        path: "/privacy-policy",
        title: localization.privacy_policy + " | Ducktracio",
        description: localization.pp_1,
    });
};

const PrivacyPolicy = async () => {
    const language = await getLanguage();
    const localization = getTranslations(language);

    return (
        <>
            <Navbar language={language} path="/privacy-policy" />
            <main>
                <h1 className="bg-black p-8 text-center text-3xl text-white">
                    {localization.privacy_policy}
                </h1>
                <div className="privacy-policy bg-white px-2 py-4 text-justify text-sm text-black lg:px-36">
                    <p className="mb-4 text-sm">{localization.pp_1}</p>
                    <p className="mb-4 text-sm">{localization.pp_2}</p>
                    <p className="mb-4 text-sm">{localization.pp_3}</p>
                    <h2 className="text-base font-bold">{localization.pp_4}</h2>
                    <p className="mb-4 text-sm">{localization.pp_5}</p>
                    <ul className="mb-4">
                        <li className="mb-1 ml-5">
                            <Link
                                href="https://policies.google.com/privacy"
                                className="text-pink-400 underline underline-offset-2 hover:font-bold"
                            >
                                {localization.pp_6}
                            </Link>
                        </li>
                        <li className="mb-1 ml-5">
                            <Link
                                href="https://unity.com/legal/privacy-policy"
                                className="text-pink-400 underline underline-offset-2 hover:font-bold"
                            >
                                {localization.pp_7}
                            </Link>
                        </li>
                    </ul>

                    <h2 className="text-base font-bold">{localization.pp_8}</h2>
                    <p className="mb-4 text-sm">{localization.pp_9}</p>
                    <h2 className="text-base font-bold">
                        {localization.pp_10}
                    </h2>
                    <p className="mb-4 text-sm">{localization.pp_11}</p>
                    <h2 className="text-base font-bold">
                        {localization.pp_12}
                    </h2>
                    <p className="mb-4 text-sm">{localization.pp_13}</p>
                    <h2 className="text-base font-bold">
                        {localization.pp_14}
                    </h2>
                    <p className="mb-4 text-sm">{localization.pp_15}</p>
                    <h2 className="text-base font-bold">
                        {localization.pp_16}
                    </h2>
                    <p className="mb-4 text-sm">{localization.pp_17}</p>
                    <h2 className="text-base font-bold">
                        {localization.pp_18}
                    </h2>
                    <p className="mb-4 text-sm">
                        {localization.pp_19}
                        <Link
                            href="mailto:ducktracio@gmail.com"
                            className="text-pink-400 underline underline-offset-2 hover:font-bold"
                        >
                            ducktracio@gmail.com
                        </Link>
                        .
                    </p>
                </div>
                <BottomBar />
            </main>
            <Footer language={language} />
        </>
    );
};

export default PrivacyPolicy;
