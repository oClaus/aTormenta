"use client";

import Link from "next/link";
import { useState, useMemo, useEffect } from "react";
import { esoteric } from "@/data/esoterics";
import { Gear } from "@/types/gear";

// Esotéricos mágicos
import { enchantments, specificWeapons as specificEsoterics } from "@/data/magicesoterics";
import { Enchantment, SpecificWeapon as SpecificEsoteric } from "@/types/magic";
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

type TabId = "gerais" | "encantos" | "especificos";

const originsOf = (items: { origin: string }[]) =>
  Array.from(new Set(items.map((i) => getOriginGroup(i.origin)))).sort((a, b) => a.localeCompare(b, "pt-BR"));

const matchesOrigin = (origin: string, filter: string) => filter === "todos" || getOriginGroup(origin) === filter;

/* Preço dos itens específicos vem sem "T$" e com "-" quando não há */
const formatMagicPrice = (price: string) => {
  const p = price.trim();
  if (!p || p === "-" || p === "—") return null;
  return p.startsWith("T$") ? p : `T$ ${p}`;
};

/* Valor vazio ou só um traço: mostra "—" sem etiqueta */
const has = (v?: string) => !!v && !["-", "—", "–"].includes(v.trim());

/* ------------------------------------------------------------------ */
/* Glifo                                                               */
/* ------------------------------------------------------------------ */

/* Orbe sobre bastão */
function ItemGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <circle cx="12" cy="6.5" r="3.5" />
      <path d="M12 10v11M9.5 21h5" />
      <path d="M10.6 5.2l1.4 1.3 1.4-1.3" />
      <path d="M5 4l1 1M19 4l-1 1M4 9h1.3M18.7 9H20" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Regras (texto preservado)                                           */
/* ------------------------------------------------------------------ */

const CHAPTERS: RuleChapter[] = [
  {
    id: "regras-esotericos",
    chip: "Esotéricos",
    title: "Esotéricos",
    content: () => (
      <>
        <p>
          Itens utilizados por conjuradores para lançar magias de forma mais eficiente. Para usar um esotérico, você precisa empunhá-lo com a mão que usará para gesticular ao lançar a magia. Uma magia só pode receber os benefícios de um esotérico por vez.
        </p>
        <p className="rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-card-rgb))]/50 px-4 py-3 shadow-[inset_3px_0_0_rgb(var(--blood-hi-rgb))] font-semibold italic">
          A CD para fabricar qualquer esotérico é <span className="text-heading not-italic">20</span> e para fabricá-lo você deve ser treinado em <strong className="text-heading not-italic">Misticismo</strong>.
        </p>
      </>
    ),
  },
];

