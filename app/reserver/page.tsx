import type { Metadata } from "next";
import { Calendar } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { BookingCalendar } from "@/components/BookingCalendar";
import { Reveal } from "@/components/Reveal";
import { GlassIcon } from "@/components/GlassIcon";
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
            Remplissez le formulaire ci-dessous ou choisissez directement un
            créneau dans l&apos;agenda adapté à votre fuseau horaire.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <Reveal delay={60}>
            <ContactForm />
          </Reveal>

          <Reveal delay={140}>
            <div className="flex h-full flex-col rounded-3xl border border-white/15 bg-black/70 p-6 backdrop-blur-xl transition-all duration-300 hover:border-white/30 sm:p-8">
              <div className="flex items-center gap-3">
                <GlassIcon size="md">
                  <Calendar className="h-5 w-5 text-[#8f95ff]" />
                </GlassIcon>
                <div>
                  <h2 className="text-2xl font-semibold tracking-tight text-white">
                    Choisir un créneau
                  </h2>
                </div>
              </div>
              <p className="mt-2 text-sm text-white/85">
                Les horaires s&apos;ajustent automatiquement selon votre lieu
                (Abidjan, France, Canada ou votre fuseau local).
              </p>

              <BookingCalendar bookingUrl={bookingUrl} />
            </div>
          </Reveal>
        </div>
      </div>
    </main>
  );
}
