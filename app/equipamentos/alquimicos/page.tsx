"use client";

import Link from "next/link";
import { useState, useMemo, useEffect } from "react";
import { alchemy } from "@/data/alchemys";
import { Alchemy, AlchemyType } from "@/types/alchemy";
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

type TabId = "todos" | "preparados" | "catalisadores" | "venenos";

const TYPE_OF: Record<Exclude<TabId, "todos">, AlchemyType> = {
  preparados: "Preparados",
  catalisadores: "Catalisadores",
  venenos: "Venenos",
};

/* Cada tipo tem um tom próprio, legível nos dois temas (--venom-rgb vem do <style> da página) */
const TONE: Record<AlchemyType, string> = {
  Preparados: "--gilt-rgb",
  Catalisadores: "--accent-rgb",
  Venenos: "--venom-rgb",
};

/* Rótulo no singular para a etiqueta do card */
const SINGULAR: Record<AlchemyType, string> = {
  Preparados: "Preparado",
  Catalisadores: "Catalisador",
  Venenos: "Veneno",
};

const originsOf = (items: { origin: string }[]) =>
  Array.from(new Set(items.map((i) => getOriginGroup(i.origin)))).sort((a, b) => a.localeCompare(b, "pt-BR"));

/* Valor vazio ou só um traço: não mostra a etiqueta */
const has = (v?: string) => !!v && !["-", "—", "–"].includes(v.trim());

const matchesOrigin = (origin: string, filter: string) => filter === "todos" || getOriginGroup(origin) === filter;

/* ------------------------------------------------------------------ */
/* Glifos                                                              */
/* ------------------------------------------------------------------ */

function FlaskGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M9 3h6M10 3v6l-5.5 9.5A1.6 1.6 0 0 0 5.9 21h12.2a1.6 1.6 0 0 0 1.4-2.5L14 9V3" />
      <path d="M7.5 15h9" />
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

function VenomGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" />
      <circle cx="10" cy="13.5" r="1" />
      <circle cx="14" cy="13.5" r="1" />
      <path d="M10.5 17h3" />
    </svg>
  );
}

function AllGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M6 4h12M8 4v4l-3 5v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5l-3-5V4" />
    </svg>
  );
}

const TYPE_ICON: Record<AlchemyType, (p: { className?: string }) => React.ReactElement> = {
  Preparados: FlaskGlyph,
  Catalisadores: SparkGlyph,
  Venenos: VenomGlyph,
};

/* ------------------------------------------------------------------ */
/* Regras de Alquimia (texto preservado)                               */
/* ------------------------------------------------------------------ */

function RuleItem({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-2.5">
      <span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span>
      <span>
        <strong className="text-heading font-semibold">{label}</strong> {children}
      </span>
    </li>
  );
}

const CHAPTERS: RuleChapter[] = [
  {
    id: "regras-preparados",
    chip: "Preparados",
    title: "Preparados",
    content: () => <p>Itens de uso único que geram efeitos variados quando usados. A CD para fabricar qualquer preparado é 15.</p>,
  },
  {
    id: "regras-catalisadores",
    chip: "Catalisadores",
    title: "Catalisadores",
    content: () => (
      <>
        <p>Substâncias preparadas através de processos alquímicos, catalisadores são itens de uso único que melhoram o efeito de uma magia quando ela é lançada. Você precisa estar empunhando um catalisador para usá-lo e só pode usar um catalisador por vez. Reduções de custo de catalisadores acumulam com outras reduções de custo. Catalisadores que aumentam o dano só funcionam em magias que já causem dano.</p>
        <p>A CD para fabricar qualquer catalisador é 15 e para fabricá-lo você deve ser treinado em Misticismo.</p>
      </>
    ),
  },
  {
    id: "regras-venenos",
    chip: "Venenos",
    title: "Venenos",
    content: () => (
      <>
        <p>Substâncias naturais ou preparadas perigosas para seres vivos. Exceto se indicado o contrário, a CD para fabricar qualquer veneno é 20.</p>
        <h4 className="font-display text-lg font-bold text-amber-950 tracking-wide">Regras de Venenos:</h4>
        <p>Venenos são classificados de acordo com o método de inoculação.</p>
        <ul className="space-y-4">
          <RuleItem label="Contato:">Inoculados via um ataque que acerte (ou se a vítima toca o objeto envenenado). Aplicar um veneno em uma arma exige uma ação de movimento e uma rolagem de 1d6. Se você rolar 1, se envenena acidentalmente (mas veja o poder Venefício). O veneno permanece na arma até acertar um ataque ou até o fim da cena (o que acontecer primeiro).</RuleItem>
          <RuleItem label="Inalação:">Inoculados via respiração. São armazenados em frascos que podem ser arremessados em alcance curto. Quando o frasco se quebra, libera o veneno num cubo com 3m de lado. Todas as criaturas na área são expostas — prender a respiração não impede a inoculação, pois o veneno pode entrar por canais lacrimais, membranas nasais e outras partes do corpo.</RuleItem>
          <RuleItem label="Ingestão:">Inoculados através da ingestão de comida ou bebida.</RuleItem>
        </ul>
        <p className="border-l-2 border-[rgb(var(--gilt-rgb))]/50 pl-4">Uma criatura exposta a um veneno deve fazer um teste de Fortitude (CD definida pelo aplicador do veneno, atributo-chave Int). Se falhar, sofre o efeito do veneno (efeitos em parênteses afetam vítimas que passem no teste de resistência). Efeitos que não sejam instantâneos, como perda de PV recorrente ou condições, deixam a vítima com a condição envenenada, e curar esta condição encerra quaisquer efeitos de veneno (mas não recupera PV perdidos).</p>
      </>
    ),
  },
];

