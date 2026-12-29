import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { portfolioContent } from "@/lib/content";

// Matches the length of the greeting-cycle animation in styles.css.
export const GREETING_INTERVAL_MS = 2600;

export function HeroGreeting() {
  const { greetings } = portfolioContent.hero;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(
      () => setIndex((current) => (current + 1) % greetings.length),
      GREETING_INTERVAL_MS,
    );
    return () => window.clearInterval(id);
  }, [playing, greetings.length]);

  const greeting = greetings[index] ?? greetings[0];
  if (!greeting) return null;

  return (
    <div className="inline-flex h-12 w-60 items-center justify-between gap-3 rounded-[2rem] border-4 border-foreground bg-card py-1 pr-1.5 pl-5 shadow-brutal">
      <p
        data-testid="hero-greeting"
        className="min-w-0 text-left text-xl leading-normal font-black whitespace-nowrap"
      >
        <span
          key={index}
          lang={greeting.lang}
          title={greeting.language}
          className={`inline-block bg-linear-to-r from-primary to-accent bg-clip-text text-transparent ${
            playing ? "greeting-cycle" : ""
          }`}
        >
          {greeting.text}
        </span>
      </p>
      <button
        type="button"
        onClick={() => setPlaying((current) => !current)}
        aria-label={playing ? "Pause greetings" : "Play greetings"}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-foreground bg-secondary text-secondary-foreground transition-transform duration-300 hover:scale-110 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden"
      >
        {playing ? (
          <Pause className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Play className="h-4 w-4" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
