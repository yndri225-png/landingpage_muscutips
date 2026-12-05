# Éclore Coaching (Awa) — Cahier des Charges & Style Reference

> Sérénité structurée — la rigueur éditoriale et la clarté d'un laboratoire de performance adaptées à un accompagnement humain, lumineux et rassurant.

**Thème :** Light-first (mode clair par défaut pour le MVP, prêt pour le mode sombre en V2)

---

## 1. Contexte, Persona & Objectifs

- **Coach :** Awa, 38 ans, coach de vie certifiée basée à Abidjan (Côte d’Ivoire).
- **Modalités :** Présentiel à Abidjan et visioconférence pour une clientèle francophone (Côte d’Ivoire, France, Canada).
- **Besoins :**
  - Être trouvée sur Google (SEO technique + blog Markdown).
  - Rassurer immédiatement (parcours, certification, témoignages clients).
  - Recevoir des demandes de contact qualifiées (formulaire validé + e-mail via Resend).
  - Simplifier la prise de rendez-vous (Cal.com / Calendly intégré en `iframe`).
- **Contraintes :**
  - Budget serré (hébergement statique SSG + route serverless sur Vercel).
  - Autonomie éditoriale (3 articles initiaux et textes faciles à modifier en Markdown dans `content/blog/*.md`).
  - **Mobile-first** : consultation majoritaire sur smartphone.
  - Temps de chargement < 2 s sur 4G, accessibilité clavier/contrastes, **aucun secret en dur**.

---

## 2. Système de Design (Adapté du modèle WHOOP Style Reference)

Nous conservons la **structure haut de gamme** du modèle (rythme de sections aérées, cartes arrondies à `24px`, boutons pilules à `300px`, élévation plate par contraste de surface sans ombres lourdes, typographie géométrique nette), tout en l'adaptant à un **mode clair doux et rassurant** pour le coaching de vie.

### 2.1 Tokens — Couleurs

| Nom | Valeur | Token | Rôle |
|-----|--------|-------|------|
| Pulse Violet | `#4a53ff` | `--color-pulse-violet` | Accent principal unique pour les boutons d'action primaires (CTA), badges actifs et barre d'annonce |
| Obsidian | `#000000` | `--color-obsidian` | Titres principaux sur fond clair, contraste maximal |
| Carbon | `#191919` | `--color-carbon` | Bandeaux sombres ponctuels (pied de page, bande CTA finale) et texte de sous-titres |
| Paper White | `#ffffff` | `--color-paper-white` | Fond de page principal, surface des cartes sur fond sombre, texte sur boutons sombres/violets |
| Lab Mist | `#f3f5f9` | `--color-lab-mist` | Surface douce des cartes et panneaux mis en avant (élévation plate sans ombre) |
| Hairline | `#e5e7eb` | `--color-hairline` | Bordures fines, séparateurs, contours des boutons secondaires et champs de formulaire |
| Fog Gray | `#6b7280` | `--color-fog-gray` | Textes secondaires, descriptions et métadonnées (contraste WCAG AA respecté sur fond clair) |

### 2.2 Tokens — Typographie

- **Police unique : `DM Sans`** (substitut Google Fonts recommandé pour `Proxima Nova`) — `--font-sans`
- **Poids :** `400`, `500`, `600`, `700`
- **Échelle :**
  - `caption` : `14px` (labels majuscules avec `tracking-wider` `0.08em`)
  - `body-sm` : `16px` (`leading-relaxed`, texte courant)
  - `body-lg` : `18px` – `20px` (sous-titres et accroches)
  - `heading-sm` : `24px` (`tracking-tight`, titres de cartes)
  - `heading` : `32px` – `36px` (`tracking-tight`, titres de sections)
  - `display` : `36px` (mobile) → `48px` (tablette) → `60px` (desktop), `leading-[1.05]`, `tracking-[-0.03em]`

### 2.3 Tokens — Formes, Espacements & Élévation

- **Rayons de bordure (`border-radius`) :**
  - Cartes & images : `24px` (`rounded-3xl`)
  - Boutons & pilules : `300px` (`rounded-full`)
  - Champs de formulaire : `12px` (`rounded-xl`)
- **Élévation :** Plate par contraste de surface (`#ffffff` vs `#f3f5f9` et bordures `1px` `#e5e7eb`), sans ombres portées lourdes.
- **Mise en page :** Conteneur centré `max-w-[1200px]`, espacement entre sections `64px` (mobile) à `96px` (desktop), grilles à 3 colonnes sur desktop (`grid-cols-1 md:grid-cols-3 gap-6`).

---

## 3. Architecture & Arborescence du Site

### 3.1 Pages obligatoires (MVP)
1. **`/` (Accueil)** :
   - Barre d'annonce fine (`#4a53ff`) + Navigation claire.
   - Section Héros (accroche, bouton pilule « Réserver un appel découverte » vers `/contact`, image `24px` à droite sur desktop / au-dessus sur mobile).
   - Section Bénéfices (3 cartes `#f3f5f9`).
   - Aperçu des 3 accompagnements avec lien vers `/accompagnements`.
   - Section Témoignages (Côte d'Ivoire, France, Canada).
   - Bande CTA finale sombre (`#000000`) vers `/contact`.
2. **`/a-propos`** : Parcours d'Awa, certifications, approche présentiel (Abidjan) & visio.
3. **`/accompagnements`** : 3 offres détaillées avec tarifs transparents, liste des inclus et bouton d'action.
4. **`/blog` & `/blog/[slug]`** : Liste et lecture des 3 articles rédigés en Markdown dans `content/blog/*.md`.
5. **`/contact`** : Formulaire de contact (`POST /api/contact` via Resend) avec validation + `iframe` de prise de rendez-vous (Cal.com / Calendly).
6. **`/mentions-legales` & `/politique-de-confidentialite`** : Informations légales et gestion des données.

### 3.2 API & SEO
- **`/api/contact`** (`POST`) : Valide `nom`, `email`, `offre`, `message` et envoie un e-mail via l'API Resend (`RESEND_API_KEY`).
- **`/sitemap.xml`** (`app/sitemap.ts`) & **`/robots.txt`** (`app/robots.ts`) : Générés dynamiquement par Next.js.
- **Open Graph & Meta** : Balises `title` et `description` dédiées sur chaque page.

---

## 4. Règles & Conventions de Code

- Tous les composants réutilisables sont placés dans `/components`.
- Tous les textes visibles, `alt`, labels et métadonnées sont en **français**.
- Approche **mobile-first** stricte (classes de base pour mobile, puis `sm:`, `md:`, `lg:`).
- **Sécurité :** Aucune clé secrète (`RESEND_API_KEY`, etc.) dans le code source ; utiliser `.env.local` et `process.env`.
