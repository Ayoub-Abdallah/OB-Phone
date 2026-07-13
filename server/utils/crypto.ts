/**
 * AES-GCM encryption for secrets stored at rest (R2 secret access key).
 * Uses WebCrypto (available in Node and Cloudflare Workers). The key is
 * derived from NUXT_STORAGE_SECRET, falling back to NUXT_SESSION_PASSWORD.
 */

async function deriveKey(): Promise<CryptoKey> {
  const secret =
    process.env.NUXT_STORAGE_SECRET || process.env.NUXT_SESSION_PASSWORD;
  if (!secret) {
    throw createError({
      statusCode: 500,
      message: 'NUXT_SESSION_PASSWORD must be set to encrypt stored secrets',
    });
  }
  const material = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    'PBKDF2',
    false,
    ['deriveKey']
  );
  return crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: new TextEncoder().encode('atlas-settings-secrets-v1'),
      iterations: 100_000,
      hash: 'SHA-256',
    },
    material,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

function toBase64(buf: ArrayBuffer | Uint8Array): string {
  const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary);
}

function fromBase64(b64: string): Uint8Array {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

/** Encrypt a secret; output format "v1:<iv b64>:<ciphertext b64>". */
export async function encryptSecret(plaintext: string): Promise<string> {
  const key = await deriveKey();
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ciphertext = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    new TextEncoder().encode(plaintext)
  );
  return `v1:${toBase64(iv)}:${toBase64(ciphertext)}`;
}

/** Decrypt a value produced by encryptSecret. */
export async function decryptSecret(stored: string): Promise<string> {
  const [version, ivB64, dataB64] = stored.split(':');
  if (version !== 'v1' || !ivB64 || !dataB64) {
    throw createError({ statusCode: 500, message: 'Unrecognized secret format' });
  }
  const key = await deriveKey();
  const plaintext = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: fromBase64(ivB64) },
    key,
    fromBase64(dataB64)
  );
  return new TextDecoder().decode(plaintext);
}
