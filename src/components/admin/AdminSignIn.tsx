"use client";

import Image from "next/image";
import { useState } from "react";
import { Spinner } from "@/components/marketing/Spinner";

export function AdminSignIn() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim() || !password) {
      setError("Enter your email or phone number and your password to continue.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/svc/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: identifier.trim(), password }),
      });
      const data = (await res.json().catch(() => ({}))) as { redirectTo?: string; error?: string };
      if (!res.ok) {
        setBusy(false);
        setError(data.error ?? "Invalid email/phone or password.");
        return;
      }
      window.location.assign(data.redirectTo ?? "/");
    } catch {
      setBusy(false);
      setError("Could not reach the console right now. Try again shortly.");
    }
  };

  return (
    <div
      className="flex min-h-screen flex-col bg-ink font-display text-bone"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,.022) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.022) 1px, transparent 1px)",
        backgroundSize: "64px 64px",
      }}
    >
      <header className="flex h-[58px] items-center justify-between gap-4 border-b border-hairline px-5 sm:px-10">
        <div className="flex items-center gap-[11px]">
          <Image src="/brand/monogram.png" alt="Sabela Logic" width={18} height={28} priority className="block h-7 w-auto" />
          <span className="font-mono text-[13px] font-semibold tracking-[0.17em]">
            SABELA<span className="text-signal">.</span>LOGIC
          </span>
        </div>
        <span className="rounded-full border border-amber/35 bg-amber/10 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold tracking-[0.14em] text-amber">
          ADMIN
        </span>
      </header>

      <main id="main-content" className="flex flex-1 items-center justify-center px-5 py-10 sm:px-10">
        <div className="w-full max-w-[420px]">
          <div className="mb-6">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-signal/30 bg-signal/10 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-signal">
              <span className="h-1.5 w-1.5 rounded-full bg-signal" />
              PRIVATE ADMIN CONSOLE
            </div>
            <h1 className="font-display text-[34px] leading-[1.08] font-normal tracking-[-0.015em] text-bone sm:text-[42px]">
              Welcome back.
            </h1>
            <p className="mt-3 font-sans-ui text-[14px] leading-[1.7] text-bone-dim">
              Sign in to manage client builds, invoices and access links.
            </p>
          </div>

          <div className="sl-beam-frame shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
            <div className="sl-beam-inner p-6 sm:p-8">
              <form onSubmit={submit} className="flex flex-col gap-5" noValidate>
                <label className="flex flex-col gap-2">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-grey">EMAIL OR PHONE NUMBER</span>
                  <input
                    type="text"
                    inputMode="email"
                    value={identifier}
                    onChange={(e) => {
                      setIdentifier(e.target.value);
                      setError("");
                    }}
                    placeholder="name@example.com or 082 000 0000"
                    autoComplete="username"
                    autoCapitalize="none"
                    spellCheck={false}
                    className="sl-field w-full rounded-[8px] border border-hairline bg-ink px-3.5 py-[13px] font-sans-ui text-[16px] text-bone transition-colors focus:border-signal/70 sm:text-[14.5px]"
                  />
                </label>

                <label className="flex flex-col gap-2">
                  <span className="flex items-center justify-between gap-3 font-mono text-[10px] tracking-[0.16em] text-grey">
                    <span>PASSWORD</span>
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="font-mono text-[9.5px] tracking-[0.12em] text-amber transition-colors hover:text-bone"
                    >
                      {showPassword ? "HIDE" : "SHOW"}
                    </button>
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError("");
                    }}
                    placeholder="••••••••••••"
                    autoComplete="current-password"
                    className="sl-field w-full rounded-[8px] border border-hairline bg-ink px-3.5 py-[13px] font-sans-ui text-[16px] text-bone transition-colors focus:border-signal/70 sm:text-[14.5px]"
                  />
                </label>

                {error && (
                  <div
                    role="alert"
                    className="rounded-[8px] border border-signal/35 bg-signal/10 px-3.5 py-2.5 font-sans-ui text-[12.5px] leading-[1.55] text-signal"
                  >
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={busy}
                  className="sl-submit mt-1 flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-[8px] border-none bg-signal px-[22px] py-[14px] font-sans-ui text-[13.5px] font-semibold tracking-[0.05em] text-ink transition-all hover:bg-signal-hover disabled:opacity-60"
                >
                  {busy && <Spinner className="sl-spinner-ink" />}
                  {busy ? "SIGNING IN…" : "OPEN ADMIN CONSOLE →"}
                </button>
              </form>
            </div>
          </div>

          <p className="mt-5 text-center font-sans-ui text-[12.5px] text-grey">
            Clients sign in at{" "}
            <a href="https://sabelalogic.co.za/login" className="text-bone underline underline-offset-2 hover:text-signal">
              sabelalogic.co.za/login
            </a>
          </p>
        </div>
      </main>

      <footer className="flex flex-wrap justify-between gap-4 border-t border-hairline px-5 py-5 font-mono text-[10px] tracking-[0.16em] text-grey sm:px-10">
        <span>SABELALOGIC · ADMIN</span>
        <span>BLOEMFONTEIN, ZA</span>
      </footer>
    </div>
  );
}
