import { ArrowUp, Heart } from "lucide-react";
import { portfolioContent } from "@/lib/content";

export function Footer() {
  const { hero, ui } = portfolioContent;
  const year = new Date().getFullYear();

  const initials = hero.name
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <footer className="border-t-4 border-foreground bg-background px-4 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex items-center gap-4 text-center md:text-left">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[1rem] border-4 border-foreground bg-primary text-sm font-black text-primary-foreground shadow-brutal">
            {initials}
          </span>
          <p className="text-sm leading-relaxed font-bold text-muted-foreground">
            © {year} {hero.name}. {ui.footer.copyright}
            <Heart className="ml-2 inline-block h-4 w-4 text-destructive" aria-hidden="true" />
          </p>
        </div>

        <a
          href="#home"
          className="inline-flex items-center gap-2 rounded-[1.25rem] border-4 border-foreground bg-card px-5 py-3 text-sm font-black text-card-foreground shadow-brutal transition-all duration-300 hover:-translate-y-1 hover:-rotate-2"
        >
          {ui.buttons.top}
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
