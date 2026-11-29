import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/dm-sans";
import "./globals.css";
import SiteChrome from "./components/SiteChrome";

export const metadata = {
  title: "Abdul Hadi B.P. | Senior Software Engineer",
  description:
    "Abdul Hadi B.P. builds web and mobile products. Senior Software Engineer at Riskcovry and independent builder of Ozbry.",
  openGraph: {
    type: "website",
    title: "Abdul Hadi B.P. | Senior Software Engineer",
    description: "Selected work across SaaS, insurance engineering, and mobile.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body><SiteChrome>{children}</SiteChrome></body>
    </html>
  );
}
