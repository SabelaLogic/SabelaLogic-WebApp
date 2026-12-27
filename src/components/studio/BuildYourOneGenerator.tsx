"use client";

import { useState } from "react";
import { ArrowDown, Check, Copy, Sparkles } from "lucide-react";
import { ONE_GENERATOR_PRESETS } from "@/lib/data/portfolio-builds";

export function BuildYourOneGenerator() {
  const [selectedId, setSelectedId] = useState(ONE_GENERATOR_PRESETS[0].id);
  const [copied, setCopied] = useState(false);

  const preset = ONE_GENERATOR_PRESETS.find((p) => p.id === selectedId) ?? ONE_GENERATOR_PRESETS[0];

  const handleCopy = () => {
    navigator.clipboard?.writeText(preset.whatsappTemplate).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }).catch(() => {});
  };

  return (
    <section className="sl-texture-obsidian border-b border-hairline px-[clamp(16px,4vw,48px)] py-14 sm:py-20">
      <div className="mx-auto max-w-[1180px]">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-amber">
              <Sparkles className="h-3.5 w-3.5" />
              BUILD YOUR ONE GENERATOR · START WITH ONE AGENT
            </span>
            <h2 className="mt-3 font-syne text-[clamp(26px,3.8vw,44px)] font-bold leading-[1.08] tracking-[-0.025em] text-bone">
              Pick your business type. See your highest-return starting agent.
            </h2>
          </div>
          <p className="max-w-[42ch] font-sans text-[14.5px] leading-[1.7] text-bone-dim">
            Reduces decision fatigue: start with the single automation that pays for itself fastest, then expand inside the live configurator below.
          </p>
        </div>

        {/* Industry selector pills */}
        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Select business type">
          {ONE_GENERATOR_PRESETS.map((item) => {
            const active = item.id === preset.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedId(item.id);
                  setCopied(false);
                }}
                className={[
                  "min-h-[42px] rounded-full px-4 py-2 font-mono text-[11px] tracking-[0.1em] transition-all",
                  active
                    ? "bg-signal font-semibold text-ink shadow-[0_0_24px_rgba(224,74,58,0.35)]"
                    : "border border-hairline bg-ink-raised/90 text-bone-bright hover:border-amber/60 hover:text-bone",
                ].join(" ")}
              >
                {item.businessType}
              </button>
            );
          })}
        </div>

        {/* Output blueprint card */}
        <div className="mt-7 grid gap-6 rounded-[6px] border border-hairline-hover bg-ink-raised/95 p-6 shadow-[0_24px_60px_rgba(0,0,0,0.5)] lg:grid-cols-12 sm:p-8">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              {preset.startAgents.map((ag) => (
                <span
                  key={ag}
                  className="rounded-[2px] border border-amber/40 bg-amber/10 px-3 py-1 font-mono text-[11px] font-semibold tracking-[0.1em] text-amber"
                >
                  {ag}
                </span>
              ))}
            </div>
            <h3 className="mt-4 font-cormorant text-[clamp(26px,3vw,36px)] font-semibold leading-tight text-bone">
              {preset.recommendedHeadline}
            </h3>
            <p className="mt-3 font-sans text-[15px] leading-[1.72] text-bone-dim">
              {preset.whyStartHere}
            </p>

            <div className="mt-6">
              <div className="font-mono text-[10.5px] tracking-[0.16em] text-grey">
                3-STEP WIRING OUTLINE
              </div>
              <ol className="mt-3 space-y-2.5">
                {preset.workflowOutline.map((step, i) => (
                  <li key={step} className="flex items-start gap-3 font-sans text-[14px] leading-[1.6] text-bone-bright">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-signal/50 bg-signal/15 font-mono text-[10px] font-semibold text-signal">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[4px] border border-hairline bg-ink/80 p-5 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10.5px] tracking-[0.16em] text-emerald">
                  READY WHATSAPP TEMPLATE
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-[2px] border border-hairline px-2.5 py-1 font-mono text-[10px] tracking-[0.1em] text-bone-bright transition-colors hover:border-bone hover:text-bone"
                >
                  {copied ? <Check className="h-3 w-3 text-emerald" /> : <Copy className="h-3 w-3" />}
                  {copied ? "COPIED" : "COPY"}
                </button>
              </div>
              <p className="mt-4 rounded-[4px] border border-emerald/25 bg-emerald/5 p-4 font-sans text-[14px] leading-[1.7] text-bone-bright">
                “{preset.whatsappTemplate}”
              </p>
            </div>

            <div className="mt-6 border-t border-hairline pt-4">
              <a
                href="#generator"
                className="sl-submit inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[2px] bg-signal px-5 py-2.5 font-mono text-[11.5px] font-semibold tracking-[0.12em] text-ink"
              >
                PRICE THIS IN CONFIGURATOR BELOW
                <ArrowDown className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
