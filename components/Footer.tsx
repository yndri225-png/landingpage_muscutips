import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/15 bg-black/80 text-white backdrop-blur-xl">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Colonne 1 : Identité */}
          <div>
            <p className="text-xl font-bold tracking-tight text-white">
              MUSCUTIPS · Awa Coaching
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#999999]">
              Coach de vie certifiée basée à Abidjan. Accompagnement individuel
              en présentiel et en visioconférence (Côte d&apos;Ivoire, France,
              Canada).
            </p>
          </div>

          {/* Colonne 2 : Navigation */}
          <div>
            <p className="text-xs font-semibold tracking-[0.1em] text-[#999999] uppercase">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-white/85 hover:text-white">
                  Accueil
                </Link>
              </li>
              <li>
                <Link
                  href="/a-propos"
                  className="text-white/85 hover:text-white"
                >
                  À propos
                </Link>
              </li>
              <li>
                <Link
                  href="/accompagnements"
                  className="text-white/85 hover:text-white"
                >
                  Accompagnements
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-white/85 hover:text-white">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white/85 hover:text-white">
                  Contact &amp; Rendez-vous
                </Link>
              </li>
            </ul>
          </div>

          {/* Colonne 3 : Informations légales */}
          <div>
            <p className="text-xs font-semibold tracking-[0.1em] text-[#999999] uppercase">
              Informations légales
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/mentions-legales"
                  className="text-white/85 hover:text-white"
                >
                  Mentions légales
                </Link>
              </li>
              <li>
                <Link
                  href="/politique-de-confidentialite"
                  className="text-white/85 hover:text-white"
                >
                  Politique de confidentialité
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-xs text-[#999999] sm:flex sm:items-center sm:justify-between sm:text-left">
          <p>© 2026 Éclore Coaching — Awa. Tous droits réservés.</p>
          <p className="mt-2 sm:mt-0">Abidjan, Côte d&apos;Ivoire • Présentiel &amp; Visio</p>
        </div>
      </div>
    </footer>
  );
}
