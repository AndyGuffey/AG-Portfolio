import type { ReactNode } from "react";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";

type ExternalLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

export function ExternalLink({ href, children, className }: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={[
        "group inline-flex items-center gap-1 transition-colors duration-300",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
      <ArrowUpRightIcon
        className="h-3.5 w-3.5 transition-transform duration-300 ease-fluid group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        aria-hidden
      />
    </a>
  );
}
