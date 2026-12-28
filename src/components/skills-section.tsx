import { useState } from "react";
import { Card } from "@/components/ui/card";
import { portfolioContent } from "@/lib/content";
import {
  Brain,
  ChevronLeft,
  ChevronRight,
  Code2,
  Database,
  LineChart,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";

const categoryIcons = {
  terminal: Terminal,
  chart: LineChart,
  brain: Brain,
  code: Code2,
  database: Database,
  sparkles: Sparkles,
  wrench: Wrench,
} as const;

const statIcons = {
  chart: LineChart,
  brain: Brain,
  code: Code2,
  sparkles: Sparkles,
} as const;

const levelTones = {
  primary: { badge: "bg-primary text-primary-foreground", bar: "w-20 bg-primary" },
  secondary: { badge: "bg-secondary text-secondary-foreground", bar: "w-14 bg-secondary" },
  muted: { badge: "bg-muted text-muted-foreground", bar: "w-8 bg-muted-foreground" },
} as const;

const floatingDots = [
  { left: "6%", top: "14%", delay: "0ms" },
  { left: "22%", top: "62%", delay: "300ms" },
  { left: "38%", top: "26%", delay: "700ms" },
  { left: "54%", top: "78%", delay: "1100ms" },
  { left: "68%", top: "18%", delay: "500ms" },
  { left: "82%", top: "56%", delay: "900ms" },
  { left: "94%", top: "32%", delay: "1500ms" },
  { left: "12%", top: "86%", delay: "1800ms" },
];

export function SkillsSection() {
  const { skills } = portfolioContent;
  const [activeCategory, setActiveCategory] = useState(0);
  const [isSwitching, setIsSwitching] = useState(false);

  const currentCategory = skills.categories[activeCategory] ?? skills.categories[0];
  const CategoryIcon = categoryIcons[currentCategory.icon];

  const switchTo = (nextIndex: number) => {
    if (isSwitching || nextIndex === activeCategory) return;
    const total = skills.categories.length;
    setIsSwitching(true);
    setActiveCategory(((nextIndex % total) + total) % total);
    window.setTimeout(() => setIsSwitching(false), 350);
  };

  const getLevelTone = (level: string) => {
    const entry = skills.levels[level as keyof typeof skills.levels];
    return levelTones[entry?.tone ?? "muted"];
  };

  return (
    <section id="skills" className="relative overflow-hidden bg-background px-4 py-24 md:py-32">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        {floatingDots.map((dot, index) => (
          <div
            key={index}
            className="absolute h-5 w-5 animate-bounce rounded-[1rem] bg-primary/20"
            style={{
              left: dot.left,
              top: dot.top,
              animationDelay: dot.delay,
              animationDuration: `${3200 + index * 180}ms`,
            }}
          />
        ))}
        <div className="absolute left-10 top-24 h-40 w-40 rotate-45 animate-pulse rounded-[3rem] bg-primary/10" />
        <div className="absolute bottom-24 right-10 h-32 w-32 -rotate-12 animate-pulse rounded-[2.5rem] bg-secondary/10" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <div className="mb-8 inline-flex rotate-0 items-center gap-3 rounded-[2rem] border-4 border-foreground bg-card px-8 py-4 text-card-foreground shadow-brutal transition-transform duration-300 hover:rotate-1">
            <CategoryIcon className="h-6 w-6 text-primary" aria-hidden="true" />
            <span className="text-lg font-black tracking-wide md:text-xl">
              {currentCategory.name}
            </span>
            <Sparkles className="h-5 w-5 text-accent" aria-hidden="true" />
          </div>

          <h2 className="mb-6 text-5xl leading-none font-black text-foreground md:text-7xl">
            {skills.subtitle}{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              {skills.showcase}
            </span>
          </h2>
          <p className="mx-auto max-w-3xl text-lg font-medium text-muted-foreground md:text-xl">
            {currentCategory.description}
          </p>
        </div>

        <div className="mx-auto mb-14 flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={() => switchTo(activeCategory - 1)}
            aria-label="Show previous skill category"
            className="hidden shrink-0 rounded-[1.5rem] border-4 border-foreground bg-card p-4 text-card-foreground shadow-brutal transition-all duration-300 hover:scale-110 hover:bg-primary hover:text-primary-foreground md:inline-flex"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>

          <div className="flex flex-wrap justify-center gap-3 md:max-w-2xl">
            {skills.categories.map((category, index) => {
              const Icon = categoryIcons[category.icon];
              const isActive = activeCategory === index;
              return (
                <button
                  key={category.name}
                  type="button"
                  onClick={() => switchTo(index)}
                  aria-pressed={isActive}
                  className={`inline-flex items-center gap-2 rounded-[1rem] border-2 border-foreground px-4 py-2 text-sm font-bold shadow-brutal transition-all duration-300 ${
                    isActive
                      ? "scale-105 bg-primary text-primary-foreground"
                      : "bg-card text-card-foreground hover:bg-secondary hover:text-secondary-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {category.name.split(" ")[0]}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => switchTo(activeCategory + 1)}
            aria-label="Show next skill category"
            className="hidden shrink-0 rounded-[1.5rem] border-4 border-foreground bg-card p-4 text-card-foreground shadow-brutal transition-all duration-300 hover:scale-110 hover:bg-primary hover:text-primary-foreground md:inline-flex"
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        <div
          className={`transition-all duration-300 ${
            isSwitching ? "rotate-1 scale-95 opacity-0" : "rotate-0 scale-100 opacity-100"
          }`}
        >
          <div className="mb-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {currentCategory.skills.map((skill) => {
              const tone = getLevelTone(skill.level);
              return (
                <Card
                  key={skill.name}
                  className="group relative overflow-hidden rounded-[2rem] border-4 border-foreground bg-card p-7 shadow-brutal transition-all duration-500 hover:-translate-y-1 hover:rotate-1 hover:border-primary"
                >
                  <div className="mb-4 flex items-start justify-between gap-4">
                    <h3 className="text-2xl font-black text-card-foreground transition-colors duration-300 group-hover:text-primary">
                      {skill.name}
                    </h3>
                    <span
                      className={`shrink-0 rounded-[1rem] border-2 border-foreground px-3 py-1 text-sm font-bold ${tone.badge}`}
                    >
                      {skill.level}
                    </span>
                  </div>

                  <p className="leading-relaxed font-medium text-muted-foreground">
                    {skill.description}
                  </p>

                  <div
                    className={`mt-6 h-2 rounded-full transition-all duration-500 group-hover:w-24 ${tone.bar}`}
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[2rem] bg-gradient-to-br from-primary/10 to-secondary/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                </Card>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {skills.stats.map((stat) => {
            const Icon = statIcons[stat.icon];
            return (
              <Card
                key={stat.title}
                className="group relative overflow-hidden rounded-[2rem] border-4 border-foreground bg-card p-7 text-center shadow-brutal transition-all duration-500 hover:-translate-y-1 hover:rotate-1"
              >
                <div className="mx-auto mb-5 inline-flex h-14 w-14 items-center justify-center rounded-[1.2rem] border-4 border-foreground bg-muted text-primary shadow-brutal transition-transform duration-500 group-hover:rotate-12">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mb-2 text-lg font-black text-card-foreground transition-colors duration-300 group-hover:text-primary">
                  {stat.title}
                </h3>
                <p className="text-sm leading-relaxed font-medium text-muted-foreground">
                  {stat.description}
                </p>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[2rem] bg-gradient-to-br from-primary/10 to-accent/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
