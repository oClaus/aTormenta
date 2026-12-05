"use client";

import Link from "next/link";
import { useState, useMemo, useEffect } from "react";
import { services } from "@/data/services";
import { Gear } from "@/types/gear";
import { getOriginGroup } from "@/types/power";
import ThemeToggle from "@/components/ThemeToggle";
import {
  FOCUS,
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

type TabId = "servicos" | "mercenarios";

/* Mercenário: a descrição termina com o tipo e o nível do parceiro
   ("Atirador iniciante.", "Unidade de arqueiros veterana (veja Capangas).") */
const MERC_END = /\b(iniciante|veteran[oa])(\s*\(veja Capangas\))?\.\s*$/i;
const isMercenary = (g: Gear) => MERC_END.test(g.description.trim());

/* Última frase da descrição, sem o ponto: "Atirador iniciante" */
const partnerOf = (g: Gear) => {
  const parts = g.description.trim().replace(/\.\s*$/, "").split(/\.\s+/);
  return parts[parts.length - 1];
};

const SERVICES = services.filter((g) => !isMercenary(g));
const MERCENARIES = services.filter(isMercenary);

const originsOf = (items: { origin: string }[]) =>
  Array.from(new Set(items.map((i) => getOriginGroup(i.origin)))).sort((a, b) => a.localeCompare(b, "pt-BR"));

/* Valor vazio ou só um traço: mostra "—" sem etiqueta */
const has = (v?: string) => !!v && !["-", "—", "–"].includes(v.trim());

/* ------------------------------------------------------------------ */
/* Glifo                                                               */
/* ------------------------------------------------------------------ */

/* Bolsa de moedas */
function ItemGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M9 4h6l-1.5 3h-3z" />
      <path d="M10.5 7C6 9 4 13 4 16a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4c0-3-2-7-6.5-9" />
      <path d="M12 11v6M10 12.5c0-.8.9-1.5 2-1.5s2 .7 2 1.5-.9 1.2-2 1.5-2 .7-2 1.5.9 1.5 2 1.5 2-.7 2-1.5" />
    </svg>
  );
}

/* Elmo de mercenário */
function MercGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M5 13a7 7 0 0 1 14 0v5H5z" />
      <path d="M12 6V3M8 13h8M12 13v5" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Regras (texto preservado)                                           */
/* ------------------------------------------------------------------ */

const CHAPTERS: RuleChapter[] = [
  {
    id: "mercenarios",
    chip: "Mercenários",
    title: "Mercenários",
    content: () => (
      <p>
        Você pode contratar mercenários como parceiros. O valor listado representa o preço para contratar o NPC por uma cena. Ele o acompanha, contando no seu limite de parceiros, mas sem oferecer benefícios, até que você peça sua ajuda. Então fornece seu benefício até o fim da cena. Após ajudá-lo, o mercenário vai embora. De acordo com o mestre, pode ser possível contratar um mercenário para uma aventura inteira pelo triplo do preço listado. A descrição de cada mercenário indica seu tipo e nível.
      </p>
    ),
  },
];