const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export default function AlquimicosPage() {
  const [activeTab, setActiveTab] = useState<TabId>("todos");
  const [searchTerm, setSearchTerm] = useState("");
  const [originFilter, setOriginFilter] = useState("todos");
  const rules = useRulesModal(CHAPTER_IDS);

  /* Abas com link direto: /equipamentos/alquimicos#venenos */
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash === "preparados" || hash === "catalisadores" || hash === "venenos") setActiveTab(hash);
  }, []);

  const changeTab = (tab: TabId) => {
    setActiveTab(tab);
    setSearchTerm("");
    setOriginFilter("todos");
    const base = window.location.pathname + window.location.search;
    window.history.replaceState(null, "", tab === "todos" ? base : `${base}#${tab}`);
  };

  const byTab = useMemo(() => (activeTab === "todos" ? alchemy : alchemy.filter((a) => a.type === TYPE_OF[activeTab])), [activeTab]);
  const origins = useMemo(() => originsOf(byTab), [byTab]);

  const tabs: { id: TabId; label: string; count: number; icon: React.ReactNode }[] = (
    [
      ["todos", "Todos"],
      ["preparados", "Preparados"],
      ["catalisadores", "Catalisadores"],
      ["venenos", "Venenos"],
    ] as [TabId, string][]
  ).map(([id, label]) => {
    const type = id === "todos" ? null : TYPE_OF[id];
    const Icon = type ? TYPE_ICON[type] : AllGlyph;
    return {
      id,
      label,
      count: type ? alchemy.filter((a) => a.type === type).length : alchemy.length,
      icon: <Icon className="w-4 h-4" />,
    };
  });

  const filtered = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return byTab
      .filter(
        (a) =>
          (!term ||
            a.name.toLowerCase().includes(term) ||
            a.description.toLowerCase().includes(term) ||
            a.origin.toLowerCase().includes(term)) &&
          matchesOrigin(a.origin, originFilter)
      )
      .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  }, [byTab, searchTerm, originFilter]);

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">
      <style>{`:root{--venom-rgb:122,196,120}[data-theme="light"]{--venom-rgb:38,118,52}`}</style>

      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      {/* Cabeçalho com o caminho Início / Equipamentos / Alquímicos */}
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
              <span className="text-heading" aria-current="page">Alquímicos</span>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Alquímicos</PageTitle>

        {/* Abas do capítulo: marcadores de livro */}
        <nav aria-label="Tipos de alquímico" className="mb-6 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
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
          searchId="busca-alquimicos"
          searchLabel="Buscar alquímico"
          placeholder="Buscar por nome, descrição ou origem..."
          searchTerm={searchTerm}
          onSearch={setSearchTerm}
          origins={origins}
          originFilter={originFilter}
          onOrigin={setOriginFilter}
          onOpenRules={rules.openRules}
        />

        <ResultsHeading>
          {filtered.length} {filtered.length === 1 ? "Alquímico Encontrado" : "Alquímicos Encontrados"}
        </ResultsHeading>

        {filtered.length === 0 ? (
          <EmptyResults>Nenhum alquímico encontrado com os filtros aplicados.</EmptyResults>
        ) : (
          <>
            {/* Celular: verbetes */}
            <div className="md:hidden space-y-3 mb-16">
              {filtered.map((a) => (
                <AlchemyEntry key={a.id} item={a} />
              ))}
            </div>
            {/* Computador: tabela de referência */}
            <div className="hidden md:block rpg-frame rounded-sm overflow-x-auto mb-16">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[rgb(var(--bg-card-rgb))] border-b-2 border-[rgb(var(--gilt-rgb))]/40 font-display text-sm text-amber-950/75">
                  <th scope="col" className="py-3 px-4 font-bold tracking-wide">Alquímico</th>
                  <th scope="col" className="py-3 px-3 font-bold tracking-wide">Tipo</th>
                  <th scope="col" className="py-3 px-3 font-bold tracking-wide text-center">Espaços</th>
                  <th scope="col" className="py-3 px-4 font-bold tracking-wide text-right">Preço</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item, i) => {
                  const tone = TONE[item.type] ?? "--gilt-rgb";
                  const TIcon = TYPE_ICON[item.type] ?? FlaskGlyph;
                  return (
                  <tr
                    key={item.id}
                    className={`border-b border-[rgb(var(--gilt-rgb))]/10 last:border-b-0 transition-colors hover:bg-[rgb(var(--accent-rgb))]/[0.07] ${i % 2 === 0 ? "bg-[rgb(var(--bg-inset-rgb))]" : "bg-[rgb(var(--bg-card-rgb))]/60"}`}
                  >
                    <td className="py-3 px-4 align-top">
                      <p className="font-display text-base lg:text-lg font-bold text-heading leading-snug">{item.name}</p>
                      <div className="mt-1">
                        <RichText text={item.description} className="text-amber-950/85 text-[1rem] leading-[1.6]" />
                      </div>
                      <p className="mt-1.5 font-display text-[10px] font-bold uppercase tracking-widest text-amber-950/45">{item.origin}</p>
                    </td>
                    <td className="py-3 px-3 align-top whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: `rgb(var(${tone}))` }}>
                        <TIcon className="w-4 h-4" />
                        {SINGULAR[item.type] ?? item.type}
                      </span>
                    </td>
                    <td className="py-3 px-3 align-top text-center text-amber-950/90 whitespace-nowrap">{has(item.spaces) ? item.spaces : "—"}</td>
                    <td className="py-3 px-4 align-top text-right font-semibold text-[rgb(var(--gilt-rgb))] whitespace-nowrap">{has(item.price) ? item.price : "—"}</td>
                  </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          </>
        )}
      </main>

      {/* ================= Modal: Regras de Alquimia ================= */}
      {rules.open && (
        <RulesModal
          title="Regras de Alquimia"
          intro={<p>Inclui preparados, catalisadores e venenos.</p>}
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


/* Verbete do alquímico: texto inteiro na página, com o tipo em cor própria */
function AlchemyEntry({ item }: { item: Alchemy }) {
  const tone = TONE[item.type] ?? "--gilt-rgb";
  const Icon = TYPE_ICON[item.type] ?? FlaskGlyph;
  return (
    <article className="relative overflow-hidden rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/60 px-4 sm:px-5 pt-4 pb-3">
      <span className="absolute left-0 inset-y-0 w-[3px]" style={{ background: `rgba(var(${tone}),0.75)` }} aria-hidden="true" />
      <header className="flex items-start justify-between gap-3 mb-2">
        <div className="min-w-0">
          <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide leading-snug">{item.name}</h3>
          <span
            className="mt-1.5 inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 font-display text-xs font-bold tracking-wide"
            style={{ borderColor: `rgba(var(${tone}),0.45)`, color: `rgb(var(${tone}))` }}
          >
            <Icon className="w-3.5 h-3.5" />
            {SINGULAR[item.type] ?? item.type}
          </span>
        </div>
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