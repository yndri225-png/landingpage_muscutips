import type { Metadata } from "next";
import { QuickSocialContactForm } from "@/components/QuickSocialContactForm";
import { PageBackground } from "@/components/PageBackground";

export const metadata: Metadata = {
  title: "Contact direct",
  description:
    "Contactez directement Awa en privé via WhatsApp, Telegram, Facebook ou TikTok en indiquant votre prénom, nom, âge et sexe.",
};

export default function ContactPage() {
  const whatsappBaseUrl =
    process.env.NEXT_PUBLIC_WHATSAPP_URL || "https://wa.me/2250000000000";
  const telegramBaseUrl =
    process.env.NEXT_PUBLIC_TELEGRAM_URL || "https://t.me/muscutips";
  const facebookBaseUrl =
    process.env.NEXT_PUBLIC_FACEBOOK_URL || "https://m.me/muscutips";
  const tiktokBaseUrl =
    process.env.NEXT_PUBLIC_TIKTOK_URL || "https://www.tiktok.com/@muscutips";

  return (
    <main className="relative isolate min-h-screen py-12 text-white sm:py-20">
      <PageBackground
        src="/images/bg-contact.jpg"
        alt="Athlète noire en position de départ sur piste d'athlétisme"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="animate-sport-enter mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-[0.1em] text-[#8f95ff] uppercase">
            Contact direct
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Discutez en privé avec la propriétaire
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
            Remplissez vos informations ci-dessous pour les envoyer directement
            dans la boîte de réception privée d&apos;Awa sur la plateforme de
            votre choix.
          </p>
        </div>

        <div className="mt-10 animate-sport-enter" style={{ animationDelay: "100ms" }}>
          <QuickSocialContactForm
            whatsappBaseUrl={whatsappBaseUrl}
            telegramBaseUrl={telegramBaseUrl}
            facebookBaseUrl={facebookBaseUrl}
            tiktokBaseUrl={tiktokBaseUrl}
          />
        </div>
      </div>
    </main>
  );
}
