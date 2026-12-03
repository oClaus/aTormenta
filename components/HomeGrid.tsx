"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Corners, SearchGlyph, EmptyResults } from "@/components/Grimorio";

export type HomeTheme = { id: string; title: string; icon: string; href?: string; count?: string; keywords?: string };

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/* Carta do tema: a arte cobre a janela inteira, sem recorte de fundo */
function ThemeCard({ theme }: { theme: HomeTheme }) {
  return (
    <Link
      href={theme.href || `/${theme.id}`}
      className="group relative mt-7 block rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgb(var(--gilt-rgb))] focus-visible:ring-offset-2 focus-visible:ring-offset-[rgb(var(--bg-rgb))]"
    >
      <div className="rpg-frame card-grain relative h-full flex flex-col rounded-sm bg-[rgb(var(--bg-card-rgb))] p-2 transition-all duration-300 sm:group-hover:-translate-y-1.5 group-hover:shadow-[0_10px_34px_rgba(var(--accent-rgb),0.25)]">
        <Corners className="opacity-60 group-hover:opacity-100 transition-opacity" />

        <div className="crest z-20">
          <span>{theme.title.charAt(0)}</span>
        </div>

        <div className="relative aspect-[10/11] w-full overflow-hidden rounded-t-[2px] bg-[rgb(var(--bg-inset-rgb))]">
          <img
            src={theme.icon}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover opacity-95 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-100"
          />
          <div className="absolute inset-0 shadow-[inset_0_0_28px_rgba(0,0,0,0.45)] pointer-events-none" />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[rgb(var(--bg-card-rgb))] to-transparent pointer-events-none" />
        </div>

        <div className="relative z-10 -mt-5 px-0.5">
          <h3 className="rpg-ribbon font-display text-center">
            <span className="text-sm sm:text-base font-bold leading-tight tracking-wide">{theme.title}</span>
          </h3>
        </div>
        <p className="mt-2 mb-1 min-h-[1.25rem] text-center font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-950/55 group-hover:text-amber-950/80 transition-colors">
          {theme.count ?? " "}
        </p>
      </div>
    </Link>
  );
}

export default function HomeGrid({ themes }: { themes: HomeTheme[] }) {
  const [search, setSearch] = useState("");
  const term = norm(search.trim());
  const sorted = useMemo(() => [...themes].sort((a, b) => a.title.localeCompare(b.title, "pt-BR")), [themes]);
  const list = term ? sorted.filter((t) => norm(`${t.title} ${t.keywords ?? ""}`).includes(term)) : sorted;

  return (
    <>
      <div className="mx-auto mb-6 max-w-2xl">
        <label htmlFor="busca-inicio" className="sr-only">Buscar no compêndio</label>
        <div className="relative">
          <input
            id="busca-inicio"
            type="search"
            placeholder="Buscar: raças, armas, magias, ficha..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-5 pr-12 py-3.5 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/40 rounded text-lg text-amber-950/90 placeholder-amber-900/45 focus:outline-none focus:border-[rgb(var(--gilt-rgb))] focus:ring-1 focus:ring-[rgb(var(--accent-rgb))]/50 transition-colors"
          />
          <SearchGlyph className="absolute right-4 top-1/2 -translate-y-1/2 text-[rgb(var(--gilt-rgb))]/70" />
        </div>
        <p className="mt-2 text-center text-sm text-amber-950/55" aria-live="polite">
          {term ? `${list.length} de ${sorted.length} seções` : `${sorted.length} seções`}
        </p>
      </div>

      {list.length === 0 ? (
        <div className="mt-6">
          <EmptyResults>Nada encontrado com “{search}”.</EmptyResults>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-x-3 gap-y-2 sm:gap-x-6 sm:gap-y-4">
          {list.map((t) => (
            <ThemeCard key={t.id} theme={t} />
          ))}
        </div>
      )}
    </>
  );
}
