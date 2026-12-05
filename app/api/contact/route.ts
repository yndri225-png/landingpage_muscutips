import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitStore = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = rateLimitStore.get(ip) ?? [];
  const recent = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(ip, recent);
    return true;
  }

  recent.push(now);
  rateLimitStore.set(ip, recent);
  return false;
}

export async function POST(request: Request) {
  try {
    const forwardedFor = request.headers.get("x-forwarded-for");
    const clientIp =
      forwardedFor?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        {
          error:
            "Trop de demandes envoyées en peu de temps. Merci de patienter quelques minutes avant de réessayer.",
        },
        { status: 429 }
      );
    }

    const body: unknown = await request.json();

    // 1. Validation côté serveur avec Zod
    const parsed = contactSchema.safeParse(body);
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

    const { nom, email, pays, offre, message, website } = parsed.data;

    // 2. Vérification du champ honeypot anti-spam
    if (website && website.trim().length > 0) {
      return NextResponse.json(
        { message: "Merci ! Votre message a bien été reçu." },
        { status: 200 }
      );
    }

    // 3. Lecture sécurisée des variables d'environnement
    const resendApiKey = process.env.RESEND_API_KEY;
    const contactEmail = process.env.CONTACT_EMAIL;
    const resendFromEmail =
      process.env.RESEND_FROM_EMAIL ||
      "MUSCUTIPS Coaching <onboarding@resend.dev>";

    if (!resendApiKey || !contactEmail) {
      return NextResponse.json(
        {
          error:
            "Le service d'envoi d'e-mail n'est pas encore configuré (variables d'environnement manquantes).",
        },
        { status: 503 }
      );
    }

    // 4. Appel à l'API Resend
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: resendFromEmail,
        to: [contactEmail],
        reply_to: email,
        subject: `Nouvelle demande de coaching — ${nom}`,
        text: [
          `Nom : ${nom}`,
          `E-mail : ${email}`,
          `Pays : ${pays}`,
          `Accompagnement : ${offre}`,
          "",
          "Message :",
          message,
        ].join("\n"),
      }),
    });

    if (!resendResponse.ok) {
      return NextResponse.json(
        { error: "L'envoi via Resend a échoué. Veuillez réessayer plus tard." },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        message:
          "Merci ! Votre demande a bien été transmise à Awa. Vous recevrez une réponse sous 24 à 48 heures.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Requête JSON invalide." },
      { status: 400 }
    );
  }
}
