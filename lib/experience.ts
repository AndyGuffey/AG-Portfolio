// Follows Andy's CV (December 2026). The operations roles are deliberately shorter than
// on forwardsoftware.co.nz: this site is for employers and leads with development work.

export type Role = { company: string; title: string; dates: string; summary: string };
export type PastRole = { company: string; title: string; dates: string };
export type Qualification = {
  institution: string;
  title: string;
  year: string;
  note?: string;
};

/** Newest first. */
export const developmentRoles: readonly Role[] = [
  {
    // Shortened from Andy's LinkedIn description, which Datacom approved. Don't add
    // internal names or figures from the CV.
    company: "Datacom",
    title: "AI Product Engineering Intern",
    dates: "Sep 2026 – Nov 2026",
    summary:
      "Worked across product research and engineering on Datacom's internal AI enablement work. Ran stakeholder interviews that shifted the project from model benchmarking to practical, task-first guidance, then co-planned and built the UX redesign of an internal AI platform, owning its onboarding and access journeys.",
  },
  {
    company: "Riverhorse Technologies",
    title: "Full Stack Developer Intern",
    dates: "Oct 2025 – Dec 2025",
    summary:
      "Led the migration of NZMAI, a mortgage services platform, from Bubble.io to Next.js and Supabase. The NZMAI project above has the detail.",
  },
];

/** Newest first. */
export const qualifications: readonly Qualification[] = [
  {
    institution: "Mission Ready",
    title: "Postgraduate Diploma in AI Product Engineering",
    year: "2026 – 2027, in progress",
    note: "Awarded the AI-Ready Impact Scholarship",
  },
  {
    institution: "Mission Ready",
    title: "Full Stack Developer Diploma",
    year: "2025",
  },
  {
    institution: "Victoria University of Wellington",
    title: "Bachelor of Commerce in Management, Marketing and Commercial Law",
    year: "2019",
  },
];

/** Newest first. Dates and titles from the CV. */
export const operationsRoles: readonly PastRole[] = [
  { company: "Fonterra", title: "Process Operator", dates: "Nov 2022 – Mar 2025" },
  {
    company: "Ministry of Foreign Affairs & Trade",
    title: "Business Process Coordinator",
    dates: "Sep 2021 – Feb 2022",
  },
  {
    company: "Suncorp NZ",
    title: "Life Policy Operations Consultant",
    dates: "May 2021 – Sep 2021",
  },
  {
    company: "Scania NZ",
    title: "Warehouse Lead, previously Parts Administrator",
    dates: "May 2019 – Dec 2020",
  },
];
