"use client";

import Link from "next/link";
import { useActionState } from "react";
import { THUMBS } from "@/data/projects";
import type { FormState } from "@/lib/validate";

const input =
  "w-full rounded-lg border border-line bg-card px-3 py-2.5 text-[15px] text-white placeholder:text-faint focus:border-accent";

function Field({
  label,
  name,
  hint,
  error,
  children,
}: {
  label: string;
  name: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-sm font-semibold text-white">
        {label}
      </label>
      {children}
      {hint && !error && <p id={`${name}-hint`} className="text-[13px] text-faint">{hint}</p>}
      {error && (
        <p id={`${name}-error`} role="alert" className="text-[13px] text-[#ff9d7a]">
          {error}
        </p>
      )}
    </div>
  );
}

export function ProjectForm({
  action,
  initial,
  submitLabel,
}: {
  action: (state: FormState, formData: FormData) => Promise<FormState>;
  initial: Record<string, string>;
  submitLabel: string;
}) {
  const [state, formAction, pending] = useActionState(action, { values: initial });
  const v = state.values ?? initial;
  const e = state.errors ?? {};
  const aria = (name: string) => ({
    "aria-invalid": e[name] ? true : undefined,
    "aria-describedby": e[name] ? `${name}-error` : `${name}-hint`,
  });

  return (
    <form action={formAction} className="flex max-w-2xl flex-col gap-5">
      <Field label="Name" name="name" error={e.name}>
        <input id="name" name="name" defaultValue={v.name} className={input} {...aria("name")} />
      </Field>
      <Field
        label="Slug"
        name="slug"
        hint="Used as the project’s ID. Leave empty to create it from the name."
        error={e.slug}
      >
        <input id="slug" name="slug" defaultValue={v.slug} className={input} {...aria("slug")} />
      </Field>
      <Field label="Description" name="description" hint="One or two sentences, up to 300 characters." error={e.description}>
        <textarea id="description" name="description" rows={3} defaultValue={v.description} className={input} {...aria("description")} />
      </Field>
      <Field label="Tech stack" name="tech" hint="For example: Next.js · TypeScript · Prisma" error={e.tech}>
        <input id="tech" name="tech" defaultValue={v.tech} className={input} {...aria("tech")} />
      </Field>
      <Field label="Live site link" name="live" error={e.live}>
        <input id="live" name="live" type="url" defaultValue={v.live} placeholder="https://" className={input} {...aria("live")} />
      </Field>
      <Field label="Source code link" name="source" error={e.source}>
        <input id="source" name="source" type="url" defaultValue={v.source} placeholder="https://github.com/" className={input} {...aria("source")} />
      </Field>
      <Field label="Card shape" name="thumb" hint="Shown when the project has no image." error={e.thumb}>
        <select id="thumb" name="thumb" defaultValue={v.thumb} className={input} {...aria("thumb")}>
          {THUMBS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </Field>
      <Field
        label="Image path (optional)"
        name="image"
        hint="A file in the public folder, for example /projects/my-project.png"
        error={e.image}
      >
        <input id="image" name="image" defaultValue={v.image} placeholder="/projects/my-project.png" className={input} {...aria("image")} />
      </Field>
      <label className="flex items-center gap-3 text-[15px] text-white">
        <input
          type="checkbox"
          name="published"
          defaultChecked={v.published === "on"}
          className="size-4 accent-[#ff8a5c]"
        />
        Show on the public site
      </label>

      {e.form && (
        <p role="alert" className="text-sm text-[#ff9d7a]">
          {e.form}
        </p>
      )}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={pending}
          className="min-h-11 rounded-lg bg-accent px-6 py-3 font-semibold text-ink hover:opacity-90 disabled:opacity-60"
        >
          {pending ? "Saving…" : submitLabel}
        </button>
        <Link
          href="/admin"
          className="inline-flex min-h-11 items-center rounded-lg border border-[#3a414d] px-6 py-3 font-semibold hover:border-[#5a6270]"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}
