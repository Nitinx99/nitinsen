import { Cake, Lightbulb, Theater, Trophy } from "lucide-react";
import { Card } from "@/components/ui/card";
import { portfolioContent } from "@/lib/content";

const achievementIcons = {
  lightbulb: Lightbulb,
  theater: Theater,
  cake: Cake,
} as const;

const imagePositions = {
  center: "object-center",
  top: "object-top",
} as const;

export function AchievementsSection() {
  const { achievements } = portfolioContent;
  const { featured } = achievements;

  return (
    <section id="achievements" className="relative overflow-hidden bg-muted px-4 py-24 md:py-32">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute -left-24 top-16 h-64 w-64 rotate-12 animate-float rounded-[2rem] bg-primary/15 shadow-brutal" />
        <div className="absolute -right-24 bottom-16 h-72 w-72 -rotate-6 animate-pulse rounded-[2rem] bg-secondary/15 shadow-brutal" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-16 text-center md:mb-20">
          <div className="mb-8 inline-flex items-center rounded-[2rem] border-4 border-foreground bg-background px-6 py-3 text-sm font-black text-foreground shadow-brutal">
            <Trophy className="mr-2 h-5 w-5 text-primary" aria-hidden="true" />
            {achievements.eyebrow}
          </div>
          <h2 className="mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-5xl leading-tight font-black text-transparent md:text-7xl">
            {achievements.title}
          </h2>
          <p className="mx-auto max-w-3xl text-lg font-medium text-muted-foreground md:text-xl">
            {achievements.subtitle}
          </p>
        </div>

        <Card className="mb-10 gap-0 overflow-hidden rounded-[2.5rem] border-4 border-foreground bg-card p-0 shadow-brutal transition-shadow duration-500 hover:shadow-xl">
          <div className="grid border-b-4 border-foreground sm:grid-cols-2">
            {featured.images.map((image, index) => (
              <div
                key={image.src}
                className={`relative h-64 sm:h-80 ${
                  index === 0 ? "border-b-4 border-foreground sm:border-b-0 sm:border-r-4" : ""
                }`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 h-full w-full object-cover ${imagePositions[image.position]}`}
                />
              </div>
            ))}
          </div>

          <div className="p-7 md:p-10">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-2 rounded-[1.25rem] border-4 border-foreground bg-accent px-4 py-2 text-sm font-black text-accent-foreground shadow-brutal md:text-base">
                <Trophy className="h-5 w-5" aria-hidden="true" />
                {featured.badge}
              </span>
              <span className="inline-flex items-center rounded-[1.25rem] border-2 border-foreground bg-muted px-4 py-1.5 text-sm font-bold text-muted-foreground">
                {featured.role}
              </span>
            </div>

            <h3 className="mt-5 text-2xl leading-snug font-black text-foreground md:text-4xl">
              {featured.title}
            </h3>

            <p className="mt-5 max-w-4xl leading-relaxed font-medium text-muted-foreground md:text-lg">
              {featured.description}
            </p>

            <ul className="mt-7 flex flex-wrap gap-3">
              {featured.tags.map((tag, index) => (
                <li
                  key={tag}
                  className={`rounded-[1.25rem] border-2 border-foreground px-4 py-1.5 text-sm font-bold ${
                    index % 2 === 0
                      ? "bg-primary/15 text-primary"
                      : "bg-secondary/15 text-secondary"
                  }`}
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </Card>

        <div className="grid gap-8 md:grid-cols-3">
          {achievements.list.map((item) => {
            const Icon = achievementIcons[item.icon];
            return (
              <Card
                key={item.id}
                className="group gap-0 overflow-hidden rounded-[2rem] border-4 border-foreground bg-card p-0 shadow-brutal transition-all duration-500 hover:-translate-y-2 hover:rotate-1"
              >
                <div className="relative h-60 overflow-hidden border-b-4 border-foreground">
                  <img
                    src={item.image.src}
                    alt={item.image.alt}
                    loading="lazy"
                    decoding="async"
                    className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                      imagePositions[item.image.position]
                    }`}
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-[1rem] border-2 border-foreground bg-accent px-3 py-1 text-sm font-black text-accent-foreground shadow-brutal">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {item.badge}
                  </span>
                </div>

                <div className="flex h-[calc(100%-15rem)] flex-col p-6">
                  <h3 className="mb-3 text-xl leading-snug font-black text-foreground transition-colors duration-300 group-hover:text-primary">
                    {item.title}
                  </h3>
                  <p className="mb-6 text-sm leading-relaxed font-medium text-muted-foreground">
                    {item.description}
                  </p>

                  <ul className="mt-auto flex flex-wrap gap-2">
                    {item.tags.map((tag, index) => (
                      <li
                        key={tag}
                        className={`rounded-[1rem] border-2 border-foreground px-3 py-1 text-sm font-bold ${
                          index % 2 === 0
                            ? "bg-primary/15 text-primary"
                            : "bg-secondary/15 text-secondary"
                        }`}
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
