"use client";

import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, Check, ChevronDown,
  CircleHelp, Copy, ExternalLink, Filter, Folder, LayoutDashboard,
  Link2, Menu, MoreHorizontal, Plus, Search, Settings, Sparkles,
  Users, X, Zap, ChartNoAxesCombined, QrCode, Globe2,
} from "lucide-react";
import { Badge, Button, Card, CardDescription, CardHeader, CardTitle } from "@/components/ui";

type Item = {
  id: number;
  name: string;
  url: string;
  clicks: string;
  active: boolean;
};

const navItems: Array<{ label: string; icon: LucideIcon; href: string }> = [
  { label: "Vue d’ensemble", icon: LayoutDashboard, href: "/app" },
  { label: "Mes profils", icon: Users, href: "/app/profiles" },
  { label: "Mes liens", icon: Link2, href: "/app/links" },
  { label: "Dossiers", icon: Folder, href: "/app/folders" },
  { label: "Statistiques", icon: ChartNoAxesCombined, href: "/app/analytics" },
];

const initialItems: Item[] = [
  { id: 1, name: "Ma boutique en ligne", url: "shop.alvineyoka.com", clicks: "2 481", active: true },
  { id: 2, name: "Rejoindre ma communauté", url: "wa.me/242060000000", clicks: "1 204", active: true },
  { id: 3, name: "Mon dernier contenu", url: "youtube.com/@alvine", clicks: "876", active: true },
  { id: 4, name: "Prendre rendez-vous", url: "cal.com/alvine", clicks: "392", active: false },
];

const sources = [
  { name: "Instagram", value: "42%", color: "#F97316" },
  { name: "WhatsApp", value: "31%", color: "#EAB308" },
  { name: "Direct", value: "18%", color: "#6386C8" },
  { name: "Autres", value: "9%", color: "#D8D1C8" },
];

function IconTile({ children }: { children: ReactNode }) {
  return <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#FFF1E6] text-[#B94B19]">{children}</span>;
}

function StatCard({
  label, value, suffix, detail, icon: Icon, trend = "+18,2 %", trendDown = false,
}: {
  label: string; value: string; suffix?: string; detail: string;
  icon: LucideIcon; trend?: string; trendDown?: boolean;
}) {
  return (
    <Card className="min-w-0 p-4 sm:p-5">
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs font-medium text-[#77736D] sm:text-sm">{label}</p>
        <IconTile><Icon size={17} /></IconTile>
      </div>
      <div className="mt-3 flex items-baseline gap-1">
        <p className="font-display text-[1.8rem] font-bold leading-none tracking-tight text-[#20211F] sm:text-3xl">{value}</p>
        {suffix && <span className="text-xs font-medium text-[#99938B]">{suffix}</span>}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {label === "Profils actifs" ? (
          <Badge variant="neutral">En activité</Badge>
        ) : (
          <span className={`inline-flex items-center gap-1 text-[11px] font-semibold ${trendDown ? "text-[#B45336]" : "text-[#278052]"}`}>
            {trendDown ? <ArrowDownRight size={13} /> : <ArrowUpRight size={13} />}{trend}
          </span>
        )}
        <span className="text-[11px] text-[#969087]">{detail}</span>
      </div>
    </Card>
  );
}

function ActivityChart() {
  return (
    <div className="min-w-0">
      <div className="mb-3 flex flex-wrap items-end gap-2">
        <strong className="font-display text-2xl font-bold tracking-tight text-[#20211F] sm:text-[1.75rem]">8 942</strong>
        <Badge variant="success"><ArrowUpRight size={12} />18,2 %</Badge>
        <span className="pb-0.5 text-xs text-[#8A857D]">clics au total</span>
      </div>
      <div className="h-40 w-full sm:h-48">
        <svg viewBox="0 0 640 190" className="h-full w-full overflow-visible" preserveAspectRatio="none" role="img" aria-label="Évolution illustrative des clics sur les sept derniers jours">
          <defs>
            <linearGradient id="ndeletik-chart-fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#F47735" stopOpacity=".2" />
              <stop offset="100%" stopColor="#F47735" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[24, 64, 104, 144, 184].map((y) => <line key={y} x1="0" x2="640" y1={y} y2={y} stroke="#EEE9E2" strokeDasharray="3 6" />)}
          <path d="M0 145 C35 137 44 119 86 126 S142 145 180 105 S229 115 270 88 S320 103 360 76 S412 98 450 63 S503 78 542 39 S595 61 640 24 L640 190 L0 190Z" fill="url(#ndeletik-chart-fill)" />
          <path d="M0 145 C35 137 44 119 86 126 S142 145 180 105 S229 115 270 88 S320 103 360 76 S412 98 450 63 S503 78 542 39 S595 61 640 24" fill="none" stroke="#F47735" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      </div>
      <div className="mt-1 flex justify-between text-[10px] text-[#A39C92]">
        <span>Lun. 22</span><span>Mar. 23</span><span className="hidden min-[390px]:inline">Mer. 24</span><span>Jeu. 25</span><span className="hidden min-[390px]:inline">Ven. 26</span><span>Sam. 27</span><span>Dim. 28</span>
      </div>
    </div>
  );
}

