import { useEffect, useRef, useState } from "react";
import { portfolioContent } from "@/lib/content";

export const WELCOME_SEEN_KEY = "welcome-intro-seen";

// Runs while the page is still being read, before anything is drawn, so a
// visitor who already saw the welcome this session never gets a flash of it.
const HIDE_IF_SEEN = `try{if(sessionStorage.getItem(${JSON.stringify(
  WELCOME_SEEN_KEY,
)}))document.currentScript.previousElementSibling.setAttribute("data-seen","")}catch(e){}`;

export function WelcomeIntro() {
  const { welcome } = portfolioContent;
  const [done, setDone] = useState(false);
  const checked = useRef(false);

  useEffect(() => {
    if (checked.current) return;
    checked.current = true;
    try {
      if (window.sessionStorage.getItem(WELCOME_SEEN_KEY)) {
        setDone(true);
        return;
      }
      window.sessionStorage.setItem(WELCOME_SEEN_KEY, "1");
    } catch {
      // Storage blocked: the welcome simply plays on each visit.
    }
    // Safety net in case the closing animation never reports its end.
    const fallback = window.setTimeout(() => setDone(true), 4500);
    return () => window.clearTimeout(fallback);
  }, []);

  if (done) return null;

  return (
    <>
      <div
        data-testid="welcome-intro"
        aria-hidden="true"
        suppressHydrationWarning
        onAnimationEnd={(event) => {
          if (event.target === event.currentTarget) setDone(true);
        }}
        className="welcome-intro fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-background px-6"
      >
        <div className="welcome-intro-grid absolute inset-0" />
        <div className="welcome-intro-glow absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-[70%] -translate-y-[60%] rounded-full bg-primary/35 blur-3xl md:h-[40rem] md:w-[40rem]" />
        <div className="welcome-intro-glow absolute left-1/2 top-1/2 h-[24rem] w-[24rem] -translate-x-[20%] -translate-y-[35%] rounded-full bg-accent/25 blur-3xl [animation-delay:1.2s] md:h-[34rem] md:w-[34rem]" />

        <div className="relative flex flex-col items-center text-center">
          <p
            lang="hi"
            className="welcome-intro-reveal bg-linear-to-r from-primary via-secondary to-accent bg-clip-text px-4 py-3 font-intro-hindi text-6xl leading-[1.35] text-transparent sm:text-7xl md:text-8xl lg:text-9xl"
          >
            {welcome.primary}
          </p>

          <div className="mt-2 flex items-center gap-4 md:mt-4">
            <span className="welcome-intro-line h-px w-16 origin-right bg-linear-to-l from-accent to-transparent sm:w-28 md:w-40" />
            <span className="welcome-intro-dot h-2 w-2 rounded-full bg-accent" />
            <span className="welcome-intro-line h-px w-16 origin-left bg-linear-to-r from-accent to-transparent sm:w-28 md:w-40" />
          </div>

          <p
            lang="fr"
            className="mt-5 flex pl-[0.55em] font-intro-latin text-2xl font-medium tracking-[0.55em] text-foreground sm:text-3xl md:mt-7 md:text-4xl"
          >
            {Array.from(welcome.secondary).map((letter, index) => (
              <span
                key={index}
                className="welcome-intro-letter"
                style={{ animationDelay: `${900 + index * 70}ms` }}
              >
                {letter}
              </span>
            ))}
          </p>
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: HIDE_IF_SEEN }} />
    </>
  );
}
