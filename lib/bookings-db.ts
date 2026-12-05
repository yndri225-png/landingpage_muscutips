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

export function saveBooking(
  input: Omit<BookingRecord, "id" | "createdAt">
): BookingRecord {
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
