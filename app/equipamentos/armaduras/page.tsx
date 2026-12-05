"use client";

import Link from "next/link";
import { useState, useMemo, useRef, useEffect } from "react";

// Armaduras e escudos gerais
import { armors } from "@/data/armors";
import { Armor, ArmorType } from "@/types/armors";
import { getOriginGroup } from "@/types/power";

// Armaduras mágicas
import { enchantments, specificWeapons as specificArmors } from "@/data/magicarmor";
import { Enchantment, SpecificWeapon as SpecificArmor } from "@/types/magic";

import ThemeToggle from "@/components/ThemeToggle";
import {
  FOCUS,
  READING_TEXT,
  Corners,
  RichText,
  EndFlourish,
  PageTitle,
  CatalogToolbar,
  ResultsHeading,
  EmptyResults,
  ModalShell,
  ModalTitle,
  RulesModal,
  useRulesModal,
  useItemLink,
  SiteFooter,
  type RuleChapter,
} from "@/components/Grimorio";

/* ------------------------------------------------------------------ */
/* Constantes                                                          */
/* ------------------------------------------------------------------ */

type TabId = "arsenal" | "encantos" | "especificas";

const ALL_TYPES: ArmorType[] = ["Leve", "Pesada", "Escudo"];

const originsOf = (items: { origin: string }[]) =>
  Array.from(new Set(items.map((i) => getOriginGroup(i.origin)))).sort((a, b) => a.localeCompare(b, "pt-BR"));

const matchesOrigin = (origin: string, filter: string) => filter === "todos" || getOriginGroup(origin) === filter;

/* Preço dos itens específicos vem sem "T$" e com "-" quando não há */
const formatMagicPrice = (price: string) => {
  const p = price.trim();
  if (!p || p === "-" || p === "—") return null;
  return p.startsWith("T$") ? p : `T$ ${p}`;
};

/* Números com o sinal do livro: +5, –2, 0,5 */
const fmtDefense = (n: number) => (n > 0 ? `+${n}` : String(n));
const fmtPenalty = (n: number) => (n < 0 ? `–${Math.abs(n)}` : String(n));
const fmtSpaces = (n: number) => String(n).replace(".", ",");

/* Rótulo do tipo na tabela */
const TYPE_LABEL: Record<ArmorType, string> = { Leve: "Armadura leve", Pesada: "Armadura pesada", Escudo: "Escudo" };

/* ------------------------------------------------------------------ */
/* Glifos                                                              */
/* ------------------------------------------------------------------ */

function ShieldGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M12 3l7.5 3v5.5c0 4.5-3.2 8-7.5 9.5-4.3-1.5-7.5-5-7.5-9.5V6z" />
    </svg>
  );
}

