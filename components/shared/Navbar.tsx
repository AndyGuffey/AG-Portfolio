"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createPortal } from "react-dom";
import { ListIcon, XIcon } from "@phosphor-icons/react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import type { MouseEvent } from "react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { siteConfig } from "@/lib/site";
import { MagneticLink } from "@/components/ui/MagneticLink";

const noopSubscribe = () => () => {};

export function Monogram() {
  return (
    <span
      aria-hidden
      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line-strong bg-surface font-mono text-xs font-semibold text-brand"
    >
      AG
    </span>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const isClient = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (currentY) => {
    const previousY = scrollY.getPrevious() ?? 0;
    if (currentY <= 0) {
      setVisible(true);
      return;
    }
    if (Math.abs(currentY - previousY) >= 8) {
      setVisible(currentY < previousY);
    }
  });

  const handleBrandClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/70 backdrop-blur-xl",
        "transform-gpu transition-transform duration-500 ease-fluid motion-reduce:transition-none",
        visible ? "translate-y-0" : "-translate-y-full",
      ].join(" ")}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-4 py-4 md:px-8">
        <Link href="/" onClick={handleBrandClick} className="flex items-center gap-3">
          <Monogram />
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-tight text-text">
              {siteConfig.name}
            </span>
            <span className="text-xs text-subtle">{siteConfig.tagline}</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm text-muted md:flex">
          {siteConfig.navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors duration-300 hover:text-text"
            >
              {item.label}
            </a>
          ))}
          <MagneticLink
            href={`mailto:${siteConfig.email}`}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-ink transition-colors duration-300 hover:bg-brand-strong active:scale-[0.98]"
          >
            Email me
          </MagneticLink>
        </nav>

        <button
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-strong text-text transition-colors hover:bg-white/5 active:scale-[0.98] md:hidden"
        >
          <ListIcon className="h-5 w-5" aria-hidden />
        </button>
      </div>

      {isClient &&
        createPortal(
          <AnimatePresence>
            {isOpen ? (
              <motion.div
                key="mobile-menu"
                role="dialog"
                aria-modal="true"
                aria-label="Menu"
                className="fixed inset-0 z-[100] flex flex-col bg-ink md:hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <div className="flex items-center justify-between px-4 py-4">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-subtle">
                    Menu
                  </span>
                  <button
                    type="button"
                    aria-label="Close menu"
                    onClick={() => setIsOpen(false)}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-strong text-text transition-colors hover:bg-white/5 active:scale-[0.98]"
                  >
                    <XIcon className="h-5 w-5" aria-hidden />
                  </button>
                </div>

                <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center gap-2 px-4">
                  {siteConfig.navLinks.map((item, index) => (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 100,
                        damping: 20,
                        delay: 0.05 + index * 0.06,
                      }}
                      className="flex items-baseline gap-4 border-b border-line py-5 text-4xl font-semibold tracking-tighter text-text"
                    >
                      <span className="font-mono text-xs text-brand">0{index + 1}</span>
                      {item.label}
                    </motion.a>
                  ))}
                </nav>

                <div className="px-4 pb-8">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    onClick={() => setIsOpen(false)}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-brand px-5 py-4 text-sm font-medium text-ink active:scale-[0.98]"
                  >
                    Email me
                  </a>
                  <p className="mt-6 text-center text-xs text-subtle">{siteConfig.location}</p>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>,
          document.body,
        )}
    </header>
  );
}
