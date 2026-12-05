import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Globe2, MapPin } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { GlassIcon } from "@/components/GlassIcon";
import { PageBackground } from "@/components/PageBackground";

export const metadata: Metadata = {
  title: "À propos — Awa, Coach de vie certifiée",
  description:
    "Découvrez le parcours, les certifications et l'approche d'Awa, coach de vie basée à Abidjan accompagnant en présentiel et en visio.",
};

export default function AProposPage() {
  return (
    <main className="relative isolate min-h-screen py-12 text-white sm:py-20">
      <PageBackground
        src="/images/bg-apropos.jpg"
        alt="Belle femme noire sportive souriante en train de courir au bord de l'eau"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="animate-sport-enter mx-auto max-w-3xl rounded-3xl border border-white/15 bg-black/70 p-6 backdrop-blur-xl sm:p-10">
          {/* Petite photo de la coach dans la brève section de présentation */}
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-white/25 bg-white/10 shadow-lg sm:h-28 sm:w-28">
              <Image
                src="/images/bg-apropos.jpg"
                alt="Portrait d'Awa, coach de vie certifiée à Abidjan"
                fill
                sizes="112px"
                className="object-cover object-top"
              />
            </div>

            <div>
              <p className="text-xs font-semibold tracking-[0.1em] text-[#8f95ff] uppercase">
                À propos
              </p>
              <h1 className="mt-1.5 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Bonjour, je suis Awa.
              </h1>
              <p className="mt-1 text-sm text-white/85">
                Coach certifiée à Abidjan · Présentiel &amp; Visioconférence
              </p>
            </div>
          </div>

          <p className="mt-6 text-base leading-relaxed text-white/85 sm:text-lg">
            À 38 ans, après douze années dans l&apos;accompagnement
            professionnel et la gestion d&apos;équipes en Afrique de
            l&apos;Ouest, j&apos;ai choisi de consacrer mon métier à ce qui
            compte le plus : aider chacun à retrouver sa clarté intérieure et à
            passer à l&apos;action avec sérénité.
          </p>
          <p className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg">
            Basée à Abidjan, je reçois en présentiel et j&apos;accompagne en
            visioconférence une clientèle francophone en Côte d&apos;Ivoire, en
            France et au Canada.
          </p>

          <div className="mt-8">
            <Link
              href="/reserver"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#4a53ff] py-3 pr-3 pl-7 text-sm font-semibold tracking-[0.08em] text-white uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3b44e0] active:scale-95"
            >
              <span>Planifier un appel découverte</span>
              <GlassIcon
                size="sm"
                className="rounded-full transition-transform duration-200 group-hover:translate-x-1"
              >
                <ArrowRight className="h-4 w-4" />
              </GlassIcon>
            </Link>
          </div>
        </div>

        {/* Repères & Certifications */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          <Reveal delay={0}>
            <div className="group h-full rounded-3xl border border-white/15 bg-black/70 p-6 backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1.5 sm:p-8">
              <GlassIcon size="lg" className="group-hover:scale-110">
                <Award className="h-6 w-6" />
              </GlassIcon>
              <h2 className="mt-4 text-xl font-semibold text-white">
                Coach certifiée
              </h2>
              <p className="mt-2 text-base text-white/85">
                Formation reconnue en coaching professionnel et personnel,
                supervision régulière et déontologie stricte.
              </p>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <div className="group h-full rounded-3xl border border-white/15 bg-black/70 p-6 backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1.5 sm:p-8">
              <GlassIcon size="lg" className="group-hover:scale-110">
                <MapPin className="h-6 w-6" />
              </GlassIcon>
              <h2 className="mt-4 text-xl font-semibold text-white">
                Présentiel à Abidjan
              </h2>
              <p className="mt-2 text-base text-white/85">
                Séances individuelles dans un cadre calme et confidentiel à
                Abidjan pour un travail en profondeur.
              </p>
            </div>
          </Reveal>

          <Reveal delay={180}>
            <div className="group h-full rounded-3xl border border-white/15 bg-black/70 p-6 backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1.5 sm:p-8">
              <GlassIcon size="lg" className="group-hover:scale-110">
                <Globe2 className="h-6 w-6" />
              </GlassIcon>
              <h2 className="mt-4 text-xl font-semibold text-white">
                Visio francophone
              </h2>
              <p className="mt-2 text-base text-white/85">
                Créneaux flexibles adaptés aux fuseaux horaires de la Côte
                d&apos;Ivoire, de la France et du Canada.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </main>
  );
}
