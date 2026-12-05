import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlassIconProps {
  children: ReactNode;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<GlassIconProps["size"]>, string> = {
  xs: "h-6 w-6 rounded-lg",
  sm: "h-8 w-8 rounded-xl",
  md: "h-11 w-11 rounded-2xl",
  lg: "h-12 w-12 rounded-2xl",
};

/**
 * Conteneur à effet verre (glassmorphism) pour uniformiser toutes les icônes du site.
 */
export function GlassIcon({
  children,
  size = "md",
  className,
}: GlassIconProps) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center border border-white/25 bg-white/12 text-white backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_8px_20px_rgba(0,0,0,0.35)] transition-all duration-300",
        SIZE_CLASSES[size],
        className
      )}
    >
      {children}
    </span>
  );
}
