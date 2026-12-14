import "server-only";
import fs from "node:fs/promises";
import path from "node:path";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/svg+xml", "image/gif"];
const MAX_SIZE_BYTES = 8 * 1024 * 1024; // 8MB

export class UploadError extends Error {}

function assertValidFile(file: File) {
  if (!ALLOWED_TYPES.includes(file.type)) {
    throw new UploadError(
      `Unsupported file type "${file.type}". Use JPEG, PNG, WebP, GIF, or SVG.`
    );
  }
  if (file.size > MAX_SIZE_BYTES) {
    throw new UploadError("File is too large — the limit is 8MB.");
  }
}

function safeFilename(originalName: string) {
  const ext = path.extname(originalName).toLowerCase() || ".jpg";
  const base = path
    .basename(originalName, path.extname(originalName))
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  const unique = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  return `${base || "image"}-${unique}${ext}`;
}

/**
 * Uploads an image and returns its public URL.
 *
 * - With BLOB_READ_WRITE_TOKEN set (production, once you've connected a
 *   Vercel Blob store): uploads to Vercel Blob, works correctly on
 *   serverless/read-only filesystems.
 * - Without it (local dev by default): writes to public/uploads/ so
 *   `npm run dev` works with zero cloud setup. This fallback does NOT work
 *   on Vercel's production filesystem (it's read-only at runtime) — it's a
 *   convenience for local development only. See README for connecting a
 *   real Blob store before deploying.
 */
export async function uploadImage(file: File, folder: string): Promise<string> {
  assertValidFile(file);
  const filename = `${folder}/${safeFilename(file.name)}`;

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    const { put } = await import("@vercel/blob");
    const blob = await put(filename, file, {
      access: "public",
      token: process.env.BLOB_READ_WRITE_TOKEN,
    });
    return blob.url;
  }

  const uploadsDir = path.join(process.cwd(), "public", "uploads", folder);
  await fs.mkdir(uploadsDir, { recursive: true });
  const buffer = Buffer.from(await file.arrayBuffer());
  const diskFilename = safeFilename(file.name);
  await fs.writeFile(path.join(uploadsDir, diskFilename), buffer);
  return `/uploads/${folder}/${diskFilename}`;
}

/**
 * Deletes a previously uploaded image, given the URL uploadImage returned.
 * Safe to call on URLs that were never uploaded through this module (e.g.
 * the seeded placeholder SVGs under /images/) — it just no-ops for those.
 */
export async function deleteImage(url: string): Promise<void> {
  if (url.includes("blob.vercel-storage.com") && process.env.BLOB_READ_WRITE_TOKEN) {
    const { del } = await import("@vercel/blob");
    await del(url, { token: process.env.BLOB_READ_WRITE_TOKEN });
    return;
  }

  if (url.startsWith("/uploads/")) {
    const filePath = path.join(process.cwd(), "public", url);
    await fs.unlink(filePath).catch(() => {
      // Already gone or never existed — fine, deletion is idempotent.
    });
  }
  // Anything else (seeded /images/*.svg placeholders, external URLs) is
  // left untouched — not ours to delete.
}
