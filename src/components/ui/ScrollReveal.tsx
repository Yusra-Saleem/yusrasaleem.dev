"use client";

import React from "react";
import { motion } from "framer-motion";

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right";
  distance?: number;
  duration?: number;
  className?: string;
}

/**
 * GPU-composited viewport reveal (transform + opacity only, triggers once)
 * so scroll stays at locked 60/120fps without layout thrashing.
 */
export default function ScrollReveal({
  children,
  delay = 0,
  direction = "up",
  distance = 18,
  duration = 0.55,
  className = "",
}: ScrollRevealProps) {
  const initialOffset =
    direction === "left"
      ? { x: -distance, y: 0 }
      : direction === "right"
        ? { x: distance, y: 0 }
        : { x: 0, y: distance };

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
