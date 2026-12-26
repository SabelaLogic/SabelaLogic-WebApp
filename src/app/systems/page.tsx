import type { Metadata } from "next";
import { Nav } from "@/components/marketing/Nav";
import { Footer } from "@/components/marketing/Footer";
import { SystemsStudio } from "@/components/studio/SystemsStudio";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMetadata({
  path: "/systems",
  title: "Digital Systems, Automation & ZAR Pricing | SabelaLogic",
  description: "Explore SabelaLogic’s five business system engines, transparent ZAR pricing tiers, turnaround times, and South African web and app specialties.",
});

export default function SystemsPage() {
  return (
    <div className="min-h-screen bg-ink text-bone">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Systems", path: "/systems" },
        ])}
      />
      <Nav />
      <main id="main-content">
        <SystemsStudio />
      </main>
      <Footer />
    </div>
  );
}
