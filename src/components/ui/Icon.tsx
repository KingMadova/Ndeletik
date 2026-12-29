import type { LucideIcon } from "lucide-react";
import { cn } from "@/modules/core/ui/cn";

interface IconProps {
  icon: LucideIcon;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  tone?: "default" | "muted" | "brand" | "success" | "warning" | "danger";
  decorative?: boolean;
  label?: string;
  className?: string;
}

const sizes = { xs: 14, sm: 16, md: 20, lg: 24, xl: 32 };
const tones = {
  default: "text-ink", muted: "text-muted", brand: "text-fractal-terra",
  success: "text-green-700", warning: "text-amber-700", danger: "text-red-600",
};

export function Icon({ icon: Glyph, size = "md", tone = "default", decorative = true, label, className }: IconProps) {
  return <Glyph size={sizes[size]} strokeWidth={1.9} aria-hidden={decorative || !label ? true : undefined}
    aria-label={!decorative ? label : undefined} role={!decorative ? "img" : undefined}
    className={cn("shrink-0", tones[tone], className)} />;
}
