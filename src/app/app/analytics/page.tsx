import Link from "next/link";
import { Activity, ArrowLeft } from "lucide-react";
import { Card, CardDescription, CardTitle } from "@/components/ui";

export default function AnalyticsPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl px-4 py-6 sm:px-6 sm:py-10">
      <Link href="/app" className="mb-8 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#77736D] transition hover:text-[#173E36]"><ArrowLeft size={16} /> Retour au tableau de bord</Link>
      <div className="mb-7"><p className="mb-2 text-[10px] font-bold tracking-[.15em] text-[#B94B19]">MES PERFORMANCES</p><h1 className="font-display text-3xl font-bold tracking-tight">Statistiques</h1><p className="mt-2 text-sm text-[#77736D]">Comprends comment tes liens et tes profils performent.</p></div>
      <Card className="border-[#E8E5DF]/80 p-8 text-center shadow-none sm:p-12">
        <span className="mx-auto mb-4 grid size-14 place-items-center rounded-2xl bg-[#F4F1EB] text-[#173E36]"><Activity size={24}/></span>
        <CardTitle className="text-lg">Les statistiques détaillées arrivent</CardTitle>
        <CardDescription className="mx-auto mt-2 max-w-md">Les graphiques, sources de trafic et périodes d’analyse seront alimentés par les événements réels de tes liens. Aucun chiffre fictif ne sera présenté comme une mesure réelle.</CardDescription>
      </Card>
    </main>
  );
}
