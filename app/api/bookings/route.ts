import { NextResponse } from "next/server";
import { OFFERS_CONFIG, offerBookingSchema } from "@/lib/offers";
import { saveBooking } from "@/lib/bookings-db";
import { sendCoachEmail } from "@/lib/mailer";
import { BoundedRateLimiter } from "@/lib/rate-limit";

const rateLimiter = new BoundedRateLimiter(10 * 60 * 1000, 5, 10_000);

export async function POST(request: Request) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for");
    const clientIp =
      forwardedFor?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    if (rateLimiter.isLimited(clientIp)) {
      return NextResponse.json(
        {
          error:
            "Trop de demandes envoyées en peu de temps. Merci de patienter quelques minutes.",
        },
        { status: 429 }
      );
    }

    const body: unknown = await request.json();
    const parsed = offerBookingSchema.safeParse(body);

    if (!parsed.success) {
      const flattened = parsed.error.flatten().fieldErrors;
      return NextResponse.json(
        {
          error: "Certains champs sont invalides.",
          fieldErrors: {
            nom: flattened.nom?.[0],
            email: flattened.email?.[0],
            message: flattened.message?.[0],
          },
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Protection honeypot anti-spam
    if (data.website && data.website.trim().length > 0) {
      return NextResponse.json(
        { message: "Merci ! Votre demande a bien été enregistrée." },
        { status: 200 }
      );
    }

    const offer = OFFERS_CONFIG[data.offerType];

    // Enregistrement en base de données (Supabase ou repli local) avec le type d'assistance exact
    let saved;
    try {
      saved = await saveBooking({
        offerType: offer.slug,
        offerName: offer.name,
        offerPrice: offer.price,
        nom: data.nom,
        email: data.email,
        pays: data.pays,
        primaryQuestion: offer.primaryQuestionLabel,
        primaryAnswer: data.primaryAnswer,
        secondaryQuestion: offer.secondaryQuestionLabel,
        secondaryAnswer: data.secondaryAnswer,
        scheduledSlot: data.scheduledSlot || undefined,
        message: data.message,
      });
    } catch (err) {
      console.error("[bookings] Erreur sauvegarde :", err);
      return NextResponse.json(
        {
          error:
            "Impossible d'enregistrer votre demande pour le moment. Veuillez réessayer.",
        },
        { status: 503 }
      );
    }

    // Notification e-mail HTML + texte via Resend en arrière-plan (non bloquant pour la réponse)
    void sendCoachEmail({
      replyTo: data.email,
      subject: `[${offer.name}] Nouvelle demande de ${data.nom}`,
      title: `Nouvelle réservation — ${offer.name}`,
      rows: [
        {
          label: "Type d'assistance",
          value: `${offer.name} (${offer.slug}) — ${offer.price}`,
        },
        { label: "ID Supabase", value: saved.id },
        { label: "Nom", value: data.nom },
        { label: "E-mail", value: data.email },
        { label: "Pays", value: data.pays },
        {
          label: "Date et heure choisies",
          value: data.scheduledSlot || "Non précisé",
        },
        { label: offer.primaryQuestionLabel, value: data.primaryAnswer },
        { label: offer.secondaryQuestionLabel, value: data.secondaryAnswer },
      ],
      message: data.message,
    }).catch((err) => {
      console.error("[bookings] Erreur notification email :", err);
    });

    return NextResponse.json(
      {
        id: saved.id,
        offerType: saved.offerType,
        message: `Votre demande pour « ${offer.name} » a bien été enregistrée. Awa vous répondra sous 24 à 48 heures.`,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Requête JSON invalide." },
      { status: 400 }
    );
  }
}
