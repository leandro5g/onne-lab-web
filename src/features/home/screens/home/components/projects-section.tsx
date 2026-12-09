import Image from "next/image";

import { cn } from "@/shared/lib/utils";

import { projects, type Project } from "@/features/home/config/content";

function ProjectCard({ project }: { project: Project }) {
  return (
    <li className="project-card flex flex-col bg-surface p-7 max-sm:p-6">
      <div className="flex h-12 items-center">
        {project.logo ? (
          <Image
            src={project.logo.src}
            alt={project.name}
            width={project.logo.width}
            height={project.logo.height}
            style={{ height: project.logo.displayHeight }}
            className={cn("w-auto max-w-[180px]", project.logo.mono !== false && "logo-mono")}
          />
        ) : (
          <span className="text-2xl font-semibold tracking-[-0.02em]">{project.name}</span>
        )}
      </div>
      <h3 className="mt-6 text-item font-semibold">
        {project.logo ? project.name : <span className="sr-only">{project.name}</span>}
      </h3>
      {project.segment ? (
        <p className="text-sm text-muted-foreground">
          {project.segment}
          {project.period ? ` · ${project.period}` : null}
        </p>
      ) : null}
      {project.product ? <p className="mt-4 text-base leading-normal text-foreground">{project.product}</p> : null}
      {project.work ? <p className="mt-3 text-base leading-normal text-muted-foreground">{project.work}</p> : null}
      {project.tags ? (
        <ul aria-label="Tipo de projeto" className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
          <li key={tag} className="border border-border px-2.5 py-1 text-xs font-semibold tracking-wide text-foreground">
            {tag}
          </li>
          ))}
        </ul>
      ) : null}
      {project.url ? (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="nav-link mt-auto inline-flex min-h-11 items-center pt-6 text-sm font-semibold text-foreground"
        >
          {projects.linkLabel}
          <span className="sr-only">
            {" "}
            da {project.name} (abre em nova aba)
          </span>
        </a>
      ) : null}
    </li>
  );
}

/** Vitrine dos projetos da equipe: o maior destaque da página depois da primeira tela. */
export function ProjectsSection() {
  return (
    <section id="experiencia" aria-labelledby="projetos-titulo" className="section">
      {/* âncora antiga do site anterior */}
      <span id="projetos" aria-hidden="true" />
      <div className="column">
        <h2 id="projetos-titulo" className="section-title">
          {projects.title}
        </h2>
        <p className="mt-5 max-w-[48ch] text-lg leading-[1.55] text-muted-foreground">{projects.lead}</p>
      </div>
      <ul className="mt-14 grid gap-px bg-border sm:grid-cols-2 xl:grid-cols-3">
        {projects.items.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </ul>
      <p className="mt-6 max-w-[60ch] text-sm leading-normal text-muted-foreground">{projects.note}</p>
    </section>
  );
}
