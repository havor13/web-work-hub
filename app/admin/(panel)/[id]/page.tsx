import { notFound } from "next/navigation";
import { updateProject } from "@/app/admin/actions";
import { ProjectForm } from "@/components/admin/ProjectForm";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const p = await prisma.project.findUnique({ where: { id } });
  if (!p) notFound();

  return (
    <main className="flex flex-col gap-8">
      <h1 className="font-display text-3xl font-bold text-white">Edit {p.name}</h1>
      <ProjectForm
        action={updateProject.bind(null, p.id)}
        initial={{
          name: p.name,
          slug: p.slug,
          description: p.description,
          tech: p.tech,
          live: p.live,
          source: p.source,
          thumb: p.thumb,
          image: p.image ?? "",
          published: p.published ? "on" : "",
        }}
        submitLabel="Save changes"
      />
    </main>
  );
}
