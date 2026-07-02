// Minimal signed-cookie session auth for the admin panel.
//
// There's no user database here — just one shared admin password
// (set via the ADMIN_PASSWORD env var). On successful login we hand
// out an HMAC-signed, expiring token stored in an httpOnly cookie.
//
// Uses the Web Crypto API (`crypto.subtle`) instead of Node's `crypto`
// module so this file works in both the Node.js runtime (route
// handlers) and the Edge runtime (middleware).

export const ADMIN_COOKIE_NAME = "admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days
export const ADMIN_COOKIE_MAX_AGE = SESSION_TTL_SECONDS;

function getSecret(): string {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret) {
    throw new Error(
      "ADMIN_SESSION_SECRET is not set. Add it to your .env.local file (see .env.example)."
    );
  }
  return secret;
}

function bufferToHex(buf: ArrayBuffer): string {
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function sign(value: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(getSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign("HMAC", key, enc.encode(value));
  return bufferToHex(signature);
}

/** Creates a new signed session token, valid for ADMIN_COOKIE_MAX_AGE seconds. */
export async function createSessionToken(): Promise<string> {
  const expires = Date.now() + SESSION_TTL_SECONDS * 1000;
  const signature = await sign(String(expires));
  return `${expires}.${signature}`;
}

/** Verifies a session token's signature and expiry. */
export async function verifySessionToken(
  token: string | undefined | null
): Promise<boolean> {
  if (!token) return false;

  const [expiresStr, signature] = token.split(".");
  if (!expiresStr || !signature) return false;

  const expires = Number(expiresStr);
  if (!Number.isFinite(expires) || expires < Date.now()) return false;

  const expected = await sign(expiresStr);
  if (expected.length !== signature.length) return false;

  // Constant-time comparison to avoid leaking the signature via timing.
  let mismatch = 0;
  for (let i = 0; i < expected.length; i++) {
    mismatch |= expected.charCodeAt(i) ^ signature.charCodeAt(i);
  }
  return mismatch === 0;
}
