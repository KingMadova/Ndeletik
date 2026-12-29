"use client";

import { useMemo, useState, type FormEvent } from "react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { Activity, ArrowUpRight, Bell, Check, ChevronDown, CircleHelp, Copy, ExternalLink, Folder, LayoutDashboard, Link2, MoreHorizontal, Plus, Search, Sparkles, Users, X, Zap } from "lucide-react";
import { Badge, Button, Card, CardDescription, CardHeader, CardTitle } from "@/components/ui";

type Item = { name: string; url: string; clicks: string; active: boolean };
const navItems: Array<[LucideIcon, string]> = [[LayoutDashboard, "Vue d’ensemble"], [Users, "Mes profils"], [Link2, "Mes liens"], [Folder, "Dossiers"], [Activity, "Statistiques"]];
const initial: Item[] = [
  { name: "Ma boutique en ligne", url: "shop.alvineyoka.com", clicks: "2 481", active: true },
  { name: "Rejoindre ma communauté", url: "wa.me/242060000000", clicks: "1 204", active: true },
  { name: "Mon dernier contenu", url: "youtube.com/@alvine", clicks: "876", active: true },
  { name: "Prendre rendez-vous", url: "cal.com/alvine", clicks: "392", active: false },
];

export default function WorkspacePreview() {
  const [items, setItems] = useState(initial);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [message, setMessage] = useState("");
  const filtered = useMemo(() => items.filter((item) => (item.name + item.url).toLowerCase().includes(search.toLowerCase())), [items, search]);
  const statItems: Array<[string, string, string, LucideIcon]> = [["Profils actifs", "3", "/ 5", Users], ["Liens créés", String(items.length + 28), "", Link2], ["Clics enregistrés", "8 942", "", Activity], ["Ton engagement", "24,8", "%", Zap]];

  function addItem(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setItems((current) => [{ name, url: url.replace(/^https?:\/\//, ""), clicks: "0", active: false }, ...current]);
    setName(""); setUrl(""); setShowForm(false); setMessage("Lien ajouté à la liste.");
  }

  async function copyItem(value: string) {
    try { await navigator.clipboard.writeText("https://ndltk.link/" + value.split("/").pop()); setMessage("Lien copié."); }
    catch { setMessage("La copie n'est pas disponible dans cet aperçu."); }
  }

  return (
    <div className="min-h-screen bg-[#FFF9F3] text-[#18181B] md:flex">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-[#ECE4DA] bg-white p-5 md:flex">
        <Link href="/" className="mb-9 flex items-center gap-2 text-2xl font-extrabold tracking-tight text-[#18181B]"> <span className="grid size-8 place-items-center rounded-xl bg-gradient-to-br from-[#F9A825] via-[#FF6A1A] to-[#C1440E] text-white">✦</span> ndeletik<span className="text-[#FF6A1A]">.</span></Link>
        <button className="mb-8 flex items-center gap-3 rounded-xl border border-[#ECE4DA] p-3 text-left"><span className="grid size-9 place-items-center rounded-lg bg-[#FFF0E4] font-bold text-[#A9360B]">Y</span><span className="flex-1"><b className="block text-xs">Yekola Business</b><small className="text-[11px] text-[#71717A]">Espace personnel</small></span><ChevronDown size={15}/></button>
        <p className="mb-3 px-2 text-[10px] font-bold tracking-widest text-[#A49B93]">ESPACE DE TRAVAIL</p>
        <nav className="grid gap-1 text-sm">
          {navItems.map(([Icon,label]) => <button key={String(label)} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-left ${label==="Vue d’ensemble"?"bg-[#FFF0E4] font-semibold text-[#A9360B]":"text-[#71717A] hover:bg-[#F6F0E9]"}`}><Icon size={18}/>{label}</button>)}
        </nav>
        <div className="mt-auto rounded-2xl border border-[#FFE7CE] bg-gradient-to-br from-[#FFF5DF] to-[#FFF0E8] p-4"><Zap className="mb-3 text-[#C1440E]" size={20}/><b className="text-xs">Passe à la vitesse supérieure</b><p className="my-2 text-xs leading-5 text-[#817970]">Débloque tout le potentiel de Ndeletik.</p><button className="text-xs font-semibold text-[#C1440E]" onClick={() => setMessage("Les offres arrivent bientôt.")}>Découvrir les offres ↗</button></div>
        <div className="mt-4 flex items-center gap-3 border-t border-[#ECE4DA] pt-4"><span className="grid size-9 place-items-center rounded-full bg-[#F3E4DC] text-xs font-bold text-[#9D4B2B]">AY</span><span className="flex-1"><b className="block text-xs">Alvine Yoka</b><small className="text-[10px] text-[#71717A]">Offre gratuite</small></span><MoreHorizontal size={18}/></div>
        <p className="pt-3 text-center text-[10px] text-[#A49B93]">Ndeletik by <b>Yekola Business</b></p>
      </aside>

      <section className="min-w-0 flex-1">
        <header className="sticky top-0 z-10 flex h-[68px] items-center justify-between border-b border-[#ECE4DA] bg-white/95 px-5 backdrop-blur md:px-10">
          <p className="text-xs text-[#71717A]">Espace de travail <span className="px-2">/</span><b className="text-[#18181B]">Vue d’ensemble</b></p>
          <div className="flex items-center gap-4"><label className="flex h-9 w-48 items-center gap-2 rounded-xl border border-[#ECE4DA] px-3 text-[#71717A]"><Search size={15}/><input className="w-full min-w-0 bg-transparent text-xs outline-none" placeholder="Rechercher..." value={search} onChange={(e)=>setSearch(e.target.value)}/></label><button aria-label="Notifications" onClick={()=>setMessage("Aucune nouvelle notification.")}><Bell size={18}/></button><CircleHelp size={18} className="text-[#71717A]"/></div>
        </header>
        <main className="mx-auto max-w-[1400px] p-5 md:p-10">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><p className="mb-2 flex items-center gap-2 text-[10px] font-bold tracking-widest text-[#C1440E]"><Sparkles size={14}/> TON ESPACE, TES POSSIBILITÉS</p><h1 className="font-display text-3xl font-extrabold tracking-tight">Bonjour Alvine <span className="text-[#F9A825]">✦</span></h1><p className="mt-2 text-sm text-[#71717A]">Voici ce qui se passe avec ton univers digital.</p></div><Button leadingIcon={<Plus size={17}/>} onClick={()=>setShowForm(true)}>Créer un lien</Button></div>

          <div className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {statItems.map(([label,value,suffix,Icon],i)=><Card key={String(label)}><div className="flex items-center justify-between text-xs text-[#71717A]"><span>{label}</span><span className="grid size-9 place-items-center rounded-xl bg-[#FFF0E4] text-[#C1440E]"><Icon size={18}/></span></div><p className="my-3 font-display text-3xl font-extrabold">{value}<small className="ml-1 text-sm font-medium text-[#A49B93]">{suffix}</small></p><div className="flex items-center gap-2 text-[11px] text-[#71717A]"><Badge variant={i===0?"neutral":"success"}>{i===0?"En activité":"+18,2 %"}</Badge>{i===0?"sur ton compte":"ce mois-ci"}</div></Card>)}
          </div>

          <div className="mb-5 grid gap-4 xl:grid-cols-[1.7fr_1fr]">
            <Card><CardHeader><div><CardTitle>Activité de tes liens</CardTitle><CardDescription>Les clics sur l’ensemble de tes liens</CardDescription></div><Button size="sm" variant="outline" trailingIcon={<ChevronDown size={14}/>}>7 derniers jours</Button></CardHeader><div className="mb-2 flex items-center gap-3"><b className="font-display text-2xl">8 942</b><Badge variant="success"><ArrowUpRight size={12}/> 18,2 %</Badge><small className="text-[#71717A]">clics au total</small></div><div className="h-44 w-full"><svg viewBox="0 0 620 170" className="h-full w-full" preserveAspectRatio="none" role="img" aria-label="Courbe illustrative des clics"><defs><linearGradient id="fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#FF6A1A" stopOpacity=".2"/><stop offset="1" stopColor="#FF6A1A" stopOpacity="0"/></linearGradient></defs>{[20,55,90,125,160].map(y=><line key={y} x1="0" x2="620" y1={y} y2={y} stroke="#ECE4DA" strokeDasharray="4 5"/>)}<path d="M0 128 C35 119 42 103 88 111 S145 129 177 91 S225 101 265 75 S315 87 355 62 S410 86 443 51 S493 65 532 30 S582 51 620 17 L620 170 L0 170Z" fill="url(#fill)"/><path d="M0 128 C35 119 42 103 88 111 S145 129 177 91 S225 101 265 75 S315 87 355 62 S410 86 443 51 S493 65 532 30 S582 51 620 17" fill="none" stroke="#FF6A1A" strokeWidth="3" strokeLinecap="round"/></svg></div><div className="flex justify-between text-[10px] text-[#A49B93]"><span>Lun. 22</span><span>Mar. 23</span><span>Mer. 24</span><span>Jeu. 25</span><span>Ven. 26</span><span>Sam. 27</span><span>Dim. 28</span></div></Card>
            <Card><CardHeader><div><CardTitle>D’où viennent tes clics ?</CardTitle><CardDescription>Répartition par source</CardDescription></div><MoreHorizontal size={18}/></CardHeader><div className="mx-auto my-4 grid size-36 place-items-center rounded-full" style={{background:"conic-gradient(#FF6A1A 0 42%,#F9A825 42% 73%,#6D91D7 73% 91%,#F1E6DA 91%)"}}><div className="grid size-28 place-items-center rounded-full bg-white"><b className="text-center font-display text-xl">8 942<small className="block text-xs font-normal text-[#71717A]">clics</small></b></div></div><div className="grid grid-cols-2 gap-3 text-xs text-[#71717A]">{[["Instagram","42%","#FF6A1A"],["WhatsApp","31%","#F9A825"],["Direct","18%","#6D91D7"],["Autres","9%","#F1E6DA"]].map(([n,v,c])=><div key={n} className="flex items-center gap-2"><i className="size-2 rounded-full" style={{background:c}}/>{n}<b className="ml-auto text-[#18181B]">{v}</b></div>)}</div></Card>
          </div>

          <Card><CardHeader><div><CardTitle>Liens récemment créés</CardTitle><CardDescription>Retrouve et gère tes liens en un clin d’œil.</CardDescription></div><Button variant="outline" size="sm">Filtrer</Button></CardHeader><div className="overflow-x-auto"><table className="w-full min-w-[650px] text-left text-xs"><thead className="border-b border-[#ECE4DA] text-[10px] tracking-wider text-[#A49B93]"><tr><th className="py-3">LIEN</th><th>CLICS</th><th>ÉVOLUTION</th><th>STATUT</th><th/></tr></thead><tbody>{filtered.map((item)=><tr key={item.name} className="border-b border-[#F6F0E9] last:border-0"><td className="py-3"><b className="block">{item.name}</b><small className="text-[#71717A]">{item.url}</small></td><td>{item.clicks}</td><td><span className="inline-flex items-center gap-1 text-green-700"><ArrowUpRight size={13}/> +12,4 %</span></td><td><Badge variant={item.active?"success":"warning"} dot>{item.active?"Actif":"Brouillon"}</Badge></td><td><div className="flex justify-end gap-2"><button aria-label="Copier" onClick={()=>copyItem(item.url)}><Copy size={15}/></button><button aria-label="Aperçu" onClick={()=>setMessage("Destination : "+item.url)}><ExternalLink size={15}/></button><MoreHorizontal size={16}/></div></td></tr>)}{filtered.length===0&&<tr><td colSpan={5} className="py-8 text-center text-[#71717A]">Aucun lien trouvé.</td></tr>}</tbody></table></div></Card>
          <footer className="flex flex-wrap justify-between gap-3 py-6 text-[10px] text-[#A49B93]"><span>© 2026 Ndeletik. Tous tes liens, un seul espace.</span><span>✦ Fait avec soin par Yekola Business</span></footer>
        </main>
      </section>

      {message&&<div role="status" className="fixed bottom-5 right-5 z-30 flex items-center gap-3 rounded-xl bg-[#18181B] px-4 py-3 text-xs text-white shadow-xl"><Check size={16} className="text-green-300"/>{message}<button onClick={()=>setMessage("")}><X size={14}/></button></div>}
      {showForm&&<div className="fixed inset-0 z-40 grid place-items-center bg-black/40 p-4" onClick={()=>setShowForm(false)}><form className="grid w-full max-w-md gap-4 rounded-2xl bg-white p-6 shadow-2xl" onSubmit={addItem} onClick={e=>e.stopPropagation()}><div><p className="text-[10px] font-bold tracking-widest text-[#C1440E]">NOUVEAU LIEN</p><h2 className="mt-2 font-display text-xl font-bold">Crée ton premier lien</h2><p className="mt-1 text-xs text-[#71717A]">Ajoute une destination à ton espace Ndeletik.</p></div><label className="grid gap-2 text-xs font-semibold">Nom du lien<input required value={name} onChange={e=>setName(e.target.value)} placeholder="Ma boutique en ligne" className="h-11 rounded-xl border border-[#ECE4DA] px-3 font-normal outline-none focus:border-[#FF6A1A]"/></label><label className="grid gap-2 text-xs font-semibold">URL de destination<input required type="url" value={url} onChange={e=>setUrl(e.target.value)} placeholder="https://exemple.com" className="h-11 rounded-xl border border-[#ECE4DA] px-3 font-normal outline-none focus:border-[#FF6A1A]"/></label><div className="flex justify-end gap-2"><Button type="button" variant="outline" onClick={()=>setShowForm(false)}>Annuler</Button><Button type="submit" leadingIcon={<Plus size={16}/>}>Ajouter le lien</Button></div></form></div>}
    </div>
  );
}
