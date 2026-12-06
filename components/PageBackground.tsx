"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

interface PageBackgroundProps {
  src: string;
  alt: string;
}

/**
 * Arrière-plan immersif animé :
 * - Mouvement continu (zoom + dérive douce) bien visible.
 * - Parallaxe fluide au défilement de la page.
 */
export function PageBackground({ src, alt }: PageBackgroundProps) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, -60]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black"
    >
      <motion.div style={{ y }} className="absolute -inset-8">
        <Image
          src={src}
          alt={alt}
          fill
          priority
          quality={75}
          sizes="100vw"
          className="animate-sport-kenburns object-cover object-[50%_20%] opacity-85"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-black/70" />
    </div>
  );
}
