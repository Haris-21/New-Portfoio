"use client";

import { useActionState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ImageUpload } from "@/components/admin/image-upload";
import { SubmitButton } from "@/components/admin/submit-button";
import type { ProjectFormState } from "@/app/admin/projects/actions";
import type { ProjectRow } from "@/db/schema";

const CATEGORIES = ["React", "Next.js", "AI", "Mobile", "Backend", "Full Stack"] as const;

interface ProjectFormProps {
  project?: ProjectRow;
  action: (
    prevState: ProjectFormState | undefined,
    formData: FormData
  ) => Promise<ProjectFormState>;
}

const initialState: ProjectFormState = {};

export function ProjectForm({ project, action }: ProjectFormProps) {
  const [state, formAction] = useActionState(action, initialState);

  return (
    <form action={formAction} className="space-y-6">
      <ImageUpload
        name="coverImage"
        label="Cover image"
        folder="projects"
        aspect="wide"
        defaultValue={project?.coverImage}
        required
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="title">Title</Label>
          <Input id="title" name="title" defaultValue={project?.title} required />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="slug">
            Slug <span className="text-muted-foreground">(used in the URL)</span>
          </Label>
          <Input
            id="slug"
            name="slug"
            defaultValue={project?.slug}
            placeholder="my-project-name"
            pattern="[a-z0-9-]+"
            required
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="summary">Summary (shown on the project card)</Label>
        <Textarea id="summary" name="summary" defaultValue={project?.summary} rows={2} required />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="description">Full description (one paragraph per line)</Label>
        <Textarea
          id="description"
          name="description"
          defaultValue={project?.description.join("\n")}
          rows={4}
          required
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="technologies">Technologies (comma-separated)</Label>
        <Input
          id="technologies"
          name="technologies"
          defaultValue={project?.technologies.join(", ")}
          required
        />
      </div>

      <fieldset className="space-y-2">
        <legend className="mb-1.5 text-sm font-medium">Categories</legend>
        <div className="flex flex-wrap gap-3">
          {CATEGORIES.map((cat) => (
            <label key={cat} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                name="categories"
                value={cat}
                defaultChecked={project?.categories.includes(cat)}
                className="h-4 w-4 accent-foreground"
              />
              {cat}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="flex items-center gap-2 text-sm">
        {/* Hidden default MUST come before the checkbox in DOM order: FormData
            preserves document order, and our parser takes the last value for
            a repeated key — so when checked, the checkbox's "true" (which
            comes second) correctly wins over this fallback. */}
        <input type="hidden" name="featured" value="false" />
        <input
          type="checkbox"
          name="featured"
          value="true"
          defaultChecked={project?.featured}
          className="h-4 w-4 accent-foreground"
        />
        Featured (shows a badge on the project card)
      </label>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="liveUrl">Live URL (optional)</Label>
          <Input id="liveUrl" name="liveUrl" defaultValue={project?.liveUrl ?? ""} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="githubUrl">GitHub URL (optional)</Label>
          <Input id="githubUrl" name="githubUrl" defaultValue={project?.githubUrl ?? ""} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="role">Your role (optional)</Label>
          <Input id="role" name="role" defaultValue={project?.role ?? ""} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="duration">Duration (optional)</Label>
          <Input id="duration" name="duration" defaultValue={project?.duration ?? ""} />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="challenge">Case study — the challenge (optional)</Label>
        <Textarea id="challenge" name="challenge" defaultValue={project?.challenge ?? ""} rows={3} />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="solution">Case study — the approach (optional)</Label>
        <Textarea id="solution" name="solution" defaultValue={project?.solution ?? ""} rows={3} />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="results">Case study — results (one per line, optional)</Label>
        <Textarea
          id="results"
          name="results"
          defaultValue={project?.results.join("\n")}
          rows={3}
        />
      </div>

      {state?.error && (
        <p role="alert" className="text-sm text-danger">
          {state.error}
        </p>
      )}

      <SubmitButton>{project ? "Save changes" : "Create project"}</SubmitButton>
    </form>
  );
}
