"use client";

import { useActionState, useEffect } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ImageUpload } from "@/components/admin/image-upload";
import { SubmitButton } from "@/components/admin/submit-button";
import { updateSettingsAction, type SettingsFormState } from "@/app/admin/settings/actions";
import type { SiteSettings } from "@/db/schema";

const initialState: SettingsFormState = {};

export function SettingsForm({ settings }: { settings: SiteSettings }) {
  const [state, formAction] = useActionState(updateSettingsAction, initialState);

  useEffect(() => {
    if (state.success) toast.success("Settings saved.");
    if (state.error) toast.error(state.error);
  }, [state]);

  return (
    <form action={formAction} className="space-y-10">
      {/* Personal info */}
      <section className="space-y-5 rounded-sm border border-border bg-card p-6">
        <h2 className="font-display text-lg font-bold uppercase tracking-tight">
          Personal info
        </h2>

        <ImageUpload
          name="avatarUrl"
          label="Photo"
          folder="avatar"
          aspect="square"
          defaultValue={settings.avatarUrl}
          required
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="name">Full name</Label>
            <Input id="name" name="name" defaultValue={settings.name} required />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="initials">Initials (used in nav/footer)</Label>
            <Input id="initials" name="initials" defaultValue={settings.initials} required />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="roles">Roles (one per line — rotates in the hero)</Label>
          <Textarea
            id="roles"
            name="roles"
            defaultValue={settings.roles.join("\n")}
            rows={4}
            required
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="tagline">Tagline (footer)</Label>
          <Input id="tagline" name="tagline" defaultValue={settings.tagline} required />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="bio">Short bio (hero intro)</Label>
          <Textarea id="bio" name="bio" defaultValue={settings.bio} rows={3} required />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="longBio">Long bio (About section — one paragraph per line)</Label>
          <Textarea
            id="longBio"
            name="longBio"
            defaultValue={settings.longBio.join("\n")}
            rows={6}
            required
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="location">Location</Label>
            <Input id="location" name="location" defaultValue={settings.location} required />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              defaultValue={settings.email}
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="phone">Phone (optional)</Label>
            <Input id="phone" name="phone" defaultValue={settings.phone ?? ""} />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="resumeUrl">Résumé URL</Label>
            <Input id="resumeUrl" name="resumeUrl" defaultValue={settings.resumeUrl} required />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="isAvailable">Availability</Label>
            <select
              id="isAvailable"
              name="isAvailable"
              defaultValue={String(settings.isAvailable)}
              className="h-11 w-full rounded-sm border border-border bg-surface px-3.5 text-sm outline-none focus-visible:border-foreground"
            >
              <option value="true">Available</option>
              <option value="false">Not available</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="availabilityLabel">Availability label</Label>
            <Input
              id="availabilityLabel"
              name="availabilityLabel"
              defaultValue={settings.availabilityLabel}
              required
            />
          </div>
        </div>
      </section>

      {/* SEO */}
      <section className="space-y-5 rounded-sm border border-border bg-card p-6">
        <h2 className="font-display text-lg font-bold uppercase tracking-tight">SEO & meta</h2>

        <div className="space-y-1.5">
          <Label htmlFor="metaTitle">Meta title</Label>
          <Input id="metaTitle" name="metaTitle" defaultValue={settings.metaTitle} required />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="metaDescription">Meta description</Label>
          <Textarea
            id="metaDescription"
            name="metaDescription"
            defaultValue={settings.metaDescription}
            rows={2}
            required
          />
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="metaUrl">Production URL</Label>
            <Input
              id="metaUrl"
              name="metaUrl"
              defaultValue={settings.metaUrl}
              placeholder="https://yourname.dev"
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="metaLocale">Locale</Label>
            <Input id="metaLocale" name="metaLocale" defaultValue={settings.metaLocale} required />
          </div>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="metaKeywords">Keywords (comma-separated)</Label>
          <Input
            id="metaKeywords"
            name="metaKeywords"
            defaultValue={settings.metaKeywords.join(", ")}
          />
        </div>
        <ImageUpload
          name="metaOgImage"
          label="Social share image (OpenGraph, 1200×630 recommended)"
          folder="og"
          aspect="wide"
          defaultValue={settings.metaOgImage}
          required
        />
      </section>

      {/* Theme */}
      <section className="space-y-5 rounded-sm border border-border bg-card p-6">
        <h2 className="font-display text-lg font-bold uppercase tracking-tight">Theme</h2>

        <div className="grid gap-5 sm:grid-cols-3">
          <div className="space-y-1.5">
            <Label htmlFor="themeDefaultMode">Default mode</Label>
            <select
              id="themeDefaultMode"
              name="themeDefaultMode"
              defaultValue={settings.themeDefaultMode}
              className="h-11 w-full rounded-sm border border-border bg-surface px-3.5 text-sm outline-none focus-visible:border-foreground"
            >
              <option value="dark">Dark</option>
              <option value="light">Light</option>
              <option value="system">System</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="themeAccentColor">Accent color (HSL triplet)</Label>
            <Input
              id="themeAccentColor"
              name="themeAccentColor"
              defaultValue={settings.themeAccentColor}
              placeholder="30 15% 35%"
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="themeRadius">Corner radius</Label>
            <Input
              id="themeRadius"
              name="themeRadius"
              defaultValue={settings.themeRadius}
              placeholder="0.25rem"
              required
            />
          </div>
        </div>
        <p className="text-xs text-muted-foreground">
          Colors use space-separated HSL (no <code>hsl()</code> wrapper), e.g.{" "}
          <code>30 15% 35%</code>. Primary/foreground intentionally isn&apos;t
          configurable here — see the note in globals.css for why.
        </p>
      </section>

      <SubmitButton>Save settings</SubmitButton>
    </form>
  );
}
