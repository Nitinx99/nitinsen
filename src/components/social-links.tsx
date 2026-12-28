import { Github, Linkedin, Mail, Twitter, type LucideIcon } from "lucide-react";
import { isPlaceholderUrl, portfolioContent } from "@/lib/content";

type SocialEntry = {
  id: string;
  label: string;
  handle: string;
  href: string;
  icon: LucideIcon;
  isPlaceholder: boolean;
};

function buildSocials(): SocialEntry[] {
  const { hero } = portfolioContent;
  return [
    {
      id: "github",
      label: "GitHub",
      handle: hero.githubHandle,
      href: hero.github,
      icon: Github,
      isPlaceholder: isPlaceholderUrl(hero.github),
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "/in/nitin-singh-632565457",
      href: hero.linkedin,
      icon: Linkedin,
      isPlaceholder: isPlaceholderUrl(hero.linkedin),
    },
    {
      id: "twitter",
      label: "Twitter / X",
      handle: "@NitinSain2308",
      href: hero.twitter,
      icon: Twitter,
      isPlaceholder: isPlaceholderUrl(hero.twitter),
    },
    {
      id: "email",
      label: "Email",
      handle: hero.email,
      href: `mailto:${hero.email}`,
      icon: Mail,
      isPlaceholder: false,
    },
  ];
}

const placeholderHint = "Placeholder link — add the real URL in src/lib/content.ts";

const iconSizes = {
  sm: {
    item: "p-3 rounded-[1.15rem] border-2",
    icon: "h-5 w-5",
  },
  md: {
    item: "p-5 rounded-[1.75rem] border-4",
    icon: "h-7 w-7",
  },
} as const;

export function SocialIconLinks({ size = "md" }: { size?: keyof typeof iconSizes }) {
  const socials = buildSocials();
  const styles = iconSizes[size];

  return (
    <ul className="flex items-center gap-3">
      {socials.map(({ id, label, href, icon: Icon, isPlaceholder }) => (
        <li key={id}>
          {isPlaceholder ? (
            <span
              role="link"
              aria-disabled="true"
              title={`${label} — ${placeholderHint}`}
              className={`inline-flex items-center justify-center border-dashed border-foreground/40 bg-card text-muted-foreground ${styles.item}`}
            >
              <Icon className={styles.icon} aria-hidden="true" />
              <span className="sr-only">{label} link coming soon</span>
            </span>
          ) : (
            <a
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
              aria-label={label}
              className={`inline-flex items-center justify-center border-foreground bg-card text-foreground shadow-brutal transition-all duration-300 hover:-rotate-3 hover:border-primary hover:bg-muted hover:text-primary ${styles.item}`}
            >
              <Icon className={styles.icon} aria-hidden="true" />
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

export function SocialCards() {
  const socials = buildSocials();

  return (
    <ul className="grid gap-6 sm:grid-cols-2">
      {socials.map(({ id, label, handle, href, icon: Icon, isPlaceholder }) => (
        <li key={id}>
          {isPlaceholder ? (
            <div
              role="link"
              aria-disabled="true"
              title={`${label} — ${placeholderHint}`}
              className="flex items-center gap-5 rounded-[1.75rem] border-4 border-dashed border-foreground/40 bg-card/60 p-6"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[1.25rem] bg-muted text-muted-foreground">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-lg font-black text-muted-foreground">{label}</span>
                <span className="block text-sm font-bold text-muted-foreground">{handle}</span>
              </span>
            </div>
          ) : (
            <a
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
              className="group flex items-center gap-5 rounded-[1.75rem] border-4 border-foreground bg-card p-6 shadow-brutal transition-all duration-300 hover:-translate-y-1 hover:rotate-1 hover:border-primary"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[1.25rem] border-4 border-foreground bg-primary text-primary-foreground transition-transform duration-300 group-hover:rotate-6">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-lg font-black text-card-foreground transition-colors group-hover:text-primary">
                  {label}
                </span>
                <span className="block truncate text-sm font-bold text-muted-foreground">
                  {handle}
                </span>
              </span>
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}
