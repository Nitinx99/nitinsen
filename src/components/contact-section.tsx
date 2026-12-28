import { MapPin, Mail, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { portfolioContent } from "@/lib/content";
import { SocialCards } from "@/components/social-links";

export function ContactSection() {
  const { contact, hero, ui } = portfolioContent;

  return (
    <section id="contact" className="relative overflow-hidden bg-background px-4 py-24 md:py-32">
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute left-10 top-16 h-48 w-48 rotate-12 animate-float rounded-[2rem] bg-primary/15 shadow-brutal" />
        <div className="absolute bottom-16 right-10 h-56 w-56 animate-pulse rounded-[2rem] bg-secondary/15 shadow-brutal" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="mb-14 text-center">
          <div className="mb-8 inline-flex items-center rounded-[2rem] border-4 border-foreground bg-muted px-6 py-3 text-sm font-black text-muted-foreground shadow-brutal">
            <Zap className="mr-2 h-5 w-5 text-accent" aria-hidden="true" />
            {contact.eyebrow}
          </div>
          <h2 className="mb-6 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-5xl leading-tight font-black text-transparent md:text-7xl">
            {contact.title}
          </h2>
          <p className="mx-auto max-w-3xl text-lg leading-relaxed font-medium text-muted-foreground md:text-xl">
            {contact.description}
          </p>
        </div>

        <Card className="neo-hover relative overflow-hidden rounded-[2rem] border-4 border-foreground bg-card p-7 shadow-brutal transition-all duration-500 hover:shadow-xl md:p-12">
          <div
            aria-hidden="true"
            className="absolute -left-16 -top-16 h-40 w-40 rotate-12 rounded-[2rem] bg-primary/20"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-16 -right-16 h-40 w-40 -rotate-12 rounded-[2rem] bg-secondary/20"
          />

          <div className="relative z-10 space-y-10">
            <div className="text-center">
              <Button
                asChild
                size="lg"
                className="rounded-[2rem] border-4 border-foreground bg-primary px-10 py-7 text-lg font-black text-primary-foreground shadow-brutal transition-all duration-500 hover:-rotate-2 hover:scale-105 hover:bg-primary/90 hover:shadow-xl"
              >
                <a href={`mailto:${hero.email}`}>
                  <Mail className="mr-3 h-6 w-6" aria-hidden="true" />
                  {ui.buttons.startConversation}
                </a>
              </Button>

              <p className="mt-6 text-sm font-bold break-words text-muted-foreground md:text-base">
                Or write to me directly at{" "}
                <a
                  href={`mailto:${hero.email}`}
                  className="-my-2 inline-block py-2 text-primary underline decoration-2 underline-offset-4 transition-opacity hover:opacity-80"
                >
                  {hero.email}
                </a>
              </p>
            </div>

            <SocialCards />

            <p className="flex items-center justify-center gap-2 text-center text-sm leading-relaxed font-bold text-muted-foreground md:text-base">
              <MapPin className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              Based in {hero.location} · Open to internships and entry-level opportunities
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
}
