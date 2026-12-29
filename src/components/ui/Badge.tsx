import type { HTMLAttributes } from "react";
import { cn } from "@/modules/core/ui/cn";

type BadgeVariant = "brand" | "neutral" | "success" | "warning" | "danger" | "info";
interface BadgeProps extends HTMLAttributes<HTMLSpanElement> { variant?: BadgeVariant; dot?: boolean; }

const variants: Record<BadgeVariant, string> = {
  brand: "bg-[#FFF0E4] text-[#A9360B]", neutral: "bg-[#F1F0EE] text-[#57534E]",
  success: "bg-[#E8F5EC] text-[#176B3A]", warning: "bg-[#FFF4D8] text-[#875B0A]",
  danger: "bg-[#FDECEC] text-[#A92727]", info: "bg-[#EAF1FF] text-[#2455A6]",
};
const dots: Record<BadgeVariant, string> = {
  brand: "bg-fractal-ocre", neutral: "bg-stone-400", success: "bg-green-600",
  warning: "bg-amber-600", danger: "bg-red-600", info: "bg-blue-600",
};

export function Badge({ variant = "neutral", dot = false, className, children, ...props }: BadgeProps) {
  return <span {...props} className={cn("inline-flex min-h-6 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold leading-none", variants[variant], className)}>
    {dot && <span className={cn("size-1.5 rounded-full", dots[variant])} aria-hidden="true" />}{children}
  </span>;
}
