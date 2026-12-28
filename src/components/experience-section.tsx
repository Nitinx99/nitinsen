import { Briefcase, Building, Calendar } from "lucide-react";
import { Card } from "@/components/ui/card";
import { portfolioContent } from "@/lib/content";

export function ExperienceSection() {
  const { experience } = portfolioContent;

  return (
    <section id="experience" className="relative overflow-hidden bg-background px-4 py-24 md:py-32">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute -right-28 -top-24 h-72 w-72 rotate-12 rounded-[2rem] bg-primary/15 shadow-brutal md:animate-morphing" />
        <div className="absolute -bottom-24 -left-24 h-56 w-56 animate-float rounded-[2rem] bg-secondary/15 shadow-brutal" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="mb-16 text-center md:mb-20">
          <div className="mb-8 inline-flex items-center rounded-[2rem] border-4 border-foreground bg-card px-6 py-3 text-sm font-black text-foreground shadow-brutal">
            <Briefcase className="mr-2 h-5 w-5 text-primary" aria-hidden="true" />
            Internship
          </div>
          <h2 className="mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-5xl leading-tight font-black text-transparent md:text-7xl">
            {experience.title}
          </h2>
          <p className="text-lg font-medium text-muted-foreground md:text-xl">
            {experience.subtitle}
          </p>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-8 top-0 w-2 rounded-full border border-foreground bg-gradient-to-b from-primary via-accent to-secondary shadow-brutal md:left-10"
          />

          <div className="space-y-10">
            {experience.list.map((job) => (
              <div key={job.company} className="group/timeline relative ml-16 md:ml-24">
                <span
                  aria-hidden="true"
                  className="absolute top-10 -left-[2.75rem] z-10 h-8 w-8 rounded-full border-4 border-foreground bg-primary shadow-brutal transition-transform duration-500 group-hover/timeline:scale-125 md:-left-[4.25rem]"
                />

                <Card className="neo-hover relative overflow-hidden rounded-[2rem] border-4 border-foreground bg-card p-7 shadow-brutal transition-all duration-500 hover:-translate-y-2 hover:shadow-xl md:p-10">
                  <div className="relative z-10">
                    <div className="mb-7 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div className="flex-1">
                        <h3 className="mb-3 text-2xl leading-snug font-black text-foreground transition-colors duration-300 group-hover/timeline:text-primary md:text-3xl">
                          {job.position}
                        </h3>
                        <p className="flex items-center text-lg font-bold text-primary md:text-xl">
                          <Building className="mr-2 h-5 w-5" aria-hidden="true" />
                          {job.company}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-3 lg:flex-col lg:items-end">
                        <span className="inline-flex items-center rounded-[1.25rem] border-4 border-foreground bg-accent px-4 py-2 text-sm font-bold text-accent-foreground shadow-brutal">
                          <Calendar className="mr-2 h-4 w-4" aria-hidden="true" />
                          {job.duration}
                        </span>
                        <span className="inline-flex items-center rounded-[1.25rem] border-2 border-foreground bg-muted px-4 py-1.5 text-sm font-bold text-muted-foreground">
                          {job.domain}
                        </span>
                      </div>
                    </div>

                    <p className="mb-7 leading-relaxed font-medium text-muted-foreground md:text-lg">
                      {job.description}
                    </p>

                    <ul className="flex flex-wrap gap-3">
                      {job.highlights.map((highlight, index) => (
                        <li
                          key={highlight}
                          className={`rounded-[1.25rem] border-2 border-foreground px-4 py-1.5 text-sm font-bold ${
                            index % 2 === 0
                              ? "bg-primary/15 text-primary"
                              : "bg-secondary/15 text-secondary"
                          }`}
                        >
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
