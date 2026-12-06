"use client";

import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * Carte interactive nouvelle génération :
 * - Halo lumineux bien visible (#4a53ff) qui suit la souris.
 * - Élévation ressort (spring) marquée au survol et retour tactile au clic.
 */
export function SpotlightCard({ children, className }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords((prev) => ({ ...prev, active: false }))}
      whileHover={{ y: -8, scale: 1.025 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: "spring", stiffness: 280, damping: 18 }}
      className={cn(
        "relative overflow-hidden rounded-3xl border border-white/15 bg-black/70 backdrop-blur-xl transition-all duration-300 hover:border-[#8f95ff]/80 hover:shadow-[0_18px_45px_rgba(74,83,255,0.28)]",
        className
      )}
    >
      {/* Halo spotlight suivant le curseur */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-200"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${coords.x}px ${coords.y}px, rgba(74, 83, 255, 0.38), transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
