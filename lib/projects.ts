export type ProjectLinks = {
  /** Full write-up on forwardsoftware.co.nz. */
  caseStudy?: string;
  /** The running site or demo. A demo ideally has its own subdomain. */
  live?: string;
  code?: string;
};

/** A demo video: a silent loop for the card, and the full video with sound. */
export type ProjectVideo = {
  id: string;
  preview: string;
  previewPoster: string;
  full: string;
  poster: string;
  /** How long the full video runs, e.g. "1:42". */
  duration: string;
  /** What the video shows, for screen readers: it has music but no speech. */
  description: string;
};

export type Project = {
  slug: string;
  label: string;
  name: string;
  summary: string;
  tech: readonly string[];
  links: ProjectLinks;
  image?: { src: string; alt: string };
  video?: ProjectVideo;
};

const caseStudy = (slug: string) =>
  `https://www.forwardsoftware.co.nz/work/${slug}`;
const repo = (name: string) => `https://github.com/AndyGuffey/${name}`;

/**
 * Larger cards, newest first. Client work links to its case study once it has one.
 * A project without an image shows no media; add one (or a demo video) when it exists.
 */
export const featuredProjects: readonly Project[] = [
  {
    slug: "lightly-used",
    label: "Client build · In alpha",
    name: "Lightly Used",
    summary:
      "An equipment rental app for a NZ film and TV lighting hire business, covering the whole job from quote request to GST invoice. Smart Import reads screenshots of quote-request emails with in-browser OCR and matches them to the catalogue, flagging uncertain fields rather than guessing. Postgres row-level security keeps each business's data apart, and a locked availability check prevents double-booking.",
    tech: ["Next.js 16", "TypeScript", "React 19", "Supabase", "Tailwind CSS", "TanStack Query", "Vitest", "Vercel"],
    links: { caseStudy: caseStudy("lightly-used") },
    video: {
      id: "lightly-used-demo",
      preview: "/work/lightly-used-preview.mp4",
      previewPoster: "/work/lightly-used-preview-poster.webp",
      full: "/work/lightly-used-demo.mp4",
      poster: "/work/lightly-used-poster.webp",
      duration: "1:42",
      description:
        "A walkthrough of Lightly Used on an iPhone, with fictional demo data: the dashboard, the equipment catalogue with photos, a quote-request email screenshotted and read by Smart Import with uncertain items flagged, the quote it creates with GST, the availability check refusing a double booking, the bookings calendar, checking gear out, an invoice, and the same app on a desktop.",
    },
  },
  {
    slug: "nzmai",
    label: "Platform migration · Lead developer",
    name: "NZMAI Platform Migration",
    summary:
      "Led the move of NZMAI, a resource platform for NZ mortgage advisers, from Bubble.io to Next.js and Supabase: a new database, role-based access enforced in the database itself, and 13 calculator tools moved across.",
    tech: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "Vercel"],
    links: { live: "https://nzmai.co.nz", caseStudy: caseStudy("nzmai") },
    image: {
      src: "/work/nzmai.webp",
      alt: "The rebuilt NZMAI resource directory: a search bar with category and tag filters above cards for NZ lenders",
    },
  },
  {
    slug: "compliance-report-assistant",
    label: "AI proof of concept · Full-stack",
    name: "Compliance Report Assistant",
    summary:
      "Checks a whole client file against a financial advice firm's compliance rules, reading PDFs, Word documents and emails, and returns a pass, partial or fail for each step with the quoted evidence behind it.",
    tech: ["React 19", "Node.js", "Express 5", "Gemini API", "Docker"],
    links: { caseStudy: caseStudy("ai-compliance-analyzer") },
    video: {
      id: "compliance-assistant-demo",
      preview: "/work/compliance-assistant-preview.mp4",
      previewPoster: "/work/compliance-assistant-preview-poster.webp",
      full: "/work/compliance-assistant-demo.mp4",
      poster: "/work/compliance-assistant-poster.webp",
      duration: "0:59",
      description:
        "A walkthrough of the Compliance Report Assistant with a made-up client file: five documents go in, the analysis runs (sped up), and the report shows a verdict for each step of the advice process, the overall risk, the gaps with suggested fixes, and the quoted evidence behind each finding, then the same report on a phone.",
    },
    image: {
      src: "/work/ai-compliance.webp",
      alt: "File review findings for a sample client file: a summary of what the adviser did well and what's missing, and a status for each step of the advice process",
    },
  },
];

/** Smaller projects: a compact list of public repos. Add `live` when a demo has its own subdomain. */
export const otherProjects: readonly Project[] = [
  {
    slug: "llm-vs-slm-cv-extraction",
    label: "AI evaluation",
    name: "LLM vs SLM CV extraction",
    summary:
      "Compares a large and a small language model at parsing CVs into structured profile fields.",
    tech: ["Python"],
    links: { code: repo("llm-vs-slm-cv-extraction") },
  },
];

export const allProjects = [...featuredProjects, ...otherProjects];
