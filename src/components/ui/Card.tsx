import type { HTMLAttributes } from "react";
import { cn } from "@/modules/core/ui/cn";

interface CardProps extends HTMLAttributes<HTMLDivElement> { padding?: "none" | "sm" | "md" | "lg"; interactive?: boolean; }
const paddings = { none: "p-0", sm: "p-3", md: "p-4 sm:p-5", lg: "p-5 sm:p-6" };

export function Card({ padding = "md", interactive = false, className, ...props }: CardProps) {
  return <div {...props} className={cn("rounded-2xl border border-line bg-surface shadow-[0_1px_2px_rgba(24,24,27,.03),0_8px_28px_-18px_rgba(193,68,14,.18)]", paddings[padding], interactive && "transition duration-150 hover:-translate-y-0.5 hover:border-[#F4C5A5] hover:shadow-soft", className)} />;
}
export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div {...props} className={cn("mb-4 flex items-start justify-between gap-3", className)} />;
}
export function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return <h3 {...props} className={cn("font-display text-base font-bold tracking-tight text-ink", className)} />;
}
export function CardDescription({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p {...props} className={cn("mt-1 text-sm leading-6 text-muted", className)} />;
}
