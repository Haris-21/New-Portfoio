"use client";

import { useActionState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ImageUpload } from "@/components/admin/image-upload";
import { SubmitButton } from "@/components/admin/submit-button";
import type { BlogFormState } from "@/app/admin/blog/actions";
import type { BlogPostRow } from "@/db/schema";

interface BlogFormProps {
  post?: BlogPostRow;
  action: (prevState: BlogFormState | undefined, formData: FormData) => Promise<BlogFormState>;
}

const initialState: BlogFormState = {};

export function BlogForm({ post, action }: BlogFormProps) {
  const [state, formAction] = useActionState(action, initialState);
  const today = new Date().toISOString().slice(0, 10);

  return (
    <form action={formAction} className="space-y-5">
      <ImageUpload
        name="coverImage"
        label="Cover image"
        folder="blog"
        aspect="wide"
        defaultValue={post?.coverImage}
        required
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="title">Title</Label>
          <Input id="title" name="title" defaultValue={post?.title} required />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="slug">Slug (used in the URL)</Label>
          <Input
            id="slug"
            name="slug"
            defaultValue={post?.slug}
            placeholder="my-post-title"
            pattern="[a-z0-9-]+"
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="date">Date</Label>
          <Input id="date" name="date" type="date" defaultValue={post?.date ?? today} required />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="readingTime">Reading time</Label>
          <Input
            id="readingTime"
            name="readingTime"
            defaultValue={post?.readingTime ?? "5 min read"}
            required
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="excerpt">Excerpt (shown on the blog card)</Label>
        <Textarea id="excerpt" name="excerpt" defaultValue={post?.excerpt} rows={2} required />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="tags">Tags (comma-separated)</Label>
        <Input id="tags" name="tags" defaultValue={post?.tags.join(", ")} />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="content">Content (Markdown / MDX)</Label>
        <Textarea
          id="content"
          name="content"
          defaultValue={post?.content}
          rows={18}
          className="font-mono-ui text-[13px]"
          required
        />
      </div>

      <label className="flex items-center gap-2 text-sm">
        {/* Hidden default first so a checked box's "true" wins (see project-form.tsx). */}
        <input type="hidden" name="published" value="false" />
        <input
          type="checkbox"
          name="published"
          value="true"
          defaultChecked={post?.published ?? true}
          className="h-4 w-4 accent-foreground"
        />
        Published (unpublished posts are hidden from the site)
      </label>

      {state?.error && (
        <p role="alert" className="text-sm text-danger">
          {state.error}
        </p>
      )}

      <SubmitButton>{post ? "Save changes" : "Create post"}</SubmitButton>
    </form>
  );
}
