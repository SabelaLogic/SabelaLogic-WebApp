import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/marketing/Nav";
import { Footer } from "@/components/marketing/Footer";
import { WORKSHOP_TOOLS } from "@/lib/data/workshop-tools";
import { AccentText } from "@/components/marketing/AccentText";
import { LiveDot } from "@/components/marketing/LiveDot";
import { breadcrumbJsonLd, collectionJsonLd, pageMetadata, toolPath } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "Free Online Tools — Private, No Upload | SabelaLogic",
  description:
    "Free browser tools: merge and split PDF, PDF to JPG, HEIC to JPG, image resizer, QR codes, password generator and more. No signup, nothing uploaded.",
  path: "/workshop",
  ogImage: "/og/workshop",
});

const TOOL_GROUPS = [
  { title: "PDF TOOLS", tags: ["PDF"] },
  { title: "IMAGE TOOLS", tags: ["IMAGE"] },
  { title: "TEXT TOOLS", tags: ["TEXT"] },
  { title: "DEVELOPER TOOLS", tags: ["CODE"] },
  { title: "EVERYDAY & WEB", tags: ["UTILITY", "SECURITY", "SCAN"] },
];

export default function WorkshopIndex() {
  return (
    <div className="max-w-full overflow-x-hidden bg-ink font-mono text-bone">
      <JsonLd
        data={collectionJsonLd({
          name: "Free Online Tools – Private, No Upload",
          description:
            "Free browser-based PDF, image, text and developer tools. No signup, and files never leave your device.",
          path: "/workshop",
          items: WORKSHOP_TOOLS.map((tool) => ({ name: tool.name, path: toolPath(tool) })),
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Workshop Tools", path: "/workshop" },
        ])}
      />
      <Nav />
      <main id="main-content">
        <section className="border-b border-hairline px-[clamp(16px,4vw,48px)] py-[clamp(56px,7vw,96px)]">
          <div className="mx-auto max-w-[1180px]">
            <div className="mb-3.5 flex items-center gap-2 text-[11px] tracking-[0.22em] text-signal">
              <LiveDot />
              WORKSHOP
            </div>
            <h1 className="mb-5 max-w-[22ch] font-display text-[clamp(30px,4.8vw,56px)] font-extrabold leading-[1.04] tracking-[-0.025em]">
              <AccentText text="Free tools. No signup. Nothing uploaded." />
            </h1>
            <p className="mb-14 max-w-[62ch] text-[14px] leading-[1.75] text-bone-dim" style={{ textWrap: "pretty" }}>
              Small utilities built the same way everything else here is built — fast, honest about what they do,
              and yours to use without an account. Most run entirely in your browser; nothing you paste or drop
              in leaves your device.
            </p>

            <div className="flex flex-col gap-12">
              {TOOL_GROUPS.map((group) => {
                const tools = WORKSHOP_TOOLS.filter((t) => group.tags.includes(t.tag));
                if (!tools.length) return null;
                return (
                  <div key={group.title}>
                    <h2 className="mb-4 text-[11px] font-normal tracking-[0.22em] text-grey">
                      {group.title} <span className="text-grey-darker">· {tools.length}</span>
                    </h2>
                    <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-px border border-hairline bg-hairline">
                      {tools.map((tool) => (
                        <Link
                          key={tool.slug}
                          href={`/workshop/${tool.slug}`}
                          className="sl-card-hover flex flex-col gap-4 border border-transparent bg-ink px-[clamp(18px,2.4vw,28px)] py-[clamp(20px,2.8vw,30px)]"
                        >
                          <div className="flex items-center justify-between gap-3 text-[10px] tracking-[0.16em] text-grey-darker">
                            <span className="text-signal">{tool.tag}</span>
                          </div>
                          <h3 className="m-0 font-display text-[19px] font-semibold leading-[1.24] tracking-[-0.01em]">
                            <AccentText text={tool.name} />
                          </h3>
                          <p className="m-0 flex-1 text-[12.5px] leading-[1.7] text-bone-dim" style={{ textWrap: "pretty" }}>
                            {tool.description}
                          </p>
                          <div className="flex items-center justify-between text-[11px] text-grey">
                            <span>{tool.tagline}</span>
                            <span className="text-signal">OPEN →</span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-14 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-hairline pt-6 text-[12px] text-grey">
              <span>Built by SabelaLogic in Bloemfontein:</span>
              <Link href="/work" className="text-signal underline-offset-4 hover:underline">Live client builds →</Link>
              <Link href="/systems" className="text-signal underline-offset-4 hover:underline">20 AI agents &amp; automation →</Link>
              <Link href="/services" className="text-signal underline-offset-4 hover:underline">Fixed-price services →</Link>
              <Link href="/start-a-build" className="text-signal underline-offset-4 hover:underline">Start a build →</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
