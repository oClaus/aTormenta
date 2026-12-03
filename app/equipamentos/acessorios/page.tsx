"use client";

import Link from "next/link";
import { useState, useMemo, useEffect } from "react";
import { accessories, enchantments } from "@/data/acessorios";
import { SpecificAccessory, Enchantment } from "@/types/acessorio";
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

type TabId = "acessorios" | "encantos";
type Size = SpecificAccessory["size"];

const SIZES: Size[] = ["Menor", "Médio", "Maior"];

/* Cada tamanho tem uma "gema" com tom próprio, legível nos dois temas */
const SIZE_STYLE: Record<Size, { label: string; tone: string; gem: number }> = {
  Menor: { label: "Menores", tone: "--accent-rgb", gem: 7 },
  Médio: { label: "Médios", tone: "--gilt-rgb", gem: 9 },
  Maior: { label: "Maiores", tone: "--heading-rgb", gem: 11 },
};

const originsOf = (items: { origin: string }[]) =>
  Array.from(new Set(items.map((i) => getOriginGroup(i.origin)))).sort((a, b) => a.localeCompare(b, "pt-BR"));

const matchesOrigin = (origin: string, filter: string) => filter === "todos" || getOriginGroup(origin) === filter;

/* Preço vem vazio ou com "-" quando o livro não define */
const formatPrice = (price: string) => {
  const p = price.trim();
  if (!p || p === "-" || p === "—") return null;
  return p.startsWith("T$") ? p : `T$ ${p}`;
};

/* ------------------------------------------------------------------ */
/* Glifos                                                              */
/* ------------------------------------------------------------------ */

function GemGlyph({ size = 9, tone }: { size?: number; tone: string }) {
  return (
    <svg viewBox="0 0 12 12" width={size} height={size} aria-hidden="true" className="shrink-0">
      <path d="M6 0.6 11.4 6 6 11.4 0.6 6z" fill={`rgba(var(${tone}),0.9)`} stroke={`rgb(var(${tone}))`} strokeWidth="0.8" />
      <path d="M6 0.6 6 11.4M0.6 6 11.4 6" stroke="rgba(255,255,255,0.35)" strokeWidth="0.5" />
    </svg>
  );
}

function RingGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <circle cx="12" cy="15" r="6" />
      <path d="M9 6.5 12 3l3 3.5-3 2.5z" />
    </svg>
  );
}

function SparkGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
      <path d="M12 8.5 13.2 10.8 15.5 12 13.2 13.2 12 15.5 10.8 13.2 8.5 12 10.8 10.8z" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Regras de Acessórios (texto preservado)                             */
/* ------------------------------------------------------------------ */

const CHAPTERS: RuleChapter[] = [
  {
    id: "funcionamento",
    chip: "Funcionamento",
    title: "Acessórios Mágicos",
    content: () => (
      <p>
        Acessórios representam versões mágicas de itens gerais e pertencem às mesmas categorias desses itens. Quando a descrição de um acessório não especificar sua categoria, guie-se por sua descrição e pela lógica. Uma flauta fantasma, por exemplo, é um instrumento musical, enquanto um chapéu do disfarce é um vestuário. O mestre tem a palavra final quanto à categoria de cada acessório. Acessórios mágicos funcionam de forma similar a armas mágicas, podendo ser tanto encantados quanto específicos.
      </p>
    ),
  },
  {
    id: "encantos-de-acessorios",
    chip: "Encantos",
    title: "Encantos",
    content: () => (
      <p>
        Encantos para acessórios são aplicados a itens gerais (exceto esotéricos). A descrição de cada encanto indica para qual tipo de item ele se aplica.
      </p>
    ),
  },
];

