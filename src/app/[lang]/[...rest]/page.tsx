import { notFound } from "next/navigation";
import getTranslations from "@/getTranslations";
import { getLanguageOrDefault } from "@/lib/getLanguage";

export const generateMetadata = async () => ({
    title:
        getTranslations(await getLanguageOrDefault()).page_not_found +
        " | Ducktracio",
});

// Catches unknown URLs so that they show the not-found page in their language.
const UnknownPage = () => notFound();

export default UnknownPage;
