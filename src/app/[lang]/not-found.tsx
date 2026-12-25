import NotFoundMessage from "@/components/NotFoundMessage";
import { getLanguageOrDefault } from "@/lib/getLanguage";

const NotFound = async () => (
    <NotFoundMessage language={await getLanguageOrDefault()} />
);

export default NotFound;
