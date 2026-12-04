import Link from "next/link";
import { deleteProject, moveProject, toggleProject } from "@/app/admin/actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

const small =
  "rounded-md border border-line px-3 py-1.5 text-sm hover:border-[#5a6270] disabled:cursor-not-allowed disabled:opacity-40";

export default async function AdminHome() {
  const projects = await prisma.project.findMany({
    orderBy: [{ position: "asc" }, { createdAt: "asc" }],
  });

  return (
    <main className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-display text-3xl font-bold text-white">Projects</h1>
        <Link
          href="/admin/new"
          className="inline-flex min-h-11 items-center rounded-lg bg-accent px-5 py-2.5 font-semibold text-ink hover:opacity-90"
        >
          Add project
        </Link>
      </div>

      {projects.length === 0 ? (
        <p className="rounded-xl border border-line p-6 text-muted">
          No projects yet. Add one, or run <code className="text-white">npm run db:seed</code> to
          import your starter projects.
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {projects.map((p, i) => (
            <li
              key={p.id}
              className="flex flex-col gap-4 rounded-xl border border-line bg-card p-5 md:flex-row md:items-center md:justify-between"
            >
              <div className="flex min-w-0 flex-col gap-1">
                <div className="flex items-center gap-3">
                  <h2 className="font-display text-lg font-bold text-white">{p.name}</h2>
                  {!p.published && (
                    <span className="rounded-full border border-line px-2.5 py-0.5 text-xs text-faint">
                      Hidden
                    </span>
                  )}
                </div>
                <p className="truncate text-sm text-faint">{p.tech}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <form action={moveProject.bind(null, p.id, "up")}>
                  <button type="submit" disabled={i === 0} className={small} aria-label={`Move ${p.name} up`}>
                    Up
                  </button>
                </form>
                <form action={moveProject.bind(null, p.id, "down")}>
                  <button type="submit" disabled={i === projects.length - 1} className={small} aria-label={`Move ${p.name} down`}>
                    Down
                  </button>
                </form>
                <form action={toggleProject.bind(null, p.id)}>
                  <button type="submit" className={small}>
                    {p.published ? "Hide" : "Show"}
                  </button>
                </form>
                <Link href={`/admin/${p.id}`} className={small}>
                  Edit
                </Link>
                <form action={deleteProject.bind(null, p.id)}>
                  <DeleteButton name={p.name} />
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
