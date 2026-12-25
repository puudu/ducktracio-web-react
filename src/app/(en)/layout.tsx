import RootDocument from "@/components/RootDocument";

const RootLayout = ({ children }: { children: React.ReactNode }) => (
    <RootDocument language="en">{children}</RootDocument>
);

export default RootLayout;
