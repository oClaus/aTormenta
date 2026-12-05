"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import { liturgico } from "@/data/liturgical";
import { Liturgical } from "@/types/liturgico";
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
/* Dados derivados                                                     */
/* ------------------------------------------------------------------ */

type Category = "Acessório" | "Arma" | "Armadura";
type Size = "Menor" | "Médio" | "Maior";

type Item = Liturgical & {
  baseName: string; // nome sem a divindade
  deity: string; // "(Aharadak)" → Aharadak
  category: Category;
  size: Size;
  typeLabel: string; // tipo com grafia uniforme
};

/* "Arma específica menor " → Arma, Menor, "Arma específica menor" */
const parse = (item: Liturgical): Item => {
  const deityMatch = item.name.match(/\s*\(([^)]+)\)\s*$/);
  const raw = item.type.trim();
  const lower = raw.toLowerCase();
  const category: Category = lower.startsWith("arma específica") ? "Arma" : lower.startsWith("armadura") ? "Armadura" : "Acessório";
  const size: Size = /maior/.test(lower) ? "Maior" : /m[ée]di/.test(lower) ? "Médio" : "Menor";
  return {
    ...item,
    baseName: deityMatch ? item.name.slice(0, deityMatch.index).trim() : item.name,
    deity: deityMatch ? deityMatch[1] : "—",
    category,
    size,
    typeLabel: raw.charAt(0).toUpperCase() + raw.slice(1).toLowerCase(),
  };
};

const ITEMS: Item[] = liturgico.map(parse);

const ORIGINS = Array.from(new Set(ITEMS.map((i) => getOriginGroup(i.origin)))).sort((a, b) => a.localeCompare(b, "pt-BR"));
const CATEGORIES: Category[] = ["Acessório", "Arma", "Armadura"];
const SIZES: Size[] = ["Menor", "Médio", "Maior"];

/* Gema do tamanho, no mesmo tom das páginas de acessórios */
const SIZE_STYLE: Record<Size, { tone: string; gem: number }> = {
  Menor: { tone: "--accent-rgb", gem: 7 },
  Médio: { tone: "--gilt-rgb", gem: 9 },
  Maior: { tone: "--heading-rgb", gem: 11 },
};

/* "T$ 37000" → "T$ 37.000" */
const formatPrice = (price: string) => {
  const digits = price.replace(/[^\d]/g, "");
  if (!digits) return price.trim() || "—";
  return `T$ ${Number(digits).toLocaleString("pt-BR")}`;
};

/* ------------------------------------------------------------------ */
/* Glifos                                                              */
/* ------------------------------------------------------------------ */

/* Símbolo sagrado: sol com raios dentro de um anel */
function HolyGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
    </svg>
  );
}

function GemGlyph({ size = 9, tone }: { size?: number; tone: string }) {
  return (
    <svg viewBox="0 0 12 12" width={size} height={size} aria-hidden="true" className="shrink-0">
      <path d="M6 0.6 11.4 6 6 11.4 0.6 6z" fill={`rgba(var(${tone}),0.9)`} stroke={`rgb(var(${tone}))`} strokeWidth="0.8" />
    </svg>
  );
}

function FilterGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M4 5h16l-6 7.5V19l-4 1.5v-8z" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Regras de Itens Litúrgicos (texto preservado)                       */
/* ------------------------------------------------------------------ */

const CHAPTERS: RuleChapter[] = [
  {
    id: "regras-liturgicos",
    chip: "Itens litúrgicos",
    title: "Itens Litúrgicos",
    content: () => (
      <>
        <p>
          Itens litúrgicos são itens mágicos imbuídos de poder divino. Mais do que meros objetos encantados, são símbolos de fé. Cada item litúrgico é associado a um deus e possui afinidade com seus devotos — alguns funcionam apenas com estes devotos, enquanto outros se tornam mais fortes nas mãos destes.
        </p>
        <p>De forma similar, um item litúrgico só pode ser fabricado por devotos da divindade em questão.</p>
        <p className="rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-card-rgb))]/50 px-4 py-3 shadow-[inset_3px_0_0_rgb(var(--blood-hi-rgb))] font-semibold italic">
          Itens litúrgicos não podem ser identificados com Misticismo, apenas com <strong className="text-heading not-italic">Religião</strong>. Se você for devoto do deus associado ao item, recebe <strong className="text-heading not-italic">+5</strong> em testes para identificá-lo.
        </p>
      </>
    ),
  },
];

