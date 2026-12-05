"use client";

import Link from "next/link";
import { useState, useMemo, useEffect } from "react";
import { priceImprovements, improvements, materialPrices } from "@/data/superior_items";
import { Improvement, ItemCategory, MaterialPriceRow, MaterialItemCategory } from "@/types/superior_item";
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

type TabId = "melhorias" | "materiais";

/* Categorias de item que recebem melhorias (mesma ordem de antes) */
const IMPROVEMENT_CATEGORIES: ItemCategory[] = ["Arma", "Armadura", "Escudo", "Esotérico", "Aventura", "Vestuário", "Ferramenta", "Munição", "Qualquer"];

/* Colunas de preço dos materiais */
const MATERIAL_COLUMNS: { key: MaterialItemCategory; label: string; short: string }[] = [
  { key: "Arma", label: "Arma", short: "Arma" },
  { key: "Armadura Leve", label: "Armadura leve", short: "Arm. leve" },
  { key: "Armadura Pesada", label: "Armadura pesada", short: "Arm. pesada" },
  { key: "Escudo", label: "Escudo", short: "Escudo" },
  { key: "Esotéricos", label: "Esotérico", short: "Esotérico" },
];

/* Usos específicos de cada material, na ordem em que aparecem */
const MATERIAL_USES: { key: keyof MaterialPriceRow; label: string }[] = [
  { key: "description_arma", label: "Armas" },
  { key: "description_armadura", label: "Armaduras & Escudos" },
  { key: "description_escudo", label: "Escudos" },
  { key: "description_esoterico", label: "Esotéricos" },
  { key: "description_municao", label: "Munições" },
];

/* Preço vazio, "-" ou "—": o material não serve para esse item */
const hasPrice = (v?: string) => !!v && !["-", "—", "–"].includes(v.trim());

/* Mantém "+ T$ 6.000" numa linha só (espaços inquebráveis); faixas longas ainda quebram no "a" */
const nb = (v: string) => v.replace(/\+\s*T\$\s*/g, "+\u00a0T$\u00a0").replace(/T\$\s+/g, "T$\u00a0");

const originsOf = (items: { origin?: string }[]) =>
  Array.from(new Set(items.map((i) => getOriginGroup(i.origin ?? "")).filter(Boolean))).sort((a, b) => a.localeCompare(b, "pt-BR"));

const matchesOrigin = (origin: string | undefined, filter: string) => filter === "todos" || getOriginGroup(origin ?? "") === filter;

/* ------------------------------------------------------------------ */
/* Glifos                                                              */
/* ------------------------------------------------------------------ */

/* Martelo sobre a bigorna */
function AnvilGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M3 10h13c0 2.5 2 4 5 4v1H15l-1.5 2.5V20h-7v-2.5L5 15c-1.5 0-2-2-2-5z" />
      <path d="M14 3l3 3-2 2-3-3zM15 7l-3.5 3" />
    </svg>
  );
}

/* Lingote */
function IngotGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M7 8h10l4 9H3z" />
      <path d="M7 8l2 9M17 8l-2 9" />
      <path d="M10 4.5l1 1.5M14 4.5l-1 1.5M12 3v2.5" />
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
/* Tabelas das regras                                                  */
/* ------------------------------------------------------------------ */

