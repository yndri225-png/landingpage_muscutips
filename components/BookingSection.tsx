"use client";

import { useState } from "react";
import { Calendar } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { OfferBookingForm } from "@/components/OfferBookingForm";
import { BookingCalendar } from "@/components/BookingCalendar";
import { Reveal } from "@/components/Reveal";
import { GlassIcon } from "@/components/GlassIcon";
import type { OfferType } from "@/lib/offers";

interface BookingSectionProps {
  offerType?: OfferType;
  bookingUrl?: string;
}

/**
 * Relie le formulaire (général ou spécifique à une offre) au calendrier interactif :
 * la date et l'heure sélectionnées dans le calendrier sont automatiquement attachées
 * à la réservation enregistrée en base de données et affichées dans l'e-mail Resend.
 */
export function BookingSection({ offerType, bookingUrl }: BookingSectionProps) {
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  return (
    <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
      <Reveal delay={60}>
        {offerType ? (
          <OfferBookingForm
            offerType={offerType}
            selectedSlot={selectedSlot}
          />
        ) : (
          <ContactForm selectedSlot={selectedSlot} />
        )}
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

          <BookingCalendar
            bookingUrl={bookingUrl}
            onSlotSelect={setSelectedSlot}
          />
        </div>
      </Reveal>
    </div>
  );
}
