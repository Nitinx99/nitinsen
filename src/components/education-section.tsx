import { Card } from "@/components/ui/card";
import { Award, GraduationCap, Landmark, School } from "lucide-react";
import { portfolioContent } from "@/lib/content";

const educationIcons = {
  cap: GraduationCap,
  school: School,
  award: Award,
} as const;

export function EducationSection() {
  const { education } = portfolioContent;

  return (
    <section id="education" className="relative overflow-hidden bg-muted px-4 py-24 md:py-32">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute -right-24 -top-24 h-72 w-72 rotate-12 rounded-[2rem] bg-primary/15 shadow-brutal md:animate-morphing" />
        <div className="absolute -bottom-20 -left-20 h-60 w-60 animate-float rounded-[2rem] bg-secondary/15 shadow-brutal" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-16 text-center md:mb-20">
          <div className="mb-8 inline-flex items-center rounded-[2rem] border-4 border-foreground bg-background px-6 py-3 text-sm font-black text-foreground shadow-brutal">
            <GraduationCap className="mr-2 h-5 w-5 text-primary" aria-hidden="true" />
            Academic Journey
          </div>
          <h2 className="mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-5xl leading-tight font-black text-transparent md:text-7xl">
            {education.title}
          </h2>
          <p className="mx-auto max-w-2xl text-lg font-medium text-muted-foreground md:text-xl">
            {education.subtitle}
          </p>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-4 top-0 w-2 -translate-x-1/2 rounded-full bg-gradient-to-b from-primary via-accent to-secondary shadow-brutal md:left-1/2"
          />

          <ol className="relative space-y-10">
            {education.list.map((item, index) => {
              const Icon = educationIcons[item.icon];
              return (
                <li key={item.id} className="timeline-item relative md:grid md:grid-cols-2 md:gap-12">
                  <span
                    aria-hidden="true"
                    className="absolute left-4 top-9 z-10 h-6 w-6 -translate-x-1/2 rounded-full border-4 border-foreground bg-primary shadow-brutal md:left-1/2"
                  />

                  <div className={index % 2 === 0 ? "md:col-start-1" : "md:col-start-2"}>
                    <Card className="neo-hover ml-12 gap-4 rounded-[2rem] border-4 border-foreground bg-card p-6 shadow-brutal transition-all duration-500 hover:-translate-y-1 hover:shadow-xl md:ml-0 md:p-8">
                      <div className="flex items-start justify-between gap-4">
                        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[1.2rem] border-4 border-foreground bg-primary text-primary-foreground shadow-brutal">
                          <Icon className="h-6 w-6" aria-hidden="true" />
                        </span>

                        <div className="rounded-[1.25rem] border-4 border-foreground bg-accent px-4 py-2 text-right text-accent-foreground shadow-brutal">
                          <span className="block text-xl leading-none font-black md:text-2xl">
                            {item.metric}
                          </span>
                          <span className="mt-1 block text-sm leading-snug font-bold">
                            {item.metricLabel}
                          </span>
                        </div>
                      </div>

                      <h3 className="text-balance text-xl leading-snug font-black text-foreground md:text-2xl">
                        {item.degree}
                      </h3>
                      <p className="flex items-start gap-2 text-base leading-snug font-black text-primary md:text-lg">
                        <Landmark className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                        <span className="min-w-0">{item.institution}</span>
                      </p>

                      <span className="w-fit rounded-[1rem] border-2 border-foreground bg-muted px-3 py-1 text-sm font-bold text-muted-foreground">
                        {item.meta}
                      </span>

                      <ul className="space-y-2">
                        {item.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-3 text-sm leading-relaxed font-medium text-muted-foreground md:text-base"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-2 w-2 shrink-0 rounded-full bg-secondary"
                            />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </Card>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
