import type { Metadata } from "next";
import { PageBackground } from "@/components/PageBackground";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité et traitement des données personnelles du site Éclore Coaching.",
};

export default function PolitiqueConfidentialitePage() {
  return (
    <main className="relative isolate min-h-screen py-12 text-white sm:py-20">
      <PageBackground
        src="/images/sport-bg.jpg"
        alt="Personnes faisant du sport en extérieur"
      />
      <div className="animate-sport-enter relative z-10 mx-auto max-w-3xl rounded-3xl border border-white/15 bg-black/70 p-6 backdrop-blur-xl sm:p-10">
        <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Politique de confidentialité
        </h1>

        <div className="mt-8 space-y-6 text-base leading-relaxed text-white/80">
          <section>
            <h2 className="text-xl font-semibold text-white">
              1. Données collectées
            </h2>
            <p className="mt-2">
              Les informations saisies dans le formulaire de contact (nom,
              adresse e-mail, pays, offre souhaitée et message) sont utilisées
              uniquement pour répondre à votre demande d&apos;accompagnement.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white">
              2. Confidentialité et durée de conservation
            </h2>
            <p className="mt-2">
              Vos données ne sont jamais vendues ni cédées à des tiers. Elles
              sont conservées uniquement le temps nécessaire au suivi de nos
              échanges.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white">
              3. Vos droits
            </h2>
            <p className="mt-2">
              Vous pouvez demander l&apos;accès, la rectification ou la
              suppression de vos données personnelles à tout moment via la page
              Contact.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
