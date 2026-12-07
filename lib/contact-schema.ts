import { z } from "zod";

/**
 * Schéma Zod partagé entre le client (ContactForm) et le serveur (/api/contact).
 * Garantit que les mêmes règles de validation s'appliquent des deux côtés.
 */
export const contactSchema = z.object({
  nom: z
    .string()
    .trim()
    .min(2, "Le nom doit contenir au moins 2 caractères.")
    .max(100, "Le nom ne doit pas dépasser 100 caractères."),
  email: z
    .string()
    .trim()
    .min(1, "L'adresse e-mail est obligatoire.")
    .email("Veuillez saisir une adresse e-mail valide."),
  pays: z.string().trim().optional().default("Non précisé"),
  offre: z.string().trim().optional().default("Non précisée"),
  message: z
    .string()
    .trim()
    .min(10, "Votre message doit contenir au moins 10 caractères.")
    .max(2000, "Votre message ne doit pas dépasser 2000 caractères."),
  scheduledSlot: z
    .string()
    .trim()
    .min(
      5,
      "Veuillez sélectionner une date et un créneau horaire dans le calendrier."
    )
    .max(200),
  /**
   * Champ "honeypot" (pot de miel) anti-spam :
   * caché pour les humains, mais souvent rempli automatiquement par les robots.
   */
  website: z.string().optional().default(""),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
