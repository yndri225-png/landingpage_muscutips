"use client";

import { useEffect, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";

interface ClickPulse {
  id: number;
  x: number;
  y: number;
}

/**
 * Fournisseur global de motion design :
 * - Barre de progression de lecture en haut de l'écran.
 * - Onde de choc lumineuse visible à chaque clic sur un bouton ou lien.
 * - Respecte automatiquement prefers-reduced-motion ("user").
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const [pulses, setPulses] = useState<ClickPulse[]>([]);

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      const target = event.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest("button, a, [role='button']");
      if (!interactive) return;

      const id = Date.now() + Math.random();
      setPulses((prev) => [
        ...prev.slice(-4),
        { id, x: event.clientX, y: event.clientY },
      ]);
    }

    window.addEventListener("pointerdown", handlePointerDown);
    return () => window.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {/* Barre de progression au défilement */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#4a53ff] via-[#8f95ff] to-white/90"
      />

      {/* Onde de choc lumineuse à chaque clic sur un bouton ou lien */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      >
        <AnimatePresence>
          {pulses.map((pulse) => (
            <motion.span
              key={pulse.id}
              initial={{ opacity: 0.9, scale: 0.2 }}
              animate={{ opacity: 0, scale: 2.6 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              onAnimationComplete={() =>
                setPulses((prev) => prev.filter((p) => p.id !== pulse.id))
              }
              style={{ left: pulse.x - 24, top: pulse.y - 24 }}
              className="absolute h-12 w-12 rounded-full border-2 border-[#8f95ff] bg-[#4a53ff]/35 shadow-[0_0_24px_rgba(74,83,255,0.75)]"
            />
          ))}
        </AnimatePresence>
      </div>

      {children}
    </MotionConfig>
  );
}
