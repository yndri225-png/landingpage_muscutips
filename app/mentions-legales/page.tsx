import type { Metadata } from "next";
import { PageBackground } from "@/components/PageBackground";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site Éclore Coaching — Awa, Abidjan.",
};

export default function MentionsLegalesPage() {
  return (
    <main className="relative isolate min-h-screen py-12 text-white sm:py-20">
      <PageBackground
        src="/images/sport-bg.jpg"
        alt="Personnes faisant du sport en extérieur"
      />
      <div className="animate-sport-enter relative z-10 mx-auto max-w-3xl rounded-3xl border border-white/15 bg-black/70 p-6 backdrop-blur-xl sm:p-10">
        <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Mentions légales
        </h1>

        <div className="mt-8 space-y-6 text-base leading-relaxed text-white/80">
          <section>
            <h2 className="text-xl font-semibold text-white">
              1. Éditrice du site
            </h2>
            <p className="mt-2">
              Le présent site est édité par Awa, coach de vie certifiée,
              exerçant à Abidjan (Côte d&apos;Ivoire) en présentiel et à
              distance en visioconférence.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white">
              2. Hébergement
            </h2>
            <p className="mt-2">
              Ce site est hébergé sur l&apos;infrastructure cloud Vercel Inc.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white">
              3. Propriété intellectuelle
            </h2>
            <p className="mt-2">
              L&apos;ensemble des textes, articles et visuels présents sur ce
              site sont protégés. Toute reproduction sans autorisation préalable
              est interdite.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