/* Ícones do tipo: armadura leve (gibão), pesada (peitoral com placas), escudo */
function TypeGlyph({ type, className = "" }: { type: ArmorType; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {type === "Escudo" && <path d="M12 3l7.5 3v5.5c0 4.5-3.2 8-7.5 9.5-4.3-1.5-7.5-5-7.5-9.5V6z" />}
      {type === "Leve" && (
        <>
          <path d="M8 3l4 2 4-2 4 3-2 4v11H6V10L4 6z" />
          <path d="M12 5v16" strokeDasharray="1.5 2" />
        </>
      )}
      {type === "Pesada" && (
        <>
          <path d="M8 3l4 2 4-2 4 3-2 4v11H6V10L4 6z" />
          <path d="M6 12h12M6 16h12M12 5v7" />
        </>
      )}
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
/* Regras de Armaduras e Escudos (texto preservado)                    */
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

const B = ({ children }: { children: React.ReactNode }) => <strong className="text-heading font-semibold">{children}</strong>;

const CHAPTERS: RuleChapter[] = [
  {
    id: "armaduras",
    chip: "Armaduras",
    title: "Armaduras",
    content: () => (
      <>
        <p>
          Armaduras são classificadas em <B>leves e pesadas</B>, de acordo com a sua facilidade de uso e mobilidade.
        </p>
        <ul className="space-y-4">
          <RuleItem label="Armaduras Leves.">
            Feitas de tecido, couro ou peles, oferecem pouca proteção, mas muita liberdade de movimentos. Vestir ou remover uma armadura leve é uma <B>ação completa</B>.
          </RuleItem>
          <RuleItem label="Armaduras Pesadas.">
            Feitas de cota de malha ou placas de aço. Oferecem maior proteção, mas restringem seus movimentos. Se usar uma armadura pesada, <B>você não aplica sua Destreza na Defesa</B> e tem seu <B>deslocamento reduzido em 3m</B>. Vestir ou remover uma armadura pesada <B>demora cinco minutos</B>. <B>Dormir de armadura pesada deixa você fatigado pelo dia</B>.
          </RuleItem>
        </ul>
      </>
    ),
  },
  {
    id: "escudos",
    chip: "Escudos",
    title: "Escudos",
    content: () => (
      <>
        <p>
          Existem escudos <B>leves</B> e <B>pesados</B>. Um personagem proficiente em escudo sabe usar ambos. Colocar ou tirar um escudo de qualquer tipo é uma <B>ação de movimento</B>.
        </p>
        <div className="space-y-3 border-l-2 border-[rgb(var(--gilt-rgb))]/50 pl-4">
          <h4 className="font-display text-lg font-bold text-amber-950 tracking-wide">Ataque com Escudo</h4>
          <p>
            Caso possua proficiência em armas marciais, você pode usar um escudo para atacar, mas <B>perde seu bônus na Defesa até seu próximo turno</B> se fizer isso. Escudos leves causam 1d4 pontos de dano de impacto e escudos pesados causam 1d6 pontos de dano de impacto, ambos com crítico x2. Embora possam ser usados para atacar, escudos <B>não contam como armas</B>.
          </p>
        </div>
      </>
    ),
  },
  {
    id: "nao-proficiencia",
    chip: "Não proficiência",
    title: "Penalidade por Não Proficiência",
    content: () => (
      <p>
        Um personagem vestindo uma armadura ou empunhando escudo que não saiba usar aplica a <B>penalidade da armadura em todas as perícias baseadas em Força e Destreza</B>.
      </p>
    ),
  },
  {
    id: "caracteristicas",
    chip: "Características",
    title: "Características das Armaduras e Escudos",
    content: () => (
      <ul className="space-y-4">
        <RuleItem label="Preço.">Este é o preço por armaduras completas — “partes” de armaduras não costumam ser vendidas separadamente e não fornecem proteção quando usadas de forma avulsa.</RuleItem>
        <RuleItem label="Bônus na Defesa.">
          Cada armadura fornece um bônus na Defesa do usuário. Não se pode vestir uma armadura sobre outra. Pode-se usar armadura e escudo ao mesmo tempo (os bônus se acumulam), mas <B>não dois escudos</B>.
        </RuleItem>
        <RuleItem label="Penalidade de Armadura.">
          Aplique a penalidade de armadura em testes de <B>Acrobacia, Furtividade e Ladinagem</B> (e em testes de <B>Atletismo para natação</B>). Penalidades de armaduras e escudos se acumulam.
        </RuleItem>
        <RuleItem label="Espaço.">Quantos espaços a armadura ou escudo ocupa, importante para a capacidade de carga do personagem.</RuleItem>
      </ul>
    ),
  },
];

const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

/* ------------------------------------------------------------------ */
/* Ficha da armadura (modal)                                           */
/* ------------------------------------------------------------------ */

function StatCell({ label, value, strong = false }: { label: string; value: string | number; strong?: boolean }) {
  return (
    <div className="px-3 py-3 text-center">
      <p className="font-display text-[11px] sm:text-xs font-bold text-amber-950/65 tracking-wide mb-1">{label}</p>
      <p className={`leading-tight ${strong ? "font-display text-2xl sm:text-3xl font-bold text-heading" : "text-[1.0625rem] sm:text-lg font-semibold text-amber-950"}`}>
        {value}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export default function ArmadurasPage() {
  const [activeTab, setActiveTab] = useState<TabId>("arsenal");
  const [searchTerm, setSearchTerm] = useState("");
  const [originFilter, setOriginFilter] = useState("todos");
  const [typeFilter, setTypeFilter] = useState<string[]>([]);
  const [selectedArmor, setSelectedArmor] = useState<Armor | null>(null);
  const rules = useRulesModal(CHAPTER_IDS);
  useItemLink("armadura", armors, selectedArmor, setSelectedArmor, () => setActiveTab("arsenal"));
  const armorBodyRef = useRef<HTMLDivElement>(null);

  /* Abas com link direto: /equipamentos/armaduras#encantos */
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash === "encantos" || hash === "especificas") setActiveTab(hash);
  }, []);

  const changeTab = (tab: TabId) => {
    setActiveTab(tab);
    setSearchTerm("");
    setOriginFilter("todos");
    const base = window.location.pathname + window.location.search;
    window.history.replaceState(null, "", tab === "arsenal" ? base : `${base}#${tab}`);
  };

  const tabs: { id: TabId; label: string; count: number }[] = [
    { id: "arsenal", label: "Armaduras e escudos", count: armors.length },
    { id: "encantos", label: "Encantos", count: enchantments.length },
    { id: "especificas", label: "Itens específicos", count: specificArmors.length },
  ];

  const origins = useMemo(() => {
    if (activeTab === "encantos") return originsOf(enchantments);
    if (activeTab === "especificas") return originsOf(specificArmors);
    return originsOf(armors);
  }, [activeTab]);

  const term = searchTerm.toLowerCase();

  /* ----- Armaduras e escudos ----- */
  const toggleType = (value: string) =>
    setTypeFilter((prev) => (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]));

  const filteredArmors = useMemo(() => {
    return armors
      .filter(
        (a) =>
          (!term || a.name.toLowerCase().includes(term) || a.description.toLowerCase().includes(term) || a.origin.toLowerCase().includes(term)) &&
          matchesOrigin(a.origin, originFilter) &&
          (typeFilter.length === 0 || typeFilter.includes(a.type))
      )
      .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  }, [term, originFilter, typeFilter]);

  // Ordem de navegação no modal = ordem em que aparecem na tela
  const armorIndex = selectedArmor ? filteredArmors.findIndex((a) => a.id === selectedArmor.id) : -1;
  const prevArmor = armorIndex > 0 ? filteredArmors[armorIndex - 1] : null;
  const nextArmor = armorIndex >= 0 && armorIndex < filteredArmors.length - 1 ? filteredArmors[armorIndex + 1] : null;

  const openArmor = (a: Armor) => {
    setSelectedArmor(a);
    armorBodyRef.current?.scrollTo({ top: 0 });
  };

  useEffect(() => {
    if (!selectedArmor) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" && prevArmor) openArmor(prevArmor);
      if (e.key === "ArrowRight" && nextArmor) openArmor(nextArmor);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  /* ----- Encantos e específicos ----- */
  const filteredEnchantments = useMemo(
    () =>
      enchantments
        .filter(
          (e) =>
            (!term || e.name.toLowerCase().includes(term) || e.description.toLowerCase().includes(term) || e.origin.toLowerCase().includes(term)) &&
            matchesOrigin(e.origin, originFilter)
        )
        .sort((a, b) => a.name.localeCompare(b.name, "pt-BR")),
    [term, originFilter]
  );

  const filteredSpecific = useMemo(
    () =>
      specificArmors
        .filter(
          (w) =>
            (!term || w.name.toLowerCase().includes(term) || w.description.toLowerCase().includes(term) || w.origin.toLowerCase().includes(term)) &&
            matchesOrigin(w.origin, originFilter)
        )
        .sort((a, b) => a.name.localeCompare(b.name, "pt-BR")),
    [term, originFilter]
  );

  const resultCount =
    activeTab === "arsenal" ? filteredArmors.length : activeTab === "encantos" ? filteredEnchantments.length : filteredSpecific.length;
  const resultLabel =
    activeTab === "arsenal"
      ? resultCount === 1 ? "Armadura ou Escudo Encontrado" : "Armaduras e Escudos Encontrados"
      : activeTab === "encantos"
        ? resultCount === 1 ? "Encanto Encontrado" : "Encantos Encontrados"
        : resultCount === 1 ? "Item Específico Encontrado" : "Itens Específicos Encontrados";

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">

      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      {/* Cabeçalho com o caminho Início / Equipamentos / Armaduras */}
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
              <span className="text-heading" aria-current="page">Armaduras</span>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Armaduras & Escudos</PageTitle>

        {/* Abas do capítulo: marcadores de livro */}
        <nav aria-label="Seções de armaduras" className="mb-6 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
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
          searchId="busca-armaduras"
          searchLabel={activeTab === "arsenal" ? "Buscar armadura ou escudo" : activeTab === "encantos" ? "Buscar encanto" : "Buscar item específico"}
          placeholder="Buscar por nome, descrição ou origem..."
          searchTerm={searchTerm}
          onSearch={setSearchTerm}
          origins={origins}
          originFilter={originFilter}
          onOrigin={setOriginFilter}
          onOpenRules={rules.openRules}
        />

        {/* ================= Armaduras e escudos ================= */}
        {activeTab === "arsenal" && (
          <>
            {/* Filtro de tipo */}
            <div className="mb-8 rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/50 px-4 py-4 md:p-5 flex flex-wrap items-center gap-x-4 gap-y-3">
              <span className="flex items-center gap-2 font-display text-sm font-bold text-[rgb(var(--gilt-rgb))] tracking-wide">
                <FilterGlyph className="w-4 h-4" />
                Tipo
              </span>
              <div className="flex flex-wrap gap-1.5">
                {ALL_TYPES.map((type) => {
                  const active = typeFilter.includes(type);
                  const count = armors.filter((a) => a.type === type).length;
                  return (
                    <button
                      key={type}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleType(type)}
                      className={`flex items-center gap-1.5 rounded-sm border px-2.5 py-1 text-[0.95rem] transition-colors ${FOCUS} ${
                        active
                          ? "border-[rgb(var(--gilt-rgb))] bg-[rgb(var(--gilt-rgb))]/20 text-amber-950 font-semibold"
                          : "border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-inset-rgb))]/60 text-amber-950/80 hover:border-[rgb(var(--gilt-rgb))]/60 hover:text-amber-950"
                      }`}
                    >
                      <TypeGlyph type={type} className="text-[rgb(var(--gilt-rgb))]" />
                      {TYPE_LABEL[type]}
                      <span className="text-xs text-amber-950/50">{count}</span>
                    </button>
                  );
                })}
              </div>
              {typeFilter.length > 0 && (
                <button
                  type="button"
                  onClick={() => setTypeFilter([])}
                  className={`font-display text-sm font-bold text-amber-950/70 hover:text-amber-950 underline decoration-dotted underline-offset-4 ${FOCUS}`}
                >
                  Limpar
                </button>
              )}
            </div>

            <ResultsHeading>{resultCount} {resultLabel}</ResultsHeading>

            {filteredArmors.length === 0 ? (
              <EmptyResults>Nenhuma armadura ou escudo encontrado com os filtros aplicados.</EmptyResults>
            ) : (
              <div className="mb-16">
                {/* Celular: verbetes compactos */}
                <ul className="md:hidden space-y-2">
                  {filteredArmors.map((a) => (
                    <li key={a.id}>
                      <button
                        type="button"
                        onClick={() => openArmor(a)}
                        className={`w-full text-left rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/60 px-3.5 py-3 active:bg-[rgb(var(--bg-card-rgb))] ${FOCUS}`}
                      >
                        <span className="flex items-baseline justify-between gap-3">
                          <span className="font-display text-base font-bold text-amber-950 leading-snug">{a.name}</span>
                          <span className="shrink-0 text-sm font-semibold text-[rgb(var(--gilt-rgb))]">{a.price}</span>
                        </span>
                        <span className="flex items-center gap-1.5 text-sm text-amber-950/60 mb-2">
                          <TypeGlyph type={a.type} className="text-[rgb(var(--gilt-rgb))] w-3.5 h-3.5" />
                          {TYPE_LABEL[a.type]}
                        </span>
                        <span className="grid grid-cols-3 gap-2 text-center">
                          {[
                            ["Defesa", fmtDefense(a.defenseBonus)],
                            ["Penalidade", fmtPenalty(a.armorPenalty)],
                            ["Espaços", fmtSpaces(a.spaces)],
                          ].map(([label, value]) => (
                            <span key={label} className="min-w-0">
                              <span className="block font-display text-[10px] font-bold text-amber-950/55 tracking-wide">{label}</span>
                              <span className={`block truncate text-[0.95rem] ${label === "Defesa" ? "font-bold text-heading" : "text-amber-950/90"}`}>{value}</span>
                            </span>
                          ))}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>

                {/* Computador: tabela de referência única */}
                <div className="hidden md:block rpg-frame rounded-sm overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[rgb(var(--bg-card-rgb))] border-b-2 border-[rgb(var(--gilt-rgb))]/40 font-display text-sm text-amber-950/75">
                        <th scope="col" className="py-3 px-4 font-bold tracking-wide">Nome</th>
                        <th scope="col" className="py-3 px-3 font-bold tracking-wide">Tipo</th>
                        <th scope="col" className="py-3 px-3 font-bold tracking-wide text-center">Bônus na Defesa</th>
                        <th scope="col" className="py-3 px-3 font-bold tracking-wide text-center">Penalidade</th>
                        <th scope="col" className="py-3 px-3 font-bold tracking-wide text-center">Espaços</th>
                        <th scope="col" className="py-3 px-4 font-bold tracking-wide text-right">Preço</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredArmors.map((a, i) => (
                        <tr
                          key={a.id}
                          onClick={() => openArmor(a)}
                          className={`group cursor-pointer border-b border-[rgb(var(--gilt-rgb))]/10 last:border-b-0 transition-colors hover:bg-[rgb(var(--accent-rgb))]/10 ${
                            i % 2 === 0 ? "bg-[rgb(var(--bg-inset-rgb))]" : "bg-[rgb(var(--bg-card-rgb))]/60"
                          }`}
                        >
                          <td className="py-2.5 px-4">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                openArmor(a);
                              }}
                              className={`text-left font-display text-base font-bold text-amber-950 group-hover:text-heading transition-colors ${FOCUS}`}
                            >
                              {a.name}
                            </button>
                            <span className="block text-sm text-amber-950/55">{a.origin}</span>
                          </td>
                          <td className="py-2.5 px-3 text-amber-950/85 whitespace-nowrap">
                            <span className="inline-flex items-center gap-1.5">
                              <TypeGlyph type={a.type} className="text-[rgb(var(--gilt-rgb))]" />
                              {TYPE_LABEL[a.type]}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 text-center font-bold text-heading text-lg">{fmtDefense(a.defenseBonus)}</td>
                          <td className="py-2.5 px-3 text-center text-amber-950/90">{fmtPenalty(a.armorPenalty)}</td>
                          <td className="py-2.5 px-3 text-center text-amber-950/90">{fmtSpaces(a.spaces)}</td>
                          <td className="py-2.5 px-4 text-right font-semibold text-[rgb(var(--gilt-rgb))] whitespace-nowrap">{a.price}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}

        {/* ================= Encantos ================= */}
        {activeTab === "encantos" && (
          <>
            <ResultsHeading>{resultCount} {resultLabel}</ResultsHeading>
            {filteredEnchantments.length === 0 ? (
              <EmptyResults>Nenhum encantamento encontrado com o termo aplicado.</EmptyResults>
            ) : (
              <Masonry
                items={filteredEnchantments}
                render={(enc: Enchantment) => (
                  <MagicEntry key={enc.id} name={enc.name} origin={enc.origin} description={enc.description} />
                )}
              />
            )}
          </>
        )}

        {/* ================= Itens específicos ================= */}
        {activeTab === "especificas" && (
          <>
            <ResultsHeading>{resultCount} {resultLabel}</ResultsHeading>
            {filteredSpecific.length === 0 ? (
              <EmptyResults>Nenhum item específico encontrado com o termo aplicado.</EmptyResults>
            ) : (
              <Masonry
                items={filteredSpecific}
                render={(w: SpecificArmor) => (
                  <MagicEntry key={w.id} name={w.name} origin={w.origin} description={w.description} price={formatMagicPrice(w.price)} />
                )}
              />
            )}
          </>
        )}
      </main>

      {/* ================= Modal: Regras de Defesa ================= */}
      {rules.open && (
        <RulesModal
          title="Regras de Defesa"
          chapters={CHAPTERS}
          initialChapter={rules.initialChapter}
          onChapter={rules.onChapter}
          onClose={rules.closeRules}
        />
      )}

      {/* ================= Modal: Armadura ================= */}
      {selectedArmor && (
        <ModalShell
          labelledBy="armadura-titulo"
          onClose={() => setSelectedArmor(null)}
          bodyRef={armorBodyRef}
          header={
            <ModalTitle id="armadura-titulo" name={selectedArmor.name} origin={selectedArmor.origin} onClose={() => setSelectedArmor(null)} />
          }
        >
          <div className="px-4 py-6 sm:px-6 md:px-10 md:py-8 space-y-8">
            {/* Ficha da armadura */}
            <div className="rpg-frame card-grain relative rounded-sm bg-[rgb(var(--bg-card-rgb))]">
              <Corners />
              <div className="relative z-[2]">
                <div className="grid grid-cols-3 divide-x divide-[rgb(var(--gilt-rgb))]/20 border-b border-[rgb(var(--gilt-rgb))]/25">
                  <StatCell label="Bônus na Defesa" value={fmtDefense(selectedArmor.defenseBonus)} strong />
                  <StatCell label="Penalidade" value={fmtPenalty(selectedArmor.armorPenalty)} strong />
                  <StatCell label="Preço" value={selectedArmor.price} />
                </div>
                <div className="flex flex-wrap justify-center gap-2 px-4 py-3 bg-[rgb(var(--bg-inset-rgb))]/40">
                  <span className="inline-flex items-center gap-1.5 rounded-sm border border-[rgb(var(--gilt-rgb))]/30 px-2.5 py-1 text-[0.95rem]">
                    <TypeGlyph type={selectedArmor.type} className="text-[rgb(var(--gilt-rgb))]" />
                    <span className="font-semibold text-amber-950">{TYPE_LABEL[selectedArmor.type]}</span>
                  </span>
                  <span className="rounded-sm border border-[rgb(var(--gilt-rgb))]/30 px-2.5 py-1 text-[0.95rem]">
                    <span className="text-amber-950/60">Espaços: </span>
                    <span className="font-semibold text-amber-950">{fmtSpaces(selectedArmor.spaces)}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Descrição e imagem */}
            <section className="flow-root">
              {selectedArmor.image && (
                <figure className="relative mx-auto mb-5 w-full max-w-xs md:float-right md:ml-6 md:mb-3 md:w-56 rounded-sm border border-[rgb(var(--gilt-rgb))]/55 shadow-[inset_0_0_0_3px_rgba(var(--gilt-rgb),0.12)] bg-[rgb(var(--portrait-rgb))] overflow-hidden">
                  <img src={selectedArmor.image} alt={selectedArmor.name} className="w-full h-auto p-3 mix-blend-multiply" />
                </figure>
              )}
              <RichText text={selectedArmor.description} className={`text-amber-950/90 ${READING_TEXT}`} />
            </section>

            {/* Navegação entre armaduras da lista atual */}
            {(prevArmor || nextArmor) && (
              <div className="grid grid-cols-2 gap-3 pt-5 border-t border-[rgb(var(--gilt-rgb))]/25 font-display">
                <div>
                  {prevArmor && (
                    <button type="button" onClick={() => openArmor(prevArmor)} className={`group text-left rounded-sm p-2 -m-2 ${FOCUS}`}>
                      <span className="block text-xs text-amber-950/55 tracking-wide">‹ Anterior</span>
                      <span className="block text-sm sm:text-base font-bold text-amber-950/85 group-hover:text-heading transition-colors">{prevArmor.name}</span>
                    </button>
                  )}
                </div>
                <div className="text-right">
                  {nextArmor && (
                    <button type="button" onClick={() => openArmor(nextArmor)} className={`group text-right rounded-sm p-2 -m-2 ${FOCUS}`}>
                      <span className="block text-xs text-amber-950/55 tracking-wide">Próxima ›</span>
                      <span className="block text-sm sm:text-base font-bold text-amber-950/85 group-hover:text-heading transition-colors">{nextArmor.name}</span>
                    </button>
                  )}
                </div>
              </div>
            )}

            <EndFlourish />
          </div>
        </ModalShell>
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
          <ShieldGlyph className="text-[rgb(var(--gilt-rgb))] w-4 h-4 shrink-0" />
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