import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getDb } from "@/lib/db";
import { getCustomerFromSession, isAdmin, SESSION_COOKIE } from "@/lib/auth";
import { AcceptanceForm } from "@/components/acceptance/AcceptanceForm";

export const metadata: Metadata = {
  title: "Engagement Welcome — Sabela Logic",
  robots: { index: false, follow: false },
};

export default async function AcceptancePage() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  const db = await getDb();
  const customer = await getCustomerFromSession(db, token);

  if (!customer) redirect("/login");
  if (isAdmin(customer)) redirect("/admin");
  if (customer.onboarding_accepted) redirect("/portal");

  const project = await db
    .prepare("SELECT name, project_ref FROM projects WHERE customer_id = ? ORDER BY created_at DESC LIMIT 1")
    .bind(customer.id)
    .first<{ name: string; project_ref: string }>();

  return (
    <AcceptanceForm
      clientName={customer.name ?? "Client"}
      projectName={project?.name ?? "Your Digital Build"}
      projectRef={project?.project_ref || undefined}
    />
  );
}
