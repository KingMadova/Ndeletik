import { Palette } from "lucide-react";
import { Card, CardDescription, CardTitle } from "@/components/ui";

export default function AppearancePage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-7 sm:px-6 sm:py-10">
      <p className="mb-2 text-[10px] font-bold tracking-[.15em] text-[#B94B19]">IDENTITÉ VISUELLE</p>
      <h1 className="font-display text-3xl font-bold tracking-tight">Apparence</h1>
      <p className="mt-2 text-sm text-[#77736D]">Personnalise l’apparence de tes profils et de tes pages publiques.</p>
      <Card className="mt-7 border-[#E8E5DF]/80 p-8 text-center shadow-none sm:p-12">
        <span className="mx-auto mb-4 grid size-14 place-items-center rounded-2xl bg-[#F4F1EB] text-[#173E36]"><Palette size={24}/></span>
        <CardTitle className="text-lg">Personnalisation en préparation</CardTitle>
        <CardDescription className="mx-auto mt-2 max-w-md">Les thèmes, couleurs, typographies et options de mise en page seront configurables depuis cet espace.</CardDescription>
      </Card>
    </div>
  );
}
