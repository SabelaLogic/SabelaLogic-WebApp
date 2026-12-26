"use client";

import { SystemConfigurator } from "./SystemConfigurator";

export function GeneratorSection({
  eyebrow = "05 / LIVE SYSTEM CONFIGURATOR",
  compactHeader = false,
}: {
  eyebrow?: string;
  compactHeader?: boolean;
}) {
  return (
    <section
      id="generator"
      className="border-b border-hairline px-[clamp(16px,4vw,48px)] py-[clamp(56px,7vw,96px)]"
    >
      <SystemConfigurator eyebrow={eyebrow} compactHeader={compactHeader} />
    </section>
  );
}
