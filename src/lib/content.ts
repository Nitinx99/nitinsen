import credrisk from "@/assets/credrisk.png.asset.json";
import iplPrediction from "@/assets/ipl-prediction.png.asset.json";
import shivMedical from "@/assets/shiv-medical.png.asset.json";
import studentManagement from "@/assets/student-management.png.asset.json";
import aspirelyAi from "@/assets/aspirely-ai.png.asset.json";
import atvcTeam from "@/assets/atvc-team.jpg.asset.json";
import atvcStage from "@/assets/atvc-stage.jpg.asset.json";
import designEngineering from "@/assets/design-engineering.jpg.asset.json";
import dramaKaleshi from "@/assets/drama-kaleshi.jpg.asset.json";
import cakeBakery from "@/assets/cake-bakery.jpg.asset.json";

/**
 * Single source of truth for everything the portfolio displays.
 * Values wrapped in square brackets are visible placeholders — replace them with real details.
 */

export const portfolioContent = {
  welcome: {
    primary: "राम राम",
    secondary: "BONJOUR",
  },
  hero: {
    name: "Nitin Singh",
    headline: "Final-Year BE Information Technology Student",
    title: "Aspiring AI & Data Science Developer",
    roles: ["Data Science", "AI/ML Developer", "Generative AI"],
    greetings: [
      { lang: "en", language: "English", text: "Hello!" },
      { lang: "de", language: "German", text: "Hallo!" },
      { lang: "ru", language: "Russian", text: "Привет!" },
      { lang: "hi", language: "Hindi", text: "नमस्ते!" },
      { lang: "gu", language: "Gujarati", text: "નમસ્તે!" },
      { lang: "ja", language: "Japanese", text: "こんにちは!" },
      { lang: "fr", language: "French", text: "Bonjour!" },
      { lang: "es", language: "Spanish", text: "¡Hola!" },
      { lang: "ko", language: "Korean", text: "안녕하세요!" },
      { lang: "zh-Hans", language: "Chinese", text: "你好!" },
    ],
    tagline: "Learning in public, building with purpose.",
    description:
      "I'm a final-year IT engineering student at Gujarat Technological University who spends most of his time exploring artificial intelligence, machine learning, data science and generative AI — and turning what I learn into practical, real-world applications.",
    location: "Ahmedabad, Gujarat, India",
    university: "Gujarat Technological University",
    email: "nitinsingh2308@gmail.com",
    github: "https://github.com/Nitinx99",
    githubHandle: "@Nitinx99",
    twitter: "https://x.com/NitinSain2308",
    linkedin: "https://www.linkedin.com/in/nitin-singh-632565457",
  },
  about: {
    title: "About Me",
    description:
      "I'm a technology enthusiast with a genuine curiosity for how intelligent systems work. My interests sit at the intersection of Artificial Intelligence, Machine Learning, Data Science and Generative AI, and my favourite way to learn is to take an idea apart and rebuild it as something that actually works. I enjoy practical problem solving — cleaning real datasets, choosing a sensible model, and shipping an interface someone can use.",
    highlights: [
      "Curious about AI, machine learning, data science and applied generative AI",
      "Comfortable turning raw datasets into clear, explainable insights with Python",
      "Builds end to end: PHP and MySQL/Supabase backends with React interfaces",
      "Currently exploring LLM APIs, prompt engineering and retrieval-augmented generation (RAG)",
    ],
    stats: [
      { value: "90.6%", label: "10th Board Score" },
      { value: "82%", label: "12th Board Score" },
      { value: "80", label: "JEE Main Percentile" },
      { value: "5", label: "Featured Projects" },
    ],
    cta: "Always learning, always building",
  },
  education: {
    title: "Education",
    subtitle: "Academic background and milestones",
    list: [
      {
        id: "be-it",
        icon: "cap",
        degree: "Bachelor of Engineering — Information Technology",
        institution: "Gujarat Technological University (GTU)",
        meta: "Final Year",
        metric: "In progress",
        metricLabel: "Status",
        points: [
          "Final-year BE Information Technology student.",
          "Focus areas: artificial intelligence, machine learning, data science and web development.",
        ],
      },
      {
        id: "hsc",
        icon: "school",
        degree: "Higher Secondary Education (12th)",
        institution: "M.D. Senior Secondary School",
        meta: "Higher Secondary",
        metric: "82%",
        metricLabel: "Academic score",
        points: [
          "Completed higher secondary education with a scientific, mathematics-oriented curriculum.",
        ],
      },
      {
        id: "ssc",
        icon: "school",
        degree: "Secondary Education (10th)",
        institution: "M.D. Senior Secondary School",
        meta: "Secondary",
        metric: "90.6%",
        metricLabel: "Academic score",
        points: [
          "Strong foundational academic record with consistent performance across subjects.",
        ],
      },
      {
        id: "jee-main",
        icon: "award",
        degree: "JEE Main",
        institution: "National engineering entrance examination",
        meta: "Entrance exam",
        metric: "80",
        metricLabel: "Percentile",
        points: ["Cleared JEE Main with an 80 percentile score."],
      },
    ],
  },
  skills: {
    title: "Skills",
    subtitle: "Technical",
    showcase: "Toolkit",
    stats: [
      {
        title: "Data & Visualisation",
        description: "Pandas, NumPy, Matplotlib, Seaborn",
        icon: "chart",
      },
      {
        title: "Machine Learning",
        description: "Scikit-learn, classification, regression",
        icon: "brain",
      },
      { title: "Web Development", description: "HTML, CSS, JavaScript, React, PHP", icon: "code" },
      {
        title: "AI Exploration",
        description: "LLM APIs, prompt engineering, RAG",
        icon: "sparkles",
      },
    ],
    levels: {
      Comfortable: { tone: "primary" },
      "Working knowledge": { tone: "secondary" },
      Learning: { tone: "muted" },
    },
    categories: [
      {
        name: "Programming",
        icon: "terminal",
        description: "Languages I use to build and experiment",
        skills: [
          {
            name: "Python",
            level: "Comfortable",
            description: "Data analysis, scripting and machine learning workflows",
          },
          {
            name: "PHP",
            level: "Working knowledge",
            description: "Server-side applications and MySQL-backed systems",
          },
          {
            name: "JavaScript",
            level: "Working knowledge",
            description: "Interactive frontends and browser logic",
          },
        ],
      },
      {
        name: "Data Science",
        icon: "chart",
        description: "Preparing, cleaning and visualising data",
        skills: [
          {
            name: "Pandas",
            level: "Comfortable",
            description: "Data cleaning, wrangling and transformations",
          },
          {
            name: "NumPy",
            level: "Working knowledge",
            description: "Numerical arrays and vectorised operations",
          },
          {
            name: "Matplotlib",
            level: "Working knowledge",
            description: "Analytical plots and custom charts",
          },
          {
            name: "Seaborn",
            level: "Working knowledge",
            description: "Statistical visualisations and distributions",
          },
        ],
      },
      {
        name: "Machine Learning",
        icon: "brain",
        description: "Models, metrics and evaluation",
        skills: [
          {
            name: "Scikit-learn",
            level: "Working knowledge",
            description: "Model training, preprocessing and evaluation",
          },
          {
            name: "Classification",
            level: "Working knowledge",
            description: "Supervised models with accuracy, precision and recall",
          },
          {
            name: "Regression",
            level: "Working knowledge",
            description: "Continuous prediction and error analysis",
          },
        ],
      },
      {
        name: "Frontend",
        icon: "code",
        description: "Interfaces that stay usable on every screen",
        skills: [
          {
            name: "HTML",
            level: "Comfortable",
            description: "Semantic, accessible page structure",
          },
          {
            name: "CSS",
            level: "Comfortable",
            description: "Responsive layouts and modern styling",
          },
          {
            name: "React",
            level: "Working knowledge",
            description: "Component-driven interfaces and dashboards",
          },
        ],
      },
      {
        name: "Backend & Database",
        icon: "database",
        description: "Data storage, auth and application logic",
        skills: [
          {
            name: "MySQL",
            level: "Working knowledge",
            description: "Relational schemas and SQL queries",
          },
          {
            name: "Supabase",
            level: "Working knowledge",
            description: "Managed Postgres, auth and APIs",
          },
          {
            name: "PHP",
            level: "Working knowledge",
            description: "Sessions, authentication and CRUD endpoints",
          },
        ],
      },
      {
        name: "AI & GenAI",
        icon: "sparkles",
        description: "Learning and exploring applied AI",
        skills: [
          {
            name: "Generative AI",
            level: "Working knowledge",
            description: "Practical use of generative models in applications",
          },
          {
            name: "LLM APIs",
            level: "Working knowledge",
            description: "Integrating language models into app flows",
          },
          {
            name: "Prompt Engineering",
            level: "Working knowledge",
            description: "Structuring prompts for reliable responses",
          },
          {
            name: "RAG",
            level: "Learning",
            description: "Retrieval-augmented generation — currently exploring",
          },
        ],
      },
      {
        name: "Tools",
        icon: "wrench",
        description: "Everyday workflow and delivery",
        skills: [
          {
            name: "Git",
            level: "Comfortable",
            description: "Version control and branching basics",
          },
          {
            name: "GitHub",
            level: "Comfortable",
            description: "Repositories, issues and collaboration",
          },
          {
            name: "VS Code",
            level: "Comfortable",
            description: "Primary editor with Python and web tooling",
          },
          {
            name: "Vercel",
            level: "Working knowledge",
            description: "Deploying and previewing web projects",
          },
        ],
      },
    ],
  },
  projects: {
    title: "Featured Work",
    subtitle: "Projects",
    description:
      "Things I've built while learning data science, machine learning and web development",
    moreWork: "More Work In Progress",
    list: [
      {
        id: 1,
        title: "CredRisk — Credit Risk Prediction",
        description:
          "Machine learning based credit risk assessment dashboard. Scores applicants, estimates default risk, and visualises the factors driving each prediction.",
        image: credrisk.url,
        tech: ["Python", "Scikit-learn", "Pandas", "Matplotlib"],
        github: null, // TODO: placeholder — add the repository URL
        live: null, // TODO: placeholder — add the live demo URL
        featured: true,
        metric: null,
      },
      {
        id: 2,
        title: "IPL Match Prediction",
        description:
          "Match outcome prediction built on historical IPL data from 2008 to 2025, served through a React dashboard with team comparisons and model insights.",
        image: iplPrediction.url,
        tech: ["Python", "Scikit-learn", "Pandas", "React"],
        github: null, // TODO: placeholder — add the repository URL
        live: null, // TODO: placeholder — add the live demo URL
        featured: true,
        metric: { value: "65.2%", label: "Best reported test accuracy" },
      },
      {
        id: 3,
        title: "Shiv Medical — Medical Store Management",
        description:
          "Pharmacy inventory management system covering stock levels, product records, billing and authentication, built with PHP and MySQL with a Supabase integration.",
        image: shivMedical.url,
        tech: ["PHP", "MySQL", "Supabase", "Authentication"],
        github: null, // TODO: placeholder — add the repository URL
        live: null, // TODO: placeholder — add the live demo URL
        featured: false,
        metric: null,
      },
      {
        id: 4,
        title: "Advanced Student Management System",
        description:
          "Python CRUD application for managing student records and grades, with CSV and JSON import/export so data stays portable and easy to inspect.",
        image: studentManagement.url,
        tech: ["Python", "CRUD", "CSV", "JSON"],
        github: null, // TODO: placeholder — add the repository URL
        live: null, // TODO: placeholder — add the live demo URL
        featured: false,
        metric: null,
      },
      {
        id: 5,
        title: "Aspirely AI — Career Advisor",
        description:
          "A concept for an AI powered career advisor that explores personalised career recommendations from a student's skills, interests and goals.",
        image: aspirelyAi.url,
        tech: ["Generative AI", "LLM APIs", "Prompt Engineering"],
        github: null, // TODO: placeholder — add the repository URL
        live: null, // TODO: placeholder — add the live demo URL
        featured: false,
        badge: "Concept",
        metric: null,
      },
    ],
  },
  achievements: {
    eyebrow: "Beyond the Classroom",
    title: "Achievements",
    subtitle: "Competitions, teamwork and a few trophies collected along the way",
    featured: {
      id: "atvc",
      badge: "All India Rank 2",
      title: "ATVC — Team Veriton",
      role: "Team Member",
      description:
        "I competed as part of Team Veriton at ATVC, where we finished All India Rank 2 and lifted the runner-up trophy alongside a full set of team awards. Working together under real competition pressure taught me more about collaboration, preparation and problem solving than any single classroom exercise.",
      tags: ["Team Veriton", "All India Rank 2", "Runner-up"],
      images: [
        {
          src: atvcTeam.url,
          alt: "Team Veriton standing on the grounds at night with the ATVC runner-up trophy and individual trophies",
          position: "center",
        },
        {
          src: atvcStage.url,
          alt: "Team Veriton on stage receiving the runner-up trophy and certificates at the ATVC awards ceremony",
          position: "center",
        },
      ],
    },
    list: [
      {
        id: "design-engineering",
        badge: "1st Prize",
        icon: "lightbulb",
        title: "Design Engineering",
        description:
          "First place out of more than 300 teams in the college-wide Design Engineering competition, with the whole team taking home winners' medals.",
        tags: ["300+ teams", "College-wide"],
        image: {
          src: designEngineering.url,
          alt: "Five team members in white shirts wearing their winning medals after the Design Engineering competition",
          position: "top",
        },
      },
      {
        id: "drama",
        badge: "1st Prize",
        icon: "theater",
        title: "Drama Competition — Team Kaleshi",
        description:
          "Performed with Team Kaleshi and won first prize in the drama competition, judged the best act across the entire college.",
        tags: ["Team Kaleshi", "College-wide"],
        image: {
          src: dramaKaleshi.url,
          alt: "Team Kaleshi posing outside the college building with their drama trophy and certificate",
          position: "center",
        },
      },
      {
        id: "cake-bakery",
        badge: "1st Prize",
        icon: "cake",
        title: "Cake Bakery Competition",
        description:
          "Our cake bakery stall — the bakes, the menu and the table display — took first prize in the college-wide cake bakery competition.",
        tags: ["Bakery stall", "College-wide"],
        image: {
          src: cakeBakery.url,
          alt: "Team standing behind the cake bakery stall with cakes in display boxes and a printed banner",
          position: "center",
        },
      },
    ],
  },
  experience: {
    title: "Experience",
    subtitle: "Hands-on learning through an industry internship",
    list: [
      {
        company: "HN Techno",
        position: "Junior IT Engineer Intern",
        duration: "3 July 2026 – 17 July 2026",
        domain: "Data Analytics",
        description:
          "Worked on data analytics tasks using Python and object-oriented programming. Cleaned and analysed datasets with Pandas, built visualisations with Matplotlib, and implemented classification and regression models as part of practical machine learning workflows.",
        highlights: ["Python", "OOP", "Pandas", "Matplotlib", "Classification & Regression"],
      },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's connect",
    description:
      "Open to internship and entry-level opportunities in AI, data science and web development — or simply a good conversation about machine learning and emerging tech. Email is the fastest way to reach me.",
  },
  ui: {
    buttons: {
      getInTouch: "Get in Touch",
      viewProjects: "View Projects",
      emailMe: "Email Me",
      liveDemo: "Live Demo",
      demo: "Demo",
      code: "Code",
      startConversation: "Send Me an Email",
      top: "Back to top",
    },
    nav: [
      { label: "About", href: "#about" },
      { label: "Education", href: "#education" },
      { label: "Skills", href: "#skills" },
      { label: "Projects", href: "#projects" },
      { label: "Achievements", href: "#achievements" },
      { label: "Experience", href: "#experience" },
      { label: "Contact", href: "#contact" },
    ],
    footer: {
      copyright: "Built with React, Tailwind CSS and a lot of curiosity.",
    },
  },
} as const;

export type PortfolioContent = typeof portfolioContent;

/** True when a link is missing or still an obvious placeholder from this file. */
export function isPlaceholderUrl(url: string | null | undefined): boolean {
  if (!url) return true;
  const trimmed = url.trim();
  return trimmed === "" || trimmed.startsWith("[");
}
