import RootDocument from "@/components/RootDocument";

const RootLayout = ({ children }: { children: React.ReactNode }) => (
    <RootDocument language="es">{children}</RootDocument>
);

export default RootLayout;
