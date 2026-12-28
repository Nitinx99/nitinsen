import { Clock, ExternalLink, Github, Star, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";
import { portfolioContent } from "@/lib/content";

type ProjectActionProps = {
  href: string | null;
  label: string;
  soonLabel: string;
  icon: typeof Github;
  tone: "primary" | "outline";
  size: "lg" | "sm";
};

const sizeDims = {
  lg: "rounded-[2rem] px-7 py-3.5 text-base",
  sm: "rounded-[1.25rem] px-5 py-2.5 text-sm",
} as const;

const enabledTone = {
  primary:
    "border-4 border-foreground bg-primary text-primary-foreground shadow-brutal hover:-rotate-2 hover:scale-105 hover:bg-primary/90",
  outline:
    "border-4 border-foreground bg-card text-card-foreground shadow-brutal hover:rotate-2 hover:scale-105 hover:bg-foreground hover:text-background",
} as const;

function GithubHandleLink() {
  const { hero } = portfolioContent;

  return (
    <a
      href={hero.github}
      target="_blank"
      rel="noopener noreferrer"
      className="-mx-2 -my-2 inline-flex w-fit items-center gap-2 px-2 py-2 text-sm font-bold text-muted-foreground transition-colors duration-300 hover:text-primary"
    >
      <Github className="h-4 w-4" aria-hidden="true" />
      <span className="sr-only">{hero.name} on GitHub:</span>
      <span className="underline decoration-2 underline-offset-4">{hero.githubHandle}</span>
    </a>
  );
}

function ProjectAction({ href, label, soonLabel, icon: Icon, tone, size }: ProjectActionProps) {
  if (!href) {
    return (
      <span
        role="link"
        aria-disabled="true"
        title="Placeholder — add this link in src/lib/content.ts"
        className={`inline-flex cursor-not-allowed items-center justify-center gap-2.5 border-2 border-dashed border-foreground/40 bg-muted font-bold text-muted-foreground ${sizeDims[size]}`}
      >
        <Clock className="h-4 w-4" aria-hidden="true" />
        {soonLabel}
      </span>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 font-black transition-all duration-300 ${sizeDims[size]} ${enabledTone[tone]}`}
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
      {label}
    </a>
  );
}

const techTones = [
  "bg-primary/15 text-primary",
  "bg-secondary/15 text-secondary",
  "bg-accent/15 text-accent",
];

const backgroundDots = [
  { top: "8%", left: "6%" },
  { top: "24%", left: "88%" },
  { top: "46%", left: "12%" },
  { top: "68%", left: "72%" },
  { top: "86%", left: "30%" },
];

export function ProjectsSection() {
  const { projects, ui } = portfolioContent;
  const featuredProjects = projects.list.filter((project) => project.featured);
  const otherProjects = projects.list.filter((project) => !project.featured);

  return (
    <section id="projects" className="relative overflow-hidden bg-background px-4 py-24 md:py-32">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        {backgroundDots.map((dot, index) => (
          <div
            key={index}
            className={`absolute h-5 w-5 animate-pulse rounded-full opacity-40 ${
              index % 3 === 0 ? "bg-primary" : index % 3 === 1 ? "bg-secondary" : "bg-accent"
            }`}
            style={{
              top: dot.top,
              left: dot.left,
              animationDelay: `${index * 0.6}s`,
              animationDuration: "5s",
            }}
          />
        ))}
      </div>

      <div className="mx-auto max-w-7xl">
        <div className="relative mb-16 text-center md:mb-20">
          <div className="mb-8 inline-flex items-center rounded-[2rem] border-4 border-foreground bg-card px-6 py-3 text-sm font-black text-card-foreground shadow-brutal">
            <Star className="mr-2 h-5 w-5 text-primary" aria-hidden="true" />
            {projects.title}
            <Zap className="ml-2 h-5 w-5 text-accent" aria-hidden="true" />
          </div>
          <h2 className="mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-5xl leading-tight font-black text-transparent md:text-7xl">
            {projects.subtitle}
          </h2>
          <p className="mx-auto max-w-3xl text-lg font-medium text-muted-foreground md:text-xl">
            {projects.description}
          </p>
        </div>

        <div className="mb-16 grid gap-10 lg:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <article
              key={project.id}
              className="group relative overflow-hidden rounded-[2.5rem] border-4 border-foreground bg-card shadow-brutal transition-all duration-500 hover:-translate-y-2 hover:rotate-1"
            >
              <div className="absolute left-6 top-6 z-20 flex h-12 w-12 items-center justify-center rounded-[1.4rem] border-4 border-foreground bg-primary text-lg font-black text-primary-foreground shadow-brutal">
                {String(index + 1).padStart(2, "0")}
              </div>

              {project.metric && (
                <div className="absolute right-6 top-6 z-20 max-w-[14rem] rounded-[1.25rem] border-4 border-foreground bg-accent px-4 py-2 text-accent-foreground shadow-brutal">
                  <span className="block text-2xl leading-none font-black">
                    {project.metric.value}
                  </span>
                  <span className="mt-1 block text-sm leading-tight font-bold">
                    {project.metric.label}
                  </span>
                </div>
              )}

              <div className="relative h-72 overflow-hidden border-b-4 border-foreground md:h-80">
                <img
                  src={project.image}
                  alt={`${project.title} interface preview`}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="p-7 md:p-9">
                <h3 className="mb-3 text-2xl leading-snug font-black text-foreground transition-colors duration-300 group-hover:text-primary md:text-3xl">
                  {project.title}
                </h3>
                <div className="mb-5">
                  <GithubHandleLink />
                </div>
                <p className="mb-7 leading-relaxed font-medium text-muted-foreground md:text-lg">
                  {project.description}
                </p>

                <ul className="mb-8 flex flex-wrap gap-3">
                  {project.tech.map((tech, techIndex) => (
                    <li
                      key={tech}
                      className={`rounded-[1.25rem] border-2 border-foreground px-4 py-1.5 text-sm font-bold shadow-brutal transition-transform duration-300 hover:scale-105 ${
                        techTones[techIndex % techTones.length]
                      }`}
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-4">
                  <ProjectAction
                    href={project.live}
                    label={ui.buttons.liveDemo}
                    soonLabel="Demo soon"
                    icon={ExternalLink}
                    tone="primary"
                    size="lg"
                  />
                  <ProjectAction
                    href={project.github}
                    label={ui.buttons.code}
                    soonLabel="Repo soon"
                    icon={Github}
                    tone="outline"
                    size="lg"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mb-12 text-center">
          <h3 className="mb-4 bg-gradient-to-r from-secondary to-primary bg-clip-text text-3xl font-black text-transparent md:text-4xl">
            {projects.moreWork}
          </h3>
          <div className="mx-auto h-2 w-24 rounded-full bg-secondary shadow-brutal" />
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {otherProjects.map((project) => (
            <Card
              key={project.id}
              className="group relative overflow-hidden rounded-[2rem] border-4 border-foreground bg-card shadow-brutal transition-all duration-500 hover:-translate-y-2 hover:rotate-1"
            >
              <div className="relative h-44 overflow-hidden border-b-4 border-foreground">
                <img
                  src={project.image}
                  alt={`${project.title} interface preview`}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {"badge" in project && project.badge && (
                  <span className="absolute left-4 top-4 rounded-[1rem] border-2 border-foreground bg-accent px-3 py-1 text-sm font-black text-accent-foreground shadow-brutal">
                    {project.badge}
                  </span>
                )}
              </div>

              <div className="flex h-[calc(100%-11rem)] flex-col p-6">
                <h4 className="mb-2 text-xl leading-snug font-black text-foreground transition-colors duration-300 group-hover:text-primary">
                  {project.title}
                </h4>
                <div className="mb-4">
                  <GithubHandleLink />
                </div>
                <p className="mb-6 text-sm leading-relaxed font-medium text-muted-foreground">
                  {project.description}
                </p>

                <ul className="mb-6 flex flex-wrap gap-2">
                  {project.tech.map((tech, techIndex) => (
                    <li
                      key={tech}
                      className={`rounded-[1rem] border-2 border-foreground px-3 py-1 text-sm font-bold ${
                        techIndex % 2 === 0
                          ? "bg-primary/15 text-primary"
                          : "bg-secondary/15 text-secondary"
                      }`}
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap gap-3">
                  <ProjectAction
                    href={project.live}
                    label={ui.buttons.demo}
                    soonLabel="Demo soon"
                    icon={ExternalLink}
                    tone="primary"
                    size="sm"
                  />
                  <ProjectAction
                    href={project.github}
                    label={ui.buttons.code}
                    soonLabel="Repo soon"
                    icon={Github}
                    tone="outline"
                    size="sm"
                  />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
