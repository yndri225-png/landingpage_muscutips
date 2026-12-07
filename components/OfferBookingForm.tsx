"use client";

import { useState, type FormEvent } from "react";
import { CalendarCheck2, Send } from "lucide-react";
import { GlassIcon } from "@/components/GlassIcon";
import {
  OFFERS_CONFIG,
  offerBookingSchema,
  type OfferBookingValues,
  type OfferType,
} from "@/lib/offers";

type FieldErrors = Partial<Record<keyof OfferBookingValues, string>>;

export function OfferBookingForm({
  offerType,
  selectedSlot,
}: {
  offerType: OfferType;
  selectedSlot?: string | null;
}) {
  const offer = OFFERS_CONFIG[offerType];

  const [form, setForm] = useState<OfferBookingValues>({
    offerType,
    nom: "",
    email: "",
    pays: "Côte d'Ivoire",
    primaryAnswer: offer.primaryOptions[0],
    secondaryAnswer: offer.secondaryOptions[0],
    message: "",
    scheduledSlot: "",
    website: "",
  });

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback("");
    setFieldErrors({});

    const payload = {
      ...form,
      scheduledSlot: selectedSlot || "",
    };

    const parsed = offerBookingSchema.safeParse(payload);
    if (!parsed.success) {
      const flattened = parsed.error.flatten().fieldErrors;
      setFieldErrors({
        nom: flattened.nom?.[0],
        email: flattened.email?.[0],
        message: flattened.message?.[0],
        scheduledSlot: flattened.scheduledSlot?.[0],
      });
      setStatus("error");
      setFeedback(
        flattened.scheduledSlot?.[0] ||
          "Merci de vérifier les champs indiqués ci-dessous."
      );
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await response.json()) as {
        message?: string;
        error?: string;
        fieldErrors?: FieldErrors;
      };

      if (!response.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setStatus("error");
        setFeedback(data.error || "Une erreur est survenue lors de l'envoi.");
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ||
          `Votre demande pour « ${offer.name} » a bien été enregistrée.`
      );
      setForm({
        offerType,
        nom: "",
        email: "",
        pays: "Côte d'Ivoire",
        primaryAnswer: offer.primaryOptions[0],
        secondaryAnswer: offer.secondaryOptions[0],
        message: "",
        scheduledSlot: "",
        website: "",
      });
    } catch {
      setStatus("error");
      setFeedback("Impossible de joindre le serveur pour le moment.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-white/15 bg-black/70 p-6 text-white backdrop-blur-xl sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-full bg-[#4a53ff] px-3.5 py-1 text-xs font-semibold tracking-[0.08em] text-white uppercase">
          {offer.name}
        </span>
        <span className="text-sm font-semibold text-white/85">
          {offer.price}
        </span>
      </div>

      <h2 className="mt-4 text-2xl font-semibold tracking-tight text-white">
        Formulaire spécifique · {offer.name}
      </h2>
      <p className="mt-1.5 text-sm text-white/85">{offer.subtitle}</p>

      {selectedSlot ? (
        <div className="mt-4 flex items-center gap-2.5 rounded-2xl border border-[#4a53ff]/50 bg-[#4a53ff]/20 px-4 py-3 text-xs font-medium text-white sm:text-sm">
          <CalendarCheck2 className="h-4 w-4 shrink-0 text-[#8f95ff]" />
          <span>Créneau sélectionné : {selectedSlot}</span>
        </div>
      ) : (
        <div
          className={`mt-4 flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-xs font-medium sm:text-sm ${
            fieldErrors.scheduledSlot
              ? "border-red-400/50 bg-red-500/20 text-red-100"
              : "border-white/15 bg-white/5 text-white/75"
          }`}
        >
          <CalendarCheck2
            className={`h-4 w-4 shrink-0 ${
              fieldErrors.scheduledSlot ? "text-red-300" : "text-[#8f95ff]"
            }`}
          />
          <span>
            {fieldErrors.scheduledSlot ||
              "Créneau obligatoire : choisissez une date et une heure dans le calendrier."}
          </span>
        </div>
      )}

      <div className="mt-6 space-y-5">
        {/* Honeypot */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="offer-website">Site web</label>
          <input
            id="offer-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="offer-nom"
              className="mb-1.5 block text-sm font-medium text-white"
            >
              Nom complet
            </label>
            <input
              id="offer-nom"
              type="text"
              required
              aria-invalid={Boolean(fieldErrors.nom)}
              aria-describedby={fieldErrors.nom ? "offer-nom-err" : undefined}
              value={form.nom}
              onChange={(e) => setForm({ ...form, nom: e.target.value })}
              placeholder="Ex. Aminata Koné"
              className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-base text-white placeholder:text-white/55 outline-none focus:border-[#4a53ff]"
            />
            {fieldErrors.nom && (
              <p
                id="offer-nom-err"
                className="mt-1.5 text-xs font-medium text-red-300"
              >
                {fieldErrors.nom}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="offer-email"
              className="mb-1.5 block text-sm font-medium text-white"
            >
              Adresse e-mail
            </label>
            <input
              id="offer-email"
              type="email"
              required
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={
                fieldErrors.email ? "offer-email-err" : undefined
              }
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="vous@exemple.com"
              className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-base text-white placeholder:text-white/55 outline-none focus:border-[#4a53ff]"
            />
            {fieldErrors.email && (
              <p
                id="offer-email-err"
                className="mt-1.5 text-xs font-medium text-red-300"
              >
                {fieldErrors.email}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="offer-pays"
            className="mb-1.5 block text-sm font-medium text-white"
          >
            Pays / Fuseau horaire
          </label>
          <select
            id="offer-pays"
            value={form.pays}
            onChange={(e) => setForm({ ...form, pays: e.target.value })}
            className="w-full rounded-xl border border-white/20 bg-black/80 px-4 py-3 text-base text-white outline-none focus:border-[#4a53ff]"
          >
            <option value="Côte d'Ivoire">Côte d&apos;Ivoire (GMT)</option>
            <option value="France">France (CET)</option>
            <option value="Canada">Canada (EST)</option>
            <option value="Autre">Autre pays francophone</option>
          </select>
        </div>

        {/* Question spécifique n°1 à l'assistance choisie */}
        <div>
          <label
            htmlFor="offer-primary"
            className="mb-1.5 block text-sm font-medium text-white"
          >
            {offer.primaryQuestionLabel}
          </label>
          <select
            id="offer-primary"
            value={form.primaryAnswer}
            onChange={(e) =>
              setForm({ ...form, primaryAnswer: e.target.value })
            }
            className="w-full rounded-xl border border-white/20 bg-black/80 px-4 py-3 text-base text-white outline-none focus:border-[#4a53ff]"
          >
            {offer.primaryOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Question spécifique n°2 à l'assistance choisie */}
        <div>
          <label
            htmlFor="offer-secondary"
            className="mb-1.5 block text-sm font-medium text-white"
          >
            {offer.secondaryQuestionLabel}
          </label>
          <select
            id="offer-secondary"
            value={form.secondaryAnswer}
            onChange={(e) =>
              setForm({ ...form, secondaryAnswer: e.target.value })
            }
            className="w-full rounded-xl border border-white/20 bg-black/80 px-4 py-3 text-base text-white outline-none focus:border-[#4a53ff]"
          >
            {offer.secondaryOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="offer-message"
            className="mb-1.5 block text-sm font-medium text-white"
          >
            {offer.messageLabel}
          </label>
          <textarea
            id="offer-message"
            rows={4}
            required
            aria-invalid={Boolean(fieldErrors.message)}
            aria-describedby={
              fieldErrors.message ? "offer-message-err" : undefined
            }
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder={offer.messagePlaceholder}
            className="w-full resize-none rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-base text-white placeholder:text-white/55 outline-none focus:border-[#4a53ff]"
          />
          {fieldErrors.message && (
            <p
              id="offer-message-err"
              className="mt-1.5 text-xs font-medium text-red-300"
            >
              {fieldErrors.message}
            </p>
          )}
        </div>

        {feedback && (
          <p
            role="status"
            className={`rounded-xl border px-4 py-3 text-sm font-medium ${
              status === "success"
                ? "border-emerald-400/40 bg-emerald-500/20 text-emerald-100"
                : "border-red-400/40 bg-red-500/20 text-red-100"
            }`}
          >
            {feedback}
          </p>
        )}

        <button
          type="submit"
          disabled={status === "loading"}
          className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#4a53ff] px-8 py-3.5 text-sm font-semibold tracking-[0.08em] text-white uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3b44e0] active:scale-95 disabled:opacity-60"
        >
          <span>
            {status === "loading"
              ? "Enregistrement..."
              : `Valider pour ${offer.name}`}
          </span>
          <GlassIcon size="sm" className="rounded-full">
            <Send className="h-4 w-4" />
          </GlassIcon>
        </button>
      </div>
    </form>
  );
}
