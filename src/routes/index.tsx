import { createFileRoute } from "@tanstack/react-router";

import { AboutSection } from "@/components/about-section";
import { AchievementsSection } from "@/components/achievements-section";
import { ContactSection } from "@/components/contact-section";
import { EducationSection } from "@/components/education-section";
import { ExperienceSection } from "@/components/experience-section";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/components/hero-section";
import { ProjectsSection } from "@/components/projects-section";
import { SiteHeader } from "@/components/site-header";
import { SkillsSection } from "@/components/skills-section";
import { WelcomeIntro } from "@/components/welcome-intro";
import { portfolioContent } from "@/lib/content";

const { hero } = portfolioContent;

const siteTitle = "Nitin Singh — Aspiring AI & Data Science Developer";
const siteDescription =
  "Portfolio of Nitin Singh, a final-year BE Information Technology student at Gujarat Technological University in Ahmedabad, building with Python, machine learning, data science and generative AI.";

const keywords = [
  "Nitin Singh",
  "Nitin Singh portfolio",
  "AI developer",
  "data science student",
  "machine learning",
  "generative AI",
  "Python developer",
  "Gujarat Technological University",
  "Ahmedabad",
  "intern portfolio",
  "ATVC",
  "Team Veriton",
  "Design Engineering competition winner",
];

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: hero.name,
  jobTitle: hero.title,
  description: siteDescription,
  email: `mailto:${hero.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ahmedabad",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: hero.university,
  },
  knowsAbout: [
    "Artificial Intelligence",
    "Machine Learning",
    "Data Science",
    "Generative AI",
    "Python",
    "React",
  ],
  sameAs: [hero.github, hero.linkedin, hero.twitter],
};

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: siteTitle },
      { name: "description", content: siteDescription },
      { name: "keywords", content: keywords.join(", ") },
      { name: "robots", content: "index, follow" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_IN" },
      { property: "og:site_name", content: `${hero.name} — Portfolio` },
      { property: "og:title", content: siteTitle },
      { property: "og:description", content: siteDescription },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: siteTitle },
      { name: "twitter:description", content: siteDescription },
    ],
    // Only the few letters the welcome screen shows are fetched, so these stay tiny.
    links: [
      {
        rel: "stylesheet",
        href: `https://fonts.googleapis.com/css2?family=Tiro+Devanagari+Hindi&display=swap&text=${encodeURIComponent(portfolioContent.welcome.primary)}`,
      },
      {
        rel: "stylesheet",
        href: `https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500&display=swap&text=${encodeURIComponent(portfolioContent.welcome.secondary)}`,
      },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(personSchema) }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <WelcomeIntro />
      <SiteHeader />
      <main className="min-h-screen">
        <HeroSection />
        <AboutSection />
        <EducationSection />
        <SkillsSection />
        <ProjectsSection />
        <AchievementsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
