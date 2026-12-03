"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

type FadeInOnScrollProps = {
  children: ReactNode;
  delayMs?: number;
  className?: string;
};

export function FadeInOnScroll({
  children,
  delayMs = 0,
  className,
}: FadeInOnScrollProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        type: "spring",
        stiffness: 100,
        damping: 20,
        delay: delayMs / 1000,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
