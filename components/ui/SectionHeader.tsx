const layouts = {
  // Title left, description in the last five columns.
  default: {
    grid: "md:gap-8",
    title: "md:col-span-7",
    description: "md:col-span-5",
  },
  // Matches a body with a four-column aside and content from column 6,
  // so the description starts where the body text does.
  aside: {
    grid: "md:gap-12",
    title: "md:col-span-5",
    description: "md:col-span-7 md:col-start-6",
  },
} as const;

type SectionHeaderProps = {
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  headingId?: string;
  className?: string;
  layout?: keyof typeof layouts;
};

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  headingId,
  className,
  layout = "default",
}: SectionHeaderProps) {
  const columns = layouts[layout];

  return (
    <div
      className={[
        "grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end",
        columns.grid,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className={columns.title}>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-subtle">
          <span className="text-brand">{index}</span>
          <span className="mx-2 text-line-strong">/</span>
          {eyebrow}
        </p>
        <h2
          id={headingId}
          className="mt-4 text-3xl font-semibold leading-none tracking-tighter text-text md:text-5xl"
        >
          {title}
        </h2>
      </div>
      <p
        className={`max-w-[65ch] text-base leading-relaxed text-muted ${columns.description}`}
      >
        {description}
      </p>
    </div>
  );
}
