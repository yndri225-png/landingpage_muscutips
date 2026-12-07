import { z } from "zod";

export type OfferType =
  | "seance-clarte"
  | "programme-eclosion"
  | "accompagnement-transformation";

export interface OfferConfig {
  slug: OfferType;
  name: string;
  price: string;
  duration: string;
  subtitle: string;
  primaryQuestionLabel: string;
  primaryOptions: string[];
  secondaryQuestionLabel: string;
  secondaryOptions: string[];
  messageLabel: string;
  messagePlaceholder: string;
}

export const OFFERS_CONFIG: Record<OfferType, OfferConfig> = {
  "seance-clarte": {
    slug: "seance-clarte",
    name: "Séance Clarté",
    price: "45 000 FCFA / 70 €",
    duration: "1 séance · 60 min",
    subtitle:
      "Formulaire dédié pour préparer votre séance intensive de déblocage.",
    primaryQuestionLabel: "Quel blocage souhaitez-vous débloquer en priorité ?",
    primaryOptions: [
      "Prise de décision urgente",
      "Choix ou orientation de carrière",
      "Équilibre vie personnelle / professionnelle",
      "Gestion du stress ou surcharge",
    ],
    secondaryQuestionLabel: "Format de séance préféré",
    secondaryOptions: ["Visioconférence", "Présentiel à Abidjan"],
    messageLabel: "Résumez la décision ou la situation à clarifier",
    messagePlaceholder:
      "Ex. J'hésite entre deux opportunités professionnelles et je veux trancher sereinement...",
  },
  "programme-eclosion": {
    slug: "programme-eclosion",
    name: "Programme Éclosion",
    price: "220 000 FCFA / 340 €",
    duration: "6 séances · 6 semaines",
    subtitle:
      "Formulaire dédié pour personnaliser votre parcours de 6 semaines.",
    primaryQuestionLabel: "Objectif principal sur ces 6 semaines",
    primaryOptions: [
      "Poser des limites saines",
      "Retrouver confiance en soi",
      "Sortir de la surcharge mentale",
      "Installer des habitudes durables",
    ],
    secondaryQuestionLabel: "Modalité de règlement souhaitée",
    secondaryOptions: ["Paiement en 1 fois", "Paiement en 2 fois"],
    messageLabel: "Quelles habitudes ou résultats voulez-vous ancrer ?",
    messagePlaceholder:
      "Ex. Je souhaite mieux organiser mes semaines et retrouver de l'énergie...",
  },
  "accompagnement-transformation": {
    slug: "accompagnement-transformation",
    name: "Accompagnement Transformation",
    price: "420 000 FCFA / 640 €",
    duration: "12 séances · 3 mois",
    subtitle:
      "Formulaire dédié pour cadrer votre transition majeure sur 3 mois.",
    primaryQuestionLabel: "Type de transition visée",
    primaryOptions: [
      "Reconversion ou évolution de poste",
      "Lancement d'activité / Entrepreneuriat",
      "Expatriation ou nouveau chapitre de vie",
      "Transformation personnelle globale",
    ],
    secondaryQuestionLabel: "Modalité de règlement souhaitée",
    secondaryOptions: ["Paiement en 1 fois", "Paiement en 3 fois"],
    messageLabel: "Décrivez votre projet de transformation à 3 mois",
    messagePlaceholder:
      "Ex. Je prépare une transition professionnelle entre Abidjan et l'international...",
  },
};

export const offerBookingSchema = z.object({
  offerType: z.enum([
    "seance-clarte",
    "programme-eclosion",
    "accompagnement-transformation",
  ]),
  nom: z
    .string()
    .trim()
    .min(2, "Le nom doit contenir au moins 2 caractères.")
    .max(100, "Le nom est trop long."),
  email: z
    .string()
    .trim()
    .min(1, "L'adresse e-mail est obligatoire.")
    .email("Veuillez saisir une adresse e-mail valide."),
  pays: z.string().trim().min(2, "Veuillez sélectionner votre pays."),
  primaryAnswer: z.string().trim().min(2, "Veuillez sélectionner une option."),
  secondaryAnswer: z
    .string()
    .trim()
    .min(2, "Veuillez sélectionner une option."),
  message: z
    .string()
    .trim()
    .min(10, "Merci de détailler votre besoin (au moins 10 caractères).")
    .max(2000, "Le texte est trop long."),
  scheduledSlot: z
    .string()
    .trim()
    .min(
      5,
      "Veuillez sélectionner une date et un créneau horaire dans le calendrier."
    )
    .max(200),
  website: z.string().optional().default(""),
});

export type OfferBookingValues = z.infer<typeof offerBookingSchema>;
