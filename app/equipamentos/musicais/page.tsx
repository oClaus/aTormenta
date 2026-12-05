"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import { music } from "@/data/music";
import { Gear } from "@/types/gear";
import { getOriginGroup } from "@/types/power";
import ThemeToggle from "@/components/ThemeToggle";
import {
  RichText,
  PageTitle,
  CatalogToolbar,
  ResultsHeading,
  EmptyResults,
  RulesModal,
  useRulesModal,
  SiteFooter,
  type RuleChapter,
} from "@/components/Grimorio";

/* ------------------------------------------------------------------ */
/* Constantes                                                          */
/* ------------------------------------------------------------------ */

const ORIGINS = Array.from(new Set(music.map((i) => getOriginGroup(i.origin)))).sort((a, b) => a.localeCompare(b, "pt-BR"));

/* Valor vazio ou só um traço: mostra "—" sem etiqueta */
const has = (v?: string) => !!v && !["-", "—", "–"].includes(v.trim());

/* ------------------------------------------------------------------ */
/* Glifo                                                               */
/* ------------------------------------------------------------------ */

/* Alaúde */
function ItemGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M13.5 10.5a5 5 0 1 0 0 7.1 5 5 0 0 0 0-7.1z" />
      <path d="M13.5 10.5 20 4M18 2.5l3.5 3.5" />
      <circle cx="10" cy="14" r="1.3" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Regras (texto preservado)                                           */
/* ------------------------------------------------------------------ */

