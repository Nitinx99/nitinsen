import { useEffect, useState, type PointerEvent } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { GraduationCap, MapPin, Sparkles } from "lucide-react";
import { portfolioContent } from "@/lib/content";
import portrait from "@/assets/nitin-portrait.jpg.asset.json";
import { SocialIconLinks } from "@/components/social-links";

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
          className="absolute h-40 w-40 rounded-[2rem] bg-primary opacity-70 shadow-brutal transition-all duration-500 ease-out"
          style={{
            top: `${10 + pointer.y * 8}%`,
            left: `${5 + pointer.x * 8}%`,
            transform: `rotate(${(pointer.x - 0.5) * 18}deg)`,
          }}
        />
        <div
          className="absolute h-32 w-32 rounded-[2rem] bg-secondary opacity-60 shadow-brutal transition-all duration-500"
          style={{
            top: `${30 - pointer.y * 6}%`,
            right: `${12 - pointer.x * 8}%`,
            transform: `rotate(${(pointer.x - 0.5) * -14}deg)`,
          }}
        />
        <div className="absolute bottom-28 left-1/4 h-48 w-48 animate-morphing rounded-[2rem] bg-accent opacity-40 shadow-brutal" />
        <div className="absolute bottom-16 right-10 h-36 w-36 rotate-45 rounded-[2rem] bg-chart-4 opacity-40 shadow-brutal transition-transform duration-500 hover:scale-110" />

        {SPARKLES.map((sparkle, index) => (
          <div
            key={index}
            className="absolute h-3 w-3 animate-ping rounded-full bg-primary shadow-brutal"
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
          className="absolute right-0 top-0 h-32 w-32 rounded-bl-[2rem] bg-primary shadow-brutal transition-transform duration-500 group-hover:scale-110"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-28 w-28 rounded-tr-[2rem] bg-secondary shadow-brutal transition-transform duration-500 group-hover:scale-110"
        />

        <div className="relative z-10 flex flex-col items-center gap-14 lg:flex-row">
          <div className="flex-1 text-center lg:text-left">
            <div className="mb-8 flex flex-wrap justify-center gap-4 lg:justify-start">
              <div className="inline-flex items-center rounded-[2rem] border-4 border-foreground bg-muted px-6 py-3 text-sm font-bold text-muted-foreground shadow-brutal transition-transform duration-500 hover:scale-105">
                <MapPin className="mr-2 h-5 w-5 text-primary" aria-hidden="true" />
                {hero.location}
              </div>
              <div className="inline-flex items-center rounded-[2rem] border-4 border-foreground bg-card px-6 py-3 text-sm font-bold text-card-foreground shadow-brutal transition-transform duration-500 hover:scale-105">
                <GraduationCap className="mr-2 h-5 w-5 text-accent" aria-hidden="true" />
                Final-Year BE IT · GTU
              </div>
            </div>

            <h1 className="mb-6 grid text-5xl leading-[1.05] font-black tracking-tight text-foreground sm:text-6xl md:text-7xl xl:text-8xl">
              <span className="invisible col-start-1 row-start-1" aria-hidden="true">
                {hero.name}|
              </span>
              <span
                aria-hidden="true"
                className="col-start-1 row-start-1 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent"
              >
                {typedName}
                <span className="animate-pulse text-accent">|</span>
              </span>
              <span className="sr-only">{hero.name}</span>
            </h1>

            <h2 className="mb-4 text-2xl font-black text-foreground md:text-3xl">{hero.title}</h2>

            <p className="mb-6 font-serif text-lg italic text-accent md:text-xl">{hero.tagline}</p>

            <p className="mb-10 max-w-2xl text-lg leading-relaxed font-medium text-muted-foreground md:text-xl">
              {hero.description}
            </p>

            <div className="mb-10 flex flex-wrap justify-center gap-6 lg:justify-start">
              <Button
                asChild
                size="lg"
                className="rounded-[2rem] border-4 border-foreground bg-primary px-9 py-6 text-base font-black text-primary-foreground shadow-brutal transition-all duration-500 hover:-rotate-2 hover:scale-105 hover:bg-primary/90 hover:shadow-xl"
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
                className="rounded-[2rem] border-4 border-foreground bg-background px-9 py-6 text-base font-black text-foreground shadow-brutal transition-all duration-500 hover:rotate-2 hover:scale-105 hover:bg-foreground hover:text-background hover:shadow-xl"
              >
                {ui.buttons.viewProjects}
              </Button>
            </div>

            <div className="flex justify-center lg:justify-start">
              <SocialIconLinks />
            </div>
          </div>

          <div className="relative group/monogram">
            <div className="relative h-72 w-72 md:h-[24rem] md:w-[24rem]">
              <div
                aria-hidden="true"
                className="absolute inset-0 rotate-3 rounded-[2rem] bg-primary shadow-brutal transition-transform duration-500 group-hover/monogram:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-3 -rotate-2 rounded-[2rem] bg-secondary shadow-brutal transition-transform duration-500 group-hover/monogram:scale-105"
              />
              <div className="absolute inset-6 overflow-hidden rounded-[2rem] border-4 border-foreground bg-card shadow-brutal transition-transform duration-500 group-hover/monogram:scale-105">
                <img
                  src={portrait.url}
                  alt={`Portrait of ${hero.name}`}
                  fetchPriority="high"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
              </div>

              <div
                aria-hidden="true"
                className="absolute -right-6 -top-6 h-16 w-16 rotate-12 rounded-[2rem] border-4 border-foreground bg-accent shadow-brutal transition-transform duration-500 group-hover/monogram:rotate-45"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-6 -left-6 h-14 w-14 -rotate-12 rounded-[2rem] border-4 border-foreground bg-chart-4 shadow-brutal transition-transform duration-500 group-hover/monogram:-rotate-45"
              />
            </div>
          </div>
        </div>
      </Card>
    </section>
  );
}
