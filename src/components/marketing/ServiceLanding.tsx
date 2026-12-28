import Image from "next/image";
import Link from "next/link";
import { Nav } from "@/components/marketing/Nav";
import { Footer } from "@/components/marketing/Footer";
import { AccentText } from "@/components/marketing/AccentText";
import { LiveDot } from "@/components/marketing/LiveDot";
import { FaqList, StepList } from "@/components/marketing/FaqList";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqJsonLd } from "@/lib/structured-data";
import { breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";
import { LANDING_PAGES, LEAKS, type LandingPage } from "@/lib/data/landing-pages";
import type { Metadata } from "next";

export function landingMetadata(page: LandingPage): Metadata {
  return pageMetadata({ title: page.title, description: page.description, path: page.path });
}

const WA = "https://wa.me/27748424596";

const SPECIALTY_BUILDS: Record<
  string,
  { name: string; summary: string; href: string; label: string }[]
> = {
  "web-development-bloemfontein": [
    { name: "After 8 Salon", summary: "Bloemfontein hair & beauty lookbook with direct WhatsApp bookings.", href: "/work", label: "VIEW ON /WORK" },
    { name: "Ixololwethu Solutions", summary: "NCR-registered credit & lending website with live calculator.", href: "/work", label: "VIEW ON /WORK" },
    { name: "Ponza the Stylist", summary: "Editorial salon showcase built for mobile speed and client bookings.", href: "/work", label: "VIEW ON /WORK" },
    { name: "SMTD PC Solution", summary: "IT retail & repair triage website with WhatsApp diagnostics.", href: "/work", label: "VIEW ON /WORK" },
  ],
  "app-development-south-africa": [
    { name: "Harvey Road Auto Dealer Intake", summary: "Guided stock capture, WhatsApp lead routing & dealer dashboard.", href: "/work", label: "VIEW ON /WORK" },
    { name: "Journey Visualizer & Client Portal", summary: "Semi-live milestone tracking, approvals and invoice workspace.", href: "/work", label: "VIEW ON /WORK" },
    { name: "Build Your ONE Generator", summary: "Interactive industry agent matcher & live ZAR quote builder.", href: "/start-a-build", label: "TRY CONFIGURATOR" },
    { name: "SMTD PC Solution", summary: "Repair job triage flow and live customer status updates.", href: "/work", label: "VIEW ON /WORK" },
  ],
  "software-and-automation-south-africa": [
    { name: "20 AI Agent Automations", summary: "Specialist revenue agents across 5 phases from missed call to review.", href: "/systems#agents-20", label: "INSPECT 20 AGENTS" },
    { name: "Foundation First Infrastructure", summary: "Fixes the 5 silent revenue leaks before layering automation.", href: "/systems#foundation-first", label: "VIEW INFRASTRUCTURE" },
    { name: "Deployment Playbook (42 Doors)", summary: "Six ZAR pricing models across 42 South African business niches.", href: "/systems#deployment-playbook", label: "VIEW 42 DOORS" },
    { name: "Dummy-Proof Lecture & Info Video System", summary: "Automated script-to-narration & slide video production pipeline.", href: "/work", label: "VIEW ON /WORK" },
  ],
};

const SPECIALTY_OFFERS: Record<string, { name: string; priceZar: number }[]> = {
  "web-development-bloemfontein": [
    { name: "Landing page (48 hours)", priceZar: 6500 },
    { name: "Full business website (7 days)", priceZar: 18000 },
  ],
  "app-development-south-africa": [
    { name: "Web app MVP (10 days)", priceZar: 80000 },
  ],
  "software-and-automation-south-africa": [
    { name: "Foundation automation & AI setup", priceZar: 7500 },
  ],
};


export function ServiceLanding({ page }: { page: LandingPage }) {
  const others = LANDING_PAGES.filter((p) => p.slug !== page.slug);
  const waHref = WA + "?text=" + encodeURIComponent(page.whatsappText);
  const isAutomation = page.slug === "software-and-automation-south-africa";

  return (
    <div className="max-w-full overflow-x-hidden bg-ink font-mono text-bone">
      <JsonLd
        data={serviceJsonLd({
          name: page.serviceName,
          description: page.serviceDescription,
          path: page.path,
          serviceType: page.serviceType,
          offers: SPECIALTY_OFFERS[page.slug],
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: page.crumb, path: page.path },
        ])}
      />
      <JsonLd data={faqJsonLd(page.faqs)} />
      <Nav />
      <main id="main-content">
        <section className="relative overflow-hidden border-b border-hairline px-[clamp(16px,4vw,48px)] py-[clamp(56px,8vw,112px)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-32 h-[420px] w-[420px] rounded-full opacity-40 blur-3xl"
            style={{ background: "radial-gradient(circle, rgba(224,74,58,0.45), transparent 70%)" }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 left-[-80px] h-[360px] w-[360px] rounded-full opacity-30 blur-3xl"
            style={{ background: "radial-gradient(circle, rgba(242,169,59,0.28), transparent 70%)" }}
          />
          <div className="relative mx-auto grid max-w-[1180px] items-end gap-10 lg:grid-cols-[1.35fr_0.65fr]">
            <div>
              <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-[11px] tracking-[0.08em] text-grey">
                <Link href="/" className="hover:text-signal">Home</Link>
                <span aria-hidden="true">/</span>
                <Link href="/services" className="hover:text-signal">Services</Link>
                <span aria-hidden="true">/</span>
                <span className="text-bone-dim">{page.crumb}</span>
              </nav>
              <div className="mb-4 flex items-center gap-2 text-[11px] tracking-[0.22em] text-signal">
                <LiveDot />
                {page.eyebrow}
              </div>
              <h1 className="mb-6 max-w-[18ch] font-display text-[clamp(34px,5.4vw,68px)] font-extrabold leading-[1.02] tracking-[-0.03em]">
                <AccentText text={page.h1} />
              </h1>
              <p className="mb-8 max-w-[62ch] text-[15px] leading-[1.8] text-bone-dim" style={{ textWrap: "pretty" }}>
                {page.intro}
              </p>
              <div className="flex flex-wrap gap-3">
                <a href={waHref} target="_blank" rel="noopener" className="sl-cta-primary inline-flex items-center rounded-[2px] bg-signal px-6 py-3.5 text-[12px] font-bold tracking-[0.08em] text-ink">
                  CHAT ON WHATSAPP →
                </a>
                <Link href="/start-a-build" className="sl-cta-secondary inline-flex items-center rounded-[2px] border border-hairline-hover px-6 py-3.5 text-[12px] font-bold tracking-[0.08em] text-bone">
                  START A BUILD →
                </Link>
              </div>
            </div>
            <dl className="m-0 grid gap-px border border-hairline bg-hairline">
              {page.stats.map((s) => (
                <div key={s.label} className="bg-ink-raised px-5 py-5">
                  <dt className="font-display text-[clamp(26px,3vw,36px)] font-extrabold tracking-[-0.02em] text-bone">{s.value}</dt>
                  <dd className="m-0 mt-1 text-[11.5px] leading-[1.6] text-grey">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="border-b border-hairline px-[clamp(16px,4vw,48px)] py-[clamp(48px,6vw,88px)]">
          <div className="mx-auto max-w-[1180px]">
            <h2 className="mb-3 font-display text-[clamp(24px,3.2vw,38px)] font-semibold tracking-[-0.02em]">{page.proofHeading}</h2>
            <p className="mb-10 max-w-[64ch] text-[13.5px] leading-[1.8] text-bone-dim">{page.proofIntro}</p>

            {isAutomation ? (
              <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-px border border-hairline bg-hairline">
                {LEAKS.map((leak, i) => (
                  <article key={leak.name} className="flex min-h-[210px] flex-col gap-4 bg-ink px-5 py-6">
                    <span className="text-[11px] tracking-[0.18em] text-signal">0{i + 1}</span>
                    <h3 className="m-0 font-display text-[22px] font-semibold tracking-[-0.01em]">{leak.name}</h3>
                    <p className="m-0 text-[12.5px] leading-[1.75] text-bone-dim">{leak.body}</p>
                  </article>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5">
                {page.proof.map((item) => (
                  <article key={item.name} className="group flex flex-col overflow-hidden border border-hairline bg-ink-raised">
                    <div className="relative aspect-[16/10] overflow-hidden border-b border-hairline bg-ink">
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 560px"
                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                      <span className="absolute left-0 top-0 h-[3px] w-full" style={{ background: item.accent }} aria-hidden="true" />
                    </div>
                    <div className="flex flex-1 flex-col gap-3 px-5 py-5">
                      <span className="text-[10.5px] tracking-[0.16em] text-grey">{item.kind.toUpperCase()}</span>
                      <h3 className="m-0 font-display text-[22px] font-semibold tracking-[-0.01em]">{item.name}</h3>
                      <p className="m-0 flex-1 text-[12.5px] leading-[1.75] text-bone-dim">{item.summary}</p>
                      {item.href && (
                        <a href={item.href} target="_blank" rel="noopener" className="text-[12px] text-signal underline-offset-4 hover:underline">
                          Visit {item.hrefLabel} →
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="border-b border-hairline px-[clamp(16px,4vw,48px)] py-[clamp(48px,6vw,88px)]">
          <div className="mx-auto max-w-[1180px]">
            <h2 className="mb-8 font-display text-[clamp(24px,3.2vw,38px)] font-semibold tracking-[-0.02em]">{page.deliverablesHeading}</h2>
            <div className="grid grid-cols-1 gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
              {page.deliverables.map((d, i) => (
                <article key={d.title} className="bg-ink px-6 py-7">
                  <span className="text-[11px] tracking-[0.18em] text-signal">0{i + 1}</span>
                  <h3 className="mb-3 mt-4 font-display text-[20px] font-semibold tracking-[-0.01em]">{d.title}</h3>
                  <p className="m-0 text-[13px] leading-[1.8] text-bone-dim">{d.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-hairline px-[clamp(16px,4vw,48px)] py-[clamp(48px,6vw,88px)]">
          <div className="mx-auto grid max-w-[1180px] gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <h2 className="mb-6 font-display text-[clamp(24px,3.2vw,38px)] font-semibold tracking-[-0.02em]">{page.processHeading}</h2>
              <StepList steps={page.process} />
            </div>
            <FaqList faqs={page.faqs} />
          </div>
        </section>

        <section className="border-b border-hairline px-[clamp(16px,4vw,48px)] py-[clamp(48px,6vw,80px)]">
          <div className="mx-auto max-w-[1180px]">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="mb-2 text-[10.5px] tracking-[0.18em] text-signal">SHIPPED PROOF</div>
                <h2 className="m-0 font-display text-[clamp(22px,3vw,34px)] font-semibold tracking-[-0.02em]">
                  Recent builds in this specialty
                </h2>
              </div>
              <div className="flex flex-wrap gap-4 text-[12px]">
                <Link href="/work" className="text-signal underline-offset-4 hover:underline">
                  Full portfolio →
                </Link>
                <Link href="/systems" className="text-amber underline-offset-4 hover:underline">
                  20 AI agents &amp; ZAR models →
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {(SPECIALTY_BUILDS[page.slug] ?? []).map((b) => (
                <Link
                  key={b.name}
                  href={b.href}
                  className="sl-card-hover flex flex-col justify-between gap-3 border border-hairline bg-ink-raised px-5 py-5"
                >
                  <div>
                    <h3 className="m-0 font-display text-[18px] font-semibold text-bone">{b.name}</h3>
                    <p className="mt-2 mb-0 text-[12.5px] leading-[1.65] text-bone-dim">{b.summary}</p>
                  </div>
                  <span className="text-[10.5px] font-semibold tracking-[0.14em] text-signal">{b.label} →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-hairline px-[clamp(16px,4vw,48px)] py-[clamp(48px,6vw,80px)]">
          <div className="mx-auto max-w-[1180px]">
            <h2 className="mb-6 font-display text-[clamp(22px,3vw,34px)] font-semibold tracking-[-0.02em]">Explore the other specialties</h2>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-4">
              {others.map((o) => (
                <Link key={o.slug} href={o.path} className="sl-card-hover flex flex-col gap-3 border border-hairline bg-ink-raised px-5 py-6">
                  <span className="text-[10.5px] tracking-[0.16em] text-signal">{o.eyebrow}</span>
                  <span className="font-display text-[22px] font-semibold leading-[1.2]">{o.serviceName}</span>
                  <span className="text-[12.5px] leading-[1.7] text-bone-dim">{o.description}</span>
                </Link>
              ))}
              <Link href="/services" className="sl-card-hover flex flex-col gap-3 border border-hairline bg-ink-raised px-5 py-6">
                <span className="text-[10.5px] tracking-[0.16em] text-signal">ALL SERVICES</span>
                <span className="font-display text-[22px] font-semibold leading-[1.2]">Fixed-price services</span>
                <span className="text-[12.5px] leading-[1.7] text-bone-dim">See the fixed-price setups, deposits and what each one includes.</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="px-[clamp(16px,4vw,48px)] py-[clamp(56px,7vw,96px)]">
          <div className="mx-auto flex max-w-[1180px] flex-col items-start gap-6 border border-hairline bg-ink-raised px-[clamp(20px,4vw,48px)] py-[clamp(28px,4vw,52px)]">
            <h2 className="m-0 max-w-[20ch] font-display text-[clamp(26px,3.6vw,44px)] font-extrabold leading-[1.05] tracking-[-0.02em]">
              {page.closing}
            </h2>
            <p className="m-0 max-w-[58ch] text-[13.5px] leading-[1.8] text-bone-dim">
              Send a short message on WhatsApp or start a build online. You will get a fixed quote and delivery date within 24 hours.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={waHref} target="_blank" rel="noopener" className="sl-cta-primary inline-flex items-center rounded-[2px] bg-signal px-6 py-3.5 text-[12px] font-bold tracking-[0.08em] text-ink">
                CHAT ON WHATSAPP →
              </a>
              <Link href="/start-a-build" className="sl-cta-secondary inline-flex items-center rounded-[2px] border border-hairline-hover px-6 py-3.5 text-[12px] font-bold tracking-[0.08em] text-bone">
                START A BUILD →
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
