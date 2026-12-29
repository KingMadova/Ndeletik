import type { ButtonHTMLAttributes, ReactNode } from "react";
import { LoaderCircle } from "lucide-react";
import { cn } from "@/modules/core/ui/cn";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
}

const variants: Record<ButtonVariant, string> = {
  primary: "bg-gradient-to-r from-fractal-or via-fractal-ocre to-fractal-terra text-white shadow-[0_5px_16px_-7px_rgba(193,68,14,.55)] hover:brightness-105",
  secondary: "bg-[#FFF0E4] text-[#A9360B] hover:bg-[#FFE5D1]",
  outline: "border border-line bg-surface text-ink hover:border-fractal-ocre hover:bg-[#FFF9F3]",
  ghost: "bg-transparent text-muted hover:bg-soft hover:text-ink",
  danger: "bg-red-600 text-white hover:bg-red-700",
};
const sizes: Record<ButtonSize, string> = {
  sm: "min-h-9 px-3 text-xs",
  md: "min-h-11 px-4 text-sm",
  lg: "min-h-[3.25rem] px-6 text-base",
};

export function Button({ variant = "primary", size = "md", loading = false, leadingIcon, trailingIcon, disabled, className, children, ...props }: ButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn("inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fractal-ocre active:scale-[.98] disabled:pointer-events-none disabled:opacity-50", variants[variant], sizes[size], className)}
    >
      {loading ? <LoaderCircle size={17} className="animate-spin" aria-hidden="true" /> : leadingIcon}
      {children}
      {!loading && trailingIcon}
    </button>
  );
}
