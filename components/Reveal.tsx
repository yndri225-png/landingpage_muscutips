"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Délai en millisecondes pour créer une cascade fluide entre cartes */
  delay?: number;
}

/**
 * Révélation au défilement bien visible propulsée par Framer Motion :
 * physique ressort (spring) nette et dynamique au rythme sportif.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        type: "spring",
        stiffness: 120,
        damping: 18,
        delay: delay / 1000,
      }}
      className={cn("h-full", className)}
    >
      {children}
    </motion.div>
  );
}
