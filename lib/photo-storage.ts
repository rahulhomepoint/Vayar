import { randomUUID } from "node:crypto"
import { AwsClient } from "aws4fetch"

// Photos uploaded in the admin panel live in a Cloudflare R2 bucket, and visitors
// load them straight from its public address. Settings are in .env.local.

const { R2_BUCKET_URL, R2_PUBLIC_URL, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY } = process.env

export const photoStorageConfigured = () =>
  Boolean(R2_BUCKET_URL && R2_PUBLIC_URL && R2_ACCESS_KEY_ID && R2_SECRET_ACCESS_KEY)

const publicPrefix = `${R2_PUBLIC_URL?.replace(/\/+$/, "")}/products/`

// The bucket refused the key: it is wrong, expired or may only read.
export class PhotoAccessError extends Error {}

async function send(name: string, init: { method: string; body?: BodyInit; headers?: Record<string, string> }) {
  const client = new AwsClient({
    accessKeyId: R2_ACCESS_KEY_ID!,
    secretAccessKey: R2_SECRET_ACCESS_KEY!,
    service: "s3",
    region: "auto",
    retries: 2,
  })
  const response = await client.fetch(`${R2_BUCKET_URL!.replace(/\/+$/, "")}/products/${name}`, {
    ...init,
    signal: AbortSignal.timeout(30_000),
  })
  if (response.ok) return
  const message = `R2 ${init.method} failed: ${response.status} ${await response.text()}`
  throw response.status === 401 || response.status === 403 ? new PhotoAccessError(message) : new Error(message)
}

// Returns the photo's public address. Every photo gets a new name, so browsers can keep it forever.
export async function storePhoto(webp: Buffer) {
  const name = `${randomUUID()}.webp`
  await send(name, {
    method: "PUT",
    body: new Uint8Array(webp),
    headers: { "Content-Type": "image/webp", "Cache-Control": "public, max-age=31536000, immutable" },
  })
  return publicPrefix + name
}

// Does nothing for photos that ship with the site. A failure only leaves an unused
// file in the bucket, so it is logged and does not stop the caller.
export async function removePhoto(address: string) {
  if (!photoStorageConfigured() || !address.startsWith(publicPrefix)) return
  try {
    await send(address.slice(publicPrefix.length), { method: "DELETE" })
  } catch (e) {
    console.error("Could not remove photo", address, e)
  }
}
