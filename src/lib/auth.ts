export const SESSION_COOKIE = "sl_session";
export const ADMIN_HOST = "admin.sabelalogic.co.za";
export const PUBLIC_ORIGIN = "https://sabelalogic.co.za";

/** True when the request arrived on the private admin subdomain. */
export function isAdminHost(host: string | null | undefined): boolean {
  if (!host) return false;
  return host.split(",")[0].trim().split(":")[0].toLowerCase() === ADMIN_HOST;

}
const SESSION_DAYS = 30;
const MAGIC_DAYS = 14;

export interface Customer {
  id: string;
  email: string;
  password_hash: string;
  name: string | null;
  role?: string | null;
  phone?: string | null;
  onboarding_accepted: number;
  onboarding_accepted_at: string | null;
  created_at: string;
}

export function isAdmin(customer: Customer | null | undefined): boolean {
  return Boolean(customer && customer.role === "admin");
}

/**
 * Normalizes South African and international phone numbers to a canonical digit form.
 * Examples:
 *  "082 000 0000" -> "0820000000"
 *  "+27 82 000 0000" -> "0820000000"
 *  "27820000000" -> "0820000000"
 */
export function normalizePhone(raw: string): string {
  const digits = raw.replace(/\D+/g, "");
  if (!digits) return "";
  if (digits.startsWith("27") && digits.length === 11) {
    return "0" + digits.slice(2);
  }
  if (digits.startsWith("0027") && digits.length === 13) {
    return "0" + digits.slice(4);
  }
  return digits;
}

export function parsePhoneList(raw: string | null | undefined): string[] {
  if (!raw) return [];
  return raw
    .split(/[,;/|]+/)
    .map((p) => normalizePhone(p))
    .filter((p) => p.length >= 9);
}

export async function findCustomerByIdentifier(db: D1Database, identifier: string): Promise<Customer | null> {
  const cleaned = identifier.trim();
  if (!cleaned) return null;

  if (cleaned.includes("@")) {
    const byEmail = await db
      .prepare("SELECT * FROM customers WHERE LOWER(email) = ?")
      .bind(cleaned.toLowerCase())
      .first<Customer>();
    return byEmail ?? null;
  }

  const targetPhone = normalizePhone(cleaned);
  if (targetPhone.length < 9) return null;

  const candidates = await db
    .prepare("SELECT * FROM customers WHERE phone IS NOT NULL AND phone != ''")
    .all<Customer>();

  for (const row of candidates.results ?? []) {
    const phones = parsePhoneList(row.phone);
    if (phones.includes(targetPhone)) {
      return row;
    }
  }
  return null;
}

function randomToken(byteLen = 32): string {
  const bytes = crypto.getRandomValues(new Uint8Array(byteLen));
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export async function hashToken(rawToken: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(rawToken));
  const bytes = new Uint8Array(digest);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

export async function createSession(db: D1Database, customerId: string): Promise<{ token: string; expiresAt: string }> {
  const token = randomToken(32);
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000).toISOString();
  await db
    .prepare("INSERT INTO sessions (token, customer_id, expires_at) VALUES (?, ?, ?)")
    .bind(token, customerId, expiresAt)
    .run();
  return { token, expiresAt };
}

export async function getCustomerFromSession(db: D1Database, token: string | undefined): Promise<Customer | null> {
  if (!token) return null;
  const session = await db
    .prepare("SELECT customer_id, expires_at FROM sessions WHERE token = ?")
    .bind(token)
    .first<{ customer_id: string; expires_at: string }>();
  if (!session) return null;
  if (new Date(session.expires_at).getTime() < Date.now()) {
    await db.prepare("DELETE FROM sessions WHERE token = ?").bind(token).run();
    return null;
  }
  const customer = await db.prepare("SELECT * FROM customers WHERE id = ?").bind(session.customer_id).first<Customer>();
  return customer ?? null;
}

export async function deleteSession(db: D1Database, token: string | undefined): Promise<void> {
  if (!token) return;
  await db.prepare("DELETE FROM sessions WHERE token = ?").bind(token).run();
}

export async function createMagicToken(
  db: D1Database,
  customerId: string,
): Promise<{ rawToken: string; expiresAt: string }> {
  const rawToken = randomToken(32);
  const tokenHash = await hashToken(rawToken);
  const expiresAt = new Date(Date.now() + MAGIC_DAYS * 24 * 60 * 60 * 1000).toISOString();
  await db
    .prepare("INSERT INTO magic_tokens (token_hash, customer_id, expires_at) VALUES (?, ?, ?)")
    .bind(tokenHash, customerId, expiresAt)
    .run();
  return { rawToken, expiresAt };
}

export async function resolveMagicToken(db: D1Database, rawToken: string): Promise<Customer | null> {
  if (!rawToken || rawToken.length < 16) return null;
  const tokenHash = await hashToken(rawToken);
  const row = await db
    .prepare("SELECT customer_id, expires_at FROM magic_tokens WHERE token_hash = ?")
    .bind(tokenHash)
    .first<{ customer_id: string; expires_at: string }>();
  if (!row) return null;
  if (new Date(row.expires_at).getTime() < Date.now()) {
    await db.prepare("DELETE FROM magic_tokens WHERE token_hash = ?").bind(tokenHash).run();
    return null;
  }
  await db
    .prepare("UPDATE magic_tokens SET used_at = ? WHERE token_hash = ?")
    .bind(new Date().toISOString(), tokenHash)
    .run();
  const customer = await db.prepare("SELECT * FROM customers WHERE id = ?").bind(row.customer_id).first<Customer>();
  return customer ?? null;
}
