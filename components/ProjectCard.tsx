import Image from "next/image";
import type { Project, Thumb } from "@/data/projects";

function Thumbnail({ variant }: { variant: Thumb }) {
  switch (variant) {
    case "target":
      return (
        <div
          className="size-28 rounded-full"
          style={{
            background:
              "radial-gradient(circle, var(--color-accent) 0 18%, #1a1f27 18% 36%, #e8eaed 36% 54%, #1a1f27 54% 72%, var(--color-accent) 72% 100%)",
          }}
        />
      );
    case "rows":
      return (
        <div className="flex w-[70%] flex-col gap-2.5">
          <div className="h-7 rounded-md bg-accent" />
          <div className="h-7 w-3/4 rounded-md bg-line" />
          <div className="h-7 w-1/2 rounded-md bg-[#232933]" />
        </div>
      );
    case "dots":
      return (
        <div className="flex gap-3.5">
          <div className="size-14 rounded-full bg-accent" />
          <div className="size-14 rounded-full bg-[#e8eaed]" />
          <div className="size-14 rounded-full bg-line" />
        </div>
      );
    case "grid":
      return (
        <div className="grid grid-cols-2 gap-3">
          <div className="h-12 w-16 rounded-lg bg-accent" />
          <div className="h-12 w-16 rounded-lg bg-line" />
          <div className="h-12 w-16 rounded-lg bg-line" />
          <div className="h-12 w-16 rounded-lg bg-[#e8eaed]" />
        </div>
      );
    case "progress":
      return (
        <div className="flex w-[70%] flex-col gap-3.5">
          <div className="h-3 rounded-md bg-line">
            <div className="h-3 w-[65%] rounded-md bg-accent" />
          </div>
          <div className="h-3 w-4/5 rounded-md bg-[#232933]" />
        </div>
      );
  }
}

export function ProjectCard({
  project,
  image,
}: {
  project: Project;
  image?: string;
}) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-line bg-card transition-colors hover:border-[#5a6270]">
      {image ? (
        <div className="relative aspect-[2/1] bg-thumb">
          <Image
            src={image}
            alt={`Preview of ${project.name}`}
            fill
            sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
            className="object-cover object-top"
          />
        </div>
      ) : (
        <div
          className="flex aspect-[2/1] items-center justify-center bg-thumb"
          aria-hidden="true"
        >
          <Thumbnail variant={project.thumb} />
        </div>
      )}
      <div className="flex flex-col gap-3 p-6">
        <h3 className="font-display text-[22px] font-bold text-white">
          {project.name}
        </h3>
        <p className="text-[15px] leading-relaxed text-muted">
          {project.description}
        </p>
        <p className="text-[13px] text-faint">{project.tech}</p>
        <div className="flex gap-5 text-[15px] font-semibold">
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            Live site
          </a>
          <a
            href={project.source}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            Source
          </a>
        </div>
      </div>
    </article>
  );
}