const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

/* ------------------------------------------------------------------ */
/* Filtros                                                             */
/* ------------------------------------------------------------------ */

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`flex items-center gap-1.5 rounded-sm border px-2.5 py-1 text-[0.95rem] transition-colors ${FOCUS} ${
        active
          ? "border-[rgb(var(--gilt-rgb))] bg-[rgb(var(--gilt-rgb))]/20 text-amber-950 font-semibold"
          : "border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-inset-rgb))]/60 text-amber-950/80 hover:border-[rgb(var(--gilt-rgb))]/60 hover:text-amber-950"
      }`}
    >
      {children}
    </button>
  );
}

function FilterRow({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div role="group" aria-label={title} className="md:grid md:grid-cols-[7rem_1fr] md:items-baseline gap-3">
      <p className="font-display text-sm font-bold text-[rgb(var(--gilt-rgb))] tracking-wide mb-2 md:mb-0" aria-hidden="true">
        {title}
      </p>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

const toggle = <T,>(list: T[], value: T) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export default function LiturgicosPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [originFilter, setOriginFilter] = useState("todos");
  const [categories, setCategories] = useState<Category[]>([]);
  const [sizes, setSizes] = useState<Size[]>([]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const rules = useRulesModal(CHAPTER_IDS);

  const activeFilterCount = categories.length + sizes.length;

  const filtered = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return ITEMS.filter(
      (i) =>
        (!term || i.name.toLowerCase().includes(term) || i.description.toLowerCase().includes(term) || i.deity.toLowerCase().includes(term) || i.origin.toLowerCase().includes(term)) &&
        (originFilter === "todos" || getOriginGroup(i.origin) === originFilter) &&
        (categories.length === 0 || categories.includes(i.category)) &&
        (sizes.length === 0 || sizes.includes(i.size))
    ).sort((a, b) => a.baseName.localeCompare(b.baseName, "pt-BR"));
  }, [searchTerm, originFilter, categories, sizes]);

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">

      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      {/* Cabeçalho com o caminho Início / Equipamentos / Litúrgicos */}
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
              <span className="text-heading" aria-current="page">Litúrgicos</span>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Itens Litúrgicos</PageTitle>

        <CatalogToolbar
          searchId="busca-liturgicos"
          searchLabel="Buscar item litúrgico"
          placeholder="Buscar por nome, divindade ou descrição..."
          searchTerm={searchTerm}
          onSearch={setSearchTerm}
          origins={ORIGINS}
          originFilter={originFilter}
          onOrigin={setOriginFilter}
          onOpenRules={rules.openRules}
        />

        {/* Categoria e tamanho: abertos no computador, recolhidos no celular */}
        <div className="mb-8 rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/50">
          <button
            type="button"
            aria-expanded={filtersOpen}
            aria-controls="filtros-liturgicos"
            onClick={() => setFiltersOpen((o) => !o)}
            className={`md:hidden w-full flex items-center justify-between gap-3 px-4 py-3 font-display text-sm font-bold tracking-wide ${FOCUS}`}
          >
            <span className="flex items-center gap-2">
              <FilterGlyph className="text-[rgb(var(--gilt-rgb))]" />
              Categoria e tamanho
              {activeFilterCount > 0 && <span className="rpg-seal !w-6 !h-6 text-xs">{activeFilterCount}</span>}
            </span>
            <span className={`text-xs transition-transform ${filtersOpen ? "rotate-180" : ""}`} aria-hidden="true">▼</span>
          </button>
          <div id="filtros-liturgicos" className={`${filtersOpen ? "block" : "hidden"} md:block px-4 pb-4 md:p-5 space-y-3 border-t md:border-t-0 border-[rgb(var(--gilt-rgb))]/20 pt-4`}>
            <FilterRow title="Categoria">
              {CATEGORIES.map((c) => (
                <Chip key={c} active={categories.includes(c)} onClick={() => setCategories((p) => toggle(p, c))}>
                  {c}
                </Chip>
              ))}
            </FilterRow>
            <FilterRow title="Tamanho">
              {SIZES.map((s) => (
                <Chip key={s} active={sizes.includes(s)} onClick={() => setSizes((p) => toggle(p, s))}>
                  <GemGlyph size={SIZE_STYLE[s].gem} tone={SIZE_STYLE[s].tone} />
                  {s}
                </Chip>
              ))}
            </FilterRow>
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  setCategories([]);
                  setSizes([]);
                }}
                className={`font-display text-sm font-bold text-amber-950/70 hover:text-amber-950 underline decoration-dotted underline-offset-4 ${FOCUS}`}
              >
                Limpar filtros
              </button>
            )}
          </div>
        </div>

        <ResultsHeading>
          {filtered.length} {filtered.length === 1 ? "Item Litúrgico Encontrado" : "Itens Litúrgicos Encontrados"}
        </ResultsHeading>

        {filtered.length === 0 ? (
          <EmptyResults>Nenhum item litúrgico encontrado com os filtros aplicados.</EmptyResults>
        ) : (
          <>
            {/* Celular: verbetes */}
            <div className="md:hidden space-y-3 mb-16">
              {filtered.map((item) => (
                <LiturgicalEntry key={item.id} item={item} />
              ))}
            </div>

            {/* Computador: tabela de referência */}
            <div className="hidden md:block rpg-frame rounded-sm overflow-x-auto mb-16">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[rgb(var(--bg-card-rgb))] border-b-2 border-[rgb(var(--gilt-rgb))]/40 font-display text-sm text-amber-950/75">
                    <th scope="col" className="py-3 px-4 font-bold tracking-wide">Item</th>
                    <th scope="col" className="py-3 px-3 font-bold tracking-wide">Divindade</th>
                    <th scope="col" className="py-3 px-3 font-bold tracking-wide">Tipo</th>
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
                          <HolyGlyph className="text-[rgb(var(--gilt-rgb))] w-4 h-4 shrink-0" />
                          {item.baseName}
                        </p>
                        <div className="mt-1">
                          <RichText text={item.description} className="text-amber-950/85 text-[1rem] leading-[1.6]" />
                        </div>
                        <p className="mt-1.5 font-display text-[10px] font-bold uppercase tracking-widest text-amber-950/45">{item.origin}</p>
                      </td>
                      <td className="py-3 px-3 align-top whitespace-nowrap">
                        <span className="font-display font-bold text-[rgb(var(--gilt-rgb))]">{item.deity}</span>
                      </td>
                      <td className="py-3 px-3 align-top whitespace-nowrap text-amber-950/85">
                        <span className="inline-flex items-center gap-1.5">
                          <GemGlyph size={SIZE_STYLE[item.size].gem} tone={SIZE_STYLE[item.size].tone} />
                          {item.typeLabel}
                        </span>
                      </td>
                      <td className="py-3 px-4 align-top text-right font-semibold text-[rgb(var(--gilt-rgb))] whitespace-nowrap">{formatPrice(item.price)}</td>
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
          title="Regras de Itens Litúrgicos"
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

/* Verbete do item (celular): divindade, tipo e preço no topo, texto inteiro embaixo */
function LiturgicalEntry({ item }: { item: Item }) {
  return (
    <article className="rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/60 px-4 pt-4 pb-3">
      <header className="mb-2">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-bold text-heading tracking-wide leading-snug flex items-start gap-2">
            <HolyGlyph className="text-[rgb(var(--gilt-rgb))] w-4 h-4 shrink-0 mt-1" />
            {item.baseName}
          </h3>
          <span className="shrink-0 mt-0.5 rounded-sm border border-[rgb(var(--gilt-rgb))]/40 bg-[rgb(var(--bg-inset-rgb))]/70 px-2 py-0.5 font-display text-xs font-bold text-[rgb(var(--gilt-rgb))] whitespace-nowrap">
            {formatPrice(item.price)}
          </span>
        </div>
        <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.95rem]">
          <span className="font-display font-bold text-[rgb(var(--gilt-rgb))]">{item.deity}</span>
          <span className="text-[rgb(var(--gilt-rgb))]/50" aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1.5 text-amber-950/75">
            <GemGlyph size={SIZE_STYLE[item.size].gem} tone={SIZE_STYLE[item.size].tone} />
            {item.typeLabel}
          </span>
        </p>
      </header>
      <RichText text={item.description} className="text-amber-950/85 text-[1.0625rem] leading-[1.65]" />
      <footer className="mt-3 pt-2 border-t border-[rgb(var(--gilt-rgb))]/15">
        <span className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/50">{item.origin}</span>
      </footer>
    </article>
  );
}