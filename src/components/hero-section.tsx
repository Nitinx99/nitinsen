import { useEffect, useState, type PointerEvent } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { GraduationCap, MapPin, Sparkles } from "lucide-react";
import { portfolioContent } from "@/lib/content";
import portrait from "@/assets/nitin-fila-portrait.jpg.asset.json";
import { SocialIconLinks } from "@/components/social-links";
import { HeroGreeting } from "@/components/hero-greeting";

const SPARKLES = [
  { top: "12%", left: "9%", delay: "0s", duration: "4s" },
  { top: "22%", left: "72%", delay: "1.4s", duration: "5s" },
  { top: "58%", left: "18%", delay: "0.6s", duration: "3.6s" },
  { top: "78%", left: "62%", delay: "2.1s", duration: "4.8s" },
  { top: "40%", left: "92%", delay: "1.1s", duration: "4.2s" },
  { top: "88%", left: "32%", delay: "0.3s", duration: "5.4s" },
];

export function HeroSection() {
  const { hero, ui } = portfolioContent;
  const [typedName, setTypedName] = useState("");
  const [pointer, setPointer] = useState({ x: 0.5, y: 0.5 });

  useEffect(() => {
    let index = 0;
    const interval = window.setInterval(() => {
      index += 1;
      setTypedName(hero.name.slice(0, index));
      if (index >= hero.name.length) window.clearInterval(interval);
    }, 110);
    return () => window.clearInterval(interval);
  }, [hero.name]);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    setPointer({
      x: event.clientX / window.innerWidth,
      y: event.clientY / window.innerHeight,
    });
  };

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      onPointerMove={handlePointerMove}
      className="relative flex min-h-[calc(100vh-5rem)] items-center justify-center overflow-hidden bg-background px-4 py-14 md:py-20"
    >
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div
          className="absolute h-40 w-40 rounded-full border-4 border-foreground bg-chart-4 opacity-80 shadow-brutal transition-all duration-500 ease-out"
          style={{
            top: `${10 + pointer.y * 8}%`,
            left: `${5 + pointer.x * 8}%`,
            transform: `rotate(${(pointer.x - 0.5) * 18}deg)`,
          }}
        />
        <div
          className="absolute h-32 w-32 rounded-[2rem] border-4 border-foreground bg-secondary opacity-70 shadow-brutal transition-all duration-500"
          style={{
            top: `${30 - pointer.y * 6}%`,
            right: `${12 - pointer.x * 8}%`,
            transform: `rotate(${(pointer.x - 0.5) * -14}deg)`,
          }}
        />
        <div className="absolute bottom-28 left-1/4 h-48 w-48 animate-morphing rounded-[2rem] border-4 border-foreground bg-primary opacity-50 shadow-brutal" />
        <div className="absolute bottom-16 right-10 h-36 w-36 animate-float rounded-full border-4 border-foreground bg-accent opacity-60 shadow-brutal transition-transform duration-500 hover:scale-110" />

        {SPARKLES.map((sparkle, index) => (
          <div
            key={index}
            className="absolute h-3 w-3 animate-ping rounded-full bg-accent"
            style={{
              top: sparkle.top,
              left: sparkle.left,
              animationDelay: sparkle.delay,
              animationDuration: sparkle.duration,
            }}
          />
        ))}
      </div>

      <Card className="group relative w-full max-w-6xl overflow-hidden rounded-[2rem] border-4 border-foreground bg-card p-8 shadow-brutal transition-all duration-500 hover:shadow-xl md:p-16 neo-hover">
        <div
          aria-hidden="true"
          className="absolute right-0 top-0 h-32 w-32 rounded-bl-[4rem] border-b-4 border-l-4 border-foreground bg-chart-4 transition-transform duration-500 group-hover:scale-110"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-28 w-28 rounded-tr-[4rem] border-r-4 border-t-4 border-foreground bg-chart-5 transition-transform duration-500 group-hover:scale-110"
        />

        <div className="relative z-10 flex flex-col items-center gap-14 lg:flex-row">
          <div className="flex-1 text-center lg:text-left">
            <div className="animate-rise mb-8 flex flex-wrap justify-center gap-4 lg:justify-start">
              <div className="inline-flex items-center rounded-[2rem] border-4 border-foreground bg-muted px-6 py-3 text-sm font-bold text-muted-foreground shadow-brutal transition-transform duration-500 hover:scale-105">
                <MapPin className="mr-2 h-5 w-5 text-primary" aria-hidden="true" />
                {hero.location}
              </div>
              <div className="inline-flex items-center rounded-[2rem] border-4 border-foreground bg-card px-6 py-3 text-sm font-bold text-card-foreground shadow-brutal transition-transform duration-500 hover:scale-105">
                <GraduationCap className="mr-2 h-5 w-5 text-accent" aria-hidden="true" />
                Final-Year BE IT · GTU
              </div>
            </div>

            <div
              className="animate-rise mb-5 flex justify-center lg:justify-start"
              style={{ animationDelay: "40ms" }}
            >
              <HeroGreeting />
            </div>

            <h1
              className="animate-rise mb-6 grid text-5xl leading-[1.05] font-black tracking-tight text-foreground sm:text-6xl md:text-7xl xl:text-8xl"
              style={{ animationDelay: "80ms" }}
            >
              <span className="invisible col-start-1 row-start-1" aria-hidden="true">
                {hero.name}|
              </span>
              <span
                aria-hidden="true"
                className="col-start-1 row-start-1 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent"
              >
                {typedName}
                <span className="animate-pulse text-accent">|</span>
              </span>
              <span className="sr-only">{hero.name}</span>
            </h1>

            <h2
              className="animate-rise mb-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xl font-black text-primary md:text-2xl lg:justify-start"
              style={{ animationDelay: "160ms" }}
            >
              {hero.roles.map((role, index) => (
                <span key={role} className="inline-flex items-center gap-3 whitespace-nowrap">
                  <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    {role}
                  </span>
                  {index < hero.roles.length - 1 && (
                    <span className="text-secondary" aria-hidden="true">
                      |
                    </span>
                  )}
                </span>
              ))}
            </h2>

            <p
              className="animate-rise mb-6 font-serif text-lg italic text-accent md:text-xl"
              style={{ animationDelay: "220ms" }}
            >
              {hero.tagline}
            </p>

            <p
              className="animate-rise mx-auto mb-10 max-w-2xl text-lg leading-relaxed font-medium text-muted-foreground md:text-xl lg:mx-0"
              style={{ animationDelay: "280ms" }}
            >
              {hero.description}
            </p>

            <div
              className="animate-rise mb-10 flex flex-wrap justify-center gap-5 lg:justify-start"
              style={{ animationDelay: "360ms" }}
            >
              <Button
                asChild
                size="lg"
                className="rounded-[2rem] border-4 border-foreground bg-primary px-9 py-6 text-base font-black text-primary-foreground shadow-brutal transition-all duration-500 hover:-translate-y-1 hover:-rotate-1 hover:bg-primary/90 hover:shadow-xl"
              >
                <a href={`mailto:${hero.email}`}>
                  <Sparkles className="mr-3 h-5 w-5" aria-hidden="true" />
                  {ui.buttons.getInTouch}
                </a>
              </Button>

              <Button
                onClick={scrollToProjects}
                variant="outline"
                size="lg"
                className="rounded-[2rem] border-4 border-foreground bg-secondary px-9 py-6 text-base font-black text-secondary-foreground shadow-brutal transition-all duration-500 hover:-translate-y-1 hover:rotate-1 hover:bg-secondary/90 hover:text-secondary-foreground hover:shadow-xl"
              >
                {ui.buttons.viewProjects}
              </Button>
            </div>

            <div
              className="animate-rise flex justify-center lg:justify-start"
              style={{ animationDelay: "440ms" }}
            >
              <SocialIconLinks />
            </div>
          </div>

          <div className="group/monogram animate-rise relative" style={{ animationDelay: "240ms" }}>
            <div className="relative h-96 w-72 md:h-[30rem] md:w-[22rem]">
              <div
                aria-hidden="true"
                className="absolute inset-0 rotate-3 rounded-[2.5rem] border-4 border-foreground bg-primary shadow-brutal transition-transform duration-500 group-hover/monogram:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-3 -rotate-2 rounded-[2.25rem] border-4 border-foreground bg-accent transition-transform duration-500 group-hover/monogram:scale-105"
              />
              <div className="absolute inset-6 overflow-hidden rounded-[2rem] border-4 border-foreground bg-card shadow-brutal transition-transform duration-500 group-hover/monogram:scale-105">
                <img
                  src={portrait.url}
                  alt={`Portrait of ${hero.name}`}
                  width={852}
                  height={1566}
                  fetchPriority="high"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
              </div>

              <div
                aria-hidden="true"
                className="absolute -right-5 -top-5 h-16 w-16 animate-float rounded-full border-4 border-foreground bg-chart-4 shadow-brutal"
              />
              <div
                aria-hidden="true"
                className="absolute -right-8 bottom-16 h-7 w-7 rounded-full border-4 border-foreground bg-accent"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-5 -left-5 h-12 w-12 animate-float rounded-full border-4 border-foreground bg-secondary shadow-brutal [animation-delay:1.5s]"
              />
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
}
