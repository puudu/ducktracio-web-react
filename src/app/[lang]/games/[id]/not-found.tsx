import NotFoundMessage from "@/components/NotFoundMessage";
import { getLanguageOrDefault } from "@/lib/getLanguage";

const GameNotFound = async () => (
    <NotFoundMessage language={await getLanguageOrDefault()} isGame />
);

export default GameNotFound;
