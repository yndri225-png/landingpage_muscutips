import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar } from "lucide-react";
import { OFFERS_CONFIG, type OfferType } from "@/lib/offers";
import { OfferBookingForm } from "@/components/OfferBookingForm";
import { BookingCalendar } from "@/components/BookingCalendar";
import { Reveal } from "@/components/Reveal";
import { GlassIcon } from "@/components/GlassIcon";
import { PageBackground } from "@/components/PageBackground";

export async function generateStaticParams() {
  return Object.keys(OFFERS_CONFIG).map((offre) => ({ offre }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ offre: string }>;
}): Promise<Metadata> {
  const { offre } = await params;
  const config = OFFERS_CONFIG[offre as OfferType];
  if (!config) return { title: "Offre introuvable" };

  return {
    title: `Réserver · ${config.name}`,
    description: `${config.name} (${config.price}) — ${config.subtitle}`,
  };
}

export default async function OfferReserverPage({
  params,
}: {
  params: Promise<{ offre: string }>;
}) {
  const { offre } = await params;
  const config = OFFERS_CONFIG[offre as OfferType];

  if (!config) {
    notFound();
  }

  const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL || "";

  return (
    <main className="relative isolate min-h-screen py-12 text-white sm:py-20">
      <PageBackground
        src="/images/sport-bg.jpg"
        alt="Sportif noir effectuant un entraînement en extérieur"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Link
          href="/accompagnements"
          className="group inline-flex items-center gap-2 text-sm font-medium text-white/85 hover:text-white"
        >
          <GlassIcon size="xs" className="rounded-full">
            <ArrowLeft className="h-3.5 w-3.5" />
          </GlassIcon>
          <span>Retour aux accompagnements</span>
        </Link>

        <div className="animate-sport-enter mt-6 max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.1em] text-[#8f95ff] uppercase">
            {config.duration} · {config.price}
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            {config.name}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-white/85 sm:text-lg">
            {config.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <Reveal delay={60}>
            <OfferBookingForm offerType={config.slug} />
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
