"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { GlassIcon } from "@/components/GlassIcon";

const EASE_CHIC: [number, number, number, number] = [0.22, 1, 0.36, 1];
const HEADLINE_WORDS = [
  { text: "Retrouvez", accent: false },
  { text: "clarté,", accent: true },
  { text: "élan", accent: true },
  { text: "et", accent: false },
  { text: "sérénité", accent: false },
  { text: "durable.", accent: false },
];

/**
 * Section Héros nouvelle génération :
 * - Révélation cinétique mot par mot du titre H1.
 * - Carte flottante interactive sur desktop.
 * - Bouton pilule à reflet lumineux chic.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative z-10 text-white">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-8 px-4 py-12 sm:gap-10 sm:px-6 sm:py-24 lg:grid-cols-12 lg:px-8 lg:py-28">
        <div className="flex flex-col items-center text-center lg:col-span-8 lg:items-start lg:text-left">
          <motion.span
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: EASE_CHIC }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-[0.08em] text-white uppercase backdrop-blur-md sm:text-sm"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-sport-pulse absolute inline-flex h-full w-full rounded-full bg-[#4a53ff]" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#4a53ff]" />
            </span>
            Abidjan · Visio Francophonie
          </motion.span>

          {/* Révélation cinétique mot par mot */}
          <h1
            id="hero-title"
            className="flex flex-wrap justify-center gap-x-2.5 gap-y-1 text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-white sm:gap-x-3 sm:text-5xl lg:justify-start lg:text-6xl"
          >
            {HEADLINE_WORDS.map((word, idx) => (
              <span key={word.text} className="inline-block overflow-hidden py-0.5">
                <motion.span
                  initial={{ y: "110%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.08 + idx * 0.07,
                    ease: EASE_CHIC,
                  }}
                  className={
                    word.accent
                      ? "inline-block bg-gradient-to-r from-[#8f95ff] to-white bg-clip-text text-transparent"
                      : "inline-block"
                  }
                >
                  {word.text}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.48, ease: EASE_CHIC }}
            className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:mt-6 sm:text-lg"
          >
            Je suis Awa, coach certifiée à Abidjan. J&apos;accompagne les
            francophones en Côte d&apos;Ivoire, en France et au Canada pour
            dépasser les blocages et passer à l&apos;action, en présentiel ou en
            visio.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.58, ease: EASE_CHIC }}
            className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
          >
            <Link
              href="/reserver"
              className="btn-chic-shimmer group relative inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-full border border-white/25 bg-[#4a53ff]/90 py-3 pr-3 pl-7 text-sm font-semibold tracking-[0.08em] text-white uppercase backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_12px_32px_rgba(74,83,255,0.45)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#4a53ff] active:scale-95 sm:w-auto"
            >
              <span>Réserver un appel découverte</span>
              <GlassIcon
                size="sm"
                className="rounded-full transition-transform duration-300 group-hover:translate-x-1"
              >
                <ArrowRight className="h-4 w-4" />
              </GlassIcon>
            </Link>
            <Link
              href="/accompagnements"
              className="inline-flex w-full items-center justify-center rounded-full border border-white/25 bg-white/10 px-7 py-4 text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-black active:scale-95 sm:w-auto"
            >
              Voir les offres
            </Link>
          </motion.div>
        </div>

        {/* Carte flottante interactive qui attire l'œil sur desktop */}
        <motion.div
          initial={{ opacity: 0, x: 30, scale: 0.94 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.4, ease: EASE_CHIC }}
          whileHover={{ y: -6, rotate: 0.5 }}
          className="hidden lg:col-span-4 lg:block"
        >
          <div className="animate-sport-float rounded-3xl border border-white/20 bg-black/65 p-6 backdrop-blur-xl shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
            <div className="flex items-center justify-between">
              <GlassIcon size="md">
                <Sparkles className="h-5 w-5 text-[#8f95ff]" />
              </GlassIcon>
              <span className="rounded-full bg-[#4a53ff]/25 px-3 py-1 text-xs font-semibold text-[#8f95ff]">
                Appel offert · 20 min
              </span>
            </div>
            <p className="mt-5 text-2xl font-semibold tracking-tight text-white">
              Coaching sur-mesure
            </p>
            <p className="mt-2 text-sm leading-relaxed text-white/85">
              Un accompagnement structuré pour transformer vos objectifs en
              résultats concrets dès la première séance.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/15 pt-4 text-center">
              <div className="rounded-2xl bg-white/5 p-3">
                <p className="text-lg font-bold text-white">3 pays</p>
                <p className="text-xs text-white/75">CI · FR · CA</p>
              </div>
              <div className="rounded-2xl bg-white/5 p-3">
                <p className="text-lg font-bold text-white">100%</p>
                <p className="text-xs text-white/75">Confidentiel</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
