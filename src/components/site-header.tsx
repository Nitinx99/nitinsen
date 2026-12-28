import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { portfolioContent } from "@/lib/content";
import { SocialIconLinks } from "@/components/social-links";

export function SiteHeader() {
  const { hero, ui } = portfolioContent;
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-50 border-b-4 border-foreground bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 md:px-8">
        <a
          href="#home"
          className="group flex items-center gap-3"
          aria-label={`${hero.name} — back to top`}
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-[1rem] border-4 border-foreground bg-primary text-sm font-black text-primary-foreground shadow-brutal transition-transform duration-300 group-hover:-rotate-6">
            {hero.name
              .split(" ")
              .map((part) => part[0])
              .join("")}
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-lg font-black text-foreground">{hero.name}</span>
            <span className="hidden text-xs font-bold whitespace-nowrap text-muted-foreground 2xl:block">
              {hero.title}
            </span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {ui.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-[1rem] px-3 py-2 text-sm font-bold whitespace-nowrap text-muted-foreground transition-all duration-300 hover:-rotate-2 hover:bg-muted hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden xl:block">
            <SocialIconLinks size="sm" />
          </div>
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-12 w-12 items-center justify-center rounded-[1rem] border-4 border-foreground bg-card text-card-foreground shadow-brutal transition-transform duration-300 hover:-rotate-3 md:hidden"
          >
            {isOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {isOpen && (
        <div
          id="mobile-nav"
          className="border-t-4 border-foreground bg-card px-4 pb-6 pt-4 md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-2">
            {ui.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="rounded-[1rem] border-2 border-foreground bg-background px-4 py-3 text-base font-black text-foreground shadow-brutal transition-transform duration-300 hover:-rotate-1"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-5">
            <SocialIconLinks size="sm" />
          </div>
        </div>
      )}
    </header>
  );
}
