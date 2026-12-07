"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import { GlassIcon } from "@/components/GlassIcon";

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos", label: "À propos" },
  { href: "/accompagnements", label: "Accompagnements" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Barre d'annonce fine (#4a53ff) */}
      <div className="bg-[#4a53ff]/95 px-3 py-1.5 text-center text-[11px] leading-snug font-medium text-white backdrop-blur-md sm:px-4 sm:py-2 sm:text-sm">
        <span>
          Coaching certifié à Abidjan &amp; en visio (Côte d&apos;Ivoire, France,
          Canada)
        </span>{" "}
        <Link
          href="/reserver"
          className="ml-1 inline-block font-semibold underline underline-offset-4 hover:opacity-90"
        >
          Appel découverte offert
        </Link>
      </div>

      {/* Navigation principale sombre avec effet verre */}
      <nav
        aria-label="Navigation principale"
        className="border-b border-white/15 bg-black/75 backdrop-blur-xl"
      >
        <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="select-none caret-transparent text-lg font-bold tracking-tight text-white transition-transform duration-200 hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8f95ff] sm:text-2xl"
          >
            MUSCUTIPS
          </Link>

          {/* Liens desktop avec effet cinétique au survol et aria-current sur la page active */}
          <div className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className="group relative inline-flex h-8 items-center overflow-hidden whitespace-nowrap rounded-full px-3 text-sm font-medium tracking-[0.06em] uppercase focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8f95ff]"
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      className="absolute inset-0 -z-10 rounded-full border border-white/20 bg-white/12 backdrop-blur-md"
                    />
                  )}
                  <span className="relative inline-flex h-6 items-center justify-center overflow-hidden px-1">
                    <span
                      className={`inline-flex h-full items-center justify-center whitespace-nowrap transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[130%] ${
                        isActive ? "font-semibold text-[#8f95ff]" : "text-white/90"
                      }`}
                    >
                      {link.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 inline-flex h-full items-center justify-center whitespace-nowrap font-semibold text-[#8f95ff] translate-y-[130%] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
                    >
                      {link.label}
                    </span>
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Bouton CTA pilule desktop avec effet verre en fond */}
          <div className="hidden md:block">
            <Link
              href="/reserver"
              className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/12 px-6 py-3 text-xs font-semibold tracking-[0.08em] text-white uppercase backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_8px_20px_rgba(0,0,0,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#8f95ff]/60 hover:bg-white/20 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8f95ff]"
            >
              Réserver un appel
            </Link>
          </div>

          {/* Bouton menu burger mobile avec effet verre */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            className="md:hidden"
          >
            <GlassIcon size="md" className="rounded-full">
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </GlassIcon>
          </button>
        </div>

        {/* Menu déroulant mobile compact (ne cache pas la page) */}
        {mobileOpen && (
          <div className="border-t border-white/15 bg-black/95 px-4 py-3.5 backdrop-blur-xl md:hidden">
            <div className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center justify-center rounded-xl border px-3 py-2 text-center text-xs font-medium tracking-wide uppercase transition-colors ${
                      isActive
                        ? "border-[#8f95ff]/50 bg-[#4a53ff]/20 font-semibold text-[#8f95ff]"
                        : "border-white/10 bg-white/5 text-white/90 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/reserver"
                className="col-span-2 mt-1 inline-flex w-full items-center justify-center rounded-full border border-white/25 bg-[#4a53ff]/90 px-4 py-2.5 text-xs font-semibold tracking-[0.08em] text-white uppercase shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]"
              >
                Réserver un appel découverte
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
