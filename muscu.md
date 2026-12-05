# Règles et Conventions du Projet — `muscutips`

Ce document définit la stack technique, les conventions de développement et les règles de sécurité à respecter tout au long du projet.

---

## 1. Stack Technique

- **Framework :** Next.js (App Router)
- **Langage :** TypeScript
- **Styles :** Tailwind CSS (v4)
- **Composants UI :** shadcn/ui (composants de base dans `components/ui/`) + icônes `lucide-react`
- **Qualité de code :** ESLint (`eslint-config-next`)

---

## 2. Conventions de Développement

- **Organisation des composants (`/components`) :**
  - Tous les composants réutilisables doivent être placés dans le dossier `/components` à la racine du projet.
  - Les composants générés par `shadcn/ui` restent dans `/components/ui`.
  - Les composants spécifiques au site (ex. `Header`, `Footer`, `HeroSection`, `ContactForm`) sont placés directement dans `/components`.
- **Langue :**
  - Tous les textes visibles par l’utilisateur (titres, paragraphes, boutons, messages d’erreur, attributs `alt` et balises SEO) doivent être rédigés en **français**.
- **Approche Mobile-First :**
  - Chaque interface doit être conçue en priorité pour les écrans de smartphone (classes Tailwind par défaut pour mobile, puis préfixes `sm:`, `md:`, `lg:` pour tablette et ordinateur).

---

## 3. Règle de Sécurité : Ne jamais écrire de secret en dur

- **Interdiction stricte :** Ne jamais écrire de clé API, mot de passe, jeton d’accès (`token`) ou URL privée directement dans le code source (`.ts`, `.tsx`, `.js`, `.md`, etc.).
- **Variables d’environnement :**
  - Stocker tous les secrets dans le fichier `.env.local` à la racine du projet (ignoré par Git).
  - Accéder aux secrets uniquement côté serveur via `process.env.NOM_DE_LA_VARIABLE` (ex. dans les Route Handlers `app/api/...`).
  - Ne jamais préfixer une variable secrète par `NEXT_PUBLIC_`, car cela l’exposerait publiquement dans le navigateur.
