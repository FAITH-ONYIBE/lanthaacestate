"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  /** Direction the content travels from as it reveals. */
  from?: "up" | "left" | "right" | "none";
  as?: "div" | "li";
}

const distance = 24;

function getVariants(from: RevealProps["from"]): Variants {
  const offsets: Record<NonNullable<RevealProps["from"]>, { x?: number; y?: number }> = {
    up: { y: distance },
    left: { x: -distance },
    right: { x: distance },
    none: {},
  };

  return {
    hidden: { opacity: 0, ...offsets[from ?? "up"] },
    visible: { opacity: 1, x: 0, y: 0 },
  };
}

/**
 * Wraps content in a fade + subtle translate animation that triggers once
 * when the element enters the viewport. Used throughout the site for the
 * "premium, restrained" reveal pattern called for in the brief.
 */
export function Reveal({ children, delay = 0, className, from = "up", as = "div" }: RevealProps) {
  const Component = as === "li" ? motion.li : motion.div;

  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={getVariants(from)}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  );
}
