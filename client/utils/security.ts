// Demo AES-GCM encryption helpers using Web Crypto
// NOTE: For production, store keys securely server-side. This is a demo to show DPDPA-aware encryption at-rest.

const TEXT_ENCODER = new TextEncoder();
const TEXT_DECODER = new TextDecoder();
const SALT = TEXT_ENCODER.encode("disaster360-demo-salt");
const ITER = 100000;

async function deriveKey(passphrase: string) {
  const baseKey = await crypto.subtle.importKey(
    "raw",
    TEXT_ENCODER.encode(passphrase),
    "PBKDF2",
    false,
    ["deriveKey"],
  );
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt: SALT, iterations: ITER, hash: "SHA-256" },
    baseKey,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}

export async function encryptJSON(data: unknown, passphrase: string) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveKey(passphrase);
  const enc = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    TEXT_ENCODER.encode(JSON.stringify(data)),
  );
  const out = new Uint8Array(iv.byteLength + enc.byteLength);
  out.set(iv, 0);
  out.set(new Uint8Array(enc), iv.byteLength);
  return btoa(String.fromCharCode(...out));
}

export async function decryptJSON<T>(base64: string, passphrase: string): Promise<T> {
  const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
  const iv = bytes.slice(0, 12);
  const data = bytes.slice(12);
  const key = await deriveKey(passphrase);
  const dec = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, data);
  return JSON.parse(TEXT_DECODER.decode(dec));
}

const STORAGE_PREFIX = "d360_sec_";
const PASS = "d360-demo-passphrase"; // demo only

export async function secureSet(key: string, value: unknown) {
  const enc = await encryptJSON(value, PASS);
  localStorage.setItem(STORAGE_PREFIX + key, enc);
}

export async function secureGet<T>(key: string): Promise<T | null> {
  const raw = localStorage.getItem(STORAGE_PREFIX + key);
  if (!raw) return null;
  try {
    return await decryptJSON<T>(raw, PASS);
  } catch {
    return null;
  }
}
