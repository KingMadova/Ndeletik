import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-bg px-4 text-center">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-fractal-or via-fractal-ocre to-fractal-terra shadow-soft">
        <Compass size={32} className="text-white" aria-hidden="true" />
      </div>
      <h1 className="mb-4 font-display text-4xl font-extrabold text-ink md:text-5xl">Page introuvable</h1>
      <p className="mb-8 max-w-md text-muted">Cette page n’existe pas ou n’est plus disponible.</p>
      <Link href="/" className="inline-flex h-10 items-center rounded-full bg-ink px-6 font-medium text-bg transition hover:opacity-90">
        Retour à l’accueil
      </Link>
    </main>
  );
}
