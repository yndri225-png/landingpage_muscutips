import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  HeartHandshake,
  Sparkles,
} from "lucide-react";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { GlassIcon } from "@/components/GlassIcon";
import { PageBackground } from "@/components/PageBackground";

export const metadata: Metadata = {
  title: "Accueil — Coach de vie certifiée à Abidjan & en visio",
  description:
    "Retrouvez clarté, confiance et équilibre grâce au coaching de vie avec Awa à Abidjan et en visio (Côte d'Ivoire, France, Canada).",
};

const BENEFITS = [
  {
    icon: Compass,
    title: "Clarté & Priorités",
    description:
      "Sortez du flou et structurez vos décisions personnelles ou professionnelles avec un plan d'action réaliste.",
  },
  {
    icon: Sparkles,
    title: "Confiance durable",
    description:
      "Transformez vos doutes en engagements concrets grâce à des outils pratiques adaptés à votre quotidien.",
  },
  {
    icon: HeartHandshake,
    title: "Cadre bienveillant",
    description:
      "Un espace d'écoute neutre, confidentiel et exigeant, en présentiel à Abidjan ou en visioconférence.",
  },
];

const OFFERS_PREVIEW = [
  {
    slug: "seance-clarte",
    name: "Séance Clarté",
    price: "45 000 FCFA / 70 €",
    summary:
      "Une séance intensive de 60 minutes pour débloquer une décision urgente et repartir avec un plan clair.",
  },
  {
    slug: "programme-eclosion",
    name: "Programme Éclosion",
    price: "220 000 FCFA / 340 €",
    summary:
      "6 séances sur 6 semaines pour installer de nouvelles habitudes, poser vos limites et retrouver votre énergie.",
    featured: true,
  },
  {
    slug: "accompagnement-transformation",
    name: "Accompagnement Transformation",
    price: "420 000 FCFA / 640 €",
    summary:
      "12 séances sur 3 mois avec suivi WhatsApp hebdomadaire pour réussir une transition majeure.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Awa m'a aidée à poser des limites saines dans mon poste de direction à Abidjan tout en retrouvant du temps pour ma famille.",
    author: "Mariam K.",
    location: "Abidjan, Côte d'Ivoire",
  },
  {
    quote:
      "En six séances en visio depuis Lyon, j'ai enfin osé lancer mon activité de conseil avec une feuille de route sereine.",
    author: "Julien D.",
    location: "Lyon, France",
  },
  {
    quote:
      "Son écoute structurée m'a permis de traverser mon installation à Montréal sans perdre confiance ni m'épuiser.",
    author: "Nadia B.",
    location: "Montréal, Canada",
  },
];

export default function Home() {
  return (
    <main className="relative isolate min-h-screen text-white">
      <PageBackground
        src="/images/bg-accueil.jpg"
        alt="Femme noire pratiquant le yoga et le sport en plein air"
      />

      <Hero />

      {/* Section Bénéfices */}
      <section className="relative z-10 border-t border-white/10 py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.1em] text-[#8f95ff] uppercase">
                Pourquoi se faire accompagner
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Une méthode concrète pour passer de l&apos;intention à
                l&apos;action
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {BENEFITS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 90}>
                  <div className="group h-full rounded-3xl border border-white/15 bg-black/70 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-white/30 sm:p-8">
                    <GlassIcon
                      size="lg"
                      className="group-hover:scale-110 group-hover:bg-white/20"
                    >
                      <Icon className="h-6 w-6" />
                    </GlassIcon>
                    <h3 className="mt-5 text-xl font-semibold tracking-tight text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-base leading-relaxed text-white/85">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section Aperçu des accompagnements */}
      <section className="relative z-10 border-t border-white/10 bg-black/35 py-16 backdrop-blur-xs sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold tracking-[0.1em] text-[#8f95ff] uppercase">
                  Accompagnements
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Trois formats adaptés à votre rythme
                </h2>
              </div>
              <Link
                href="/accompagnements"
                className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-medium text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-black active:scale-95"
              >
                Comparer toutes les offres
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {OFFERS_PREVIEW.map((offer, idx) => (
              <Reveal key={offer.name} delay={idx * 90}>
                <div
                  className={`flex h-full flex-col justify-between rounded-3xl border bg-black/70 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 sm:p-8 ${
                    offer.featured
                      ? "border-[#4a53ff]"
                      : "border-white/15 hover:border-white/35"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xl font-bold text-white">
                        {offer.name}
                      </h3>
                      {offer.featured && (
                        <span className="rounded-full bg-[#4a53ff] px-3 py-1 text-[11px] font-semibold tracking-wider text-white uppercase">
                          Populaire
                        </span>
                      )}
                    </div>
                    <p className="mt-4 text-2xl font-semibold tracking-tight text-white">
                      {offer.price}
                    </p>
                    <p className="mt-3 text-base leading-relaxed text-white/85">
                      {offer.summary}
                    </p>
                  </div>

                  <Link
                    href={`/reserver/${offer.slug}`}
                    className={`mt-8 inline-flex w-full items-center justify-center rounded-full px-6 py-3.5 text-xs font-semibold tracking-[0.08em] uppercase transition-all duration-200 active:scale-95 ${
                      offer.featured
                        ? "bg-[#4a53ff] text-white hover:bg-[#3b44e0]"
                        : "border border-white/25 bg-white/10 text-white hover:bg-white hover:text-black"
                    }`}
                  >
                    Choisir ce format
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section Témoignages */}
      <section className="relative z-10 border-t border-white/10 py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.1em] text-[#8f95ff] uppercase">
                Témoignages
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Ils ont retrouvé leur élan
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item, idx) => (
              <Reveal key={item.author} delay={idx * 90}>
                <figure className="flex h-full flex-col justify-between rounded-3xl border border-white/15 bg-black/70 p-6 backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1.5 sm:p-8">
                  <blockquote className="text-base leading-relaxed text-white/90">
                    « {item.quote} »
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 text-sm">
                    <GlassIcon size="sm">
                      <CheckCircle2 className="h-4 w-4 text-[#8f95ff]" />
                    </GlassIcon>
                    <div>
                      <span className="font-semibold text-white">
                        {item.author}
                      </span>
                      <span className="block text-xs text-white/85">
                        {item.location}
                      </span>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bande CTA finale */}
      <section className="relative z-10 border-t border-white/15 bg-black/60 py-20 text-white backdrop-blur-md sm:py-28">
        <div className="mx-auto max-w-[1200px] px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold tracking-[0.12em] text-white/65 uppercase">
              Premier échange offert · 20 minutes
            </p>
            <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
              Prêt(e) à clarifier votre prochaine étape ?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-white/75 sm:text-lg">
              Réservez un appel découverte gratuit ou envoyez-moi un message
              pour faire le point sur vos objectifs.
            </p>
            <div className="mt-8">
              <Link
                href="/reserver"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-white py-3 pr-3 pl-7 text-sm font-semibold tracking-[0.08em] text-black uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/90 active:scale-95"
              >
                <span>Réserver un appel découverte</span>
                <GlassIcon
                  size="sm"
                  className="rounded-full border-black/15 bg-black/10 text-black transition-transform duration-200 group-hover:translate-x-1"
                >
                  <ArrowRight className="h-4 w-4" />
                </GlassIcon>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
