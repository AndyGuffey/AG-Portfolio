"use client";

import { useEffect, useState } from "react";
import { CheckIcon, CopyIcon } from "@phosphor-icons/react";

type CopyButtonProps = {
  value: string;
  /** What is being copied, for screen readers, e.g. "email address". */
  label: string;
  className?: string;
};

export function CopyButton({ value, label, className }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      // Clipboard can be blocked (permissions, insecure context); the value stays visible to copy by hand.
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={`${copied ? "Copied" : "Copy"} ${label}`}
        className={className}
      >
        {copied ? (
          <CheckIcon className="h-4 w-4 text-brand" aria-hidden />
        ) : (
          <CopyIcon className="h-4 w-4" aria-hidden />
        )}
        {copied ? "Copied" : "Copy"}
      </button>
      <span role="status" className="sr-only">
        {copied ? `${label} copied` : ""}
      </span>
    </>
  );
}