function SourceBreakdown() {
  return (
    <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center">
      <div className="mx-auto grid size-36 shrink-0 place-items-center rounded-full sm:size-40" style={{ background: "conic-gradient(#F47735 0 42%, #EAB308 42% 73%, #6386C8 73% 91%, #D8D1C8 91% 100%)" }}>
        <div className="grid size-[6.7rem] place-items-center rounded-full bg-white sm:size-[7.5rem]">
          <div className="text-center"><strong className="font-display text-xl font-bold">8 942</strong><span className="block text-[11px] text-[#89837A]">clics</span></div>
        </div>
      </div>
      <div className="grid flex-1 grid-cols-2 gap-x-4 gap-y-3">
        {sources.map((source) => (
          <div key={source.name} className="flex min-w-0 items-center gap-2 text-xs text-[#77736D]">
            <span className="size-2 shrink-0 rounded-full" style={{ background: source.color }} />
            <span className="truncate">{source.name}</span>
            <strong className="ml-auto text-[#292A28]">{source.value}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function WorkspacePreview() {
  const [items, setItems] = useState(initialItems);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [message, setMessage] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [period, setPeriod] = useState("7 derniers jours");

  const filtered = useMemo(
    () => items.filter((item) => (item.name + item.url).toLowerCase().includes(search.toLowerCase())),
    [items, search],
  );

  function addItem(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanUrl = url.trim().replace(/^https?:\/\//, "");
    setItems((current) => [{ id: Date.now(), name: name.trim(), url: cleanUrl, clicks: "0", active: false }, ...current]);
    setName("");
    setUrl("");
    setShowForm(false);
    setMessage("Ton lien a été ajouté à la liste.");
  }

  async function copyItem(item: Item) {
    try {
      await navigator.clipboard.writeText("https://ndltk.link/" + item.id);
      setMessage("Lien court copié.");
    } catch {
      setMessage("La copie n'est pas disponible dans cet aperçu.");
    }
  }

  const activeNav = navItems[0];

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#20211F] md:flex">
      <aside className="hidden w-[248px] shrink-0 flex-col border-r border-[#EAE5DD] bg-white px-5 py-6 md:flex">
        <Link href="/" className="mb-10 flex items-center gap-2.5 px-1 text-[1.45rem] font-extrabold tracking-tight text-[#20211F]">
          <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-[#F9A825] via-[#FF6A1A] to-[#C1440E] text-lg text-white shadow-sm">✦</span>
          ndeletik<span className="ml-[-8px] text-[#F47735]">.</span>
        </Link>

        <button className="mb-8 flex w-full items-center gap-3 rounded-2xl border border-[#EEE9E2] bg-[#FFFEFC] p-3 text-left transition hover:border-[#E7C5AE]">
          <span className="grid size-10 place-items-center rounded-xl bg-[#FFF0E4] font-bold text-[#A9360B]">Y</span>
          <span className="min-w-0 flex-1"><b className="block truncate text-xs">Yekola Business</b><small className="mt-0.5 block text-[11px] text-[#89837A]">Espace personnel</small></span>
          <ChevronDown size={15} className="text-[#8D877F]" />
        </button>

        <p className="mb-3 px-3 text-[10px] font-bold tracking-[.16em] text-[#A39C92]">ESPACE DE TRAVAIL</p>
        <nav className="grid gap-1" aria-label="Navigation principale">
          {navItems.map(({ label, icon: Icon, href }, index) => (
            <Link key={label} href={href} aria-current={index === 0 ? "page" : undefined} className={`flex min-h-11 items-center gap-3 rounded-xl px-3 text-[13px] transition ${index === 0 ? "bg-[#FFF1E6] font-semibold text-[#A94416]" : "text-[#77736D] hover:bg-[#F8F5F0] hover:text-[#292A28]"}`}>
              <Icon size={17} strokeWidth={1.8} />{label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto rounded-2xl border border-[#F3E2D1] bg-gradient-to-br from-[#FFF7E8] to-[#FFF1E8] p-4">
          <span className="mb-3 grid size-9 place-items-center rounded-xl bg-white/80 text-[#B94B19]"><Zap size={18} /></span>
          <b className="text-xs">Passe à la vitesse supérieure</b>
          <p className="my-2 text-[11px] leading-5 text-[#82796F]">Débloque tout le potentiel de Ndeletik.</p>
          <button className="text-xs font-semibold text-[#A94416]" onClick={() => setMessage("Les offres seront bientôt disponibles.")}>Découvrir les offres <ArrowUpRight className="inline" size={13} /></button>
        </div>

        <div className="mt-5 flex items-center gap-3 border-t border-[#EEE9E2] pt-5">
          <span className="grid size-9 place-items-center rounded-full bg-[#F3E6DC] text-xs font-bold text-[#9D4B2B]">AY</span>
          <span className="min-w-0 flex-1"><b className="block text-xs">Alvine Yoka</b><small className="text-[10px] text-[#89837A]">Offre gratuite</small></span>
          <button aria-label="Options du compte" onClick={() => setMessage("Les paramètres du compte arrivent bientôt.")}><MoreHorizontal size={18} className="text-[#89837A]" /></button>
        </div>
      </aside>

      <section className="min-w-0 flex-1 pb-24 md:pb-0">
        <header className="sticky top-0 z-20 flex h-[62px] items-center justify-between border-b border-[#EAE5DD] bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:px-9">
          <div className="flex min-w-0 items-center gap-2 text-xs">
            <span className="truncate text-[#969087]">Espace de travail</span>
            <span className="text-[#C7C0B7]">/</span>
            <span className="truncate font-semibold text-[#292A28]">Vue d’ensemble</span>
          </div>
          <div className="ml-3 flex shrink-0 items-center gap-2 sm:gap-3">
            <label className="hidden h-9 w-52 items-center gap-2 rounded-xl border border-[#EEE9E2] bg-[#FCFBF9] px-3 text-[#89837A] sm:flex lg:w-60">
              <Search size={15} />
              <input className="w-full min-w-0 bg-transparent text-xs text-[#292A28] outline-none placeholder:text-[#A39C92]" placeholder="Rechercher un lien..." value={search} onChange={(event) => setSearch(event.target.value)} />
              <kbd className="rounded border border-[#EAE5DD] px-1 text-[9px]">⌘ K</kbd>
            </label>
            <button className="grid size-9 place-items-center rounded-xl text-[#77736D] transition hover:bg-[#F7F4EF]" aria-label="Notifications" onClick={() => setMessage("Aucune nouvelle notification.")}><Bell size={17} /></button>
            <button className="hidden size-9 place-items-center rounded-xl text-[#77736D] transition hover:bg-[#F7F4EF] sm:grid" aria-label="Aide" onClick={() => setMessage("Centre d'aide bientôt disponible.")}><CircleHelp size={17} /></button>
            <button className="grid size-9 place-items-center rounded-xl text-[#77736D] hover:bg-[#F7F4EF] md:hidden" aria-label="Ouvrir le menu" onClick={() => setMobileMenuOpen((open) => !open)}><Menu size={19} /></button>
          </div>
        </header>

        {mobileMenuOpen && (
          <div className="fixed inset-x-3 top-[70px] z-30 rounded-2xl border border-[#EAE5DD] bg-white p-2 shadow-xl md:hidden">
            {navItems.map(({ label, icon: Icon, href }, index) => (
              <Link key={label} href={href} onClick={() => setMobileMenuOpen(false)} className={`flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm ${index === 0 ? "bg-[#FFF1E6] font-semibold text-[#A94416]" : "text-[#77736D]"}`}><Icon size={17} />{label}</Link>
            ))}
          </div>
        )}

        <main className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 sm:py-8 lg:px-9 lg:py-10">
          <div className="mb-6 flex flex-col gap-4 sm:mb-7 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
              <p className="mb-2 flex items-center gap-2 text-[10px] font-bold tracking-[.15em] text-[#B94B19]"><Sparkles size={13} />TON ESPACE, TES POSSIBILITÉS</p>
              <h1 className="font-display text-[1.8rem] font-bold leading-tight tracking-tight sm:text-3xl">Bonjour Alvine <span className="text-[#E9A52D]">✦</span></h1>
              <p className="mt-1.5 text-xs leading-5 text-[#827D75] sm:text-sm">Voici ce qui se passe avec ton univers digital.</p>
            </div>
            <Button className="w-full shrink-0 sm:w-auto" leadingIcon={<Plus size={17} />} onClick={() => setShowForm(true)}>Créer un lien</Button>
          </div>

          <section aria-label="Indicateurs clés" className="mb-5 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
            <StatCard label="Profils actifs" value="3" suffix="/ 5" detail="sur ton compte" icon={Users} />
            <StatCard label="Liens créés" value={String(items.length + 28)} detail="ce mois-ci" icon={Link2} />
            <StatCard label="Clics enregistrés" value="8 942" detail="ce mois-ci" icon={Activity} />
            <StatCard label="Ton engagement" value="24,8" suffix="%" detail="ce mois-ci" icon={Zap} />
          </section>

          <section className="mb-5 grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1.65fr)_minmax(300px,1fr)]">
            <Card className="min-w-0 p-4 sm:p-5">
              <CardHeader className="mb-4">
                <div className="min-w-0"><CardTitle>Activité de tes liens</CardTitle><CardDescription className="text-xs sm:text-sm">Les clics sur l’ensemble de tes liens</CardDescription></div>
                <label className="relative shrink-0">
                  <select aria-label="Période du graphique" value={period} onChange={(event) => setPeriod(event.target.value)} className="h-9 max-w-[132px] appearance-none rounded-xl border border-[#EAE5DD] bg-white py-1 pl-3 pr-8 text-[10px] font-semibold text-[#5F5B55] outline-none focus:border-[#E9A16E] sm:max-w-none sm:text-xs">
                    <option>7 derniers jours</option><option>30 derniers jours</option><option>12 derniers mois</option>
                  </select>
                  <ChevronDown size={13} className="pointer-events-none absolute right-2.5 top-3 text-[#89837A]" />
                </label>
              </CardHeader>
              <ActivityChart />
            </Card>

            <Card className="min-w-0 p-4 sm:p-5">
              <CardHeader className="mb-4"><div><CardTitle>D’où viennent tes clics ?</CardTitle><CardDescription className="text-xs sm:text-sm">Répartition par source</CardDescription></div><button aria-label="Plus d'options" onClick={() => setMessage("Détails des sources bientôt disponibles.")} className="rounded-lg p-1 text-[#89837A] hover:bg-[#F7F4EF]"><MoreHorizontal size={18} /></button></CardHeader>
              <SourceBreakdown />
            </Card>
          </section>

          <Card padding="none" className="min-w-0 overflow-hidden">
            <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div><CardTitle>Liens récemment créés</CardTitle><CardDescription className="text-xs sm:text-sm">Retrouve et gère tes liens en un clin d’œil.</CardDescription></div>
              <div className="flex items-center gap-2">
                <label className="flex h-9 min-w-0 flex-1 items-center gap-2 rounded-xl border border-[#EEE9E2] px-3 text-[#89837A] sm:hidden">
                  <Search size={14} /><input aria-label="Rechercher un lien" className="w-full min-w-0 bg-transparent text-xs outline-none placeholder:text-[#A39C92]" placeholder="Rechercher..." value={search} onChange={(event) => setSearch(event.target.value)} />
                </label>
                <Button size="sm" variant="outline" leadingIcon={<Filter size={14} />} onClick={() => setMessage("Les filtres avancés seront disponibles dans la gestion des liens.")}>Filtrer</Button>
              </div>
            </div>

            <div className="hidden grid-cols-[minmax(0,2fr)_minmax(70px,.7fr)_minmax(90px,.8fr)_minmax(90px,.7fr)_40px] gap-3 border-y border-[#EEE9E2] bg-[#FCFBF9] px-5 py-3 text-[10px] font-bold tracking-[.1em] text-[#999187] sm:grid lg:px-6">
              <span>LIEN</span><span>CLICS</span><span>ÉVOLUTION</span><span>STATUT</span><span />
            </div>

            <div className="divide-y divide-[#F0ECE6]">
              {filtered.map((item) => (
                <div key={item.id} className="flex flex-col gap-3 px-4 py-4 transition hover:bg-[#FFFEFC] sm:grid sm:grid-cols-[minmax(0,2fr)_minmax(70px,.7fr)_minmax(90px,.8fr)_minmax(90px,.7fr)_40px] sm:items-center sm:gap-3 sm:px-5 lg:px-6">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#F8F4EE] text-[#A65A32]"><Globe2 size={16} /></span>
                    <div className="min-w-0"><b className="block truncate text-xs font-semibold text-[#292A28] sm:text-sm">{item.name}</b><span className="mt-1 block truncate text-[11px] text-[#969087]">{item.url}</span></div>
                  </div>
                  <div className="flex items-center justify-between text-xs sm:block"><span className="text-[#999187] sm:hidden">Clics</span><strong className="font-semibold text-[#292A28]">{item.clicks}</strong></div>
                  <div className="flex items-center justify-between text-xs sm:block"><span className="text-[#999187] sm:hidden">Évolution</span><span className="inline-flex items-center gap-1 font-semibold text-[#278052]"><ArrowUpRight size={13} />+12,4 %</span></div>
                  <div className="flex items-center justify-between sm:block"><span className="text-xs text-[#999187] sm:hidden">Statut</span><Badge variant={item.active ? "success" : "warning"} dot>{item.active ? "Actif" : "Brouillon"}</Badge></div>
                  <div className="flex items-center justify-end gap-1 sm:justify-end">
                    <button aria-label={`Copier le lien ${item.name}`} onClick={() => void copyItem(item)} className="grid size-8 place-items-center rounded-lg text-[#77736D] hover:bg-[#F5F1EB] hover:text-[#A94416]"><Copy size={15} /></button>
                    <button aria-label={`Voir ${item.name}`} onClick={() => setMessage("Destination : " + item.url)} className="grid size-8 place-items-center rounded-lg text-[#77736D] hover:bg-[#F5F1EB] hover:text-[#A94416]"><ExternalLink size={15} /></button>
                    <button aria-label={`Options de ${item.name}`} onClick={() => setMessage("Options du lien : " + item.name)} className="grid size-8 place-items-center rounded-lg text-[#77736D] hover:bg-[#F5F1EB]"><MoreHorizontal size={16} /></button>
                  </div>
                </div>
              ))}
              {filtered.length === 0 && <div className="px-5 py-12 text-center"><Search size={20} className="mx-auto mb-2 text-[#B6AEA3]" /><p className="text-sm font-semibold text-[#55514B]">Aucun lien trouvé</p><p className="mt-1 text-xs text-[#999187]">Essaie un autre terme de recherche.</p></div>}
            </div>
            <div className="flex items-center justify-between border-t border-[#EEE9E2] bg-[#FCFBF9] px-4 py-3 sm:px-5">
              <span className="text-[10px] text-[#999187]">{filtered.length} lien{filtered.length > 1 ? "s" : ""} affiché{filtered.length > 1 ? "s" : ""}</span>
              <button className="text-xs font-semibold text-[#A94416] hover:text-[#81320E]" onClick={() => setMessage("La gestion complète des liens arrive dans une prochaine mission.")}>Voir tous les liens <ArrowUpRight className="inline" size={13} /></button>
            </div>
          </Card>

          <footer className="flex flex-col gap-2 py-6 text-[10px] text-[#A39C92] sm:flex-row sm:items-center sm:justify-between">
            <span>© 2026 Ndeletik. Tous tes liens, un seul espace.</span>
            <span>✦ Fait avec soin par Yekola Business</span>
          </footer>
        </main>
      </section>

      <nav aria-label="Navigation mobile" className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-[#EAE5DD] bg-white/95 px-1 pb-[max(env(safe-area-inset-bottom),8px)] pt-2 backdrop-blur-md md:hidden">
        {navItems.map(({ label, icon: Icon }, index) => (
          <button key={label} onClick={() => index === 0 ? window.scrollTo({ top: 0, behavior: "smooth" }) : setMessage(`${label} sera disponible dans une prochaine mission.`)} className={`flex min-w-0 flex-col items-center gap-1 rounded-lg py-1 text-[9px] font-medium ${index === 0 ? "text-[#B94B19]" : "text-[#969087]"}`}>
            <Icon size={18} strokeWidth={index === 0 ? 2.3 : 1.8} /><span className="max-w-full truncate">{label === "Vue d’ensemble" ? "Accueil" : label === "Statistiques" ? "Stats" : label}</span>
          </button>
        ))}
      </nav>

      {message && (
        <div role="status" className="fixed bottom-20 left-4 right-4 z-50 flex items-center gap-3 rounded-xl bg-[#242522] px-4 py-3 text-xs text-white shadow-xl sm:bottom-5 sm:left-auto sm:right-5 sm:max-w-sm">
          <Check size={16} className="shrink-0 text-green-300" /><span className="min-w-0 flex-1">{message}</span><button aria-label="Fermer le message" onClick={() => setMessage("")}><X size={14} /></button>
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 z-40 grid place-items-center bg-[#171815]/45 p-4 backdrop-blur-[2px]" onClick={() => setShowForm(false)}>
          <form className="grid w-full max-w-md gap-4 rounded-3xl border border-[#EEE9E2] bg-white p-5 shadow-2xl sm:p-7" onSubmit={addItem} onClick={(event) => event.stopPropagation()}>
            <div className="flex items-start justify-between gap-3">
              <div><p className="text-[10px] font-bold tracking-[.15em] text-[#B94B19]">NOUVEAU LIEN</p><h2 className="mt-2 font-display text-xl font-bold tracking-tight">Crée un lien</h2><p className="mt-1 text-xs leading-5 text-[#827D75]">Ajoute une destination à ton espace Ndeletik.</p></div>
              <button type="button" aria-label="Fermer" onClick={() => setShowForm(false)} className="grid size-9 place-items-center rounded-xl text-[#89837A] hover:bg-[#F7F4EF]"><X size={17} /></button>
            </div>
            <label className="grid gap-2 text-xs font-semibold text-[#494640]">Nom du lien<input required maxLength={60} value={name} onChange={(event) => setName(event.target.value)} placeholder="Ma boutique en ligne" className="h-11 rounded-xl border border-[#EAE5DD] px-3 font-normal outline-none transition focus:border-[#E9A16E] focus:ring-2 focus:ring-[#FCE7D8]" /></label>
            <label className="grid gap-2 text-xs font-semibold text-[#494640]">URL de destination<input required type="url" value={url} onChange={(event) => setUrl(event.target.value)} placeholder="https://exemple.com" className="h-11 rounded-xl border border-[#EAE5DD] px-3 font-normal outline-none transition focus:border-[#E9A16E] focus:ring-2 focus:ring-[#FCE7D8]" /></label>
            <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end"><Button type="button" variant="outline" onClick={() => setShowForm(false)}>Annuler</Button><Button type="submit" leadingIcon={<Plus size={16} />}>Ajouter le lien</Button></div>
          </form>
        </div>
      )}
    </div>
  );
}
