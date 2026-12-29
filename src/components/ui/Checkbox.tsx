import type { InputHTMLAttributes } from "react";
import { Check } from "lucide-react";
import { cn } from "@/modules/core/ui/cn";

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> { label: string; description?: string; }
export function Checkbox({ label, description, className, id, ...props }: CheckboxProps) {
  const inputId = id ?? props.name;
  return <label htmlFor={inputId} className={cn("group flex cursor-pointer items-start gap-3", className)}>
    <span className="relative mt-0.5 grid size-5 shrink-0 place-items-center">
      <input {...props} id={inputId} type="checkbox" className="peer absolute inset-0 size-5 cursor-pointer opacity-0" />
      <span className="grid size-5 place-items-center rounded-md border border-[#D8CFC5] bg-white text-transparent transition peer-checked:border-fractal-ocre peer-checked:bg-fractal-ocre peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-fractal-ocre">
        <Check size={13} strokeWidth={3} aria-hidden="true" />
      </span>
    </span>
    <span className="grid gap-0.5"><span className="text-sm font-medium text-ink">{label}</span>{description && <span className="text-xs leading-5 text-muted">{description}</span>}</span>
  </label>;
}
