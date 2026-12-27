import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { breadcrumbJsonLd, gumroadCatalogJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";
import { Nav } from "@/components/marketing/Nav";
import { Footer } from "@/components/marketing/Footer";
import { AccentText } from "@/components/marketing/AccentText";
import { LiveDot } from "@/components/marketing/LiveDot";
import { PaystackDepositButton } from "@/components/monetization/PaystackDepositButton";
import { GUMROAD_BASE, SERVICE_OFFERS } from "@/lib/monetization/config";
import { GUMROAD_PRODUCTS } from "@/lib/monetization/gumroad-products";
import { FaqList, StepList } from "@/components/marketing/FaqList";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqJsonLd } from "@/lib/structured-data";
import { SERVICES_FAQS, SERVICES_STEPS } from "@/lib/data/page-content";
import { LANDING_PAGES } from "@/lib/data/landing-pages";
import { ScrollDriftField } from "@/components/studio/ScrollDriftField";

export const metadata: Metadata = pageMetadata({
  title: "Web, App, Branded Games & Digital Store (ZAR) | SabelaLogic",
  description:
    "Fixed-price web & app development from Bloemfontein, Brand Blast custom business games, and 19 Gumroad templates, salon kits & developer tools priced in South African rand.",
  path: "/services",
});

const zar = (n: number) => `R${n.toLocaleString("en-ZA")}`;

