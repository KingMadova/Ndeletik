import { forwardRef, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from "react";
import { cn } from "@/modules/core/ui/cn";

interface FieldFrameProps { label: string; htmlFor: string; hint?: string; error?: string; leading?: ReactNode; trailing?: ReactNode; }
export function FieldFrame({ label, htmlFor, hint, error, children, leading, trailing }: FieldFrameProps & { children: ReactNode }) {
  return <div className="grid gap-1.5">
    <label htmlFor={htmlFor} className="text-sm font-semibold text-ink">{label}</label>
    <div className={cn("flex min-h-11 items-center gap-2 rounded-xl border bg-white px-3 transition duration-150", error ? "border-red-400 focus-within:border-red-500 focus-within:ring-4 focus-within:ring-red-100" : "border-line focus-within:border-fractal-ocre focus-within:ring-4 focus-within:ring-[#FF6A1A]/10")}>
      {leading && <span className="shrink-0 text-muted">{leading}</span>}{children}{trailing && <span className="shrink-0 text-muted">{trailing}</span>}
    </div>
    {(error || hint) && <p className={cn("text-xs leading-5", error ? "text-red-600" : "text-muted")} id={error ? `${htmlFor}-error` : `${htmlFor}-hint`}>{error ?? hint}</p>}
  </div>;
}

export const TextFieldInput = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(function TextFieldInput({ className, ...props }, ref) {
  return <input {...props} ref={ref} className={cn("min-w-0 flex-1 bg-transparent py-2 text-sm text-ink outline-none placeholder:text-stone-400 disabled:cursor-not-allowed disabled:opacity-50", className)} />;
});
export const TextFieldTextarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(function TextFieldTextarea({ className, ...props }, ref) {
  return <textarea {...props} ref={ref} className={cn("min-h-24 w-full resize-y bg-transparent py-2 text-sm text-ink outline-none placeholder:text-stone-400 disabled:cursor-not-allowed disabled:opacity-50", className)} />;
});
