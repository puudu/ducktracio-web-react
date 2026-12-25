import { notFound } from "next/navigation";
import getTranslations from "@/getTranslations";

export const metadata = {
    title: getTranslations("en").page_not_found + " | Ducktracio",
};

// Catches unknown URLs so that they show the not-found page in this language.
const UnknownPage = () => notFound();

export default UnknownPage;
