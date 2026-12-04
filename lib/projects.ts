import { THUMBS, projects as fallback, type Project, type Thumb } from "@/data/projects";
import { prisma } from "@/lib/db";

// Projects shown on the public site. If the database is not set up or cannot
// be reached, the starter list in data/projects.ts is shown instead.
export async function getPublishedProjects(): Promise<Project[]> {
  if (!process.env.DATABASE_URL) return fallback;
  try {
    const rows = await prisma.project.findMany({
      where: { published: true },
      orderBy: [{ position: "asc" }, { createdAt: "asc" }],
    });
    return rows.map((r) => ({
      slug: r.slug,
      name: r.name,
      description: r.description,
      tech: r.tech,
      live: r.live,
      source: r.source,
      thumb: (THUMBS as readonly string[]).includes(r.thumb) ? (r.thumb as Thumb) : "target",
      image: r.image,
    }));
  } catch {
    return fallback;
  }
}
