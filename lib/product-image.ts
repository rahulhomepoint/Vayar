import sharp from "sharp"
import type { Kind } from "@/lib/catalogue"

const formats = ["jpeg", "png", "webp", "avif", "heif"]

// Turns an uploaded photo into a WEBP the site can use, or null if it is not a
// readable photo. The original bytes are never stored or served.
export async function toProductImage(upload: File, kind: Kind): Promise<Buffer | null> {
  try {
    const input = Buffer.from(await upload.arrayBuffer())
    const { format } = await sharp(input).metadata()
    if (!format || !formats.includes(format)) return null
    if (kind === "chimney") {
      // Transparency is kept: the site shows chimneys on a wall photo.
      return await sharp(input)
        .rotate()
        .resize(1000, 1000, { fit: "inside", withoutEnlargement: true })
        .webp({ quality: 85 })
        .toBuffer()
    }
    // Same look as the existing parts: trimmed, centred on a white square.
    const flat = await sharp(input).rotate().flatten({ background: "#fff" }).png().toBuffer()
    const trimmed = await sharp(flat)
      .trim({ background: "#fff", threshold: 15 })
      .toBuffer()
      .catch(() => flat)
    return await sharp(trimmed)
      .resize(560, 560, { fit: "contain", background: "#fff" })
      .extend({ top: 40, bottom: 40, left: 40, right: 40, background: "#fff" })
      .webp({ quality: 85 })
      .toBuffer()
  } catch {
    return null
  }
}