const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export default function ServicosPage() {
  const [activeTab, setActiveTab] = useState<TabId>("servicos");
  const [searchTerm, setSearchTerm] = useState("");
  const [originFilter, setOriginFilter] = useState("todos");
  const rules = useRulesModal(CHAPTER_IDS);

  /* Abas com link direto: /equipamentos/servicos#mercenarios */
  useEffect(() => {
    if (window.location.hash === "#mercenarios") setActiveTab("mercenarios");
  }, []);

  const changeTab = (tab: TabId) => {
    setActiveTab(tab);
    setSearchTerm("");
    setOriginFilter("todos");
    const base = window.location.pathname + window.location.search;
    window.history.replaceState(null, "", tab === "servicos" ? base : `${base}#${tab}`);
  };

  const merc = activeTab === "mercenarios";
  const list = merc ? MERCENARIES : SERVICES;

  const tabs: { id: TabId; label: string; count: number; icon: React.ReactNode }[] = [
    { id: "servicos", label: "Serviços", count: SERVICES.length, icon: <ItemGlyph className="w-4 h-4" /> },
    { id: "mercenarios", label: "Mercenários", count: MERCENARIES.length, icon: <MercGlyph className="w-4 h-4" /> },
  ];

  const origins = useMemo(() => originsOf(list), [list]);

  const filtered = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return list
      .filter(
        (item) =>
          (!term ||
            item.name.toLowerCase().includes(term) ||
            item.origin.toLowerCase().includes(term) ||
            item.description.toLowerCase().includes(term)) &&
          (originFilter === "todos" || getOriginGroup(item.origin) === originFilter)
      )
      .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  }, [list, searchTerm, originFilter]);

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">

      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      {/* Cabeçalho com o caminho Início / Equipamentos / Serviços */}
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
              <span className="text-heading" aria-current="page">Serviços</span>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Serviços</PageTitle>

        {/* Abas do capítulo: marcadores de livro */}
        <nav aria-label="Tipos de serviço" className="mb-6 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex gap-1 border-b border-[rgb(var(--gilt-rgb))]/30 min-w-max">
            {tabs.map((tab) => {
              const active = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-current={active ? "page" : undefined}
                  onClick={() => changeTab(tab.id)}
                  className={`relative -mb-px flex items-center gap-2 rounded-t-sm border px-4 py-2.5 font-display text-sm sm:text-base font-bold tracking-wide transition-colors ${FOCUS} ${
                    active
                      ? "border-[rgb(var(--gilt-rgb))]/50 border-b-[rgb(var(--bg-rgb))] bg-[rgb(var(--bg-card-rgb))] text-amber-950"
                      : "border-transparent text-amber-950/60 hover:text-amber-950"
                  }`}
                >
                  {active && <span className="absolute inset-x-3 top-0 h-0.5 bg-[rgb(var(--gilt-rgb))]" aria-hidden="true" />}
                  {tab.icon}
                  {tab.label}
                  <span className={`text-xs font-semibold ${active ? "text-[rgb(var(--gilt-rgb))]" : "text-amber-950/45"}`}>{tab.count}</span>
                </button>
              );
            })}
          </div>
        </nav>

        <CatalogToolbar
          searchId="busca-servicos"
          searchLabel={merc ? "Buscar mercenário" : "Buscar serviço"}
          placeholder="Buscar por nome, descrição ou origem..."
          searchTerm={searchTerm}
          onSearch={setSearchTerm}
          origins={origins}
          originFilter={originFilter}
          onOrigin={setOriginFilter}
          onOpenRules={rules.openRules}
        />

        <ResultsHeading>
          {filtered.length} {merc ? (filtered.length === 1 ? "Mercenário Encontrado" : "Mercenários Encontrados") : filtered.length === 1 ? "Serviço Encontrado" : "Serviços Encontrados"}
        </ResultsHeading>

        {filtered.length === 0 ? (
          <EmptyResults>{merc ? "Nenhum mercenário encontrado" : "Nenhum serviço encontrado"} com os filtros aplicados.</EmptyResults>
        ) : (
          <>
            {/* Celular: verbetes */}
            <div className="md:hidden space-y-3 mb-16">
              {filtered.map((item) => (
                <GearEntry key={item.id} item={item} merc={merc} />
              ))}
            </div>

            {/* Computador: tabela de referência */}
            <div className="hidden md:block rpg-frame rounded-sm overflow-x-auto mb-16">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[rgb(var(--bg-card-rgb))] border-b-2 border-[rgb(var(--gilt-rgb))]/40 font-display text-sm text-amber-950/75">
                    <th scope="col" className="py-3 px-4 font-bold tracking-wide">{merc ? "Mercenário" : "Serviço"}</th>
                    {merc && <th scope="col" className="py-3 px-3 font-bold tracking-wide">Parceiro</th>}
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
                          {merc ? <MercGlyph className="text-[rgb(var(--gilt-rgb))] w-4 h-4 shrink-0" /> : <ItemGlyph className="text-[rgb(var(--gilt-rgb))] w-4 h-4 shrink-0" />}
                          {item.name}
                        </p>
                        <div className="mt-1">
                          <RichText text={item.description} className="text-amber-950/85 text-[1rem] leading-[1.6]" />
                        </div>
                        <p className="mt-1.5 font-display text-[10px] font-bold uppercase tracking-widest text-amber-950/45">{item.origin}</p>
                      </td>
                      {merc && (
                        <td className="py-3 px-3 align-top whitespace-nowrap">
                          <span className="font-display font-bold text-[rgb(var(--gilt-rgb))]">{partnerOf(item)}</span>
                        </td>
                      )}
                      <td className="py-3 px-4 align-top text-right font-semibold text-[rgb(var(--gilt-rgb))] min-w-[6rem] max-w-[12rem] leading-snug">{has(item.price) ? item.price : "—"}</td>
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
          title="Regras de Serviços"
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

/* Verbete do serviço (celular): texto inteiro e preço */
function GearEntry({ item, merc }: { item: Gear; merc: boolean }) {
  return (
    <article className="rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/60 px-4 pt-4 pb-3">
      <header className="flex items-start justify-between gap-3 mb-2">
        <h3 className="font-display text-lg font-bold text-heading tracking-wide leading-snug flex items-start gap-2">
          {merc ? <MercGlyph className="text-[rgb(var(--gilt-rgb))] w-4 h-4 shrink-0 mt-1" /> : <ItemGlyph className="text-[rgb(var(--gilt-rgb))] w-4 h-4 shrink-0 mt-1" />}
          <span>
            {item.name}
            {merc && <span className="block font-display text-sm font-bold text-[rgb(var(--gilt-rgb))]">{partnerOf(item)}</span>}
          </span>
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