function RulesTable({ caption, head, rows, firstLeft = true, note }: { caption: string; head: string[]; rows: string[][]; firstLeft?: boolean; note?: string }) {
  return (
    <div className="rpg-frame rounded-sm overflow-x-auto not-italic">
      <table className="w-full border-collapse text-base">
        <caption className="font-display text-left px-4 py-3 text-base font-bold text-heading bg-[rgb(var(--bg-card-rgb))] border-b border-[rgb(var(--gilt-rgb))]/30 tracking-wide">{caption}</caption>
        <thead>
          <tr className="bg-[rgb(var(--bg-card-rgb))] border-b-2 border-[rgb(var(--gilt-rgb))]/40">
            {head.map((h, i) => (
              <th key={h} scope="col" className={`font-display px-3 py-2.5 text-xs sm:text-sm font-bold tracking-wide text-amber-950/75 whitespace-nowrap ${i === 0 && firstLeft ? "text-left" : "text-center"}`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r} className={`border-b border-[rgb(var(--gilt-rgb))]/10 last:border-b-0 ${r % 2 === 0 ? "bg-[rgb(var(--bg-inset-rgb))]" : "bg-[rgb(var(--bg-card-rgb))]/60"}`}>
              {row.map((cell, c) => (
                <td key={c} className={`px-3 py-2 whitespace-nowrap ${c === 0 ? `font-semibold text-amber-950 ${firstLeft ? "text-left" : "text-center"}` : "text-center text-amber-950/85"}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {note && <p className="px-4 py-2 text-sm text-right font-semibold text-amber-950/80 bg-[rgb(var(--bg-card-rgb))] border-t border-[rgb(var(--gilt-rgb))]/25">{note}</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Regras de Itens Superiores (texto preservado)                       */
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
    id: "regras-melhorias",
    chip: "Melhorias",
    title: "Melhorias",
    content: () => (
      <>
        <p>Apenas itens das categorias armas, armaduras e escudos, ferramentas, vestuário e esotéricos podem receber melhorias (Outras melhorias são retiradas da Dragão Brasil). As melhorias para cada categoria de item estão listadas na Tabela <strong>Melhorias</strong>. Cada melhoria só pode ser aplicada uma vez a um mesmo item.</p>
        <div className="max-w-md">
          <RulesTable
            caption="Tabela: Preço de Melhorias"
            head={["Número de Melhorias", "Aumento no Preço", "Aumento na CD"]}
            rows={priceImprovements.map((p) => [String(p.level), p.priceIncrease, p.cdIncrease])}
            firstLeft={false}
          />
        </div>
      </>
    ),
  },
  {
    id: "regras-materiais",
    chip: "Materiais especiais",
    title: "Materiais Especiais",
    content: () => (
      <p>Armas, armaduras, escudos e esotéricos podem ser feitos ou banhados de um material especial. Para isso, o item precisa ter a melhoria material especial e você precisa pagar o preço extra do material escolhido.</p>
    ),
  },
  {
    id: "fabricando",
    chip: "Fabricando",
    title: "Fabricando Itens Superiores",
    content: () => (
      <>
        <p>Itens superiores só podem ser fabricados por personagens com a habilidade Fabricar Item Superior. A fabricação deles segue a mesma regra de itens normais, porém, de acordo com o número de melhorias, o preço e a CD do teste de Ofício aumentam.</p>
        <p>Por exemplo, o preço de uma couraça é T$ 500. Fabricá-la exige um gasto de T$ 166 (um terço do preço) e um teste de Ofício contra CD 15. Já o preço de uma couraça com duas melhorias é T$ 3.500 (T$ 500 + T$ 3.000 das duas melhorias). Fabricá-la exige um gasto de T$ 1.166 (um terço do preço) e um teste de Ofício contra CD 25 (15 da CD base + 10 das duas melhorias).</p>
        <p>É possível adicionar melhorias a um item. Você paga a diferença de acordo com o novo número de melhorias. Por exemplo, para adicionar a terceira melhoria a um item que já possui duas, você precisa pagar mais T$ 2.000 (um terço da diferença de três para duas melhorias). Além disso, deve fazer um teste de Ofício contra a CD do número de melhorias que o item passará a ter e, se falhar por 5 ou mais, estraga o item.</p>
      </>
    ),
  },
  {
    id: "recursos-naturais",
    chip: "Recursos naturais",
    title: "Recursos Naturais",
    content: () => (
      <>
        <p>Certas criaturas, como dragões, elementais e monstros peçonhentos, fornecem recursos específicos como parte de seus tesouros. Entretanto, existem outros materiais de grande utilidade que podem ser extraídos de ameaças. Esta seção apresenta regras opcionais para mestres que desejam usar esse tipo de tesouro em suas aventuras.</p>
        <p>Recursos naturais podem ser incluídos em qualquer criatura que já não possua um recurso especial, e podem complementar seu tesouro normal ou substituí-lo (a critério do mestre). Para usar um desses recursos, escolha um tipo apropriado à criatura em questão. Alternativamente, você pode rolar na linha referente ao tipo da criatura na Tabela 3-5: Recursos Naturais. A quantidade de recursos fornecida depende do tamanho da criatura; criaturas Pequenas e Médias fornecem 1 unidade do recurso, criaturas Grandes e Enormes fornecem 2 unidades e criaturas Colossais fornecem 5 unidades. Criaturas Minúsculas são muito pequenas para produzir recursos. Embora seja possível extrair recursos de criaturas inteligentes, isso pode ser considerado um tabu, um crime ou simplesmente um ato hediondo, dependendo de onde os aventureiros estiverem.</p>
        <p>Recursos naturais são extraídos como recursos especiais; exigem uma hora de trabalho e um sucesso em um teste de Sobrevivência ou de um Ofício relacionado ao recurso, com CD 15 + ND da criatura. Em caso de falha, os recursos são estragados.</p>
        <RulesTable
          caption="Tabela 3-5: Recursos Naturais"
          head={["Tipo de Criatura (1d6)", "Carapaça", "Couro", "Fonte", "Ingrediente", "Mantimento", "Osso", "Sucata"]}
          rows={[
            ["Animal", "1", "2-3", "—", "—", "4-5", "6", "—"],
            ["Construto", "1-2", "—", "3", "—", "—", "—", "6"],
            ["Espírito*", "—", "—", "1-3", "4-6", "—", "—", "—"],
            ["Humanoide", "1", "2", "3", "—", "4", "5-6", "—"],
            ["Monstro", "1", "2", "3", "4", "5", "6", "—"],
            ["Morto-vivo", "1", "—", "2-3", "—", "—", "4-6", "—"],
          ]}
          note="* Use essa linha para criaturas Incorpóreas de qualquer tipo."
        />
      </>
    ),
  },
  {
    id: "tipos-de-recursos",
    chip: "Tipos de recursos",
    title: "Tipos de Recursos",
    content: () => (
      <>
        <p>A variedade de recursos existentes em Arton é tão vasta quanto sua fauna. A seguir são descritos os mais comuns, mas você pode expandir esta lista conforme adequado à sua campanha. Use os recursos descritos aqui e nas fichas de ameaças como base para suas ideias.</p>
        <p>A descrição de cada recurso indica seus usos. Para recursos que podem ser empregados como matéria-prima, seu valor, bem como o grau de qualidade dos itens que podem ser fabricados com ele, depende do patamar da ameaça da qual foi extraído.</p>
        <div className="max-w-md">
          <RulesTable
            caption="Tabela 3-6: Tipos de Recursos Naturais"
            head={["Patamar da Ameaça", "Valor/Qualidade"]}
            rows={[
              ["Iniciante", "T$ 20 para itens normais"],
              ["Veterano", "T$ 100 para itens superiores"],
              ["Campeão", "T$ 500 para itens mágicos"],
              ["Lenda", "T$ 2.500 para itens mágicos"],
            ]}
          />
        </div>
        <ul className="space-y-4">
          <RuleItem label="Carapaça.">Diversos tipos de carapaças servem como matéria-prima para couraças, lorigas segmentadas, meias armaduras, armaduras completas e escudos pesados. Esses itens contam como itens naturais para devotos de Allihanna, mas são mais frágeis que metal; cada vez que você sofre um acerto crítico, há 10% (1 em 1d10) de chance de que o item seja destruído. Um item mágico ou feito inteiramente de peças de uma criatura lenda não sofre esse efeito.</RuleItem>
          <RuleItem label="Couro.">Serve como matéria-prima para armaduras acolchoadas, armaduras de couro, gibões de peles e escudos leves. Ao fabricar uma versão mágica desses itens, você pode gastar 10 peças de couro de lendas para reduzir o custo do item em –1 PM.</RuleItem>
          <RuleItem label="Fonte.">Das penas de uma fênix às presas de um vampiro, várias criaturas carregam uma fagulha mística que pode ser usada como matéria-prima de itens esotéricos. Além disso, ao fabricar um acessório mágico, você pode gastar 10 fontes de lendas para reduzir o custo do item em –1 PM.</RuleItem>
          <RuleItem label="Ingrediente.">Diversas criaturas produzem substâncias que podem ser empregadas como ingredientes para itens alquímicos e poções mágicas, independente de seu patamar.</RuleItem>
          <RuleItem label="Mantimento.">Carne, leite, ovos e outros materiais podem ser usados como alimentos. Cada porção alimenta quatro pessoas; mantimentos de uma criatura iniciante contam como uma refeição comum, de uma criatura veterana ou campeã contam como um prato especial (determinado pelo mestre) e de uma criatura lenda contam como dois pratos especiais (com efeitos cumulativos).</RuleItem>
          <RuleItem label="Osso.">Ossos das mais variadas partes de criaturas servem como matéria-prima de armas. Peças de patamar veterano também podem ser usadas nas melhorias espinhoso ou macabro. Além disso, ao fabricar uma maça do terror ou um item tumular ou assustador, você pode pode gastar 10 peças de osso de lendas para reduzir o custo do item em –1 PM.</RuleItem>
          <RuleItem label="Sucata.">Partes de golens e outras criaturas artificiais servem como matéria-prima de engenhocas e itens de metal. Além disso, quando fabrica uma engenhoca, você pode gastar uma peça de sucata para receber um bônus no teste de Ofício (cumulativo com bônus de outros itens), conforme o patamar da criatura: veterano, +2; campeão, +5; lenda, +10.</RuleItem>
        </ul>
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
      className={`rounded-sm border px-2.5 py-1 text-[0.95rem] transition-colors ${FOCUS} ${
        active
          ? "border-[rgb(var(--gilt-rgb))] bg-[rgb(var(--gilt-rgb))]/20 text-amber-950 font-semibold"
          : "border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-inset-rgb))]/60 text-amber-950/80 hover:border-[rgb(var(--gilt-rgb))]/60 hover:text-amber-950"
      }`}
    >
      {children}
    </button>
  );
}

function FilterBar({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div role="group" aria-label={label} className="mb-8 rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/50 px-4 py-3.5 md:px-5 flex flex-wrap items-center gap-x-4 gap-y-2.5">
      <span className="flex items-center gap-2 font-display text-sm font-bold text-[rgb(var(--gilt-rgb))] tracking-wide">
        <FilterGlyph className="w-4 h-4" />
        {label}
      </span>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

/* Etiquetas "aplica-se a" */
function CategoryTags({ categories }: { categories: ItemCategory[] }) {
  return (
    <span className="flex flex-wrap gap-1">
      {categories.map((c) => (
        <span
          key={c}
          className={`rounded-sm border px-1.5 py-0.5 font-display text-[11px] font-bold tracking-wide whitespace-nowrap ${
            c === "Qualquer" ? "border-[rgb(var(--accent-rgb))]/45 text-[rgb(var(--accent-rgb))]" : "border-[rgb(var(--gilt-rgb))]/40 text-[rgb(var(--gilt-rgb))]"
          }`}
        >
          {c}
        </span>
      ))}
    </span>
  );
}

/* Descrição do material com os usos por tipo de item */
function MaterialText({ row, size = "table" }: { row: MaterialPriceRow; size?: "table" | "card" }) {
  const text = size === "table" ? "text-[1rem] leading-[1.6]" : "text-[1.0625rem] leading-[1.65]";
  return (
    <>
      <RichText text={row.description} className={`text-amber-950/85 ${text}`} />
      {MATERIAL_USES.some((u) => row[u.key]) && (
        <div className="mt-2.5 space-y-1.5">
          {MATERIAL_USES.filter((u) => row[u.key]).map((u) => (
            <p key={u.key} className={`rounded-sm border border-[rgb(var(--gilt-rgb))]/20 bg-[rgb(var(--bg-inset-rgb))]/60 px-2.5 py-1.5 text-amber-950/85 ${text}`}>
              <strong className="font-display text-xs font-bold uppercase tracking-wider text-heading mr-1.5">{u.label}:</strong>
              {row[u.key] as string}
            </p>
          ))}
        </div>
      )}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export default function ItensSuperioresPage() {
  const [activeTab, setActiveTab] = useState<TabId>("melhorias");
  const [searchTerm, setSearchTerm] = useState("");
  const [originFilter, setOriginFilter] = useState("todos");
  const [category, setCategory] = useState<ItemCategory | "Todos">("Todos");
  const [materialFor, setMaterialFor] = useState<MaterialItemCategory | "Todos">("Todos");
  const rules = useRulesModal(CHAPTER_IDS);

  /* Abas com link direto: /equipamentos/superiores#materiais */
  useEffect(() => {
    if (window.location.hash === "#materiais") setActiveTab("materiais");
  }, []);

  const changeTab = (tab: TabId) => {
    setActiveTab(tab);
    setSearchTerm("");
    setOriginFilter("todos");
    const base = window.location.pathname + window.location.search;
    window.history.replaceState(null, "", tab === "melhorias" ? base : `${base}#${tab}`);
  };

  const tabs: { id: TabId; label: string; count: number; icon: React.ReactNode }[] = [
    { id: "melhorias", label: "Melhorias", count: improvements.length, icon: <AnvilGlyph className="w-4 h-4" /> },
    { id: "materiais", label: "Materiais especiais", count: materialPrices.length, icon: <IngotGlyph className="w-4 h-4" /> },
  ];

  const origins = useMemo(() => (activeTab === "materiais" ? originsOf(materialPrices) : originsOf(improvements)), [activeTab]);
  const term = searchTerm.toLowerCase();

  /* ----- Melhorias: uma categoria inclui também as melhorias de "Qualquer" item ----- */
  const filteredImprovements = useMemo(
    () =>
      improvements
        .filter((imp) => {
          if (category !== "Todos") {
            if (category === "Qualquer" || category === "Munição") {
              if (!imp.category.includes(category)) return false;
            } else if (!imp.category.includes(category) && !imp.category.includes("Qualquer")) return false;
          }
          return (
            (!term ||
              imp.name.toLowerCase().includes(term) ||
              imp.effect.toLowerCase().includes(term) ||
              imp.description.toLowerCase().includes(term) ||
              (imp.origin ?? "").toLowerCase().includes(term)) &&
            matchesOrigin(imp.origin, originFilter)
          );
        })
        .sort((a, b) => a.name.localeCompare(b.name, "pt-BR")),
    [category, term, originFilter]
  );

  /* ----- Materiais: escolher um item mostra só os materiais que servem para ele ----- */
  const filteredMaterials = useMemo(
    () =>
      materialPrices
        .filter(
          (row) =>
            (materialFor === "Todos" || hasPrice(row[materialFor])) &&
            (!term ||
              row.material.toLowerCase().includes(term) ||
              row.description.toLowerCase().includes(term) ||
              (row.origin ?? "").toLowerCase().includes(term) ||
              MATERIAL_USES.some((u) => ((row[u.key] as string | undefined) ?? "").toLowerCase().includes(term))) &&
            matchesOrigin(row.origin, originFilter)
        )
        .sort((a, b) => a.material.localeCompare(b.material, "pt-BR")),
    [materialFor, term, originFilter]
  );

  const columns = materialFor === "Todos" ? MATERIAL_COLUMNS : MATERIAL_COLUMNS.filter((c) => c.key === materialFor);

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">

      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      {/* Cabeçalho com o caminho Início / Equipamentos / Superiores */}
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
              <span className="text-heading" aria-current="page">Superiores</span>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Itens Superiores</PageTitle>

        {/* Abas do capítulo: marcadores de livro */}
        <nav aria-label="Seções de itens superiores" className="mb-6 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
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
          searchId="busca-superiores"
          searchLabel={activeTab === "materiais" ? "Buscar material" : "Buscar melhoria"}
          placeholder={activeTab === "materiais" ? "Buscar por material, uso ou origem..." : "Buscar por nome, efeito ou descrição..."}
          searchTerm={searchTerm}
          onSearch={setSearchTerm}
          origins={origins}
          originFilter={originFilter}
          onOrigin={setOriginFilter}
          onOpenRules={rules.openRules}
        />

        {/* ================= Melhorias ================= */}
        {activeTab === "melhorias" && (
          <>
            <FilterBar label="Para qual item">
              <Chip active={category === "Todos"} onClick={() => setCategory("Todos")}>Todos</Chip>
              {IMPROVEMENT_CATEGORIES.map((c) => (
                <Chip key={c} active={category === c} onClick={() => setCategory(c)}>
                  {c}
                </Chip>
              ))}
            </FilterBar>

            <ResultsHeading>
              {filteredImprovements.length} {filteredImprovements.length === 1 ? "Melhoria Encontrada" : "Melhorias Encontradas"}
            </ResultsHeading>

            {filteredImprovements.length === 0 ? (
              <EmptyResults>Nenhuma melhoria encontrada com os filtros aplicados.</EmptyResults>
            ) : (
              <>
                {/* Celular: verbetes */}
                <div className="md:hidden space-y-3 mb-16">
                  {filteredImprovements.map((imp) => (
                    <ImprovementEntry key={imp.id} imp={imp} />
                  ))}
                </div>

                {/* Computador: tabela de referência */}
                <div className="hidden md:block rpg-frame rounded-sm overflow-x-auto mb-16">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[rgb(var(--bg-card-rgb))] border-b-2 border-[rgb(var(--gilt-rgb))]/40 font-display text-sm text-amber-950/75">
                        <th scope="col" className="py-3 px-4 font-bold tracking-wide">Melhoria</th>
                        <th scope="col" className="py-3 px-3 font-bold tracking-wide w-[22%]">Efeito</th>
                        <th scope="col" className="py-3 px-4 font-bold tracking-wide w-[17%]">Aplica-se a</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredImprovements.map((imp, i) => (
                        <tr
                          key={imp.id}
                          className={`border-b border-[rgb(var(--gilt-rgb))]/10 last:border-b-0 transition-colors hover:bg-[rgb(var(--accent-rgb))]/[0.07] ${i % 2 === 0 ? "bg-[rgb(var(--bg-inset-rgb))]" : "bg-[rgb(var(--bg-card-rgb))]/60"}`}
                        >
                          <td className="py-3 px-4 align-top">
                            <p className="font-display text-base lg:text-lg font-bold text-heading leading-snug flex items-center gap-2">
                              <AnvilGlyph className="text-[rgb(var(--gilt-rgb))] w-4 h-4 shrink-0" />
                              {imp.name}
                            </p>
                            <div className="mt-1">
                              <RichText text={imp.description} className="text-amber-950/85 text-[1rem] leading-[1.6]" />
                            </div>
                            {imp.origin && <p className="mt-1.5 font-display text-[10px] font-bold uppercase tracking-widest text-amber-950/45">{imp.origin}</p>}
                          </td>
                          <td className="py-3 px-3 align-top font-semibold text-amber-950 leading-snug">{imp.effect}</td>
                          <td className="py-3 px-4 align-top">
                            <CategoryTags categories={imp.category} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </>
        )}

        {/* ================= Materiais especiais ================= */}
        {activeTab === "materiais" && (
          <>
            <FilterBar label="Para qual item">
              <Chip active={materialFor === "Todos"} onClick={() => setMaterialFor("Todos")}>Todos</Chip>
              {MATERIAL_COLUMNS.map((c) => (
                <Chip key={c.key} active={materialFor === c.key} onClick={() => setMaterialFor(c.key)}>
                  {c.label}
                </Chip>
              ))}
            </FilterBar>

            <ResultsHeading>
              {filteredMaterials.length} {filteredMaterials.length === 1 ? "Material Encontrado" : "Materiais Encontrados"}
            </ResultsHeading>

            {filteredMaterials.length === 0 ? (
              <EmptyResults>Nenhum material encontrado com os filtros aplicados.</EmptyResults>
            ) : (
              <>
                {/* Celular: verbetes com os preços em grade */}
                <div className="md:hidden space-y-3 mb-16">
                  {filteredMaterials.map((row) => (
                    <article key={row.material} className="rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/60 px-4 pt-4 pb-3">
                      <h3 className="font-display text-lg font-bold text-heading tracking-wide leading-snug flex items-start gap-2 mb-2">
                        <IngotGlyph className="text-[rgb(var(--gilt-rgb))] w-4 h-4 shrink-0 mt-1" />
                        {row.material}
                      </h3>
                      <div className="mb-3 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-[rgb(var(--gilt-rgb))]/20 bg-[rgb(var(--gilt-rgb))]/15 text-[0.9rem]">
                        {columns.filter((c) => hasPrice(row[c.key])).map((c) => (
                          <div key={c.key} className="bg-[rgb(var(--bg-inset-rgb))]/85 px-2.5 py-1.5">
                            <p className="font-display text-[10px] font-bold uppercase tracking-widest text-amber-950/55">{c.label}</p>
                            <p className="font-semibold text-[rgb(var(--gilt-rgb))] leading-snug">{nb(row[c.key])}</p>
                          </div>
                        ))}
                      </div>
                      <MaterialText row={row} size="card" />
                      {row.origin && (
                        <p className="mt-3 pt-2 border-t border-[rgb(var(--gilt-rgb))]/15 font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/50">{row.origin}</p>
                      )}
                    </article>
                  ))}
                </div>

                {/* Computador: material à esquerda, preço adicional por tipo de item à direita */}
                <div className="hidden md:block rpg-frame rounded-sm overflow-x-auto mb-16">
                  <table className="w-full text-left border-collapse">
                    <caption className="sr-only">Preço adicional de materiais especiais</caption>
                    <thead>
                      <tr className="bg-[rgb(var(--bg-card-rgb))] border-b-2 border-[rgb(var(--gilt-rgb))]/40 font-display text-sm text-amber-950/75">
                        <th scope="col" className="py-3 px-4 font-bold tracking-wide">Material</th>
                        {columns.map((c) => (
                          <th key={c.key} scope="col" className={`py-3 px-2.5 font-bold tracking-wide text-center whitespace-nowrap ${materialFor === c.key ? "text-[rgb(var(--gilt-rgb))]" : ""}`}>
                            <span className="hidden xl:inline">{c.label}</span>
                            <span className="xl:hidden">{c.short}</span>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filteredMaterials.map((row, i) => (
                        <tr
                          key={row.material}
                          className={`border-b border-[rgb(var(--gilt-rgb))]/10 last:border-b-0 transition-colors hover:bg-[rgb(var(--accent-rgb))]/[0.07] ${i % 2 === 0 ? "bg-[rgb(var(--bg-inset-rgb))]" : "bg-[rgb(var(--bg-card-rgb))]/60"}`}
                        >
                          <td className="py-3 px-4 align-top">
                            <p className="font-display text-base lg:text-lg font-bold text-heading leading-snug flex items-center gap-2">
                              <IngotGlyph className="text-[rgb(var(--gilt-rgb))] w-4 h-4 shrink-0" />
                              {row.material}
                            </p>
                            <div className="mt-1">
                              <MaterialText row={row} />
                            </div>
                            {row.origin && <p className="mt-1.5 font-display text-[10px] font-bold uppercase tracking-widest text-amber-950/45">{row.origin}</p>}
                          </td>
                          {columns.map((c) => (
                            <td key={c.key} className="py-3 px-2.5 align-top text-center">
                              {hasPrice(row[c.key]) ? (
                                <span className="font-semibold text-[rgb(var(--gilt-rgb))] leading-snug inline-block max-w-[8.5rem]">{nb(row[c.key])}</span>
                              ) : (
                                <span className="text-amber-950/30">—</span>
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </>
        )}
      </main>

      {/* ================= Modal: Regras ================= */}
      {rules.open && (
        <RulesModal
          title="Regras de Itens Superiores"
          intro={
            <div className="space-y-3">
              <p>Itens superiores são equipamentos de alta qualidade, fabricados com as melhores técnicas e matérias-primas. Em termos de jogo, itens superiores possuem de uma a quatro melhorias. Cada melhoria fornece um benefício, mas aumenta o preço do item. Por exemplo, uma espada longa normal custa T$ 15. Uma espada longa superior com uma melhoria custa T$ 315. Já uma espada longa com quatro melhorias custa incríveis T$ 18.015!</p>
              <p>Itens com uma melhoria são caros, mas ainda relativamente comuns. Por exemplo, um castelo poderoso e próspero pode equipar seus guardas com armas com uma melhoria. Itens com duas melhorias são muito valiosos, e nunca são produzidos em grande quantidade. O capitão da guarda do mesmo castelo pode ter um item com duas melhorias. Já itens com três ou quatro melhorias são obras-primas, tão ou mais famosos quanto seus portadores. O senhor ou a senhora do castelo do exemplo talvez tenha um item assim, e ele provavelmente terá sido uma herança passada de geração em geração.</p>
            </div>
          }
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

/* Verbete da melhoria (celular) */
function ImprovementEntry({ imp }: { imp: Improvement }) {
  return (
    <article className="rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/60 px-4 pt-4 pb-3">
      <h3 className="font-display text-lg font-bold text-heading tracking-wide leading-snug flex items-start gap-2">
        <AnvilGlyph className="text-[rgb(var(--gilt-rgb))] w-4 h-4 shrink-0 mt-1" />
        {imp.name}
      </h3>
      <p className="mt-1 mb-2 font-semibold text-amber-950">{imp.effect}</p>
      <div className="mb-2.5">
        <CategoryTags categories={imp.category} />
      </div>
      <RichText text={imp.description} className="text-amber-950/85 text-[1.0625rem] leading-[1.65]" />
      {imp.origin && (
        <p className="mt-3 pt-2 border-t border-[rgb(var(--gilt-rgb))]/15 font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/50">{imp.origin}</p>
      )}
    </article>
  );
}