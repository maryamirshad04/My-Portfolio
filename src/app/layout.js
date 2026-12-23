import "./globals.css";
import { Press_Start_2P, Instrument_Serif, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";

const pixel = Press_Start_2P({ weight: "400", subsets: ["latin"], variable: "--font-pixel", display: "swap" });
const display = Instrument_Serif({ weight: "400", style: ["normal", "italic"], subsets: ["latin"], variable: "--font-display", display: "swap" });
const mono = IBM_Plex_Mono({ weight: ["400", "500"], subsets: ["latin"], variable: "--font-mono", display: "swap", preload: false });
const sans = IBM_Plex_Sans({ weight: ["400", "500", "600"], subsets: ["latin"], variable: "--font-sans", display: "swap" });

const SITE = "https://my-portfolio-lilac-six-70.vercel.app";

export const metadata = {
  metadataBase: new URL(SITE),
  title: "Maryam Irshad · Designer, Illustrator & Developer",
  description:
    "Walk into Maryam's Corner: an interactive retro grocery store holding Maryam Irshad's brand design, illustration, motion and web projects.",
  keywords: ["Maryam Irshad", "graphic designer", "illustrator", "brand design", "design system", "UI designer", "creative developer", "portfolio"],
  authors: [{ name: "Maryam Irshad" }],
  openGraph: {
    title: "Maryam Irshad · A Day in My World",
    description: "An interactive 3D portfolio: designer, illustrator and developer.",
    url: SITE,
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "Maryam Irshad · A Day in My World", description: "An interactive 3D portfolio: designer, illustrator and developer." },
};

export const viewport = { themeColor: "#0a0d0b" };

export default function RootLayout({ children }) {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Maryam Irshad",
    jobTitle: "Designer, Illustrator & Software Engineer",
    url: SITE,
    image: `${SITE}/opengraph-image.png`,
    sameAs: ["https://www.linkedin.com/in/maryam-irshad-a72333374/", "https://github.com/maryamirshad04"],
  };

  return (
    <html lang="en" className={`${pixel.variable} ${display.variable} ${mono.variable} ${sans.variable}`}>
      <head>
        {/* warm the connection + models while the boot screen plays */}
        <link rel="preload" href="/models/convex_mirror.glb" as="fetch" crossOrigin="anonymous" />
        <link rel="preload" href="/models/cork_board.glb" as="fetch" crossOrigin="anonymous" />
      </head>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
      </body>
    </html>
  );
}