const CHAPTERS: RuleChapter[] = [
  {
    id: "regras-instrumentos",
    chip: "Instrumentos musicais",
    title: "Instrumentos Musicais",
    content: () => (
      <>
        <p className="italic">Alguns itens da categoria ferramentas são instrumentos musicais. Tais itens são de grande importância para bardos e possuem as regras a seguir:</p>
        <ul className="space-y-4">
          {[
            "Você precisa empunhar um instrumento musical com as duas mãos para receber seus benefícios e para usar Músicas de Bardo.",
            "Instrumentos musicais podem ser usados como esotéricos por bardos (permitindo que lance magias usando a mão que empunha o instrumento).",
            "Instrumentos musicais podem receber melhorias de ferramentas (contam como itens ligados a Atuação) e de esotéricos (mas afetam apenas magias lançadas por bardos).",
          ].map((t) => (
            <li key={t} className="flex items-start gap-2.5">
              <span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </>
    ),
  },
];

const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export default function InstrumentosMusicaisPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [originFilter, setOriginFilter] = useState("todos");
  const rules = useRulesModal(CHAPTER_IDS);

  const filtered = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return music
      .filter(
        (item) =>
          (!term ||
            item.name.toLowerCase().includes(term) ||
            item.origin.toLowerCase().includes(term) ||
            item.description.toLowerCase().includes(term)) &&
          (originFilter === "todos" || getOriginGroup(item.origin) === originFilter)
      )
      .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  }, [searchTerm, originFilter]);

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">

      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      {/* Cabeçalho com o caminho Início / Equipamentos / Instrumentos Musicais */}
      <header className="relative z-10 w-full px-4 py-4 sm:p-6 border-b-4 border-double border-[rgb(var(--gilt-rgb))]/40 bg-[rgb(var(--bg-card-rgb))]/90 backdrop-blur-md shadow-sm font-serif">
        <div className="w-full sm:px-4 flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4">
          <Link href="/" className="inline-block group">
            <span
              className="block font-display text-3xl sm:text-4xl font-bold tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-b from-red-700 via-red-800 to-red-950 drop-shadow-sm transition-all group-hover:brightness-125"
              style={{ textShadow: "0 1px 2px rgba(var(--bg-rgb),0.1)" }}
            >
              a-Tormenta
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <nav aria-label="Navegação" className="font-display flex items-center flex-wrap gap-x-3 gap-y-1 text-sm font-bold tracking-widest uppercase">
              <Link href="/" className="text-amber-950/70 hover:text-amber-950 transition-colors">Início</Link>
              <span className="text-[rgb(var(--gilt-rgb))]/60" aria-hidden="true">/</span>
              <Link href="/equipamentos" className="text-amber-950/70 hover:text-amber-950 transition-colors">Equipamentos</Link>
              <span className="text-[rgb(var(--gilt-rgb))]/60" aria-hidden="true">/</span>
              <span className="text-heading" aria-current="page">Instrumentos Musicais</span>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Instrumentos Musicais</PageTitle>

        <CatalogToolbar
          searchId="busca-musicais"
          searchLabel="Buscar instrumento"
          placeholder="Buscar por nome, descrição ou origem..."
          searchTerm={searchTerm}
          onSearch={setSearchTerm}
          origins={ORIGINS}
          originFilter={originFilter}
          onOrigin={setOriginFilter}
          onOpenRules={rules.openRules}
        />

        <ResultsHeading>
          {filtered.length} {filtered.length === 1 ? "Instrumento Encontrado" : "Instrumentos Encontrados"}
        </ResultsHeading>

        {filtered.length === 0 ? (
          <EmptyResults>Nenhum item encontrado com os filtros aplicados.</EmptyResults>
        ) : (
          <>
            {/* Celular: verbetes */}
            <div className="md:hidden space-y-3 mb-16">
              {filtered.map((item) => (
                <GearEntry key={item.id} item={item} />
              ))}
            </div>

            {/* Computador: tabela de referência */}
            <div className="hidden md:block rpg-frame rounded-sm overflow-x-auto mb-16">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[rgb(var(--bg-card-rgb))] border-b-2 border-[rgb(var(--gilt-rgb))]/40 font-display text-sm text-amber-950/75">
                    <th scope="col" className="py-3 px-4 font-bold tracking-wide">Item</th>
                    <th scope="col" className="py-3 px-3 font-bold tracking-wide text-center">Espaços</th>
                    <th scope="col" className="py-3 px-4 font-bold tracking-wide text-right">Preço</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((item, i) => (
                    <tr
                      key={item.id}
                      className={`border-b border-[rgb(var(--gilt-rgb))]/10 last:border-b-0 transition-colors hover:bg-[rgb(var(--accent-rgb))]/[0.07] ${i % 2 === 0 ? "bg-[rgb(var(--bg-inset-rgb))]" : "bg-[rgb(var(--bg-card-rgb))]/60"}`}
                    >
                      <td className="py-3 px-4 align-top">
                        <p className="font-display text-base lg:text-lg font-bold text-heading leading-snug flex items-center gap-2">
                          <ItemGlyph className="text-[rgb(var(--gilt-rgb))] w-4 h-4 shrink-0" />
                          {item.name}
                        </p>
                        <div className="mt-1">
                          <RichText text={item.description} className="text-amber-950/85 text-[1rem] leading-[1.6]" />
                        </div>
                        <p className="mt-1.5 font-display text-[10px] font-bold uppercase tracking-widest text-amber-950/45">{item.origin}</p>
                      </td>
                      <td className="py-3 px-3 align-top text-center text-amber-950/90 whitespace-nowrap">{has(item.spaces) ? item.spaces : "—"}</td>
                      <td className="py-3 px-4 align-top text-right font-semibold text-[rgb(var(--gilt-rgb))] whitespace-nowrap">{has(item.price) ? item.price : "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </main>

      {/* ================= Modal: Regras ================= */}
      {rules.open && (
        <RulesModal
          title="Regras de Instrumentos"
          chapters={CHAPTERS}
          initialChapter={rules.initialChapter}
          onChapter={rules.onChapter}
          onClose={rules.closeRules}
        />
      )}

      <SiteFooter />
    </div>
  );
}

/* Verbete do item (celular): texto inteiro, preço e espaço */
function GearEntry({ item }: { item: Gear }) {
  return (
    <article className="rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/60 px-4 pt-4 pb-3">
      <header className="flex items-start justify-between gap-3 mb-2">
        <h3 className="font-display text-lg font-bold text-heading tracking-wide leading-snug flex items-start gap-2">
          <ItemGlyph className="text-[rgb(var(--gilt-rgb))] w-4 h-4 shrink-0 mt-1" />
          {item.name}
        </h3>
        {has(item.price) && (
          <span className="shrink-0 mt-0.5 rounded-sm border border-[rgb(var(--gilt-rgb))]/40 bg-[rgb(var(--bg-inset-rgb))]/70 px-2 py-0.5 font-display text-xs font-bold text-[rgb(var(--gilt-rgb))] whitespace-nowrap">
            {item.price}
          </span>
        )}
      </header>
      <RichText text={item.description} className="text-amber-950/85 text-[1.0625rem] leading-[1.65]" />
      <footer className="mt-3 pt-2 border-t border-[rgb(var(--gilt-rgb))]/15 flex items-center justify-between gap-3">
        <span className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/50">{item.origin}</span>
        {has(item.spaces) && (
          <span className="shrink-0 text-sm text-amber-950/65">
            Espaço <b className="font-semibold text-amber-950/85">{item.spaces}</b>
          </span>
        )}
      </footer>
    </article>
  );
}