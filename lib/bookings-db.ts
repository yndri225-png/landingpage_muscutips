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
  message: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const BOOKINGS_FILE = path.join(DATA_DIR, "bookings.json");

/**
 * Enregistre la réservation dans Supabase si SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY
 * sont configurés, sinon enregistre localement dans data/bookings.json.
 */
export async function saveBooking(
  input: Omit<BookingRecord, "id" | "createdAt">
): Promise<BookingRecord> {
  const supabaseUrl = process.env.SUPABASE_URL?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (supabaseUrl && serviceRoleKey) {
    const response = await fetch(
      `${supabaseUrl.replace(/\/$/, "")}/rest/v1/bookings`,
      {
        method: "POST",
        headers: {
          apikey: serviceRoleKey,
          Authorization: `Bearer ${serviceRoleKey}`,
          "Content-Type": "application/json",
          Prefer: "return=representation",
        },
        body: JSON.stringify({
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
          message: input.message,
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`Supabase insert failed with status ${response.status}`);
    }

    const rows = (await response.json()) as Array<{
      id: string;
      created_at: string;
    }>;
    const inserted = rows[0];

    return {
      id: inserted?.id || crypto.randomUUID(),
      createdAt: inserted?.created_at || new Date().toISOString(),
      ...input,
    };
  }

  // Repli local uniquement si Supabase n'est pas configuré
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