const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export default function AcessoriosMagicosPage() {
  const [activeTab, setActiveTab] = useState<TabId>("acessorios");
  const [searchTerm, setSearchTerm] = useState("");
  const [originFilter, setOriginFilter] = useState("todos");
  const [sizeFilter, setSizeFilter] = useState<Size | "Todos">("Todos");
  const rules = useRulesModal(CHAPTER_IDS);

  /* Abas com link direto: /equipamentos/acessorios#encantos */
  useEffect(() => {
    if (window.location.hash === "#encantos") setActiveTab("encantos");
  }, []);

  const changeTab = (tab: TabId) => {
    setActiveTab(tab);
    setSearchTerm("");
    setOriginFilter("todos");
    const base = window.location.pathname + window.location.search;
    window.history.replaceState(null, "", tab === "acessorios" ? base : `${base}#${tab}`);
  };

  const tabs: { id: TabId; label: string; count: number }[] = [
    { id: "acessorios", label: "Acessórios específicos", count: accessories.length },
    { id: "encantos", label: "Encantos", count: enchantments.length },
  ];

  const origins = useMemo(() => originsOf(activeTab === "encantos" ? enchantments : accessories), [activeTab]);

  const term = searchTerm.toLowerCase();
  const matchesTerm = (i: { name: string; description: string; origin: string }) =>
    !term || i.name.toLowerCase().includes(term) || i.description.toLowerCase().includes(term) || i.origin.toLowerCase().includes(term);

  /* Acessórios que passam na busca e na origem (antes do filtro de tamanho), para contar por tamanho */
  const searchedAccessories = useMemo(
    () => accessories.filter((a) => matchesTerm(a) && matchesOrigin(a.origin, originFilter)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [term, originFilter]
  );

  const sizeCounts = useMemo(() => {
    const counts: Record<string, number> = { Todos: searchedAccessories.length };
    SIZES.forEach((s) => (counts[s] = searchedAccessories.filter((a) => a.size === s).length));
    return counts;
  }, [searchedAccessories]);

  const filteredAccessories = useMemo(
    () =>
      searchedAccessories
        .filter((a) => sizeFilter === "Todos" || a.size === sizeFilter)
        .sort((a, b) => a.name.localeCompare(b.name, "pt-BR")),
    [searchedAccessories, sizeFilter]
  );

  const filteredEnchantments = useMemo(
    () =>
      enchantments
        .filter((e) => matchesTerm(e) && matchesOrigin(e.origin, originFilter))
        .sort((a, b) => a.name.localeCompare(b.name, "pt-BR")),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [term, originFilter]
  );

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">

      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      {/* Cabeçalho com o caminho Início / Equipamentos / Acessórios */}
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
              <span className="text-heading" aria-current="page">Acessórios</span>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Acessórios Mágicos</PageTitle>

        {/* Abas do capítulo: marcadores de livro */}
        <nav aria-label="Seções de acessórios" className="mb-6 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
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
                  {tab.label}
                  <span className={`text-xs font-semibold ${active ? "text-[rgb(var(--gilt-rgb))]" : "text-amber-950/45"}`}>{tab.count}</span>
                </button>
              );
            })}
          </div>
        </nav>

        <CatalogToolbar
          searchId="busca-acessorios"
          searchLabel={activeTab === "encantos" ? "Buscar encanto" : "Buscar acessório"}
          placeholder="Buscar por nome, descrição ou origem..."
          searchTerm={searchTerm}
          onSearch={setSearchTerm}
          origins={origins}
          originFilter={originFilter}
          onOrigin={setOriginFilter}
          onOpenRules={rules.openRules}
        />

        {/* ================= Acessórios específicos ================= */}
        {activeTab === "acessorios" && (
          <>
            {/* Tamanho: gemas pequena, média e grande */}
            <div role="group" aria-label="Filtrar por tamanho" className="mb-8 flex flex-wrap items-center gap-2">
              <span className="font-display text-sm font-bold text-[rgb(var(--gilt-rgb))] tracking-wide mr-1">Tamanho</span>
              {(["Todos", ...SIZES] as const).map((size) => {
                const active = sizeFilter === size;
                const style = size === "Todos" ? null : SIZE_STYLE[size];
                return (
                  <button
                    key={size}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSizeFilter(size)}
                    className={`flex items-center gap-2 rounded-sm border px-3 py-1.5 text-[0.95rem] transition-colors ${FOCUS} ${
                      active
                        ? "border-[rgb(var(--gilt-rgb))] bg-[rgb(var(--gilt-rgb))]/20 text-amber-950 font-semibold"
                        : "border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-inset-rgb))]/60 text-amber-950/80 hover:border-[rgb(var(--gilt-rgb))]/60 hover:text-amber-950"
                    }`}
                  >
                    {style && <GemGlyph size={style.gem} tone={style.tone} />}
                    {style ? style.label : "Todos"}
                    <span className="text-xs text-amber-950/50">{sizeCounts[size]}</span>
                  </button>
                );
              })}
            </div>

            <ResultsHeading>
              {filteredAccessories.length} {filteredAccessories.length === 1 ? "Acessório Encontrado" : "Acessórios Encontrados"}
            </ResultsHeading>
            {filteredAccessories.length === 0 ? (
              <EmptyResults>
                Nenhum acessório encontrado {sizeFilter !== "Todos" ? `do tamanho "${sizeFilter}" ` : ""}com o termo aplicado.
              </EmptyResults>
            ) : (
              <Masonry
                items={filteredAccessories}
                render={(a: SpecificAccessory) => (
                  <MagicEntry
                    key={a.id}
                    name={a.name}
                    origin={a.origin}
                    description={a.description}
                    price={formatPrice(a.price)}
                    size={a.size}
                  />
                )}
              />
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
                render={(e: Enchantment) => <MagicEntry key={e.id} name={e.name} origin={e.origin} description={e.description} enchant />}
              />
            )}
          </>
        )}
      </main>

      {/* ================= Modal: Regras de Acessórios ================= */}
      {rules.open && (
        <RulesModal
          title="Regras de Acessórios"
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

/* Quantas colunas cabem: 1 no celular, 2 no tablet/desktop, 3 em telas largas */
function useColumnCount() {
  const [count, setCount] = useState(1);
  useEffect(() => {
    const md = window.matchMedia("(min-width: 768px)");
    const xl = window.matchMedia("(min-width: 1280px)");
    const update = () => setCount(xl.matches ? 3 : md.matches ? 2 : 1);
    update();
    md.addEventListener("change", update);
    xl.addEventListener("change", update);
    return () => {
      md.removeEventListener("change", update);
      xl.removeEventListener("change", update);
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
function MagicEntry({
  name,
  origin,
  description,
  price,
  size,
  enchant = false,
}: {
  name: string;
  origin: string;
  description: string;
  price?: string | null;
  size?: Size;
  enchant?: boolean;
}) {
  const style = size ? SIZE_STYLE[size] : null;
  return (
    <article className="relative rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/60 px-4 sm:px-5 pt-4 pb-4 overflow-hidden">
      {/* Filete lateral na cor do tamanho */}
      {style && (
        <span className="absolute left-0 inset-y-0 w-[3px]" style={{ background: `rgba(var(${style.tone}),0.7)` }} aria-hidden="true" />
      )}
      <header className="mb-2">
        <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide leading-snug flex items-start gap-2">
          {enchant ? (
            <SparkGlyph className="text-[rgb(var(--gilt-rgb))] w-4 h-4 shrink-0 mt-1" />
          ) : (
            <RingGlyph className="text-[rgb(var(--gilt-rgb))] w-4 h-4 shrink-0 mt-1" />
          )}
          {name}
        </h3>
        {(style || price) && (
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {style && size && (
              <span
                className="flex items-center gap-1.5 rounded-sm border px-2 py-0.5 font-display text-xs font-bold tracking-wide"
                style={{ borderColor: `rgba(var(${style.tone}),0.45)`, color: `rgb(var(${style.tone}))` }}
              >
                <GemGlyph size={8} tone={style.tone} />
                {size}
              </span>
            )}
            {price && (
              <span className="rounded-sm border border-[rgb(var(--gilt-rgb))]/40 bg-[rgb(var(--bg-inset-rgb))]/70 px-2 py-0.5 font-display text-xs font-bold text-[rgb(var(--gilt-rgb))] whitespace-nowrap">
                {price}
              </span>
            )}
          </div>
        )}
      </header>
      <RichText text={description} className="text-amber-950/85 text-[1.0625rem] leading-[1.65]" />
      <p className="mt-3 pt-2 border-t border-[rgb(var(--gilt-rgb))]/15 font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/50">
        {origin}
      </p>
    </article>
  );
}