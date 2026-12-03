import fs from "node:fs";
import path from "node:path";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/projects";
import { services, site } from "@/data/site";

const wrap = "mx-auto w-full max-w-[1120px] px-8";
const btnPrimary =
  "inline-flex min-h-11 items-center rounded-lg bg-accent px-6 py-3 font-semibold text-ink hover:opacity-90";
const btnOutline =
  "inline-flex min-h-11 items-center rounded-lg border border-[#3a414d] px-6 py-3 font-semibold hover:border-[#5a6270]";

// A card shows a real screenshot when public/projects/<slug>.png exists,
// and falls back to the drawn shape when it does not.
const screenshots = new Set(
  projects
    .filter((p) =>
      fs.existsSync(path.join(process.cwd(), "public", "projects", `${p.slug}.png`)),
    )
    .map((p) => p.slug),
);

export default function Home() {
  return (
    <main id="top">
      <header className={`${wrap} flex flex-wrap items-center justify-between gap-4 py-6`}>
        <a href="#top" className="font-display text-xl font-bold text-white">
          {site.brand}
        </a>
        <nav className="flex gap-6 text-[15px] text-muted">
          <a href="#about" className="hover:text-white">About</a>
          <a href="#services" className="hover:text-white">Services</a>
          <a href="#work" className="hover:text-white">Work</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </nav>
      </header>

      <section className={`${wrap} grid items-center gap-12 pb-24 pt-16 md:grid-cols-2`}>
        <div className="flex flex-col gap-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">
            Software developer
          </p>
          <h1 className="font-display text-5xl font-bold leading-[1.05] text-white md:text-[56px]">
            {site.headline}
          </h1>
          <p className="max-w-[520px] text-lg leading-relaxed text-muted">
            {site.intro}
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#work" className={btnPrimary}>See my work</a>
            <a href="#contact" className={btnOutline}>Get in touch</a>
          </div>
        </div>
        <div className="flex justify-center" aria-hidden="true">
          <div
            className="aspect-square w-[300px] max-w-full rounded-full border border-line"
            style={{
              background:
                "radial-gradient(circle, var(--color-accent) 0 12%, #0e1116 12% 24%, #e8eaed 24% 36%, #0e1116 36% 48%, #2b313b 48% 60%, #0e1116 60% 72%, #1a1f27 72% 100%)",
            }}
          />
        </div>
      </section>

      <section id="about" className={`${wrap} flex flex-col gap-6 py-20`}>
        <h2 className="font-display text-4xl font-bold text-white">About me</h2>
        <div className="flex max-w-[640px] flex-col gap-4 text-[17px] leading-relaxed text-muted">
          {site.about.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </section>

      <section id="services" className="border-y border-[#232933] bg-panel">
        <div className={`${wrap} flex flex-col gap-10 py-20`}>
          <div className="flex flex-col gap-3">
            <h2 className="font-display text-4xl font-bold text-white">
              What I can do for you
            </h2>
            <p className="text-[17px] text-muted">Outcomes first, tools second.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {services.map((s) => (
              <div key={s.title} className="flex flex-col gap-3 rounded-xl border border-line p-7">
                <h3 className="font-display text-[21px] font-bold text-white">{s.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className={`${wrap} flex flex-col gap-10 py-20`}>
        <div className="flex flex-col gap-3">
          <h2 className="font-display text-4xl font-bold text-white">Selected work</h2>
          <p className="text-[17px] leading-relaxed text-muted">
            A few projects I’m proud of. Each links to the live site and the code.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard
              key={p.slug}
              project={p}
              image={screenshots.has(p.slug) ? `/projects/${p.slug}.png` : undefined}
            />
          ))}
        </div>
      </section>

      <section id="contact" className="border-t border-[#232933] bg-panel">
        <div className={`${wrap} flex flex-col items-start gap-6 py-20`}>
          <h2 className="font-display text-4xl font-bold text-white">
            Let’s build something together
          </h2>
          <p className="max-w-[520px] text-[17px] leading-relaxed text-muted">
            Open to freelance projects and full-time roles. Tell me what you’re
            working on and I’ll reply within {site.replyTime}.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={`mailto:${site.email}`} className={btnPrimary}>{site.email}</a>
            <a href={site.github} target="_blank" rel="noopener noreferrer" className={btnOutline}>GitHub</a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={btnOutline}>LinkedIn</a>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#232933] px-8 py-6 text-center text-sm text-faint">
        © {new Date().getFullYear()} {site.name} · {site.brand}
      </footer>
    </main>
  );
}
