import Link from "next/link";
import { ArrowLeft, Link2, Plus } from "lucide-react";
import { Button, Card, CardDescription, CardTitle } from "@/components/ui";

export default function LinksPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-4 py-6 sm:px-6 sm:py-10">
      <Link href="/app" className="mb-8 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#77736D] transition hover:text-[#173E36]"><ArrowLeft size={16} /> Retour au tableau de bord</Link>
      <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="mb-2 text-[10px] font-bold tracking-[.15em] text-[#B94B19]">GESTION CENTRALISÉE</p><h1 className="font-display text-3xl font-bold tracking-tight">Mes liens</h1><p className="mt-2 text-sm text-[#77736D]">Crée, personnalise et organise tes liens courts, avec ou sans profil.</p></div>
        <Button disabled leadingIcon={<Plus size={17} />}>Créer un lien</Button>
      </div>
      <Card className="border-[#E8E5DF]/80 p-8 text-center shadow-none sm:p-12">
        <span className="mx-auto mb-4 grid size-14 place-items-center rounded-2xl bg-[#F4F1EB] text-[#173E36]"><Link2 size={24}/></span>
        <CardTitle className="text-lg">La bibliothèque de liens arrive</CardTitle>
        <CardDescription className="mx-auto mt-2 max-w-md">Tu retrouveras ici tous tes liens courts, leurs destinations, leurs alias et leurs règles de redirection. Les données de démonstration du tableau de bord ne sont pas encore enregistrées.</CardDescription>
      </Card>
    </main>
  );
}