const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export default function EsotericosPage() {
  const [activeTab, setActiveTab] = useState<TabId>("gerais");
  const [searchTerm, setSearchTerm] = useState("");
  const [originFilter, setOriginFilter] = useState("todos");
  const rules = useRulesModal(CHAPTER_IDS);

  /* Abas com link direto: /equipamentos/esotericos#encantos */
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash === "encantos" || hash === "especificos") setActiveTab(hash);
  }, []);

  const changeTab = (tab: TabId) => {
    setActiveTab(tab);
    setSearchTerm("");
    setOriginFilter("todos");
    const base = window.location.pathname + window.location.search;
    window.history.replaceState(null, "", tab === "gerais" ? base : `${base}#${tab}`);
  };

  const tabs: { id: TabId; label: string; count: number; icon?: React.ReactNode }[] = [
    { id: "gerais", label: "Esotéricos", count: esoteric.length },
    { id: "encantos", label: "Encantos", count: enchantments.length },
    { id: "especificos", label: "Esotéricos específicos", count: specificEsoterics.length },
  ];

  const origins = useMemo(() => {
    if (activeTab === "encantos") return originsOf(enchantments);
    if (activeTab === "especificos") return originsOf(specificEsoterics);
    return originsOf(esoteric);
  }, [activeTab]);

  const term = searchTerm.toLowerCase();
  const matches = (i: { name: string; description: string; origin: string }) =>
    (!term || i.name.toLowerCase().includes(term) || i.origin.toLowerCase().includes(term) || i.description.toLowerCase().includes(term)) &&
    matchesOrigin(i.origin, originFilter);
  const byName = (a: { name: string }, b: { name: string }) => a.name.localeCompare(b.name, "pt-BR");

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const filtered = useMemo(() => esoteric.filter(matches).sort(byName), [term, originFilter]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const filteredEnchantments = useMemo(() => enchantments.filter(matches).sort(byName), [term, originFilter]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const filteredSpecific = useMemo(() => specificEsoterics.filter(matches).sort(byName), [term, originFilter]);

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">

      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      {/* Cabeçalho com o caminho Início / Equipamentos / Esotéricos */}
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
              <span className="text-heading" aria-current="page">Esotéricos</span>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Esotéricos</PageTitle>

        {/* Abas do capítulo: marcadores de livro */}
        <nav aria-label="Seções de esotéricos" className="mb-6 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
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
          searchId="busca-esotericos"
          searchLabel={activeTab === "gerais" ? "Buscar esotérico" : activeTab === "encantos" ? "Buscar encanto" : "Buscar esotérico específico"}
          placeholder="Buscar por nome, descrição ou origem..."
          searchTerm={searchTerm}
          onSearch={setSearchTerm}
          origins={origins}
          originFilter={originFilter}
          onOrigin={setOriginFilter}
          onOpenRules={rules.openRules}
        />

        {/* ================= Esotéricos gerais ================= */}
        {activeTab === "gerais" && (
          <>
        <ResultsHeading>
          {filtered.length} {filtered.length === 1 ? "Esotérico Encontrado" : "Esotéricos Encontrados"}
        </ResultsHeading>

        {filtered.length === 0 ? (
          <EmptyResults>Nenhum esotérico encontrado com os filtros aplicados.</EmptyResults>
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
          </>
        )}

        {/* ================= Encantos ================= */}
        {activeTab === "encantos" && (
          <>
            <ResultsHeading>
              {filteredEnchantments.length} {filteredEnchantments.length === 1 ? "Encanto Encontrado" : "Encantos Encontrados"}
            </ResultsHeading>
            {filteredEnchantments.length === 0 ? (
              <EmptyResults>Nenhum encantamento encontrado com o termo aplicado.</EmptyResults>
            ) : (
              <Masonry
                items={filteredEnchantments}
                render={(enc: Enchantment) => <MagicEntry key={enc.id} name={enc.name} origin={enc.origin} description={enc.description} />}
              />
            )}
          </>
        )}

        {/* ================= Esotéricos específicos ================= */}
        {activeTab === "especificos" && (
          <>
            <ResultsHeading>
              {filteredSpecific.length} {filteredSpecific.length === 1 ? "Esotérico Específico Encontrado" : "Esotéricos Específicos Encontrados"}
            </ResultsHeading>
            {filteredSpecific.length === 0 ? (
              <EmptyResults>Nenhum esotérico específico encontrado com o termo aplicado.</EmptyResults>
            ) : (
              <Masonry
                items={filteredSpecific}
                render={(w: SpecificEsoteric) => (
                  <MagicEntry key={w.id} name={w.name} origin={w.origin} description={w.description} price={formatMagicPrice(w.price)} />
                )}
              />
            )}
          </>
        )}
      </main>

      {/* ================= Modal: Regras ================= */}
      {rules.open && (
        <RulesModal
          title="Regras de Esotéricos"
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

/* Quantas colunas cabem: 1 no celular, 2 no tablet/desktop, 3 em telas largas */
function useColumnCount() {
  const [count, setCount] = useState(1);
  useEffect(() => {
    const md = window.matchMedia("(min-width: 768px)");
    const xxl = window.matchMedia("(min-width: 1536px)");
    const update = () => setCount(xxl.matches ? 3 : md.matches ? 2 : 1);
    update();
    md.addEventListener("change", update);
    xxl.addEventListener("change", update);
    return () => {
      md.removeEventListener("change", update);
      xxl.removeEventListener("change", update);
    };
  }, []);
  return count;
}

/* Mosaico que mantém a ordem alfabética da esquerda para a direita:
   o item 1 vai para a coluna 1, o 2 para a coluna 2, e assim por diante. */
function Masonry<T>({ items, render }: { items: T[]; render: (item: T) => React.ReactNode }) {
  const count = useColumnCount();
  const columns: T[][] = Array.from({ length: count }, () => []);
  items.forEach((item, i) => columns[i % count].push(item));
  return (
    <div className="flex items-start gap-5 mb-16">
      {columns.map((col, c) => (
        <div key={c} className="flex-1 min-w-0 space-y-5">
          {col.map(render)}
        </div>
      ))}
    </div>
  );
}

/* Verbete de item mágico: texto inteiro na página (o Ctrl+F encontra) */
function MagicEntry({ name, origin, description, price }: { name: string; origin: string; description: string; price?: string | null }) {
  return (
    <article className="rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/60 px-4 sm:px-5 pt-4 pb-4">
      <header className="flex items-start justify-between gap-3 mb-2">
        <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide leading-snug flex items-center gap-2">
          <ItemGlyph className="text-[rgb(var(--gilt-rgb))] w-4 h-4 shrink-0" />
          {name}
        </h3>
        {price && (
          <span className="shrink-0 mt-0.5 rounded-sm border border-[rgb(var(--gilt-rgb))]/40 bg-[rgb(var(--bg-inset-rgb))]/70 px-2 py-0.5 font-display text-xs font-bold text-[rgb(var(--gilt-rgb))] whitespace-nowrap">
            {price}
          </span>
        )}
      </header>
      <RichText text={description} className="text-amber-950/85 text-[1.0625rem] leading-[1.65]" />
      <p className="mt-3 pt-2 border-t border-[rgb(var(--gilt-rgb))]/15 font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/50">
        {origin}
      </p>
    </article>
  );
}