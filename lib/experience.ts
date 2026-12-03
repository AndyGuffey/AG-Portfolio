// Operations roles are copied from forward-software/lib/about.ts: keep the two in step.
// Development roles and qualifications follow Andy's CV (December 2026).

export type Role = { company: string; title: string; summary: string; dates?: string };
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
      "Led the migration of NZMAI, a mortgage services platform, from Bubble.io to Next.js and Supabase: a new PostgreSQL schema with the legacy data moved across, role-based access, the calculator tools and a Vercel deployment pipeline.",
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

/** Same order as the About section on forwardsoftware.co.nz. */
export const operationsRoles: readonly Role[] = [
  {
    company: "Fonterra",
    title: "Process Operator",
    summary:
      "Worked on the production floor to strict quality standards, recording work in SAP, where every minute of downtime costs money.",
  },
  {
    company: "New Zealand Ministry of Foreign Affairs & Trade",
    title: "Business Process Coordinator",
    summary:
      "Coordinated workflows between teams and stakeholders, and built SharePoint pages to make the work easier to find and follow.",
  },
  {
    company: "Scania NZ",
    title: "Parts Administrator, then Warehouse Lead",
    summary:
      "One of the main contacts on parts for dealers, workshops, fleet customers and Scania's factories worldwide. Then, as Warehouse Lead, helped move the national parts warehouse from Wellington to Auckland in 2020.",
  },
  {
    company: "Suncorp NZ",
    title: "Operations Consultant",
    summary:
      "Dug into legacy data and large datasets to work out what had actually happened, and why.",
  },
];
