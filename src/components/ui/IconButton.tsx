import type { ButtonHTMLAttributes } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/modules/core/ui/cn";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: LucideIcon;
  label: string;
  variant?: "subtle" | "outline" | "danger";
  size?: "sm" | "md" | "lg";
}

export function IconButton({ icon: Icon, label, variant = "subtle", size = "md", className, ...props }: IconButtonProps) {
  const variants = {
    subtle: "bg-transparent text-muted hover:bg-soft hover:text-ink",
    outline: "border border-line bg-surface text-muted hover:border-fractal-ocre hover:text-fractal-terra",
    danger: "bg-red-50 text-red-600 hover:bg-red-100",
  };
  const sizes = { sm: "size-8 rounded-lg", md: "size-10 rounded-xl", lg: "size-12 rounded-2xl" };

  return (
    <button {...props} type={props.type ?? "button"} aria-label={label} title={label}
      className={cn("inline-flex shrink-0 items-center justify-center transition duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fractal-ocre disabled:pointer-events-none disabled:opacity-50", variants[variant], sizes[size], className)}>
      <Icon size={size === "sm" ? 16 : size === "md" ? 18 : 21} aria-hidden="true" />
    </button>
  );
}
