import { THUMBS, type Thumb } from "@/data/projects";

export type ProjectInput = {
  name: string;
  slug: string;
  description: string;
  tech: string;
  live: string;
  source: string;
  thumb: Thumb;
  image: string | null;
  published: boolean;
};

export type FormState = {
  errors?: Record<string, string>;
  values?: Record<string, string>;
};

export function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

function isHttpUrl(v: string) {
  try {
    const u = new URL(v);
    return u.protocol === "https:" || u.protocol === "http:";
  } catch {
    return false;
  }
}

export function parseProjectForm(fd: FormData): {
  data: ProjectInput | null;
  state: FormState;
} {
  const get = (k: string) => String(fd.get(k) ?? "").trim();
  const values: Record<string, string> = {
    name: get("name"),
    slug: get("slug"),
    description: get("description"),
    tech: get("tech"),
    live: get("live"),
    source: get("source"),
    thumb: get("thumb"),
    image: get("image"),
    published: fd.get("published") === "on" ? "on" : "",
  };
  const errors: Record<string, string> = {};

  if (!values.name || values.name.length > 80) errors.name = "Enter a name (up to 80 characters).";

  const slug = values.slug || slugify(values.name);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slug.length > 60) {
    errors.slug = "Use lowercase letters, numbers and hyphens only (up to 60 characters).";
  }
  values.slug = slug;

  if (!values.description || values.description.length > 300) {
    errors.description = "Enter a description (up to 300 characters).";
  }
  if (!values.tech || values.tech.length > 120) {
    errors.tech = "Enter the tech stack (up to 120 characters).";
  }
  if (!isHttpUrl(values.live)) errors.live = "Enter a full link starting with https://";
  if (!isHttpUrl(values.source)) errors.source = "Enter a full link starting with https://";
  if (!(THUMBS as readonly string[]).includes(values.thumb)) {
    errors.thumb = "Choose one of the shapes.";
  }
  if (
    values.image &&
    !/^\/[A-Za-z0-9._\-/]+\.(png|jpe?g|webp)$/i.test(values.image)
  ) {
    errors.image = "Use a path like /projects/my-project.png, or leave it empty.";
  } else if (values.image.includes("..") || values.image.startsWith("//")) {
    errors.image = "Use a path like /projects/my-project.png, or leave it empty.";
  }

  if (Object.keys(errors).length > 0) return { data: null, state: { errors, values } };

  return {
    data: {
      name: values.name,
      slug,
      description: values.description,
      tech: values.tech,
      live: values.live,
      source: values.source,
      thumb: values.thumb as Thumb,
      image: values.image || null,
      published: values.published === "on",
    },
    state: { values },
  };
}
