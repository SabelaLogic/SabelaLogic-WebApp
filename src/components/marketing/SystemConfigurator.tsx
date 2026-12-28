"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  CONFIGURATOR_MODULES,
  INDUSTRY_PRESETS,
  KICKOFF_FEE_ZAR,
  computeConfiguratorSummary,
  formatZar,
  type ConfiguratorModuleId,
  type IndustryPresetId,
  type RoadmapPhase,
} from "@/lib/data/configurator-modules";
import { PAYSTACK_CURRENCY, PAYSTACK_PUBLIC_KEY } from "@/lib/monetization/config";
import { AccentText } from "./AccentText";
import { LiveDot } from "./LiveDot";

type PaystackPop = new () => {
  newTransaction: (opts: Record<string, unknown>) => void;
};

declare global {
  interface Window {
    PaystackPop?: PaystackPop;
  }
}

const PAYSTACK_SCRIPT = "https://js.paystack.co/v2/inline.js";
const WHATSAPP_NUMBER = "27748424596";

function loadPaystack(): Promise<PaystackPop> {
  return new Promise((resolve, reject) => {
    if (window.PaystackPop) return resolve(window.PaystackPop);
    let script = document.querySelector<HTMLScriptElement>(`script[src="${PAYSTACK_SCRIPT}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = PAYSTACK_SCRIPT;
      script.async = true;
      document.head.appendChild(script);
    }
    script.addEventListener("load", () =>
      window.PaystackPop ? resolve(window.PaystackPop) : reject(new Error("Paystack unavailable")),
    );
    script.addEventListener("error", () => reject(new Error("Could not load Paystack")));
  });
}

function ModuleIcon({ id, active }: { id: ConfiguratorModuleId; active: boolean }) {
  const cls = active ? "h-4 w-4 text-bone" : "h-4 w-4 text-grey";
  switch (id) {
    case "website":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls} aria-hidden="true">
          <rect x="3" y="4" width="18" height="15" rx="2" />
          <path d="M3 9h18M8 14h4M8 16.5h7" />
        </svg>
      );
    case "whatsapp-bot":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls} aria-hidden="true">
          <path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.6-5A8.5 8.5 0 1 1 21 11.5Z" />
          <path d="M9 10.5h.01M12 10.5h.01M15 10.5h.01" strokeLinecap="round" strokeWidth="2.4" />
        </svg>
      );
    case "bookings":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls} aria-hidden="true">
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M8 3v4M16 3v4M3 10h18M9 15l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "paystack":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls} aria-hidden="true">
          <rect x="3" y="6" width="18" height="12" rx="2" />
          <path d="M3 10h18M7 14h4" strokeLinecap="round" />
        </svg>
      );
    case "portal":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls} aria-hidden="true">
          <rect x="3" y="4" width="7" height="7" rx="1.5" />
          <rect x="14" y="4" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="6" rx="1.5" />
          <rect x="14" y="14" width="7" height="6" rx="1.5" />
        </svg>
      );
    case "local-seo":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={cls} aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.8-3.8M11 8v6M8 11h6" strokeLinecap="round" />
        </svg>
      );
  }
}

function accentColorHex(accent: "signal" | "emerald" | "amber"): string {
  if (accent === "emerald") return "#34d399";
  if (accent === "amber") return "#f2a93b";
  return "#e04a3a";
}

function useAnimatedNumber(target: number): number {
  const [display, setDisplay] = useState(target);
  const currentRef = useRef(target);

  useEffect(() => {
    const startVal = currentRef.current;
    if (startVal === target) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      currentRef.current = target;
      setDisplay(target);
      return;
    }

    const duration = 340;
    const startTime = performance.now();
    let raf = 0;

    const step = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = Math.round(startVal + (target - startVal) * eased);
      currentRef.current = next;
      setDisplay(next);
      if (progress < 1) {
        raf = requestAnimationFrame(step);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  return display;
}

interface GeneratedBlueprint {
  referenceCode: string;
  businessName: string;
  contactName: string;
  whatsapp: string;
  email: string;
  industryPreset: IndustryPresetId;
  moduleIds: ConfiguratorModuleId[];
  estimateZar: number;
  kickoffZar: number;
  timelineLabel: string;
  phases: RoadmapPhase[];
}

export function SystemConfigurator({
  eyebrow = "05 / LIVE SYSTEM CONFIGURATOR",
  compactHeader = false,
}: {
  eyebrow?: string;
  compactHeader?: boolean;
}) {
  const [activePreset, setActivePreset] = useState<IndustryPresetId>("salon");
  const [selected, setSelected] = useState<ConfiguratorModuleId[]>([
    "website",
    "whatsapp-bot",
    "bookings",
    "local-seo",
  ]);
  const [stage, setStage] = useState<"configure" | "capture" | "confirmed">("configure");

  // Lead form fields
  const [businessName, setBusinessName] = useState("");
  const [contactName, setContactName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  // Generated blueprint + Paystack slot lock state
  const [blueprint, setBlueprint] = useState<GeneratedBlueprint | null>(null);
  const [payBusy, setPayBusy] = useState(false);
  const [payState, setPayState] = useState<"idle" | "verifying" | "paid" | "error">("idle");
  const [payMessage, setPayMessage] = useState("");
  const [copiedSummary, setCopiedSummary] = useState(false);

  const drawerRef = useRef<HTMLDivElement | null>(null);

  const summary = useMemo(() => computeConfiguratorSummary(selected), [selected]);
  const animatedZar = useAnimatedNumber(summary.totalZar);

  const applyPreset = (presetId: IndustryPresetId) => {
    const preset = INDUSTRY_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setActivePreset(presetId);
    setSelected([...preset.modules]);
    if (stage === "confirmed") setStage("configure");
  };

  const toggleModule = (id: ConfiguratorModuleId) => {
    setSelected((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      const matched = INDUSTRY_PRESETS.find(
        (p) =>
          p.id !== "custom" &&
          p.modules.length === next.length &&
          p.modules.every((m) => next.includes(m)),
      );
      setActivePreset(matched ? matched.id : "custom");
      return next;
    });
  };

  const openCaptureDrawer = () => {
    if (selected.length === 0) return;
    setFormError("");
    setStage("capture");
    requestAnimationFrame(() => {
      drawerRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  };

  const handleGenerateBlueprint = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (businessName.trim().length < 2) {
      setFormError("Please enter your business or brand name.");
      return;
    }
    if (contactName.trim().length < 2) {
      setFormError("Please enter your name.");
      return;
    }
    if (whatsapp.replace(/\D/g, "").length < 8) {
      setFormError("Please enter a valid WhatsApp number.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/svc/blueprint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          businessName: businessName.trim(),
          contactName: contactName.trim(),
          whatsapp: whatsapp.trim(),
          email: email.trim(),
          notes: notes.trim(),
          industryPreset: activePreset,
          moduleIds: selected,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        referenceCode?: string;
        businessName?: string;
        contactName?: string;
        whatsapp?: string;
        email?: string;
        industryPreset?: IndustryPresetId;
        moduleIds?: ConfiguratorModuleId[];
        estimateZar?: number;
        kickoffZar?: number;
        timelineLabel?: string;
        phases?: RoadmapPhase[];
      };

      if (!res.ok || !data.ok || !data.referenceCode) {
        setFormError(data.error || "Could not generate your blueprint just now. Please try again.");
        return;
      }

      setBlueprint({
        referenceCode: data.referenceCode,
        businessName: data.businessName || businessName.trim(),
        contactName: data.contactName || contactName.trim(),
        whatsapp: data.whatsapp || whatsapp.trim(),
        email: data.email || email.trim(),
        industryPreset: data.industryPreset || activePreset,
        moduleIds: data.moduleIds || selected,
        estimateZar: data.estimateZar ?? summary.totalZar,
        kickoffZar: data.kickoffZar ?? KICKOFF_FEE_ZAR,
        timelineLabel: data.timelineLabel || summary.timelineLabel,
        phases: data.phases || summary.phases,
      });
      setPayState("idle");
      setPayMessage("");
      setStage("confirmed");
      requestAnimationFrame(() => {
        drawerRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    } catch {
      setFormError("Connection hiccup — please try again or send your brief on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  const handlePaystackKickoff = async () => {
    if (!blueprint) return;
    setPayBusy(true);
    setPayMessage("");
    setPayState("idle");

    try {
      const Pop = await loadPaystack();
      const moduleNames = blueprint.moduleIds
        .map((id) => CONFIGURATOR_MODULES.find((m) => m.id === id)?.name)
        .filter(Boolean)
        .join(", ");

      new Pop().newTransaction({
        key: PAYSTACK_PUBLIC_KEY,
        email: blueprint.email,
        amount: blueprint.kickoffZar * 100,
        currency: PAYSTACK_CURRENCY,
        metadata: {
          blueprint_reference: blueprint.referenceCode,
          business_name: blueprint.businessName,
          estimate_zar: blueprint.estimateZar,
          modules: moduleNames,
          custom_fields: [
            { display_name: "Blueprint Ref", variable_name: "blueprint_reference", value: blueprint.referenceCode },
            { display_name: "Business", variable_name: "business_name", value: blueprint.businessName },
          ],
        },
        onSuccess: async (tx: { reference: string }) => {
          setPayState("verifying");
          setPayMessage("Payment received — confirming your build slot…");
          try {
            const verifyRes = await fetch("/svc/blueprint", {
              method: "PATCH",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                blueprintReference: blueprint.referenceCode,
                paystackReference: tx.reference,
              }),
            });
            const vData = (await verifyRes.json().catch(() => ({}))) as { ok?: boolean; error?: string };
            if (verifyRes.ok && vData.ok) {
              setPayState("paid");
              setPayMessage(
                `Slot locked (${tx.reference}). Your R1,200 kickoff is credited in full toward your build.`,
              );
            } else {
              setPayState("paid");
              setPayMessage(
                `Payment received (${tx.reference}). We will confirm your workspace access shortly.`,
              );
            }
          } catch {
            setPayState("paid");
            setPayMessage(`Payment received (${tx.reference}). Send your ref on WhatsApp if you need instant access.`);
          }
          setPayBusy(false);
        },
        onCancel: () => {
          setPayBusy(false);
        },
      });
    } catch {
      setPayState("error");
      setPayMessage("Paystack checkout could not open right now — tap Send Blueprint on WhatsApp for a direct link.");
      setPayBusy(false);
    }
  };

  const buildWhatsappHref = (bp: GeneratedBlueprint) => {
    const modList = bp.moduleIds
      .map((id) => {
        const m = CONFIGURATOR_MODULES.find((item) => item.id === id);
        return m ? `• ${m.name} (${formatZar(m.priceZar)})` : null;
      })
      .filter(Boolean)
      .join("\n");

    const text = [
      `Hi Lunga, I just generated my SabelaLogic System Blueprint (${bp.referenceCode}).`,
      `Business: ${bp.businessName}`,
      `Name: ${bp.contactName}`,
      `Selected Modules:`,
      modList,
      `Estimated Build: ${formatZar(bp.estimateZar)} · Timeline: ${bp.timelineLabel}`,
      `Kickoff Slot: ${formatZar(bp.kickoffZar)} (credited toward build)`,
    ].join("\n");

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  const copyBlueprintSummary = async () => {
    if (!blueprint) return;
    const modList = blueprint.moduleIds
      .map((id) => CONFIGURATOR_MODULES.find((m) => m.id === id)?.name)
      .filter(Boolean)
      .join(", ");
    const text = `SabelaLogic Blueprint ${blueprint.referenceCode} | ${blueprint.businessName} | Modules: ${modList} | Estimate: ${formatZar(blueprint.estimateZar)} | Timeline: ${blueprint.timelineLabel} | Kickoff Slot: ${formatZar(blueprint.kickoffZar)}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2400);
    } catch {
      setCopiedSummary(false);
    }
  };

  const activePresetObj = INDUSTRY_PRESETS.find((p) => p.id === activePreset);

  return (
    <div className="mx-auto max-w-[1180px]">
      {/* Header */}
      <div className="mb-3.5 flex items-center gap-2 text-[11px] tracking-[0.22em] text-signal">
        <LiveDot />
        {eyebrow}
      </div>
      <div className="mb-7 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <h2
            className={
              compactHeader
                ? "mb-3 font-display text-[clamp(26px,3.8vw,44px)] leading-[1.05] font-extrabold tracking-[-0.025em]"
                : "mb-3.5 font-display text-[clamp(28px,4.4vw,52px)] leading-[1.04] font-extrabold tracking-[-0.025em]"
            }
          >
            <AccentText text="Build your system. See the quote live." />
          </h2>
          <p className="max-w-[60ch] text-[14px] leading-[1.75] text-bone-dim" style={{ textWrap: "pretty" }}>
            No sign-up wall and no guesswork. Toggle the exact modules your business needs, watch your system
            map and ZAR estimate update in real time, then generate your blueprint or lock your build slot.
          </p>
        </div>
        <div className="flex items-center gap-2.5 self-start rounded-full border border-hairline bg-ink-raised px-3.5 py-2 text-[11px] text-bone-dim lg:self-end">
          <span className="h-2 w-2 rounded-full bg-emerald shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
          <span>No login required · Instant ZAR estimate</span>
        </div>
      </div>

      {/* Quick Industry Presets Bar */}
      <div className="mb-5">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10.5px] tracking-[0.18em] text-grey">QUICK INDUSTRY PRESETS</span>
          {activePresetObj && (
            <span className="text-[11.5px] text-bone-dim">{activePresetObj.tagline}</span>
          )}
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Industry presets">
          {INDUSTRY_PRESETS.map((preset) => {
            const isCurrent = activePreset === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset.id)}
                aria-pressed={isCurrent}
                className={
                  "min-h-[40px] cursor-pointer rounded-full border px-4 py-1.5 text-[11.5px] font-medium tracking-[0.04em] transition-all duration-200 " +
                  (isCurrent
                    ? "border-signal bg-signal/15 text-bone shadow-[0_0_18px_rgba(224,74,58,0.28)]"
                    : "border-hairline bg-ink-raised text-bone-dim hover:border-hairline-hover hover:text-bone")
                }
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Dark Split-Screen Glow Stage */}
      <div className="sl-cfg-stage">
        <div className="sl-cfg-stage-inner">
          {/* Top console bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline bg-[#0f0e0e] px-5 py-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-signal" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald" />
              <span className="ml-2 text-[10.5px] tracking-[0.16em] text-grey">
                SABELALOGIC // LIVE SYSTEM BLUEPRINT
              </span>
            </div>
            <div className="flex items-center gap-3 text-[10.5px] tracking-[0.12em] text-bone-dim">
              <span>{selected.length} OF {CONFIGURATOR_MODULES.length} MODULES ACTIVE</span>
            </div>
          </div>

          {/* Split-Screen Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.06fr_1fr]">
            {/* LEFT COLUMN: Tactile Uiverse-Style Module Toggles */}
            <div className="border-b border-hairline p-4 sm:p-6 lg:border-b-0 lg:border-r">
              <div className="mb-3.5 flex items-center justify-between">
                <span className="text-[10.5px] tracking-[0.18em] text-grey">1. TOGGLE YOUR MODULES</span>
                <span className="text-[10.5px] tracking-[0.08em] text-grey-dark">Tap any card to switch</span>
              </div>

              <div className="flex flex-col gap-3">
                {CONFIGURATOR_MODULES.map((mod) => {
                  const isActive = selected.includes(mod.id);
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      role="switch"
                      aria-checked={isActive}
                      data-active={isActive ? "true" : "false"}
                      data-accent={mod.accent}
                      onClick={() => toggleModule(mod.id)}
                      className="sl-cfg-module-card cursor-pointer"
                    >
                      <div className="flex min-w-0 items-start gap-3">
                        <div
                          className={
                            "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[9px] border transition-colors " +
                            (isActive
                              ? mod.accent === "emerald"
                                ? "border-emerald/50 bg-emerald/15"
                                : mod.accent === "amber"
                                  ? "border-amber/50 bg-amber/15"
                                  : "border-signal/50 bg-signal/15"
                              : "border-hairline bg-ink")
                          }
                        >
                          <ModuleIcon id={mod.id} active={isActive} />
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                            <span className="font-sans-ui text-[14px] font-semibold text-bone">
                              {mod.name}
                            </span>
                          </div>
                          <p className="mt-0.5 text-[12px] leading-[1.45] text-bone-dim">
                            {mod.outcome}
                          </p>
                          <div className="mt-2 flex flex-wrap items-center gap-2 text-[10.5px] tracking-[0.08em]">
                            <span
                              className={
                                "font-semibold " +
                                (isActive ? "text-bone" : "text-grey")
                              }
                            >
                              +{formatZar(mod.priceZar)}
                            </span>
                            <span className="text-hairline-hover">·</span>
                            <span className="text-grey">
                              +{mod.days} {mod.days === 1 ? "day" : "days"}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Uiverse Holo Toggle Switch */}
                      <span
                        aria-hidden="true"
                        className="sl-holo-track"
                        data-on={isActive ? "true" : "false"}
                        data-accent={mod.accent}
                      >
                        <span className="sl-holo-thumb">
                          <span className="sl-holo-core" />
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RIGHT COLUMN: Live Glowing System Map + Ticking ZAR Estimate & Timeline */}
            <div className="flex flex-col justify-between gap-5 p-4 sm:p-6">
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-[10.5px] tracking-[0.18em] text-grey">2. LIVE SYSTEM MAP</span>
                  <span className="rounded-full border border-hairline bg-ink px-2.5 py-0.5 text-[10px] tracking-[0.12em] text-emerald">
                    {selected.length > 0 ? "CONNECTED" : "STANDBY"}
                  </span>
                </div>

                {/* Live Animated SVG System Architecture Map */}
                <div className="relative overflow-hidden rounded-[12px] border border-hairline bg-[#070707]">
                  <svg
                    viewBox="0 0 560 320"
                    className="block h-auto w-full"
                    role="img"
                    aria-label={`Live system map with ${selected.length} active modules connected to Sabela Core`}
                  >
                    <defs>
                      <radialGradient id="slCoreGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#e04a3a" stopOpacity="0.34" />
                        <stop offset="60%" stopColor="#e04a3a" stopOpacity="0.08" />
                        <stop offset="100%" stopColor="#e04a3a" stopOpacity="0" />
                      </radialGradient>
                      <pattern id="slMapGrid" width="28" height="28" patternUnits="userSpaceOnUse">
                        <path
                          d="M 28 0 L 0 0 0 28"
                          fill="none"
                          stroke="rgba(255,255,255,0.035)"
                          strokeWidth="1"
                        />
                      </pattern>
                    </defs>

                    <rect width="560" height="320" fill="url(#slMapGrid)" />
                    <circle cx="280" cy="160" r="118" fill="url(#slCoreGlow)" />

                    {/* Subtle concentric radar rings */}
                    <circle
                      cx="280"
                      cy="160"
                      r="68"
                      fill="none"
                      stroke="rgba(255,255,255,0.06)"
                      strokeDasharray="3 5"
                    />
                    <circle
                      cx="280"
                      cy="160"
                      r="128"
                      fill="none"
                      stroke="rgba(255,255,255,0.04)"
                    />

                    {/* Conduits from each satellite node to SABELA CORE (280, 160) */}
                    {CONFIGURATOR_MODULES.map((mod) => {
                      const isActive = selected.includes(mod.id);
                      const color = accentColorHex(mod.accent);
                      const midX = (mod.mapX + 280) / 2;
                      const ctrlY = mod.mapY < 160 ? mod.mapY + 26 : mod.mapY > 160 ? mod.mapY - 26 : 160;
                      const d = `M ${mod.mapX} ${mod.mapY} Q ${midX} ${ctrlY} 280 160`;

                      return (
                        <g key={`wire-${mod.id}`}>
                          <path
                            d={d}
                            fill="none"
                            stroke={isActive ? color : "rgba(255,255,255,0.09)"}
                            strokeOpacity={isActive ? 0.28 : 1}
                            strokeWidth={isActive ? 2.4 : 1.1}
                          />
                          {isActive && (
                            <path
                              d={d}
                              fill="none"
                              stroke={color}
                              strokeWidth="2"
                              strokeLinecap="round"
                              className="sl-map-wire-active"
                            />
                          )}
                        </g>
                      );
                    })}

                    {/* Central SABELA CORE Hub */}
                    <g>
                      <circle
                        cx="280"
                        cy="160"
                        r="48"
                        fill="none"
                        stroke="rgba(224, 74, 58, 0.45)"
                        strokeWidth="1.2"
                        strokeDasharray="10 6 3 6"
                        className="sl-map-core-orbit"
                      />
                      <circle
                        cx="280"
                        cy="160"
                        r="39"
                        fill="#100e0e"
                        stroke={selected.length > 0 ? "#e04a3a" : "#302d2b"}
                        strokeWidth="1.8"
                      />
                      <text
                        x="280"
                        y="154"
                        textAnchor="middle"
                        fill="#f2efe9"
                        fontSize="10"
                        fontWeight="700"
                        letterSpacing="1.8"
                      >
                        SABELA
                      </text>
                      <text
                        x="280"
                        y="167"
                        textAnchor="middle"
                        fill="#e04a3a"
                        fontSize="9"
                        fontWeight="700"
                        letterSpacing="2.2"
                      >
                        CORE
                      </text>
                      <text
                        x="280"
                        y="181"
                        textAnchor="middle"
                        fill="#a9a5a0"
                        fontSize="8"
                        letterSpacing="1"
                      >
                        {selected.length} ACTIVE
                      </text>
                    </g>

                    {/* Satellite Module Nodes */}
                    {CONFIGURATOR_MODULES.map((mod) => {
                      const isActive = selected.includes(mod.id);
                      const color = accentColorHex(mod.accent);
                      return (
                        <g
                          key={`node-${mod.id}`}
                          onClick={() => toggleModule(mod.id)}
                          style={{ cursor: "pointer" }}
                        >
                          {isActive && (
                            <rect
                              x={mod.mapX - 66}
                              y={mod.mapY - 24}
                              width="132"
                              height="48"
                              rx="11"
                              fill={color}
                              fillOpacity="0.14"
                              className="sl-map-node-halo"
                            />
                          )}
                          <rect
                            x={mod.mapX - 62}
                            y={mod.mapY - 20}
                            width="124"
                            height="40"
                            rx="9"
                            fill={isActive ? "#131111" : "#0b0a0a"}
                            stroke={isActive ? color : "#262322"}
                            strokeWidth={isActive ? 1.6 : 1}
                          />
                          <circle
                            cx={mod.mapX - 46}
                            cy={mod.mapY}
                            r="4"
                            fill={isActive ? color : "#3a3634"}
                          />
                          <text
                            x={mod.mapX - 36}
                            y={mod.mapY - 2}
                            fill={isActive ? "#f2efe9" : "#74706b"}
                            fontSize="10.5"
                            fontWeight="600"
                          >
                            {mod.shortLabel}
                          </text>
                          <text
                            x={mod.mapX - 36}
                            y={mod.mapY + 11}
                            fill={isActive ? color : "#56524e"}
                            fontSize="8"
                            letterSpacing="1.1"
                          >
                            {isActive ? mod.flowTag : "OFF"}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>

              {/* Ticking ZAR Estimate + Kickoff Slot Card */}
              <div className="rounded-[12px] border border-hairline bg-[#0f0d0d] p-4 sm:p-5">
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-hairline pb-4">
                  <div>
                    <div className="text-[10px] tracking-[0.18em] text-grey">ESTIMATED BUILD INVESTMENT</div>
                    <div
                      className="mt-1 font-display text-[clamp(30px,4vw,42px)] leading-none font-extrabold tracking-[-0.02em] text-bone"
                      style={{ fontVariantNumeric: "tabular-nums" }}
                    >
                      {formatZar(animatedZar)}
                    </div>
                  </div>
                  <div className="text-left sm:text-right">
                    <div className="text-[10px] tracking-[0.18em] text-grey">ESTIMATED DELIVERY</div>
                    <div className="mt-1 font-display text-[22px] leading-none font-bold text-emerald">
                      {summary.timelineLabel}
                    </div>
                  </div>
                </div>

                {/* Live Delivery Timeline Bar */}
                <div className="mt-4">
                  <div className="mb-1.5 flex items-center justify-between text-[10px] tracking-[0.14em] text-grey">
                    <span>SCOPE</span>
                    <span>BUILD</span>
                    <span>LAUNCH</span>
                  </div>
                  <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-ink p-[2px]">
                    <div
                      className="h-full rounded-l-full bg-amber transition-all duration-300"
                      style={{ width: `${summary.phases[0].sharePct}%` }}
                    />
                    <div
                      className="mx-[2px] h-full bg-signal transition-all duration-300"
                      style={{ width: `${summary.phases[1].sharePct}%` }}
                    />
                    <div
                      className="h-full rounded-r-full bg-emerald transition-all duration-300"
                      style={{ width: `${summary.phases[2].sharePct}%` }}
                    />
                  </div>
                </div>

                {/* Kickoff Slot Callout */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-[9px] border border-signal/30 bg-signal/8 px-3.5 py-2.5">
                  <div>
                    <div className="text-[11px] font-semibold text-bone">
                      Kickoff &amp; Prototype Slot: {formatZar(KICKOFF_FEE_ZAR)}
                    </div>
                    <div className="text-[11px] text-bone-dim">
                      Credited in full toward your build · Unlocks your private client workspace
                    </div>
                  </div>
                  <span className="rounded-full border border-signal/40 bg-signal/15 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.1em] text-signal">
                    100% CREDITED
                  </span>
                </div>

                {/* Primary CTA */}
                <button
                  type="button"
                  disabled={selected.length === 0}
                  onClick={openCaptureDrawer}
                  className="sl-cfg-cta mt-4 min-h-[48px] w-full cursor-pointer px-5 py-3 text-[12.5px] tracking-[0.12em]"
                >
                  <span>GENERATE MY BLUEPRINT &amp; LOCK SLOT →</span>
                </button>
                {selected.length === 0 && (
                  <p className="mt-2 text-center text-[11.5px] text-amber">
                    Switch on at least one module above to generate your blueprint.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* INLINE STEP A: Quick 4-Field Blueprint Capture Drawer */}
          {stage === "capture" && (
            <div ref={drawerRef} className="border-t border-signal/35 bg-[#110e0e] p-5 sm:p-7">
              <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="text-[10.5px] tracking-[0.18em] text-signal">
                    STEP 1 OF 2 // GENERATE YOUR BLUEPRINT
                  </div>
                  <h3 className="mt-1 font-display text-[clamp(20px,2.5vw,28px)] font-bold text-bone">
                    Where should we attach your {formatZar(summary.totalZar)} blueprint?
                  </h3>
                  <p className="mt-1 text-[12.5px] text-bone-dim">
                    Takes 20 seconds. You&rsquo;ll get your reference code, tailored 3-phase roadmap, and instant
                    Paystack slot-lock option right here.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStage("configure")}
                  className="cursor-pointer rounded-[8px] border border-hairline px-3 py-1.5 text-[11px] text-grey transition-colors hover:border-hairline-hover hover:text-bone"
                >
                  Edit modules
                </button>
              </div>

              <form onSubmit={handleGenerateBlueprint} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5">
                  <span className="text-[10.5px] tracking-[0.14em] text-grey">BUSINESS / BRAND NAME *</span>
                  <input
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g. Glow Studio Bloemfontein"
                    className="min-h-[44px] rounded-[9px] border border-hairline bg-ink px-3.5 py-2.5 text-[14px] text-bone focus:border-signal/60"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-[10.5px] tracking-[0.14em] text-grey">YOUR NAME *</span>
                  <input
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="e.g. Thabo Mokoena"
                    className="min-h-[44px] rounded-[9px] border border-hairline bg-ink px-3.5 py-2.5 text-[14px] text-bone focus:border-signal/60"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-[10.5px] tracking-[0.14em] text-grey">WHATSAPP NUMBER *</span>
                  <input
                    required
                    type="tel"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="e.g. 072 345 6789"
                    className="min-h-[44px] rounded-[9px] border border-hairline bg-ink px-3.5 py-2.5 text-[14px] text-bone focus:border-signal/60"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-[10.5px] tracking-[0.14em] text-grey">EMAIL ADDRESS *</span>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@yourbusiness.co.za"
                    className="min-h-[44px] rounded-[9px] border border-hairline bg-ink px-3.5 py-2.5 text-[14px] text-bone focus:border-signal/60"
                  />
                </label>

                <label className="flex flex-col gap-1.5 sm:col-span-2">
                  <span className="text-[10.5px] tracking-[0.14em] text-grey">
                    ANYTHING ELSE WE SHOULD KNOW? (OPTIONAL)
                  </span>
                  <input
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Optional: target launch date, existing website link, or special request"
                    className="min-h-[44px] rounded-[9px] border border-hairline bg-ink px-3.5 py-2.5 text-[14px] text-bone focus:border-signal/60"
                  />
                </label>

                {formError && (
                  <div className="rounded-[8px] border border-signal/50 bg-signal/10 px-3.5 py-2.5 text-[12.5px] text-signal sm:col-span-2">
                    {formError}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1 sm:col-span-2">
                  <span className="text-[11.5px] text-grey">
                    {selected.length} modules · {formatZar(summary.totalZar)} · {summary.timelineLabel}
                  </span>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="sl-cfg-cta min-h-[46px] cursor-pointer px-6 py-2.5 text-[12px] tracking-[0.12em]"
                  >
                    {submitting ? "BUILDING YOUR BLUEPRINT…" : "REVEAL MY BLUEPRINT →"}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* INLINE STEP B: Generated Blueprint Confirmation + Paystack Slot Lock */}
          {stage === "confirmed" && blueprint && (
            <div ref={drawerRef} className="border-t border-emerald/40 bg-[#0d1210] p-5 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-hairline pb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full border border-emerald/50 bg-emerald/15 px-3 py-0.5 text-[10.5px] font-semibold tracking-[0.14em] text-emerald">
                      BLUEPRINT READY · {blueprint.referenceCode}
                    </span>
                    {payState === "paid" && (
                      <span className="rounded-full border border-emerald bg-emerald px-3 py-0.5 text-[10.5px] font-bold tracking-[0.12em] text-ink">
                        SLOT LOCKED · KICKOFF PAID
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2.5 font-display text-[clamp(22px,2.8vw,32px)] font-extrabold text-bone">
                    {blueprint.businessName} — Tailored System Blueprint
                  </h3>
                  <p className="mt-1 text-[13px] text-bone-dim">
                    Prepared for {blueprint.contactName} · Estimate{" "}
                    <strong className="text-bone">{formatZar(blueprint.estimateZar)}</strong> · Delivery{" "}
                    <strong className="text-emerald">{blueprint.timelineLabel}</strong>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStage("configure")}
                  className="cursor-pointer rounded-[8px] border border-hairline px-3 py-1.5 text-[11px] text-grey transition-colors hover:border-hairline-hover hover:text-bone"
                >
                  Adjust modules
                </button>
              </div>

              {/* 3-Phase Build Roadmap */}
              <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
                {blueprint.phases.map((phase) => (
                  <div
                    key={phase.step}
                    className="rounded-[10px] border border-hairline bg-ink/80 p-4"
                  >
                    <div className="flex items-center justify-between text-[10px] tracking-[0.16em]">
                      <span className="text-signal">PHASE {phase.step}</span>
                      <span className="text-grey">{phase.window}</span>
                    </div>
                    <div className="mt-1.5 font-sans-ui text-[14px] font-semibold text-bone">
                      {phase.title}
                    </div>
                    <p className="mt-1.5 text-[12px] leading-[1.55] text-bone-dim">{phase.summary}</p>
                  </div>
                ))}
              </div>

              {/* Three Clear Next Actions */}
              <div className="mt-6 grid grid-cols-1 gap-3 lg:grid-cols-3">
                {/* 1. Paystack Kickoff & Portal Unlock */}
                <div className="flex flex-col justify-between rounded-[11px] border border-signal/45 bg-[#161010] p-4">
                  <div>
                    <div className="text-[10px] tracking-[0.16em] text-signal">OPTION 1 // FASTEST START</div>
                    <div className="mt-1 font-sans-ui text-[15px] font-semibold text-bone">
                      Lock Slot &amp; Unlock Portal
                    </div>
                    <p className="mt-1 text-[12px] leading-[1.5] text-bone-dim">
                      Pay the {formatZar(blueprint.kickoffZar)} kickoff slot via Paystack (credited 100% toward
                      your build) to reserve your build window and unlock your client workspace.
                    </p>
                  </div>
                  <div className="mt-4">
                    {payState === "paid" ? (
                      <Link
                        href="/login"
                        className="inline-flex min-h-[44px] w-full items-center justify-center rounded-[9px] bg-emerald px-4 py-2.5 text-[11.5px] font-bold tracking-[0.1em] text-ink transition-opacity hover:opacity-90"
                      >
                        OPEN CLIENT PORTAL →
                      </Link>
                    ) : (
                      <button
                        type="button"
                        disabled={payBusy}
                        onClick={() => void handlePaystackKickoff()}
                        className="sl-cfg-cta min-h-[44px] w-full cursor-pointer px-4 py-2.5 text-[11.5px] tracking-[0.1em]"
                      >
                        {payBusy ? "OPENING PAYSTACK…" : `PAY ${formatZar(blueprint.kickoffZar)} KICKOFF →`}
                      </button>
                    )}
                    {payMessage && (
                      <p
                        className={
                          "mt-2 text-[11.5px] " +
                          (payState === "error" ? "text-amber" : "text-emerald")
                        }
                      >
                        {payMessage}
                      </p>
                    )}
                  </div>
                </div>

                {/* 2. Send Blueprint on WhatsApp */}
                <div className="flex flex-col justify-between rounded-[11px] border border-hairline bg-ink/80 p-4">
                  <div>
                    <div className="text-[10px] tracking-[0.16em] text-emerald">OPTION 2 // DIRECT CHAT</div>
                    <div className="mt-1 font-sans-ui text-[15px] font-semibold text-bone">
                      Send Blueprint on WhatsApp
                    </div>
                    <p className="mt-1 text-[12px] leading-[1.5] text-bone-dim">
                      Open WhatsApp with your exact reference code, selected modules and ZAR estimate pre-filled
                      for a quick 15-minute scope check.
                    </p>
                  </div>
                  <a
                    href={buildWhatsappHref(blueprint)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-[9px] border border-emerald/50 bg-emerald/12 px-4 py-2.5 text-[11.5px] font-semibold tracking-[0.1em] text-emerald transition-colors hover:bg-emerald/20"
                  >
                    SEND ON WHATSAPP →
                  </a>
                </div>

                {/* 3. Copy Summary & Sign In to Client Portal */}
                <div className="flex flex-col justify-between rounded-[11px] border border-hairline bg-ink/80 p-4">
                  <div>
                    <div className="text-[10px] tracking-[0.16em] text-grey">OPTION 3 // SAVE OR SIGN IN</div>
                    <div className="mt-1 font-sans-ui text-[15px] font-semibold text-bone">
                      Copy Summary &amp; Workspace
                    </div>
                    <p className="mt-1 text-[12px] leading-[1.5] text-bone-dim">
                      Keep a copy of your blueprint for your team, or sign in to your SabelaLogic Client Portal
                      once your workspace invite arrives.
                    </p>
                  </div>
                  <div className="mt-4 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => void copyBlueprintSummary()}
                      className="min-h-[40px] w-full cursor-pointer rounded-[9px] border border-hairline bg-ink-raised px-4 py-2 text-[11px] font-medium tracking-[0.1em] text-bone transition-colors hover:border-hairline-hover"
                    >
                      {copiedSummary ? "BLUEPRINT COPIED ✓" : "COPY BLUEPRINT SUMMARY"}
                    </button>
                    <Link
                      href="/login"
                      className="inline-flex min-h-[38px] w-full items-center justify-center rounded-[9px] text-[11px] tracking-[0.1em] text-bone-dim transition-colors hover:text-bone"
                    >
                      Sign in to Client Portal →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
