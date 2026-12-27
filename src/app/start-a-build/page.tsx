import type { Metadata } from "next";
import Link from "next/link";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { Nav } from "@/components/marketing/Nav";
import { Footer } from "@/components/marketing/Footer";
import { GeneratorSection } from "@/components/marketing/GeneratorSection";
import { ContactSection } from "@/components/marketing/ContactSection";
import { LiveDot } from "@/components/marketing/LiveDot";
import { FaqList } from "@/components/marketing/FaqList";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqJsonLd } from "@/lib/structured-data";
import { START_A_BUILD_FAQS, START_A_BUILD_STEPS } from "@/lib/data/page-content";
import { SERVICES, SLA } from "@/lib/data/site-content";
import { SplitHeadline } from "@/components/studio/MotionPrimitives";
import { BuildYourOneGenerator } from "@/components/studio/BuildYourOneGenerator";
import { AtmosphericDissolveBridge, KineticLouvreBridge } from "@/components/transitions/SiloBridges";

export const metadata: Metadata = pageMetadata({
  title: "Start a Build: Build Your ONE Agent & Live Configurator | SabelaLogic",
  description:
    "Pick your business type to find your highest-return starting AI agent, configure your website or automation system in ZAR, and lock your build slot.",
  path: "/start-a-build",
});

export default function StartABuildPage() {
  return (
    <div className="max-w-full overflow-x-clip bg-ink text-bone">
      <JsonLd data={faqJsonLd(START_A_BUILD_FAQS)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Start a Build", path: "/start-a-build" },
        ])}
      />
      <Nav />
      <main id="main-content">
        {/* ROOM 01: DARK — HERO & BUILD YOUR ONE GENERATOR (Newsreader + SplitHeadline) */}
        <section className="sl-texture-obsidian border-b border-hairline px-[clamp(16px,4vw,48px)] pb-[clamp(28px,4vw,44px)] pt-[clamp(48px,6vw,78px)]">
          <div className="mx-auto max-w-[1180px]">
            <div className="mb-3.5 flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-signal">
              <LiveDot />
              BUILD LAB · BUILD YOUR ONE &amp; LIVE CONFIGURATOR
            </div>
            <SplitHeadline
              as="h1"
              immediate
              text="Configure your system. Lock your slot in minutes."
              highlightWord="minutes."
              highlightClass="text-amber italic"
              className="mb-4 max-w-[22ch] font-display text-[clamp(34px,5vw,60px)] font-normal leading-[1.04] tracking-[-0.025em] text-bone"
            />
            <p className="max-w-[60ch] font-sans text-[15.5px] leading-[1.75] text-bone-dim">
              Start with ONE high-return automation for your industry below, or toggle modules in the live configurator to see your ZAR estimate, delivery timeline, and Paystack deposit option.
            </p>
          </div>
        </section>

        {/* BUILD YOUR ONE GENERATOR (PDF Section 04) */}
        <BuildYourOneGenerator />

        {/* EXISTING LIVE SYSTEM CONFIGURATOR + PAYSTACK */}
        <GeneratorSection eyebrow="STEP 2 / LIVE SYSTEM CONFIGURATOR & ZAR ESTIMATE" compactHeader />

        {/* TRANSITION 1: ATMOSPHERIC DISSOLVE (DARK -> WARM CHALK) */}
        <AtmosphericDissolveBridge direction="dark-to-light" />

        {/* ROOM 02: WARM LIGHT — PROCESS & TRANSPARENT ZAR SCOPES (Bricolage Grotesque) */}
        <section className="sl-texture-chalk py-20 sm:py-28">
          <div className="mx-auto flex max-w-[1100px] flex-col gap-16 px-[clamp(16px,4vw,48px)]">
            <div>
              <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-chalk-signal">
                WHAT HAPPENS NEXT
              </span>
              <h2 className="mt-3 font-bricolage text-[clamp(28px,3.6vw,44px)] font-bold leading-tight text-chalk-ink">
                From blueprint to live launch.
              </h2>
              <div className="mt-8 grid gap-5 md:grid-cols-3">
                {START_A_BUILD_STEPS.map((st, idx) => (
                  <div
                    key={idx}
                    className="rounded-[4px] border border-chalk-hairline bg-chalk-surface p-6"
                  >
                    <span className="font-mono text-[11px] font-semibold text-chalk-signal">
                      0{idx + 1}
                    </span>
                    <p className="mt-3 font-sans text-[14.5px] leading-[1.68] text-chalk-ink">
                      {st}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="mb-6 font-bricolage text-[clamp(26px,3.2vw,36px)] font-bold tracking-[-0.01em] text-chalk-ink">
                Typical scopes, turnaround and starting prices
              </h2>
              <div className="overflow-x-auto rounded-[4px] border border-chalk-hairline bg-chalk-surface">
                <table className="w-full border-collapse text-left text-[14px]">
                  <thead>
                    <tr className="border-b border-chalk-hairline font-mono text-[11px] tracking-[0.14em] text-chalk-muted">
                      <th className="px-6 py-4 font-medium">BUILD</th>
                      <th className="px-6 py-4 font-medium">TURNAROUND</th>
                      <th className="px-6 py-4 font-medium">PRICE</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SERVICES.map((s) => (
                      <tr key={s.name} className="border-b border-chalk-hairline/60 last:border-b-0">
                        <td className="px-6 py-4 font-medium text-chalk-ink">{s.name}</td>
                        <td className="px-6 py-4 font-mono text-[12px] text-chalk-muted">{s.time}</td>
                        <td className="px-6 py-4 font-semibold text-chalk-ink">{s.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 font-sans text-[13.5px] text-chalk-muted">
                Turnaround targets: {SLA.map((s) => s.time + " " + s.what.toLowerCase()).join(" · ")}.{" "}
                <Link href="/systems" className="font-semibold text-chalk-signal underline-offset-4 hover:underline">
                  Explore all 20 AI agents &amp; ZAR models →
                </Link>
              </p>
            </div>
          </div>
        </section>

        {/* TRANSITION 2: KINETIC LOUVRE BLADES (WARM CHALK -> DEEP OBSIDIAN) */}
        <KineticLouvreBridge direction="light-to-dark" />

        {/* ROOM 03: DEEP DARK — CUSTOM BRIEF & COMMON QUESTIONS (Space Grotesk) */}
        <ContactSection eyebrow="STEP 3 / OR SEND A CUSTOM BRIEF" />

        <section className="sl-texture-obsidian border-b border-hairline px-[clamp(16px,4vw,48px)] py-20">
          <div className="mx-auto max-w-[1000px]">
            <h2 className="mb-6 font-space text-[clamp(24px,3vw,34px)] font-bold tracking-[-0.01em] text-bone">
              Common questions
            </h2>
            <FaqList faqs={START_A_BUILD_FAQS} />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
