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
import {
  SplitHeadline,
  UnderlineDrawHeading,
  KineticMaskHeading,
  OutlineToFillHeading,
  ParallaxLayer,
} from "@/components/studio/MotionPrimitives";
import { BuildYourOneGenerator } from "@/components/studio/BuildYourOneGenerator";
import { AtmosphericDissolveBridge, KineticLouvreBridge } from "@/components/transitions/SiloBridges";
import { ScrollDriftField } from "@/components/studio/ScrollDriftField";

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
        {/* SILO 01: DARK — HERO (Outfit + SplitHeadline + Crimson/Emerald + Particle Field) */}
        <section className="sl-texture-obsidian relative overflow-hidden border-b border-hairline px-[clamp(16px,4vw,48px)] pb-[clamp(28px,4vw,44px)] pt-[clamp(48px,6vw,78px)]">
          <ParallaxLayer
            speed={-18}
            className="pointer-events-none absolute -inset-y-12 inset-x-0 opacity-40"
          >
            <div className="sl-dot-grid h-full w-full" />
          </ParallaxLayer>
          <ParallaxLayer
            speed={24}
            className="pointer-events-none absolute right-6 top-6 select-none font-outfit text-[150px] font-bold leading-none text-emerald/[0.06] sm:text-[220px]"
          >
            <span aria-hidden="true">01</span>
          </ParallaxLayer>
          <div className="relative z-10 mx-auto max-w-[1180px]">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald/30 bg-ink/75 px-3.5 py-1 font-mono text-[10.5px] tracking-[0.2em] text-emerald">
              <LiveDot />
              BUILD LAB · BUILD YOUR ONE &amp; LIVE CONFIGURATOR
            </div>
            <SplitHeadline
              as="h1"
              immediate
              text="Configure your system. Lock your slot in minutes."
              highlightWord="minutes."
              highlightClass="text-emerald"
              className="mb-4 max-w-[22ch] font-outfit text-[clamp(36px,5.2vw,64px)] font-bold leading-[1.03] tracking-[-0.03em] text-bone"
            />
            <p className="max-w-[60ch] font-sans text-[16px] leading-[1.78] text-bone-dim">
              Start with ONE high-return automation for your industry below, or toggle modules in the live configurator to see your ZAR estimate, delivery timeline, and Paystack deposit option.
            </p>
          </div>
        </section>

        {/* BUILD YOUR ONE GENERATOR */}
        <BuildYourOneGenerator />

        {/* LIVE SYSTEM CONFIGURATOR + PAYSTACK */}
        <GeneratorSection eyebrow="STEP 2 / LIVE SYSTEM CONFIGURATOR & ZAR ESTIMATE" compactHeader />

        {/* TRANSITION 1: ATMOSPHERIC DISSOLVE (DARK -> WARM CHALK) */}
        <AtmosphericDissolveBridge direction="dark-to-light" />

        {/* SILO 02: WARM CHALK — PROCESS & ZAR SCOPES (Fraunces + UnderlineDrawHeading + KineticMaskHeading + Deep Teal) */}
        <section className="sl-texture-chalk relative overflow-hidden py-20 sm:py-28">
        <ScrollDriftField variant="mirror-diagonals" tone="light" />
          <ParallaxLayer
            speed={-16}
            className="pointer-events-none absolute -inset-y-12 inset-x-0 opacity-[0.06]"
          >
            <div className="h-full w-full bg-[radial-gradient(#0f766e_1px,transparent_1px)] [background-size:28px_28px]" />
          </ParallaxLayer>
          <ParallaxLayer
            speed={22}
            className="pointer-events-none absolute -right-4 top-8 select-none font-fraunces text-[170px] font-bold leading-none text-[#0f766e]/[0.06] sm:text-[240px]"
          >
            <span aria-hidden="true">02</span>
          </ParallaxLayer>

          <div className="relative z-10 mx-auto flex max-w-[1100px] flex-col gap-16 px-[clamp(16px,4vw,48px)]">
            <div>
              <div className="flex items-center gap-3 font-mono text-[11px] font-semibold tracking-[0.2em] text-[#0f766e]">
                <span>02</span>
                <span className="h-px w-10 bg-[#0f766e]/50" aria-hidden="true" />
                <span>WHAT HAPPENS NEXT</span>
              </div>
              <UnderlineDrawHeading
                as="h2"
                text="From blueprint to live launch."
                highlightWord="launch."
                highlightClass="text-[#0f766e]"
                underlineColor="#0f766e"
                className="mt-3 font-fraunces text-[clamp(32px,4.2vw,50px)] font-bold leading-[1.06] tracking-[-0.02em] text-chalk-ink"
              />
              <div className="mt-8 grid gap-5 md:grid-cols-3">
                {START_A_BUILD_STEPS.map((st, idx) => (
                  <div
                    key={idx}
                    className="rounded-[4px] border border-chalk-hairline bg-chalk-surface p-6 shadow-[0_10px_24px_rgba(17,16,14,0.05)]"
                  >
                    <span className="font-mono text-[11px] font-semibold text-[#0f766e]">
                      0{idx + 1}
                    </span>
                    <p className="mt-3 font-sans text-[15px] leading-[1.68] text-chalk-ink">
                      {st}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <KineticMaskHeading
                as="h2"
                text="Typical scopes, turnaround and starting prices."
                highlightWord="starting"
                highlightClass="text-chalk-signal"
                className="mb-6 font-bricolage text-[clamp(26px,3.4vw,38px)] font-bold tracking-[-0.02em] text-chalk-ink"
              />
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
              <p className="mt-4 border-l-2 border-[#0f766e]/40 pl-4 font-sans text-[14px] text-chalk-muted">
                Turnaround targets: {SLA.map((s) => s.time + " " + s.what.toLowerCase()).join(" · ")}.{" "}
                <Link href="/systems" className="font-semibold text-[#0f766e] underline-offset-4 hover:underline">
                  Explore all 20 AI agents &amp; ZAR models →
                </Link>
              </p>
            </div>
          </div>
        </section>

        {/* TRANSITION 2: KINETIC LOUVRE BLADES (WARM CHALK -> DEEP OBSIDIAN) */}
        <KineticLouvreBridge direction="light-to-dark" />

        {/* CUSTOM BRIEF */}
        <ContactSection eyebrow="STEP 3 / OR SEND A CUSTOM BRIEF" />

        {/* SILO 03: DEEP OBSIDIAN — COMMON QUESTIONS (Unbounded + OutlineToFillHeading + Soft Violet + Fluid Ink Wash) */}
        <section className="sl-texture-obsidian relative overflow-hidden border-b border-hairline px-[clamp(16px,4vw,48px)] py-20 sm:py-24">
          <ParallaxLayer
            speed={-18}
            className="pointer-events-none absolute -inset-y-12 inset-x-0 opacity-30"
          >
            <div className="sl-dot-grid h-full w-full" />
          </ParallaxLayer>
          <ParallaxLayer
            speed={22}
            className="pointer-events-none absolute right-8 top-4 select-none font-unbounded text-[150px] font-bold leading-none text-[#a78bfa]/[0.06] sm:text-[220px]"
          >
            <span aria-hidden="true">?</span>
          </ParallaxLayer>
          <div className="relative z-10 mx-auto max-w-[1000px]">
            <span className="inline-block font-mono text-[10.5px] tracking-[0.2em] text-[#a78bfa]">
              [ 03 · CLARITY BEFORE YOU COMMIT ]
            </span>
            <OutlineToFillHeading
              as="h2"
              text="Common questions before we build."
              highlightWord="questions"
              highlightClass="text-[#a78bfa]"
              className="mt-3 mb-8 font-unbounded text-[clamp(24px,3.2vw,38px)] font-bold tracking-[-0.02em] text-bone"
            />
            <FaqList faqs={START_A_BUILD_FAQS} />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
