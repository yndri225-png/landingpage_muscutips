"use client";

import { useState, type FormEvent } from "react";
import { CalendarCheck2, Send } from "lucide-react";
import { GlassIcon } from "@/components/GlassIcon";
import { contactSchema, type ContactFormValues } from "@/lib/contact-schema";

type FieldErrors = Partial<Record<keyof ContactFormValues, string>>;

const INITIAL_STATE: ContactFormValues = {
  nom: "",
  email: "",
  pays: "Côte d'Ivoire",
  offre: "Appel découverte offert (20 min)",
  message: "",
  scheduledSlot: "",
  website: "", // Champ honeypot (doit toujours rester vide pour un visiteur humain)
};

export function ContactForm({
  selectedSlot,
}: {
  selectedSlot?: string | null;
}) {
  const [form, setForm] = useState<ContactFormValues>(INITIAL_STATE);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback("");
    setFieldErrors({});

    // 1. Validation côté client avec Zod avant tout appel réseau
    const parsed = contactSchema.safeParse({
      ...form,
      scheduledSlot: selectedSlot || "",
    });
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
          "Merci de corriger les champs indiqués ci-dessous."
      );
      return;
    }

    setStatus("loading");

    try {
      // 2. Envoi des données validées vers la route API serveur
      const response = await fetch("/api/contact", {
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
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setStatus("error");
        setFeedback(
          data.error || "Une erreur est survenue lors de l'envoi du message."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ||
          "Merci ! Votre message a bien été envoyé. Awa vous répondra sous 24 à 48 heures."
      );
      setForm(INITIAL_STATE);
    } catch {
      setStatus("error");
      setFeedback(
        "Impossible de joindre le serveur pour le moment. Veuillez réessayer."
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-white/15 bg-black/70 p-6 text-white backdrop-blur-xl sm:p-8"
    >
      <h2 className="text-2xl font-semibold tracking-tight text-white">
        Envoyer un message
      </h2>
      <p className="mt-2 text-sm text-white/85">
        Décrivez brièvement votre situation afin de préparer au mieux notre
        premier échange.
      </p>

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
        {/* Champ honeypot anti-spam : invisible pour l'utilisateur humain */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Site web (laisser vide)</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
          />
        </div>

        <div>
          <label
            htmlFor="nom"
            className="mb-1.5 block text-sm font-medium text-white/90"
          >
            Nom complet *
          </label>
          <input
            id="nom"
            name="nom"
            type="text"
            required
            aria-invalid={Boolean(fieldErrors.nom)}
            aria-describedby={fieldErrors.nom ? "nom-error" : undefined}
            value={form.nom}
            onChange={(e) => setForm({ ...form, nom: e.target.value })}
            placeholder="Ex. Aminata Koné"
            className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-base text-white placeholder:text-white/55 outline-none focus:border-[#4a53ff]"
          />
          {fieldErrors.nom && (
            <p id="nom-error" className="mt-1.5 text-xs font-medium text-red-300">
              {fieldErrors.nom}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-sm font-medium text-white/90"
          >
            Adresse e-mail *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "email-error" : undefined}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="vous@exemple.com"
            className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-base text-white placeholder:text-white/55 outline-none focus:border-[#4a53ff]"
          />
          {fieldErrors.email && (
            <p id="email-error" className="mt-1.5 text-xs font-medium text-red-300">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="pays"
              className="mb-1.5 block text-sm font-medium text-white/90"
            >
              Pays / Fuseau horaire
            </label>
            <select
              id="pays"
              name="pays"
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

          <div>
            <label
              htmlFor="offre"
              className="mb-1.5 block text-sm font-medium text-white/90"
            >
              Accompagnement souhaité
            </label>
            <select
              id="offre"
              name="offre"
              value={form.offre}
              onChange={(e) => setForm({ ...form, offre: e.target.value })}
              className="w-full rounded-xl border border-white/20 bg-black/80 px-4 py-3 text-base text-white outline-none focus:border-[#4a53ff]"
            >
              <option value="Appel découverte offert (20 min)">
                Appel découverte offert (20 min)
              </option>
              <option value="Séance Clarté">Séance Clarté</option>
              <option value="Programme Éclosion (6 semaines)">
                Programme Éclosion (6 semaines)
              </option>
              <option value="Accompagnement Transformation (3 mois)">
                Accompagnement Transformation (3 mois)
              </option>
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="message"
            className="mb-1.5 block text-sm font-medium text-white/90"
          >
            Votre objectif ou question *
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            aria-invalid={Boolean(fieldErrors.message)}
            aria-describedby={fieldErrors.message ? "message-error" : undefined}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Parlez-moi de ce que vous souhaitez faire évoluer en ce moment..."
            className="w-full resize-none rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-base text-white placeholder:text-white/55 outline-none focus:border-[#4a53ff]"
          />
          {fieldErrors.message && (
            <p id="message-error" className="mt-1.5 text-xs font-medium text-red-300">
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
            {status === "loading" ? "Envoi en cours..." : "Envoyer ma demande"}
          </span>
          <GlassIcon size="sm" className="rounded-full">
            <Send className="h-4 w-4" />
          </GlassIcon>
        </button>
      </div>
    </form>
  );
}
