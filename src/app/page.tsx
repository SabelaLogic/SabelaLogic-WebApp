import type { Metadata } from "next";
import { Nav } from "@/components/marketing/Nav";
import { Footer } from "@/components/marketing/Footer";
import { HomeGallery } from "@/components/studio/HomeGallery";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: "SabelaLogic | Web, App & Software Development in Bloemfontein",
  description:
    "Custom websites, web apps, and 20-agent WhatsApp business automation built in Bloemfontein for South African businesses. Clear ZAR pricing and fast turnaround.",
});

export default function HomePage() {
  return (
    <div className="min-h-screen bg-ink text-bone">
      <Nav />
      <main id="main-content">
        <HomeGallery />
      </main>
      <Footer />
    </div>
  );
}
