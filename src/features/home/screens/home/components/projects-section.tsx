import Image from "next/image";

import { cn } from "@/shared/lib/utils";

import { projects, type Project, type ProjectLogo } from "@/features/home/config/content";

function Logo({ logo, name, scale = 1 }: { logo: ProjectLogo; name: string; scale?: number }) {
  return (
    <Image
      src={logo.src}
      alt={name}
      width={logo.width}
      height={logo.height}
      style={{ height: Math.round(logo.displayHeight * scale) }}
      className={cn("w-auto max-w-[160px]", logo.mono !== false && "logo-mono")}
    />
  );
}

/** Caso em destaque: logo, o que a equipe fez e o link do produto. */
function FeaturedProject({ project }: { project: Project }) {
  return (
    <li className="flex flex-col border-border py-10 max-lg:border-t lg:border-l lg:px-10 lg:first:border-l-0 lg:first:pl-0">
      <div className="flex h-10 items-center">{project.logo ? <Logo logo={project.logo} name={project.name} /> : null}</div>
      <h3 className="sr-only">{project.name}</h3>
      <p className="mt-6 text-sm text-muted-foreground">
        {[project.segment, project.period].filter(Boolean).join(" · ")}
      </p>
      <p className="mt-5 text-base leading-normal text-muted-foreground">{project.work ?? project.product}</p>
      {project.tags ? (
        <p className="mt-5 text-xs font-semibold tracking-[0.08em] text-foreground uppercase">{project.tags.join(" · ")}</p>
      ) : null}
      {project.url ? (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="nav-link mt-auto inline-flex min-h-11 items-center self-start pt-6 text-sm font-semibold"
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

/** Célula do mural: só a marca, com link para o produto quando existe. */
function WallItem({ project }: { project: Project }) {
  const mark = project.logo ? (
    <Logo logo={project.logo} name={project.name} scale={0.9} />
  ) : (
    <span className="text-lg font-semibold tracking-[-0.01em]">{project.name}</span>
  );
  const cell = "logo-cell flex h-28 items-center justify-center px-6 max-sm:h-24";

  return (
    <li className="border-r border-b border-border">
      {project.url ? (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.name} (abre em nova aba)`}
          className={cn(cell, "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring")}
        >
          {mark}
        </a>
      ) : (
        <div className={cell}>{mark}</div>
      )}
    </li>
  );
}

/** Vitrine dos projetos da equipe: três casos em destaque e o mural com as outras empresas. */
export function ProjectsSection() {
  const featured = projects.items.filter((project) => project.featured);
  const others = projects.items.filter((project) => !project.featured);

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

      <ul className="relative z-1 mt-14 grid border-b border-border bg-background lg:grid-cols-3">
        {featured.map((project) => (
          <FeaturedProject key={project.name} project={project} />
        ))}
      </ul>

      <h3 className="mt-20 text-sm font-semibold tracking-[0.08em] text-muted-foreground uppercase">{projects.wallTitle}</h3>
      <ul className="relative z-1 mt-6 grid grid-cols-2 border-t border-l border-border bg-background sm:grid-cols-3 lg:grid-cols-4">
        {others.map((project) => (
          <WallItem key={project.name} project={project} />
        ))}
      </ul>
      <p className="mt-6 max-w-[60ch] text-sm leading-normal text-muted-foreground">{projects.note}</p>
    </section>
  );
}
