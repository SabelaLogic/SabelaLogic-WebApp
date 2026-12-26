import type { Metadata } from "next";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { Nav } from "@/components/marketing/Nav";
import { Footer } from "@/components/marketing/Footer";
import { GeneratorSection } from "@/components/marketing/GeneratorSection";
import { ContactSection } from "@/components/marketing/ContactSection";
import { AccentText } from "@/components/marketing/AccentText";
import { LiveDot } from "@/components/marketing/LiveDot";
import Link from "next/link";
import { FaqList, StepList } from "@/components/marketing/FaqList";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqJsonLd } from "@/lib/structured-data";
import { START_A_BUILD_FAQS, START_A_BUILD_STEPS } from "@/lib/data/page-content";
import { SERVICES, SLA } from "@/lib/data/site-content";

export const metadata: Metadata = pageMetadata({
  title: "Start a Build: Live System Configurator & Quote — SabelaLogic",
  description:
    "Configure your website, WhatsApp bot, bookings, Paystack checkout or client portal live, see your ZAR estimate and delivery timeline, and lock your build slot.",
  path: "/start-a-build",
});

export default function StartABuildPage() {
  return (
    <div className="max-w-full overflow-x-hidden bg-ink font-mono text-bone">
      <JsonLd data={faqJsonLd(START_A_BUILD_FAQS)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Start a Build", path: "/start-a-build" },
        ])}
      />
      <Nav />
      <main id="main-content">
        <section className="border-b border-hairline px-[clamp(16px,4vw,48px)] pb-[clamp(28px,4vw,44px)] pt-[clamp(48px,6vw,80px)]">
          <div className="mx-auto max-w-[1180px]">
            <div className="mb-3.5 flex items-center gap-2 text-[11px] tracking-[0.22em] text-signal">
              <LiveDot />
              START A BUILD
            </div>
            <h1 className="mb-4 max-w-[24ch] font-display text-[clamp(30px,4.8vw,56px)] font-extrabold leading-[1.04] tracking-[-0.025em]">
              <AccentText text="Configure your system. Lock your slot in minutes." />
            </h1>
            <p className="max-w-[64ch] text-[14px] leading-[1.75] text-bone-dim" style={{ textWrap: "pretty" }}>
              Pick an industry preset or toggle individual modules below to see your live system map, ZAR
              estimate, and turnaround window. Generate your blueprint immediately — or send a custom brief
              straight through below.
            </p>
          </div>
        </section>

        <GeneratorSection eyebrow="STEP 1 / LIVE SYSTEM CONFIGURATOR" compactHeader />
        <ContactSection eyebrow="STEP 2 / OR SEND A CUSTOM BRIEF" />

        <section className="border-b border-hairline px-[clamp(16px,4vw,48px)] py-[clamp(40px,5vw,64px)]">
          <div className="mx-auto flex max-w-[1000px] flex-col gap-12">
            <div>
              <h2 className="mb-5 font-display text-[clamp(20px,2.6vw,26px)] font-semibold tracking-[-0.01em]">
                What happens after you generate a blueprint
              </h2>
              <StepList steps={START_A_BUILD_STEPS} />
            </div>

            <div>
              <h2 className="mb-5 font-display text-[clamp(20px,2.6vw,26px)] font-semibold tracking-[-0.01em]">
                Typical scopes, turnaround and starting prices
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-[13px] text-bone-dim">
                  <thead>
                    <tr className="border-b border-hairline text-[11px] tracking-[0.14em] text-grey">
                      <th className="py-2.5 pr-4 font-normal">BUILD</th>
                      <th className="py-2.5 pr-4 font-normal">TURNAROUND</th>
                      <th className="py-2.5 font-normal">PRICE</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SERVICES.map((s) => (
                      <tr key={s.name} className="border-b border-hairline/60">
                        <td className="py-3 pr-4 font-medium text-bone">{s.name}</td>
                        <td className="py-3 pr-4 text-grey">{s.time}</td>
                        <td className="py-3 text-bone">{s.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-[12px] text-grey">
                Turnaround targets: {SLA.map((s) => `${s.time} ${s.what.toLowerCase()}`).join(" · ")}.{" "}
                <Link href="/services" className="text-signal underline-offset-4 hover:underline">
                  See full service details →
                </Link>
              </p>
            </div>

            <div>
              <h2 className="mb-5 font-display text-[clamp(20px,2.6vw,26px)] font-semibold tracking-[-0.01em]">
                Common questions
              </h2>
              <FaqList faqs={START_A_BUILD_FAQS} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
