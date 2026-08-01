// Uses the Web Crypto API (not node:crypto) so this also works from Edge middleware.
const encoder = new TextEncoder();

export const SESSION_COOKIE_NAME = "tfqh_admin_session";
const SESSION_VALUE = "authenticated";

function getSecret() {
  return process.env.SESSION_SECRET || "dev-secret-change-me";
}

async function hmacHex(secret: string, value: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(value));
  return Array.from(new Uint8Array(signature))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function createSessionToken(): Promise<string> {
  const sig = await hmacHex(getSecret(), SESSION_VALUE);
  return `${SESSION_VALUE}.${sig}`;
}

export async function isValidSessionToken(token: string | undefined | null): Promise<boolean> {
  if (!token) return false;
  const separatorIndex = token.lastIndexOf(".");
  if (separatorIndex === -1) return false;
  const value = token.slice(0, separatorIndex);
  if (value !== SESSION_VALUE) return false;
  const expected = await createSessionToken();
  return expected === token;
}

export function checkPassword(password: string): boolean {
  return Boolean(process.env.ADMIN_PASSWORD) && password === process.env.ADMIN_PASSWORD;
}
