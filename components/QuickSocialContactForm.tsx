"use client";

import { useState } from "react";
import {
  BadgeCheck,
  Cake,
  CheckCircle2,
  ExternalLink,
  Lock,
  MessageCircle,
  Music2,
  Send,
  Share2,
  User,
  Users,
} from "lucide-react";
import { z } from "zod";
import { GlassIcon } from "@/components/GlassIcon";

const quickContactSchema = z.object({
  prenom: z
    .string()
    .trim()
    .min(2, "Le prénom doit contenir au moins 2 caractères.")
    .max(60, "Le prénom est trop long."),
  nom: z
    .string()
    .trim()
    .min(2, "Le nom doit contenir au moins 2 caractères.")
    .max(60, "Le nom est trop long."),
  age: z
    .string()
    .trim()
    .refine((val) => {
      const n = Number(val);
      return Number.isInteger(n) && n >= 5 && n <= 110;
    }, "Veuillez indiquer un âge valide (entre 5 et 110 ans)."),
  sexe: z.enum(["Femme", "Homme", "Enfant"], {
    message: "Veuillez sélectionner une option.",
  }),
});

type QuickValues = {
  prenom: string;
  nom: string;
  age: string;
  sexe: "Femme" | "Homme" | "Enfant";
};

type FieldErrors = Partial<Record<keyof QuickValues, string>>;

interface QuickSocialContactFormProps {
  whatsappBaseUrl: string;
  telegramBaseUrl: string;
  facebookBaseUrl: string;
  tiktokBaseUrl: string;
}

