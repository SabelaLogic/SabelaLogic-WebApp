import type { Metadata } from "next";
import { Nav } from "@/components/marketing/Nav";
import { Footer } from "@/components/marketing/Footer";
import { WorkShowroom } from "@/components/studio/WorkShowroom";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMetadata({
  path: "/work",
  title: "Client Work & Live Digital Systems | SabelaLogic",
  description: "Explore live websites, booking systems, lending platforms, and custom digital builds created in Bloemfontein for South African businesses.",
});

export default function WorkPage() {
  return (
    <div className="min-h-screen bg-ink text-bone">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Work", path: "/work" },
        ])}
      />
      <Nav />
      <main id="main-content">
        <WorkShowroom />
      </main>
      <Footer />
    </div>
  );
}
