import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { GlassIcon } from "@/components/GlassIcon";
import { PageBackground } from "@/components/PageBackground";
import { SpotlightCard } from "@/components/SpotlightCard";

export const metadata: Metadata = {
  title: "Accompagnements & Tarifs",
  description:
    "Découvrez les 3 formules de coaching de vie avec Awa : Séance Clarté, Programme Éclosion (6 semaines) et Accompagnement Transformation (3 mois).",
};

const OFFERS = [
  {
    slug: "seance-clarte",
    name: "Séance Clarté",
    duration: "1 séance · 60 min",
    price: "45 000 FCFA",
    priceEur: "70 € / 100 $ CAD",
    description:
      "Idéal pour débloquer une situation précise, préparer une décision importante ou retrouver de la hauteur.",
    features: [
      "1 séance individuelle (Abidjan ou visio)",
      "Diagnostic rapide de votre blocage actuel",
      "Plan d'action concret envoyé par e-mail",
    ],
    featured: false,
  },
  {
    slug: "programme-eclosion",
    name: "Programme Éclosion",
    duration: "6 séances · 6 semaines",
    price: "220 000 FCFA",
    priceEur: "340 € / 490 $ CAD",
    description:
      "Le format le plus choisi pour installer des limites saines, reprendre confiance et rééquilibrer votre quotidien.",
    features: [
      "6 séances hebdomadaires de 60 minutes",
      "Exercices pratiques entre chaque séance",
      "Bilan de progression à mi-parcours",
      "Paiement possible en 2 fois",
    ],
    featured: true,
  },
  {
    slug: "accompagnement-transformation",
    name: "Accompagnement Transformation",
    duration: "12 séances · 3 mois",
    price: "420 000 FCFA",
    priceEur: "640 € / 920 $ CAD",
    description:
      "Un suivi complet pour réussir une transition professionnelle, entrepreneuriale ou personnelle majeure.",
    features: [
      "12 séances individuelles sur 3 mois",
      "Suivi asynchrone par message entre les séances",
      "Outils personnalisés de gestion des priorités",
      "Paiement possible en 3 fois",
    ],
    featured: false,
  },
];

export default function AccompagnementsPage() {
  return (
    <main className="relative isolate min-h-screen py-12 text-white sm:py-20">
      <PageBackground
        src="/images/sport-bg.jpg"
        alt="Personnes noires s'entraînant ensemble en extérieur"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="animate-sport-enter max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.1em] text-[#8f95ff] uppercase">
            Offres &amp; Tarifs
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Des accompagnements clairs et transparents
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
            Chaque parcours débute par un appel découverte offert de 20 minutes
            pour vérifier ensemble le format le plus adapté à vos objectifs.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {OFFERS.map((offer, idx) => (
            <Reveal key={offer.name} delay={idx * 90}>
              <SpotlightCard
                className={`h-full p-6 sm:p-8 ${
                  offer.featured ? "border-[#4a53ff]" : ""
                }`}
              >
                <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold tracking-[0.08em] text-white/85 uppercase">
                      {offer.duration}
                    </span>
                    {offer.featured && (
                      <span className="rounded-full bg-[#4a53ff] px-3 py-1 text-[11px] font-semibold tracking-wider text-white uppercase">
                        Recommandé
                      </span>
                    )}
                  </div>

                  <h2 className="mt-3 text-2xl font-bold text-white">
                    {offer.name}
                  </h2>

                  <div className="mt-5">
                    <p className="text-3xl font-semibold tracking-tight text-white">
                      {offer.price}
                    </p>
                    <p className="mt-1 text-sm text-white/85">
                      soit environ {offer.priceEur}
                    </p>
                  </div>

                  <p className="mt-4 text-base leading-relaxed text-white/85">
                    {offer.description}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-white/15 pt-6">
                    {offer.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-3 text-sm text-white/90"
                      >
                        <GlassIcon size="xs">
                          <Check className="h-3.5 w-3.5 text-[#8f95ff]" />
                        </GlassIcon>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/reserver/${offer.slug}`}
                  className={`btn-chic-shimmer group relative mt-8 inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-full py-3 pr-3 pl-6 text-xs font-semibold tracking-[0.08em] uppercase transition-all duration-200 active:scale-95 ${
                    offer.featured
                      ? "bg-[#4a53ff] text-white hover:bg-[#3b44e0]"
                      : "border border-white/25 bg-white/10 text-white hover:bg-white hover:text-black"
                  }`}
                >
                  <span>Réserver un appel découverte</span>
                  <GlassIcon
                    size="sm"
                    className="rounded-full transition-transform duration-200 group-hover:translate-x-1"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </GlassIcon>
                </Link>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  );
}
