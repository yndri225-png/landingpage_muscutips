import Image from "next/image";

interface PageBackgroundProps {
  src: string;
  alt: string;
}

/**
 * Arrière-plan immersif fixe optimisé par Next.js (WebP/AVIF + redimensionnement responsive) :
 * placé à z-0 (au-dessus du fond noir de <body>, sous le contenu z-10).
 */
export function PageBackground({ src, alt }: PageBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black"
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority
        quality={75}
        sizes="100vw"
        className="object-cover object-[50%_20%] opacity-85"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-black/70" />
    </div>
  );
}
