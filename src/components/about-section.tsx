import { Card } from "@/components/ui/card";
import { Award, CheckCircle, Heart, Layers, School, Target } from "lucide-react";
import { portfolioContent } from "@/lib/content";

const statStyles = [
  { icon: Award, tile: "bg-primary text-primary-foreground" },
  { icon: School, tile: "bg-secondary text-secondary-foreground" },
  { icon: Target, tile: "bg-accent text-accent-foreground" },
  { icon: Layers, tile: "bg-chart-4 text-primary-foreground" },
];

export function AboutSection() {
  const { about, hero } = portfolioContent;

  const initials = hero.name
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <section id="about" className="relative overflow-hidden bg-background px-4 py-24 md:py-32">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute -translate-x-40 -translate-y-40 animate-morphing rounded-[2rem] bg-primary/20 shadow-brutal md:left-0 md:top-0 md:h-80 md:w-80" />
        <div className="absolute bottom-0 right-0 h-64 w-64 translate-x-32 translate-y-32 rotate-45 animate-float rounded-[2rem] bg-secondary/20 shadow-brutal" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          <div className="space-y-9">
            <div>
              <div className="mb-8 inline-flex items-center rounded-[2rem] border-4 border-foreground bg-muted px-6 py-3 text-sm font-black text-muted-foreground shadow-brutal">
                <Heart className="mr-2 h-5 w-5 text-accent" aria-hidden="true" />
                Who I Am
              </div>

              <h2 className="mb-7 bg-gradient-to-r from-primary to-secondary bg-clip-text text-5xl leading-tight font-black text-transparent md:text-6xl">
                {about.title}
              </h2>
              <p className="max-w-2xl text-lg leading-relaxed font-medium text-muted-foreground md:text-xl">
                {about.description}
              </p>
            </div>

            <ul className="space-y-6">
              {about.highlights.map((highlight) => (
                <li key={highlight} className="group flex items-start gap-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[1.1rem] border-4 border-foreground bg-primary text-primary-foreground shadow-brutal transition-transform duration-500 group-hover:rotate-12">
                    <CheckCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="pt-1 text-base leading-relaxed font-bold text-foreground transition-colors duration-300 group-hover:text-primary md:text-lg">
                    {highlight}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <Card className="neo-hover relative overflow-hidden rounded-[2rem] border-4 border-foreground bg-card p-8 shadow-brutal transition-all duration-500 group hover:shadow-xl md:p-11">
              <div
                aria-hidden="true"
                className="absolute right-0 top-0 h-28 w-28 rounded-bl-[2rem] bg-primary shadow-brutal transition-transform duration-500 group-hover:scale-110"
              />
              <div
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-24 w-24 rounded-tr-[2rem] bg-secondary shadow-brutal transition-transform duration-500 group-hover:scale-110"
              />

              <div className="relative z-10">
                <div className="mb-10 text-center">
                  <div className="mx-auto mb-7 flex h-32 w-32 items-center justify-center rounded-[2rem] border-4 border-foreground bg-muted shadow-brutal transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-3">
                    <span className="text-5xl font-black text-primary">{initials}</span>
                  </div>
                  <h3 className="text-balance text-2xl font-black text-foreground md:text-3xl">
                    {about.cta}
                  </h3>
                  <div className="mx-auto mt-5 h-2 w-24 rounded-full bg-gradient-to-r from-primary to-secondary shadow-brutal" />
                </div>

                <dl className="grid grid-cols-2 gap-5">
                  {about.stats.map((stat, index) => {
                    const style = statStyles[index % statStyles.length];
                    if (!style) return null;
                    const { icon: Icon, tile } = style;
                    return (
                      <div
                        key={stat.label}
                        className="rounded-[1.75rem] border-4 border-foreground bg-muted p-5 shadow-brutal transition-all duration-500 group-hover:-rotate-1 hover:scale-105 hover:border-primary"
                      >
                        <div
                          className={`mb-4 inline-flex h-14 w-14 items-center justify-center rounded-[1.2rem] border-4 border-foreground shadow-brutal ${tile}`}
                        >
                          <Icon className="h-6 w-6" aria-hidden="true" />
                        </div>
                        <dt className="sr-only">{stat.label}</dt>
                        <dd>
                          <span className="block text-3xl font-black text-foreground md:text-4xl">
                            {stat.value}
                          </span>
                          <span className="mt-1 block text-sm leading-snug font-bold text-muted-foreground">
                            {stat.label}
                          </span>
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </div>
            </Card>

            <div
              aria-hidden="true"
              className="absolute -left-8 -top-8 h-16 w-16 rotate-12 animate-float rounded-[2rem] border-4 border-foreground bg-primary shadow-brutal"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-8 -right-8 h-14 w-14 -rotate-12 animate-float rounded-[2rem] border-4 border-foreground bg-accent shadow-brutal"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
