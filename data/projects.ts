export type ProjectStatus = "experiment" | "active" | "paused" | "shipped";

/** External links (repo, demo, write-up, etc.) */
export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  name: string;
  slug: string;
  status: ProjectStatus;
  shortDescription: string;
  /** MDX body for the project detail page */
  fullDescription: string;
  techStack: string[];
  links: ProjectLink[];
  featured: boolean;
  year: string;
  tags: string[];
  /** Path under `public`, e.g. `/images/projects/slug.svg` */
  image: string;
};

export const projects: Project[] = [
  {
    name: "Nice To Do",
    slug: "nice-to-do",
    status: "active",
    shortDescription:
      "A guilt-free productivity app designed to help people win the day.",
    fullDescription:
      "Nice To Do is a productivity app focused on reducing guilt and helping users celebrate progress through must-do and nice-to-do workflows.",
    techStack: ["Next.js", "Supabase", "Vercel"],
    featured: true,
    year: "2026",
    tags: ["productivity", "saas", "todo"],
    links: [{ label: "Live", href: "https://nicetodo.robbieboy.com" }],
    image: "/images/projects/nice-to-do.svg",
  },
  {
    name: "Setlistr",
    slug: "setlistr",
    status: "active",
    shortDescription:
      "A collaborative setlist builder for working bands and live performers.",
    fullDescription:
      "Setlistr helps bands organize live sets, reorder songs quickly, and collaborate on performances.",
    techStack: ["Next.js", "TypeScript"],
    featured: true,
    year: "2026",
    tags: ["music", "bands", "workflow"],
    links: [],
    image: "/images/projects/setlistr.svg",
  },
  {
    name: "Covey Matrix",
    slug: "covey-matrix",
    status: "shipped",
    shortDescription:
      "A quadrant-based productivity tool inspired by the Covey method.",
    fullDescription:
      "A clean visual task management system based on urgency and importance.",
    techStack: ["PHP", "MySQL", "JavaScript"],
    featured: true,
    year: "2025",
    tags: ["productivity", "matrix", "workflow"],
    links: [],
    image: "/images/projects/covey-matrix.svg",
  },
  {
    name: "Labs",
    slug: "labs",
    status: "experiment",
    shortDescription:
      "Small experiments, AI workflows, and product ideas in progress.",
    fullDescription:
      "A rotating collection of micro experiments, prototype apps, and AI-assisted workflows.",
    techStack: ["Various"],
    featured: true,
    year: "2026",
    tags: ["experiments", "ai", "ideas"],
    links: [],
    image: "/images/projects/labs.svg",
  },
];
