"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Link2, Palette, Settings, Sparkles } from "lucide-react";
import type { ReactNode } from "react";

const navigation = [
  { label: "Liens", shortLabel: "Liens", href: "/app/links", icon: Link2 },
  { label: "Apparence", shortLabel: "Style", href: "/app/appearance", icon: Palette },
  { label: "Statistiques", shortLabel: "Stats", href: "/app/analytics", icon: BarChart3 },
  { label: "Paramètres", shortLabel: "Réglages", href: "/app/settings", icon: Settings },
];

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(href + "/");
}

export default function WorkspaceLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#20211F] md:flex">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-[#E8E5DF] bg-white px-5 py-7 md:flex">
        <Link href="/app/links" className="mb-12 flex items-center gap-2.5 px-1 text-2xl font-extrabold tracking-tight text-[#20211F]">
          <span className="grid size-9 place-items-center rounded-xl bg-[#173E36] text-lg text-white">✦</span>
          ndeletik<span className="text-[#F47735]">.</span>
        </Link>
        <p className="mb-3 px-3 text-[10px] font-bold tracking-[.16em] text-[#A39C92]">ESPACE DE TRAVAIL</p>
        <nav aria-label="Navigation principale" className="grid gap-1">
          {navigation.map(({ label, href, icon: Icon }) => {
            const active = isActive(pathname, href);
            return (
              <Link key={href} href={href} aria-current={active ? "page" : undefined} className={`flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors ${active ? "bg-[#EAF1ED] text-[#173E36]" : "text-[#77736D] hover:bg-[#F7F5F1] hover:text-[#292A28]"}`}>
                <Icon size={19} strokeWidth={active ? 2.2 : 1.8} />{label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto border-t border-[#EEE9E2] pt-5 text-xs text-[#89837A]">Yekola Business · Espace personnel</div>
      </aside>

      <div className="min-w-0 flex-1 md:ml-64">
        <main className="min-h-screen pb-20 md:pb-0">{children}</main>
      </div>

      <nav aria-label="Navigation mobile" className="fixed inset-x-0 bottom-0 z-40 grid h-16 grid-cols-4 border-t border-[#E8E5DF] bg-white/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden">
        {navigation.map(({ shortLabel, href, icon: Icon }) => {
          const active = isActive(pathname, href);
          return (
            <Link key={href} href={href} aria-current={active ? "page" : undefined} className={`flex min-w-0 flex-col items-center justify-center gap-1 rounded-xl text-[10px] font-medium transition-colors active:scale-[0.98] ${active ? "text-[#173E36]" : "text-[#858078]"}`}>
              <Icon size={20} strokeWidth={active ? 2.3 : 1.8} />
              <span className="max-w-full truncate">{shortLabel}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
