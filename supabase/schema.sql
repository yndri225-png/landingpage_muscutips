-- Schéma SQL prêt pour Supabase (PostgreSQL) avec sécurité RLS activée
CREATE TABLE IF NOT EXISTS public.bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  offer_type TEXT NOT NULL CHECK (
    offer_type IN (
      'seance-clarte',
      'programme-eclosion',
      'accompagnement-transformation'
    )
  ),
  offer_name TEXT NOT NULL,
  offer_price TEXT NOT NULL,
  nom TEXT NOT NULL,
  email TEXT NOT NULL,
  pays TEXT NOT NULL,
  primary_question TEXT NOT NULL,
  primary_answer TEXT NOT NULL,
  secondary_question TEXT NOT NULL,
  secondary_answer TEXT NOT NULL,
  scheduled_slot TEXT,
  message TEXT NOT NULL
);

-- Si la table existe déjà, exécutez aussi :
ALTER TABLE public.bookings ADD COLUMN IF NOT EXISTS scheduled_slot TEXT;

-- 1. Activer Row Level Security (RLS) sur la table
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

-- 2. Policies RLS :
-- Autoriser uniquement le serveur (service_role) à lire/modifier/supprimer les réservations.
-- Bloquer toute lecture publique anonyme pour protéger les données privées des clients.
DROP POLICY IF EXISTS "No public read on bookings" ON public.bookings;
CREATE POLICY "No public read on bookings"
  ON public.bookings
  FOR SELECT
  TO anon, authenticated
  USING (false);

DROP POLICY IF EXISTS "Allow anonymous booking insert" ON public.bookings;
CREATE POLICY "Allow anonymous booking insert"
  ON public.bookings
  FOR INSERT
  TO anon
  WITH CHECK (
    offer_type IN (
      'seance-clarte',
      'programme-eclosion',
      'accompagnement-transformation'
    )
  );
