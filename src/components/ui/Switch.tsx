import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/modules/core/ui/cn";

interface SwitchProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label: string;
  description?: string;
}

export function Switch({ checked, onCheckedChange, label, description, className, disabled, ...props }: SwitchProps) {
  return <div className={cn("flex items-center justify-between gap-4", className)}>
    <span className="grid gap-0.5">
      <span className="text-sm font-medium text-ink">{label}</span>
      {description && <span className="text-xs leading-5 text-muted">{description}</span>}
    </span>
    <button {...props} type="button" role="switch" aria-checked={checked} aria-label={label}
      disabled={disabled} onClick={() => onCheckedChange(!checked)}
      className={cn("relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fractal-ocre disabled:cursor-not-allowed disabled:opacity-50", checked ? "bg-fractal-ocre" : "bg-[#D6D3D1]")}>
      <span className={cn("size-5 rounded-full bg-white shadow-sm transition-transform", checked ? "translate-x-[22px]" : "translate-x-0.5")} />
    </button>
  </div>;
}
