import { createProject } from "@/app/admin/actions";
import { ProjectForm } from "@/components/admin/ProjectForm";

export default function NewProjectPage() {
  return (
    <main className="flex flex-col gap-8">
      <h1 className="font-display text-3xl font-bold text-white">Add project</h1>
      <ProjectForm
        action={createProject}
        initial={{ thumb: "target", published: "on" }}
        submitLabel="Add project"
      />
    </main>
  );
}
