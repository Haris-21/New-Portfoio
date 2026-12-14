"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ImagePlus, Loader2, X } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

type UploadFolder =
  | "avatar"
  | "projects"
  | "testimonials"
  | "certifications"
  | "blog"
  | "experience"
  | "og";

interface ImageUploadProps {
  name: string;
  label: string;
  folder: UploadFolder;
  defaultValue?: string;
  aspect?: "square" | "video" | "wide";
  required?: boolean;
}

const ASPECT_CLASS: Record<NonNullable<ImageUploadProps["aspect"]>, string> = {
  square: "aspect-square",
  video: "aspect-video",
  wide: "aspect-[16/10]",
};

/**
 * A file-input-backed image field: shows a preview, uploads immediately on
 * selection (via /api/admin/upload), and keeps the resulting URL in a
 * hidden input under `name` so it submits along with the rest of the form
 * exactly like a plain text field would.
 */
export function ImageUpload({
  name,
  label,
  folder,
  defaultValue,
  aspect = "video",
  required,
}: ImageUploadProps) {
  const [url, setUrl] = useState(defaultValue ?? "");
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);
      const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Upload failed");
      setUrl(data.url);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium">{label}</label>
      <input type="hidden" name={name} value={url} required={required} />

      <div
        className={cn(
          "group relative w-full overflow-hidden rounded-sm border border-dashed border-border bg-surface-2",
          ASPECT_CLASS[aspect]
        )}
      >
        {url ? (
          <>
            <Image src={url} alt="" fill sizes="400px" className="object-cover" />
            <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/50 opacity-0 transition-opacity group-hover:opacity-100">
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="rounded-sm bg-background px-3 py-1.5 text-xs font-medium"
              >
                Replace
              </button>
              <button
                type="button"
                onClick={() => setUrl("")}
                aria-label="Remove image"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-background text-danger"
              >
                <X className="size-4" />
              </button>
            </div>
          </>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
          >
            {uploading ? (
              <Loader2 className="size-6 animate-spin" />
            ) : (
              <>
                <ImagePlus className="size-6" />
                <span className="text-xs">Click to upload</span>
              </>
            )}
          </button>
        )}

        {uploading && url && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50">
            <Loader2 className="size-6 animate-spin text-white" />
          </div>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
}
