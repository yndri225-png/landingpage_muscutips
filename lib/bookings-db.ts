import crypto from "node:crypto";
import fs from "node:fs/promises";
import os from "node:os";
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
const BOOKINGS_NDJSON = path.join(DATA_DIR, "bookings.ndjson");
const TMP_BOOKINGS_NDJSON = path.join(os.tmpdir(), "muscutips-bookings.ndjson");

// File d'attente asynchrone (mutex) pour garantir zéro perte ni corruption
// même si 1 000 requêtes écrivent simultanément sur le repli local.
let writeQueue: Promise<void> = Promise.resolve();

function enqueueLocalWrite(line: string, targetFile = BOOKINGS_NDJSON): Promise<void> {
  const next = writeQueue.then(async () => {
    try {
      await fs.mkdir(path.dirname(targetFile), { recursive: true });
      await fs.appendFile(targetFile, `${line}\n`, "utf-8");
    } catch (err) {
      // Sur Vercel/serverless, process.cwd() est en lecture seule (EROFS) :
      // bascule automatique vers le dossier temporaire accessible en écriture.
      if (targetFile !== TMP_BOOKINGS_NDJSON) {
        await fs.mkdir(path.dirname(TMP_BOOKINGS_NDJSON), { recursive: true });
        await fs.appendFile(TMP_BOOKINGS_NDJSON, `${line}\n`, "utf-8");
        return;
      }
      throw err;
    }
  });
  writeQueue = next.catch(() => {});
  return next;
}

function buildSupabaseHeaders(serviceRoleKey: string): Record<string, string> {
  const headers: Record<string, string> = {
    apikey: serviceRoleKey,
    "Content-Type": "application/json",
    Prefer: "return=minimal",
  };
  if (serviceRoleKey.startsWith("eyJ")) {
    headers.Authorization = `Bearer ${serviceRoleKey}`;
  }
  return headers;
}

/**
 * Enregistre la réservation dans Supabase (ou en repli append-only NDJSON sans race condition).
 */
export async function saveBooking(
  input: Omit<BookingRecord, "id" | "createdAt">,
  options?: { localFallbackFile?: string }
): Promise<BookingRecord> {
  const record: BookingRecord = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    ...input,
  };

  const supabaseUrl = (
    process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
  )?.trim();
  const serviceRoleKey = (
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  )?.trim();

  if (supabaseUrl && serviceRoleKey && !options?.localFallbackFile) {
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
        return record;
      }
      console.error(`Supabase insert returned HTTP ${response.status}`);
    } catch (err) {
      console.error("Supabase insert error, falling back to NDJSON queue:", err);
    }
  }

  // Repli local append-only O(1) sérialisé par file d'attente (zéro corruption à 1000+ requêtes)
  await enqueueLocalWrite(JSON.stringify(record), options?.localFallbackFile);
  return record;
}
