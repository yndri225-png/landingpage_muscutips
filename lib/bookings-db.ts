import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import type { OfferType } from "@/lib/offers";

export interface BookingRecord {
  id: string;
  createdAt: string;
  offerType: OfferType;
  offerName: string;
  offerPrice: string;
  nom: string;
  email: string;
  pays: string;
  primaryQuestion: string;
  primaryAnswer: string;
  secondaryQuestion: string;
  secondaryAnswer: string;
  scheduledSlot?: string;
  message: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const BOOKINGS_FILE = path.join(DATA_DIR, "bookings.json");

function buildSupabaseHeaders(serviceRoleKey: string): Record<string, string> {
  const headers: Record<string, string> = {
    apikey: serviceRoleKey,
    "Content-Type": "application/json",
    Prefer: "return=minimal",
  };
  // Les anciennes clés JWT (eyJ...) utilisent Authorization Bearer ; les nouvelles sb_secret_ utilisent uniquement apikey
  if (serviceRoleKey.startsWith("eyJ")) {
    headers.Authorization = `Bearer ${serviceRoleKey}`;
  }
  return headers;
}

/**
 * Enregistre la réservation dans Supabase si configuré (avec repli local sur data/bookings.json
 * si la base distante est indisponible afin de ne jamais perdre une demande client).
 */
export async function saveBooking(
  input: Omit<BookingRecord, "id" | "createdAt">
): Promise<BookingRecord> {
  const supabaseUrl = process.env.SUPABASE_URL?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (supabaseUrl && serviceRoleKey) {
    try {
      const origin = new URL(supabaseUrl).origin;
      const payload = {
        offer_type: input.offerType,
        offer_name: input.offerName,
        offer_price: input.offerPrice,
        nom: input.nom,
        email: input.email,
        pays: input.pays,
        primary_question: input.primaryQuestion,
        primary_answer: input.primaryAnswer,
        secondary_question: input.secondaryQuestion,
        secondary_answer: input.secondaryAnswer,
        scheduled_slot: input.scheduledSlot || null,
        message: input.message,
      };

      let response = await fetch(`${origin}/rest/v1/bookings`, {
        method: "POST",
        headers: buildSupabaseHeaders(serviceRoleKey),
        signal: AbortSignal.timeout(8000),
        body: JSON.stringify(payload),
      });

      // Si la colonne scheduled_slot n'a pas encore été ajoutée dans Supabase, on réessaie en l'incluant dans message
      if (!response.ok && response.status === 400 && input.scheduledSlot) {
        const { scheduled_slot: _unused, ...fallbackPayload } = payload;
        void _unused;
        fallbackPayload.message = `[Créneau choisi : ${input.scheduledSlot}]\n\n${input.message}`;
        response = await fetch(`${origin}/rest/v1/bookings`, {
          method: "POST",
          headers: buildSupabaseHeaders(serviceRoleKey),
          signal: AbortSignal.timeout(8000),
          body: JSON.stringify(fallbackPayload),
        });
      }

      if (response.ok) {
        return {
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
          ...input,
        };
      }
      console.error(`Supabase insert returned HTTP ${response.status}`);
    } catch (err) {
      console.error("Supabase insert error, falling back to local file:", err);
    }
  }

  // Repli local dans data/bookings.json pour ne jamais perdre une demande
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  let existing: BookingRecord[] = [];
  if (fs.existsSync(BOOKINGS_FILE)) {
    try {
      const raw = fs.readFileSync(BOOKINGS_FILE, "utf-8");
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed as BookingRecord[];
      }
    } catch {
      existing = [];
    }
  }

  const record: BookingRecord = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    ...input,
  };

  existing.push(record);
  fs.writeFileSync(BOOKINGS_FILE, JSON.stringify(existing, null, 2), "utf-8");

  return record;
}
