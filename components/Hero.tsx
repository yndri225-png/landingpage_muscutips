import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GlassIcon } from "@/components/GlassIcon";

/**
 * Section Héros immersive sur fond noir visible (photo de fond gérée par PageBackground).
 * Approche mobile-first : centré sur smartphone, aligné à gauche sur desktop (lg:).
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative z-10 text-white">
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
        <div className="flex max-w-2xl flex-col items-center text-center lg:items-start lg:text-left">
          <span className="animate-sport-enter mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-[0.08em] text-white uppercase backdrop-blur-md sm:text-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-sport-pulse absolute inline-flex h-full w-full rounded-full bg-[#4a53ff]" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#4a53ff]" />
            </span>
            Abidjan · Visio Francophonie
          </span>

          <h1
            id="hero-title"
            style={{ animationDelay: "80ms" }}
            className="animate-sport-enter text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl"
          >
            Retrouvez clarté, élan et sérénité durable.
          </h1>

          <p
            style={{ animationDelay: "160ms" }}
            className="animate-sport-enter mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:mt-6 sm:text-lg"
          >
            Je suis Awa, coach certifiée à Abidjan. J&apos;accompagne les
            francophones en Côte d&apos;Ivoire, en France et au Canada pour
            dépasser les blocages et passer à l&apos;action, en présentiel ou en
            visio.
          </p>

          <div
            style={{ animationDelay: "240ms" }}
            className="animate-sport-enter mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
          >
            <Link
              href="/reserver"
              className="group inline-flex w-full items-center justify-center gap-3 rounded-full border border-white/25 bg-white/15 py-3 pr-3 pl-7 text-sm font-semibold tracking-[0.08em] text-white uppercase backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_8px_24px_rgba(74,83,255,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4a53ff] hover:bg-[#4a53ff] active:scale-95 sm:w-auto"
            >
              <span>Réserver un appel découverte</span>
              <GlassIcon
                size="sm"
                className="rounded-full transition-transform duration-200 group-hover:translate-x-1"
              >
                <ArrowRight className="h-4 w-4" />
              </GlassIcon>
            </Link>
            <Link
              href="/accompagnements"
              className="inline-flex w-full items-center justify-center rounded-full border border-white/25 bg-white/10 px-7 py-4 text-sm font-medium text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-black active:scale-95 sm:w-auto"
            >
              Voir les offres
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
