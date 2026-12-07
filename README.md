# MUSCUTIPS — Coaching de vie avec Awa

Site vitrine et plateforme de prise de rendez-vous pour **Awa**, coach de vie certifiée basée à Abidjan (accompagnement en présentiel à Abidjan et en visioconférence pour la francophonie : Côte d'Ivoire, France, Canada).

---

## Stack technique

- **Framework** : Next.js 16.5 (App Router) & React 19
- **Langage** : TypeScript 5
- **Styles & Animations** : Tailwind CSS v4, Framer Motion, Lucide Icons
- **Validation** : Zod (partagée client & serveur)
- **Base de données** : Supabase (avec repli local NDJSON résistant à la concurrence)
- **E-mails** : Resend (notifications HTML + texte non bloquantes)

---

## Pages et routes principales

- `/` — Accueil (section Héros cinétique, présentation des accompagnements, témoignages, appel à l'action)
- `/a-propos` — Parcours, certification et approche d'Awa
- `/accompagnements` — Détail des 3 formules d'accompagnement et de l'appel découverte offert
- `/reserver` — Réservation d'un appel découverte offert (20 min) avec calendrier interactif
- `/reserver/[offre]` — Formulaires dédiés par formule (`seance-clarte`, `programme-eclosion`, `accompagnement-transformation`) avec choix de créneau obligatoire
- `/blog` & `/blog/[slug]` — Articles et ressources de coaching
- `/contact` — Contact privé rapide via WhatsApp, Telegram, Facebook ou TikTok
- `/mentions-legales` & `/politique-de-confidentialite` — Pages légales
- `/sitemap.xml` & `/robots.txt` — Indexation SEO dynamique

### Routes API

- `POST /api/bookings` — Enregistrement des réservations par formule (validation Zod, honeypot anti-spam, rate limiting borné, sauvegarde Supabase/NDJSON, notification e-mail en arrière-plan)
- `POST /api/contact` — Enregistrement et envoi de demande d'appel découverte

---

## Fonctionnalités clés

- **Calendrier multi-fuseaux** : détection automatique du fuseau horaire ou sélection rapide (Abidjan, Paris, Montréal) et sélection obligatoire d'une date et d'un créneau avant l'envoi.
- **Sécurité & montée en charge** :
  - Protection anti-spam par champ *honeypot* caché.
  - Limiteur de requêtes borné en mémoire (`BoundedRateLimiter`) pour éviter les fuites mémoire.
  - File d'attente asynchrone + écriture atomique NDJSON en cas de repli local (testé sur 1 000 écritures simultanées).
  - Envoi d'e-mail Resend exécuté en arrière-plan pour garantir une réponse API rapide.
- **Responsive & accessibilité** : navigation desktop à effet cinétique et menu mobile compact figé, contrastes soignés, balises sémantiques et métadonnées OpenGraph / JSON-LD.

---

## Variables d'environnement

Créez un fichier `.env.local` à la racine du dossier `muscutips` (ce fichier est ignoré par Git) :

```env
NEXT_PUBLIC_SITE_URL=https://votre-domaine.com

# Supabase
NEXT_PUBLIC_SUPABASE_URL=
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=

# Resend (envoi d'e-mails)
RESEND_API_KEY=
CONTACT_EMAIL=
RESEND_FROM_EMAIL=
```

---

## Installation et lancement en local

```bash
cd muscutips
npm install
npm run dev
```

Ouvrez ensuite [http://localhost:3000](http://localhost:3000).

### Scripts disponibles

- `npm run dev` — Lance le serveur de développement
- `npm run build` — Compile l'application pour la production
- `npm run start` — Démarre le serveur de production
- `npm run lint` — Vérifie le code avec ESLint

---

## Déploiement

Le projet est prêt pour un déploiement sur **Vercel** :

1. Connectez ce dépôt GitHub sur Vercel (dossier racine : `muscutips` si le repo est à la racine, ou `.` si `muscutips` est le repo).
2. Renseignez les variables d'environnement dans **Settings > Environment Variables**.
3. Mettez à jour `NEXT_PUBLIC_SITE_URL` avec votre URL finale afin que `sitemap.xml` et `robots.txt` pointent vers le bon domaine.
