import type { Metadata } from "next";
import {
  Newsreader,
  IBM_Plex_Mono,
  IBM_Plex_Sans,
  Syne,
  Cormorant_Garamond,
  Bricolage_Grotesque,
  Space_Grotesk,
} from "next/font/google";
import { BackToTop } from "@/components/marketing/BackToTop";
import { CookieBanner } from "@/components/marketing/CookieBanner";
import { AmbientAudio } from "@/components/marketing/AmbientAudio";
import { SiteForemanHelper } from "@/components/marketing/SiteForemanHelper";
import { StudioExperience } from "@/components/studio/StudioExperience";
import { SITE_NAME, SITE_URL, DEFAULT_OG_IMAGE, organizationJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
  preload: false,
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  display: "swap",
  preload: false,
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
  preload: false,
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
  preload: false,
});

const DEFAULT_TITLE = "SabelaLogic | Web, App & Software Development in Bloemfontein";
const DEFAULT_DESCRIPTION =
  "Custom websites, web apps and business automation built in Bloemfontein for South African businesses. Fast turnaround, clear ZAR pricing and WhatsApp support.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  verification: {
    google: "n5q2_Ov2M8PoWpWev6y9jSFi98W468AChZZdX5MHK-o",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_ZA",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/brand/monogram.png", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-ZA"
      className={[
        newsreader.variable,
        plexMono.variable,
        plexSans.variable,
        syne.variable,
        cormorant.variable,
        bricolage.variable,
        spaceGrotesk.variable,
        "h-full",
      ].join(" ")}
    >
      <body className="min-h-full overflow-x-clip bg-ink text-bone">
        <JsonLd data={organizationJsonLd()} />
        <div className="master-backdrop" aria-hidden="true" />
        <a
          href="#main-content"
          className="fixed left-3 top-3 z-[100] -translate-y-16 rounded-[2px] border border-signal bg-ink px-4 py-2.5 text-[12px] font-bold tracking-[0.06em] text-signal transition-transform duration-150 ease-out focus:translate-y-0"
        >
          Skip to content
        </a>
        <StudioExperience>{children}</StudioExperience>
        <AmbientAudio />
        <SiteForemanHelper />
        <BackToTop />
        <CookieBanner />
      </body>
    </html>
  );
}