export default function ServicesPage() {
  return (
    <div className="max-w-full overflow-x-hidden bg-ink font-mono text-bone">
      <JsonLd data={faqJsonLd(SERVICES_FAQS)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <JsonLd
        data={serviceJsonLd({
          name: "Web, App & Software Development Services",
          description:
            "Fixed-price web development, app development, software and business automation for South African businesses, built from Bloemfontein.",
          path: "/services",
          serviceType: "Web, App & Software Development",
          offers: [
            { name: "Landing page (48 hours)", priceZar: 6500, path: "/services/web-development-bloemfontein" },
            { name: "Full website (7 days)", priceZar: 18000, path: "/services/web-development-bloemfontein" },
            { name: "Web app MVP (10 days)", priceZar: 80000, path: "/services/app-development-south-africa" },
            { name: "Automation & AI", priceZar: 7500, path: "/services/software-and-automation-south-africa" },
            { name: "Brand Blast — Custom Branded Game", priceZar: 4999, path: "/services#branded-games-service" },
          ],
        })}
      />
      <JsonLd data={gumroadCatalogJsonLd(GUMROAD_PRODUCTS, GUMROAD_BASE)} />
      <Nav />
      <main id="main-content">
        <section className="relative overflow-hidden border-b border-hairline px-[clamp(16px,4vw,48px)] py-[clamp(56px,7vw,96px)]">
          <div className="mx-auto max-w-[1000px]">
            <div className="mb-3.5 flex items-center gap-2 text-[11px] tracking-[0.22em] text-signal">
              <LiveDot />
              FIXED-PRICE SERVICES
            </div>
            <h1 className="mb-5 max-w-[24ch] font-display text-[clamp(30px,4.8vw,56px)] font-extrabold leading-[1.04] tracking-[-0.025em]">
              <AccentText text="Clear scope. Fixed price. Pay a deposit to start." />
            </h1>
            <p className="max-w-[62ch] text-[14px] leading-[1.75] text-bone-dim" style={{ textWrap: "pretty" }}>
              Three setups with a defined scope. Pay the deposit through Paystack, and I&rsquo;ll email you to
              collect access details and agree a start date. The balance is due on handover. Prices are in South
              African rand; Paystack converts for international cards.
            </p>
          </div>
        </section>

        <section className="border-b border-hairline px-[clamp(16px,4vw,48px)] py-[clamp(40px,5vw,64px)]">
          <div className="mx-auto max-w-[1000px]">
            <h2 className="mb-3 font-display text-[clamp(20px,2.6vw,26px)] font-semibold tracking-[-0.01em]">
              Web, app and software development
            </h2>
            <p className="mb-6 max-w-[62ch] text-[13px] leading-[1.75] text-bone-dim">
              Three focused ways to work with SabelaLogic from Bloemfontein, each with recent builds, what is included and answers to common questions.
            </p>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-px border border-hairline bg-hairline">
              {LANDING_PAGES.map((lp) => (
                <Link key={lp.slug} href={lp.path} className="sl-card-hover flex flex-col gap-3 bg-ink px-5 py-6">
                  <span className="text-[10.5px] tracking-[0.16em] text-signal">{lp.eyebrow}</span>
                  <span className="font-display text-[20px] font-semibold leading-[1.2]">{lp.serviceName}</span>
                  <span className="text-[12px] text-bone-dim">See the work and details →</span>
                </Link>
              ))}
            </div>
            <p className="mt-6 text-[12px] text-grey">
              Guides and templates:{" "}
              <a href="https://suite.sabelalogic.co.za/" target="_blank" rel="noopener" className="text-signal underline-offset-4 hover:underline">
                Sabela Desk Guides
              </a>{" "}
              ·{" "}
              <a href="https://sabelalogic.gumroad.com" target="_blank" rel="noopener" className="text-signal underline-offset-4 hover:underline">
                Gumroad Store
              </a>
            </p>
          </div>
        </section>

        <section className="border-b border-hairline px-[clamp(16px,4vw,48px)] py-[clamp(40px,5vw,64px)]">
          <div className="mx-auto grid max-w-[1000px] grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-px border border-hairline bg-hairline">
            {SERVICE_OFFERS.map((offer) => (
              <article key={offer.id} className="flex flex-col gap-4 bg-ink px-6 py-7">
                <h2 className="m-0 font-display text-[clamp(18px,2.2vw,22px)] font-semibold tracking-[-0.01em]">
                  {offer.name}
                </h2>
                <p className="m-0 text-[13px] leading-[1.75] text-bone-dim">{offer.summary}</p>
                <ul className="m-0 flex list-none flex-col gap-1.5 p-0 text-[12.5px] text-bone-dim">
                  {offer.includes.map((i) => (
                    <li key={i}>
                      <span className="text-signal">+ </span>
                      {i}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto text-[12px] text-grey">
                  <div className="text-[20px] font-bold text-bone">{zar(offer.priceZar)}</div>
                  Deposit {zar(offer.depositZar)} up front
                </div>
                <PaystackDepositButton amountZar={offer.depositZar} item={`service:${offer.id}`} label="PAY DEPOSIT →" />
                {offer.gumroadSlug && (
                  <a
                    href={`${GUMROAD_BASE}${offer.gumroadSlug}`}
                    target="_blank"
                    rel="noopener"
                    className="text-[11.5px] text-grey underline-offset-4 hover:text-signal hover:underline"
                  >
                    Prefer to do it yourself? Get the guide →
                  </a>
                )}
              </article>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-[1000px] text-[11.5px] text-grey">
            Need something outside these scopes?{" "}
            <Link href="/start-a-build" className="text-signal underline-offset-4 hover:underline">
              Start a build →
            </Link>
          </p>
        </section>


        <section id="branded-games-service" className="border-b border-hairline px-[clamp(16px,4vw,48px)] py-[clamp(36px,4.5vw,56px)]">
          <div className="mx-auto flex max-w-[1000px] flex-col justify-between gap-6 rounded-[6px] border border-hairline bg-ink-raised p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-[60ch]">
              <span className="font-mono text-[10.5px] tracking-[0.18em] text-amber">BRANDED GAMES FOR BUSINESSES</span>
              <h2 className="mt-2 font-display text-[clamp(20px,2.5vw,26px)] font-semibold tracking-[-0.01em] text-bone">
                Brand Blast: turn your products &amp; promos into a playable game
              </h2>
              <p className="mt-2 text-[13px] leading-[1.7] text-bone-dim">
                Custom mobile and browser games for shops, dealerships, and local campaigns — built to share on WhatsApp and drive repeat visits.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 font-mono text-[11px] font-semibold tracking-[0.1em]">
              <a
                href="https://brand-blast.pages.dev"
                target="_blank"
                rel="noopener"
                className="inline-flex min-h-[42px] items-center rounded-[3px] bg-signal px-4 py-2 text-ink hover:opacity-90"
              >
                EXPLORE BRAND BLAST →
              </a>
              <Link
                href="/work#branded-games"
                className="inline-flex min-h-[42px] items-center rounded-[3px] border border-hairline px-4 py-2 text-bone hover:border-signal"
              >
                SEE GAMES
              </Link>
            </div>
          </div>
        </section>

        <section id="digital-products" className="relative overflow-hidden border-b border-hairline px-[clamp(16px,4vw,48px)] py-[clamp(40px,5vw,64px)]">
        <ScrollDriftField variant="stagger-rails" tone="dark" />
          <div className="mx-auto max-w-[1000px]">
            <h2 className="mb-3 font-display text-[clamp(20px,2.6vw,26px)] font-semibold tracking-[-0.01em]">
              Digital products and templates
            </h2>
            <p className="mb-6 max-w-[62ch] text-[13px] leading-[1.75] text-bone-dim">
              Prefer to do it yourself? These guides, templates, workflows and kits are sold on the{" "}
              <a href="https://sabelalogic.gumroad.com" target="_blank" rel="noopener" className="text-signal underline-offset-4 hover:underline">
                SabelaLogic Gumroad store
              </a>
              .
            </p>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-px border border-hairline bg-hairline">
              {GUMROAD_PRODUCTS.map((product) => (
                <a
                  id={`gumroad-${product.slug}`}
                  key={product.slug}
                  href={`${GUMROAD_BASE}${product.slug}`}
                  target="_blank"
                  rel="noopener"
                  className="sl-card-hover flex flex-col gap-3 bg-ink px-5 py-6"
                >
                  {product.image ? (
                    <div className="relative mb-1 aspect-[16/9] w-full overflow-hidden rounded-[4px] border border-hairline bg-[#0c0e14]">
                      <Image
                        src={product.image}
                        alt={`${product.title} — SabelaLogic ${product.group.toLowerCase()} cover`}
                        fill
                        loading="lazy"
                        sizes="(max-width: 768px) 100vw, 320px"
                        className="object-contain bg-[#0c0e14]"
                      />
                    </div>
                  ) : (
                    <div className="relative mb-1 flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-[4px] border border-hairline bg-[radial-gradient(circle_at_84%_16%,rgba(224,74,58,0.22),transparent_56%),linear-gradient(145deg,#131620_0%,#0b0d13_100%)] p-3.5">
                      <div className="flex items-center justify-between font-mono text-[9.5px] tracking-[0.16em] text-bone-dim">
                        <span>SABELALOGIC</span>
                        <span className="text-amber">{product.group.toUpperCase()}</span>
                      </div>
                      <span className="font-display text-[14.5px] font-semibold leading-[1.25] text-bone line-clamp-2">
                        {product.title}
                      </span>
                      <span className="h-[2px] w-9 bg-signal/80" />
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10.5px] tracking-[0.16em] text-signal">{product.group.toUpperCase()}</span>
                    <span className="font-mono text-[11px] font-semibold text-amber">{product.price}</span>
                  </div>
                  <span className="font-display text-[17px] font-semibold leading-[1.28]">{product.title}</span>
                  <span className="text-[12.5px] leading-[1.68] text-bone-dim">{product.summary}</span>
                  <span className="mt-auto pt-1 text-[12px] text-signal">View on Gumroad →</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-hairline px-[clamp(16px,4vw,48px)] py-[clamp(40px,5vw,64px)]">
          <div className="mx-auto flex max-w-[1000px] flex-col gap-12">
            <div>
              <h2 className="mb-5 font-display text-[clamp(20px,2.6vw,26px)] font-semibold tracking-[-0.01em]">
                How a fixed-price setup works
              </h2>
              <StepList steps={SERVICES_STEPS} />
            </div>
            <FaqList faqs={SERVICES_FAQS} />
            <p className="m-0 text-[12px] text-grey">
              Looking for something free?{" "}
              <Link href="/work" className="text-signal underline-offset-4 hover:underline">See live client work</Link> · <Link href="/systems" className="text-signal underline-offset-4 hover:underline">Explore 20 AI agents</Link> · <Link href="/workshop" className="text-signal underline-offset-4 hover:underline">
                Browse the Workshop tools →
              </Link>{" "}
              · <a href="/refund" className="text-signal underline-offset-4 hover:underline">Refund policy</a>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
