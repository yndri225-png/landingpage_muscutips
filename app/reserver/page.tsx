import type { Metadata } from "next";
import { BookingSection } from "@/components/BookingSection";
import { PageBackground } from "@/components/PageBackground";

export const metadata: Metadata = {
  title: "Réserver un appel découverte",
  description:
    "Réservez votre appel découverte offert avec Awa et sélectionnez votre créneau selon votre fuseau horaire (Abidjan, France, Canada).",
};

export default function ReserverPage() {
  const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL || "";

  return (
    <main className="relative isolate min-h-screen py-12 text-white sm:py-20">
      <PageBackground
        src="/images/sport-bg.jpg"
        alt="Sportif noir effectuant un entraînement en extérieur"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="animate-sport-enter max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.1em] text-[#8f95ff] uppercase">
            Réservation · Appel découverte
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Réservez votre appel découverte
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
            Remplissez le formulaire ci-dessous et choisissez directement votre
            date et votre heure dans l&apos;agenda adapté à votre fuseau
            horaire.
          </p>
        </div>

        <BookingSection bookingUrl={bookingUrl} />
      </div>
    </main>
  );
}