export function QuickSocialContactForm({
  whatsappBaseUrl,
  telegramBaseUrl,
  facebookBaseUrl,
  tiktokBaseUrl,
}: QuickSocialContactFormProps) {
  const [values, setValues] = useState<QuickValues>({
    prenom: "",
    nom: "",
    age: "",
    sexe: "Femme",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [notice, setNotice] = useState<string>("");

  const isReady = quickContactSchema.safeParse(values).success;

  function buildPrivateMessage(data: QuickValues): string {
    return [
      "Bonjour Awa,",
      "Je souhaite démarrer une discussion privée avec vous.",
      `Prénom : ${data.prenom}`,
      `Nom : ${data.nom}`,
      `Âge : ${data.age} ans`,
      `Profil : ${data.sexe}`,
    ].join("\n");
  }

  async function handleOpenChannel(
    channel: "WhatsApp" | "Telegram" | "Facebook" | "TikTok"
  ) {
    setErrors({});
    setNotice("");

    const parsed = quickContactSchema.safeParse(values);
    if (!parsed.success) {
      const flattened = parsed.error.flatten().fieldErrors;
      setErrors({
        prenom: flattened.prenom?.[0],
        nom: flattened.nom?.[0],
        age: flattened.age?.[0],
        sexe: flattened.sexe?.[0],
      });
      setNotice(
        "Complétez les 4 informations ci-dessus pour lancer la discussion privée."
      );
      return;
    }

    const messageText = buildPrivateMessage(parsed.data);
    const encoded = encodeURIComponent(messageText);

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(messageText);
      }
    } catch {
      // Ignoré si le navigateur bloque le presse-papiers
    }

    let targetUrl = whatsappBaseUrl;
    if (channel === "WhatsApp") {
      const sep = whatsappBaseUrl.includes("?") ? "&" : "?";
      targetUrl = `${whatsappBaseUrl}${sep}text=${encoded}`;
    } else if (channel === "Telegram") {
      const sep = telegramBaseUrl.includes("?") ? "&" : "?";
      targetUrl = `${telegramBaseUrl}${sep}text=${encoded}`;
    } else if (channel === "Facebook") {
      const sep = facebookBaseUrl.includes("?") ? "&" : "?";
      targetUrl = `${facebookBaseUrl}${sep}text=${encoded}`;
    } else if (channel === "TikTok") {
      targetUrl = tiktokBaseUrl;
    }

    setNotice(
      channel === "TikTok"
        ? "Vos coordonnées sont copiées : collez-les dans la messagerie privée TikTok qui vient de s'ouvrir."
        : `Ouverture de votre discussion privée sur ${channel} avec vos coordonnées prêtes à l'envoi.`
    );

    window.open(targetUrl, "_blank", "noopener,noreferrer");
  }

  const channels = [
    {
      name: "WhatsApp" as const,
      subtitle: "Discuter sur WhatsApp",
      icon: MessageCircle,
      accent:
        "hover:border-emerald-400/70 hover:bg-emerald-500/20 hover:shadow-[0_0_24px_rgba(16,185,129,0.25)]",
    },
    {
      name: "Telegram" as const,
      subtitle: "Discuter sur Telegram",
      icon: Send,
      accent:
        "hover:border-sky-400/70 hover:bg-sky-500/20 hover:shadow-[0_0_24px_rgba(56,189,248,0.25)]",
    },
    {
      name: "Facebook" as const,
      subtitle: "Discuter sur Messenger",
      icon: Share2,
      accent:
        "hover:border-blue-400/70 hover:bg-blue-500/20 hover:shadow-[0_0_24px_rgba(59,130,246,0.25)]",
    },
    {
      name: "TikTok" as const,
      subtitle: "Discuter sur TikTok",
      icon: Music2,
      accent:
        "hover:border-pink-400/70 hover:bg-pink-500/20 hover:shadow-[0_0_24px_rgba(236,72,153,0.25)]",
    },
  ];

  return (
    <div className="mx-auto max-w-3xl rounded-3xl border border-[#4a53ff]/40 bg-black/70 p-6 text-white backdrop-blur-xl shadow-[0_24px_60px_rgba(0,0,0,0.5)] sm:p-10">
      {/* En-tête accrocheur */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold tracking-[0.08em] text-white uppercase">
          <span className="relative flex h-2 w-2">
            <span className="animate-sport-pulse absolute inline-flex h-full w-full rounded-full bg-[#4a53ff]" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4a53ff]" />
          </span>
          Échange confidentiel &amp; direct
        </span>

        <span className="inline-flex items-center gap-1.5 text-xs text-white/85">
          <Lock className="h-3.5 w-3.5 text-[#8f95ff]" />
          Réponse rapide d&apos;Awa
        </span>
      </div>

      <h2 className="mt-4 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
        Saisissez vos coordonnées pour une discussion privée :
      </h2>

      {/* 4 champs avec icônes explicites (sans astérisque) */}
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="quick-prenom"
            className="mb-2 flex items-center gap-2 text-sm font-medium text-white"
          >
            <GlassIcon size="xs">
              <User className="h-3.5 w-3.5 text-[#8f95ff]" />
            </GlassIcon>
            <span>Prénom</span>
          </label>
          <input
            id="quick-prenom"
            type="text"
            aria-invalid={Boolean(errors.prenom)}
            aria-describedby={errors.prenom ? "quick-prenom-error" : undefined}
            value={values.prenom}
            onChange={(e) => setValues({ ...values, prenom: e.target.value })}
            placeholder="Ex. Aminata"
            className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-base text-white placeholder:text-white/55 outline-none transition-all focus:border-[#8f95ff] focus:bg-white/15"
          />
          {errors.prenom && (
            <p id="quick-prenom-error" className="mt-1.5 text-xs font-medium text-red-300">
              {errors.prenom}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="quick-nom"
            className="mb-2 flex items-center gap-2 text-sm font-medium text-white"
          >
            <GlassIcon size="xs">
              <BadgeCheck className="h-3.5 w-3.5 text-[#8f95ff]" />
            </GlassIcon>
            <span>Nom</span>
          </label>
          <input
            id="quick-nom"
            type="text"
            aria-invalid={Boolean(errors.nom)}
            aria-describedby={errors.nom ? "quick-nom-error" : undefined}
            value={values.nom}
            onChange={(e) => setValues({ ...values, nom: e.target.value })}
            placeholder="Ex. Koné"
            className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-base text-white placeholder:text-white/55 outline-none transition-all focus:border-[#8f95ff] focus:bg-white/15"
          />
          {errors.nom && (
            <p id="quick-nom-error" className="mt-1.5 text-xs font-medium text-red-300">
              {errors.nom}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="quick-age"
            className="mb-2 flex items-center gap-2 text-sm font-medium text-white"
          >
            <GlassIcon size="xs">
              <Cake className="h-3.5 w-3.5 text-[#8f95ff]" />
            </GlassIcon>
            <span>Âge</span>
          </label>
          <input
            id="quick-age"
            type="number"
            min={5}
            max={110}
            aria-invalid={Boolean(errors.age)}
            aria-describedby={errors.age ? "quick-age-error" : undefined}
            value={values.age}
            onChange={(e) => setValues({ ...values, age: e.target.value })}
            placeholder="Ex. 32"
            className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-base text-white placeholder:text-white/55 outline-none transition-all focus:border-[#8f95ff] focus:bg-white/15"
          />
          {errors.age && (
            <p id="quick-age-error" className="mt-1.5 text-xs font-medium text-red-300">
              {errors.age}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="quick-sexe"
            className="mb-2 flex items-center gap-2 text-sm font-medium text-white"
          >
            <GlassIcon size="xs">
              <Users className="h-3.5 w-3.5 text-[#8f95ff]" />
            </GlassIcon>
            <span>Sexe</span>
          </label>
          <select
            id="quick-sexe"
            value={values.sexe}
            onChange={(e) =>
              setValues({
                ...values,
                sexe: e.target.value as QuickValues["sexe"],
              })
            }
            className="w-full rounded-xl border border-white/20 bg-black/80 px-4 py-3 text-base text-white outline-none transition-all focus:border-[#8f95ff]"
          >
            <option value="Femme">Femme</option>
            <option value="Homme">Homme</option>
            <option value="Enfant">Enfant</option>
          </select>
          {errors.sexe && (
            <p className="mt-1.5 text-xs font-medium text-red-300">
              {errors.sexe}
            </p>
          )}
        </div>
      </div>

      {notice && (
        <p
          role="status"
          className="mt-5 rounded-xl border border-[#8f95ff]/40 bg-[#4a53ff]/20 px-4 py-3 text-sm font-medium text-white"
        >
          {notice}
        </p>
      )}

      {/* Choix de la messagerie privée */}
      <div className="mt-7 border-t border-white/15 pt-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold tracking-[0.08em] text-white/85 uppercase">
            Validez et envoyez en privé sur :
          </p>
          {isReady && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-200">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Prêt à envoyer
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {channels.map((channel) => {
            const Icon = channel.icon;
            return (
              <button
                key={channel.name}
                type="button"
                onClick={() => handleOpenChannel(channel.name)}
                className={`group flex items-center justify-between rounded-2xl border border-white/20 bg-white/12 p-4 text-left backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 active:scale-95 ${channel.accent}`}
              >
                <div className="flex items-center gap-3">
                  <GlassIcon size="sm">
                    <Icon className="h-4 w-4" />
                  </GlassIcon>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {channel.name}
                    </p>
                    <p className="text-xs text-white/85">{channel.subtitle}</p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-white/85 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
