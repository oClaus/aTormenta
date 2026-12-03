"use client";

import Link from "next/link";
import { useState, useMemo, useRef, useEffect } from "react";

// Armas gerais
import { damageProgressionTable, weapons } from "@/data/weapons";
import { Weapon, DamageProgression, WeaponProficiency, WeaponGrip, DamageType, WeaponPurpose } from "@/types/weapon";
import { getOriginGroup } from "@/types/power";

// Armas mágicas
import { enchantments, specificWeapons } from "@/data/magics";
import { Enchantment, SpecificWeapon } from "@/types/magic";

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

const ALL_PROFICIENCIES: WeaponProficiency[] = ["Simples", "Marcial", "Exótica", "Fogo"];
const ALL_GRIPS: WeaponGrip[] = ["Leve", "Uma Mão", "Duas Mãos"];
const ALL_DAMAGE_TYPES: DamageType[] = ["Corte", "Perfuração", "Impacto", "Corte/Perfuração", "Impacto/Perfuração", "Ácido", "Essência"];
const ALL_PURPOSES: WeaponPurpose[] = ["Corpo a Corpo", "Distância", "Munição"];

type Filters = {
  proficiency: string[];
  grip: string[];
  type: string[];
  purpose: string[];
};

const EMPTY_FILTERS: Filters = { proficiency: [], grip: [], type: [], purpose: [] };

const originsOf = (items: { origin: string }[]) =>
  Array.from(new Set(items.map((i) => getOriginGroup(i.origin)))).sort((a, b) => a.localeCompare(b, "pt-BR"));

const matchesOrigin = (origin: string, filter: string) => filter === "todos" || getOriginGroup(origin) === filter;

/* Preço das armas específicas vem sem "T$" e com "-" quando não há */
const formatMagicPrice = (price: string) => {
  const p = price.trim();
  if (!p || p === "-" || p === "—") return null;
  return p.startsWith("T$") ? p : `T$ ${p}`;
};

/* ------------------------------------------------------------------ */
/* Glifos                                                              */
/* ------------------------------------------------------------------ */

function SwordGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M14.5 3.5H20.5V9.5L9 21 3 15z" />
      <path d="M7 13l4 4" />
      <path d="M4.5 19.5l-2 2" />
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
/* Tabela de dano (usada dentro das regras)                            */
/* ------------------------------------------------------------------ */

function DamageTable({ data }: { data: DamageProgression[][] }) {
  const headers = data[0].map((d) => d.step);
  const normalIndex = headers.indexOf("Normal");
  return (
    <div className="rpg-frame rounded-sm overflow-x-auto not-italic">
      <table className="w-full text-center border-collapse text-base">
        <caption className="font-display text-left px-4 py-3 text-base font-bold text-heading bg-[rgb(var(--bg-card-rgb))] border-b border-[rgb(var(--gilt-rgb))]/30 tracking-wide">
          Tabela Dano de Armas
        </caption>
        <thead>
          <tr className="bg-[rgb(var(--bg-card-rgb))] border-b-2 border-[rgb(var(--gilt-rgb))]/40">
            {headers.map((header, i) => (
              <th
                key={i}
                scope="col"
                className={`font-display px-3 py-2.5 text-xs sm:text-sm font-bold tracking-wide whitespace-nowrap ${
                  i === normalIndex ? "text-[rgb(var(--gilt-rgb))]" : "text-amber-950/75"
                }`}
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, r) => (
            <tr key={r} className={`border-b border-[rgb(var(--gilt-rgb))]/10 last:border-b-0 ${r % 2 === 0 ? "bg-[rgb(var(--bg-inset-rgb))]" : "bg-[rgb(var(--bg-card-rgb))]/60"}`}>
              {row.map((cell, c) => (
                <td
                  key={c}
                  className={`px-3 py-2 whitespace-nowrap ${
                    c === normalIndex ? "font-bold text-amber-950 bg-[rgb(var(--gilt-rgb))]/10" : "text-amber-950/85"
                  }`}
                >
                  {cell.damage}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Regras de Armas (texto preservado)                                  */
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
    id: "proficiencia",
    chip: "Proficiência",
    title: "Proficiência",
    content: () => (
      <>
        <ul className="space-y-4">
          <RuleItem label="Armas Simples.">Armas de manejo fácil, como adagas, clavas e lanças. Todos os personagens sabem usar armas simples.</RuleItem>
          <RuleItem label="Armas Marciais.">Espadas, machados e outras armas de uso específico de combatentes. Bárbaros, bardos, bucaneiros, caçadores, cavaleiros, guerreiros, nobres e paladinos sabem usar armas marciais.</RuleItem>
          <RuleItem label="Armas Exóticas.">Armas difíceis de dominar, como a corrente de espinhos e a espada bastarda. Exigem treinamento específico.</RuleItem>
          <RuleItem label="Armas de Fogo.">Armas de pólvora são raras em Arton, por isso exigem treinamento específico.</RuleItem>
          <RuleItem label="Penalidade por Não Proficiência.">Se você atacar com uma arma com a qual não seja proficiente, sofre –5 nos testes de ataque.</RuleItem>
        </ul>
        <p className="italic text-amber-950/75 border-l-2 border-[rgb(var(--gilt-rgb))]/50 pl-4">
          Todas as criaturas são proficientes em ataques desarmados e em suas armas naturais (veja quadro).
        </p>
      </>
    ),
  },
  {
    id: "proposito",
    chip: "Propósito",
    title: "Propósito",
    content: () => (
      <>
        <ul className="space-y-4">
          <RuleItem label="Corpo a Corpo.">Podem ser usadas para atacar alvos adjacentes. Para atacar com uma arma de combate corpo a corpo, faça um teste de Luta. Quando você ataca com uma arma corpo a corpo, soma sua Força às rolagens de dano.</RuleItem>
          <RuleItem label="Ataque à Distância.">Podem ser usadas para atacar alvos adjacentes ou à distância. Para atacar com uma arma de combate à distância, faça um teste de Pontaria. São subdivididas em de arremesso e de disparo:</RuleItem>
        </ul>
        <div className="ml-5 space-y-4">
          <p className="border-l-2 border-[rgb(var(--gilt-rgb))]/50 pl-4">
            <strong className="text-heading font-semibold">Arremesso.</strong> A própria arma é atirada, como uma adaga ou azagaia. Sacar uma arma de arremesso é uma ação de movimento. Quando você ataca com uma arma de arremesso, soma sua Força às rolagens de dano.
          </p>
          <p className="border-l-2 border-[rgb(var(--gilt-rgb))]/50 pl-4">
            <strong className="text-heading font-semibold">Disparo.</strong> A arma dispara um projétil, como um arco atira flechas. Sacar a munição de uma arma de disparo é uma ação livre. Recarregar uma arma de disparo exige as duas mãos. Quando ataca com uma arma de disparo, não soma nenhum valor de atributo às rolagens de dano.
          </p>
        </div>
      </>
    ),
  },
  {
    id: "empunhadura",
    chip: "Empunhadura",
    title: "Empunhadura",
    content: () => (
      <ul className="space-y-4">
        <RuleItem label="Leve.">Esta arma é usada com uma mão e se beneficia do poder Acuidade com Arma.</RuleItem>
        <RuleItem label="Uma mão.">Esta arma é usada com uma mão, deixando a outra mão livre para outros fins.</RuleItem>
        <RuleItem label="Duas mãos.">Esta arma é usada com as duas mãos. Livrar uma mão é uma ação livre. Reempunhá-la é uma ação de movimento (ou livre, se você puder sacá-la dessa forma).</RuleItem>
      </ul>
    ),
  },
  {
    id: "caracteristicas",
    chip: "Características",
    title: "Características das Armas",
    content: (go) => (
      <>
        <ul className="space-y-4">
          <RuleItem label="Preço.">Inclui acessórios básicos, como bainhas para lâminas e aljavas para flechas.</RuleItem>
          <RuleItem label="Dano.">
            Quando você acerta um ataque, rola o dano indicado (acrescente modificadores, se houver). O resultado é subtraído dos pontos de vida do alvo. O dano na tabela se refere a armas normais, para criaturas Pequenas e Médias. Veja a{" "}
            <button type="button" onClick={() => go("passos-de-dano")} className={`underline decoration-dotted decoration-[rgb(var(--gilt-rgb))]/70 underline-offset-4 hover:text-amber-950 ${FOCUS}`}>
              Tabela Dano de Armas
            </button>{" "}
            para armas menores ou maiores.
          </RuleItem>
          <RuleItem label="Crítico.">Quando você acerta um ataque rolando um 20 natural (ou seja, o dado mostra um 20), faz um acerto crítico. Neste caso, multiplique os dados de dano por 2. Bônus numéricos e dados extras (como pela habilidade Ataque Furtivo) não são multiplicados. Certas armas fazem críticos em margem maior que 20 ou multiplicam o dano por um valor maior que 2.</RuleItem>
        </ul>

        <dl className="ml-5 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 border-l-2 border-[rgb(var(--gilt-rgb))]/50 pl-4">
          <dt className="font-display font-bold text-heading">19.</dt>
          <dd>A arma tem margem de ameaça 19 ou 20.</dd>
          <dt className="font-display font-bold text-heading">18.</dt>
          <dd>A arma tem margem de ameaça 18, 19 ou 20.</dd>
          <dt className="font-display font-bold text-heading">x2, x3, x4.</dt>
          <dd>A arma causa dano dobrado, triplicado ou quadruplicado em caso de acerto crítico.</dd>
          <dt className="font-display font-bold text-heading">19/x3.</dt>
          <dd>A arma tem margem de ameaça 19 ou 20 e causa dano triplicado em caso de acerto crítico.</dd>
        </dl>

        <ul className="space-y-4">
          <RuleItem label="Alcance.">Armas com alcance podem ser usadas para ataques à distância. As categorias de alcance são curto (9m), médio (30m) e longo (90m). Você pode atacar dentro do alcance sem sofrer penalidades. Você pode atacar até o dobro do alcance, mas sofre –5 no teste de ataque. Armas sem alcance podem ser arremessadas em alcance curto com –5 no teste de ataque.</RuleItem>
          <RuleItem label="Tipo.">Armas tipicamente causam dano por corte (C), impacto (I) ou perfuração (P). Certas criaturas são resistentes ou imunes a certos tipos de dano.</RuleItem>
          <RuleItem label="Espaço.">Quantos espaços a arma ocupa, importante para a capacidade de carga do personagem.</RuleItem>
        </ul>
      </>
    ),
  },
  {
    id: "habilidades",
    chip: "Habilidades",
    title: "Habilidades de Armas",
    content: () => (
      <>
        <p>Algumas armas possuem uma ou mais das habilidades a seguir.</p>
        <ul className="space-y-4">
          <RuleItem label="Adaptável.">Uma arma de uma mão com esta habilidade pode ser usada com as duas mãos para aumentar seu dano em um passo.</RuleItem>
          <RuleItem label="Ágil.">Pode ser usada com Acuidade com Arma, mesmo não sendo uma arma leve.</RuleItem>
          <RuleItem label="Alongada.">Dobra o alcance natural do atacante, mas não permite atacar um adversário adjacente.</RuleItem>
          <RuleItem label="Desbalanceada.">Impõe uma penalidade de –2 em testes de ataque.</RuleItem>
          <RuleItem label="Dupla.">Pode ser usada com Estilo de Duas Armas (e poderes similares) para fazer ataques adicionais, como se fosse uma arma de uma mão e uma arma leve. Cada “ponta” conta como uma arma separada.</RuleItem>
          <RuleItem label="Versátil.">Fornece bônus em uma ou mais manobras (cumulativo com outros bônus de itens), conforme a arma.</RuleItem>
          <RuleItem label="Ocultável.">O tamanho e/ou formato da arma tornam mais fácil escondê-la. Ela fornece +5 em testes de Ladinagem para ocultá-la. A adaga é uma arma ocultável.</RuleItem>
          <RuleItem label="Surpreendente.">Uma vez por cena, se você sacar a arma como ação livre e usá-la para atacar no mesmo turno, o oponente fica desprevenido contra esse ataque.</RuleItem>
          <RuleItem label="Híbrida.">Uma arma híbrida possui dois ou mais modos de uso. Quando usa a arma, você considera apenas as características do modo que está usando e aplica apenas habilidades e efeitos que afetem este modo. Trocar de modo normalmente é uma ação de movimento (ou livre, se você tiver Saque Rápido). Aplicar melhorias e encantos em uma arma híbrida custa o dobro do preço em tibares.</RuleItem>
        </ul>
      </>
    ),
  },
  {
    id: "passos-de-dano",
    chip: "Passos de Dano",
    title: "Passos de Dano",
    content: () => (
      <>
        <p>Alguns efeitos podem aumentar ou diminuir o dano da arma em um ou mais “passos”. Consulte a Tabela Dano de Armas.</p>
        <DamageTable data={damageProgressionTable} />
      </>
    ),
  },
  {
    id: "desarmados-e-naturais",
    chip: "Desarmados e Naturais",
    title: "Ataques Desarmados & Armas Naturais",
    content: () => (
      <>
        <p>Um ataque desarmado é um soco, chute ou qualquer outro golpe que use seu próprio corpo. Um ataque desarmado é considerado uma arma leve corpo a corpo que causa dano de impacto não letal (1d3 pontos de dano para criaturas Pequenas e Médias) e não é afetado por efeitos que mencionem especificamente objetos ou armas empunhadas. Uma criatura só possui um único ataque desarmado.</p>
        <p>Armas naturais representam partes específicas do corpo de uma criatura que podem ser usadas para desferir ataques, como chifres, garras ou uma poderosa mordida. Armas naturais são consideradas armas leves corpo a corpo e, assim como ataques desarmados, não são afetadas por efeitos que afetem especificamente objetos ou que afetem armas que precisam ser empunhadas. A quantidade e tipo de dano de cada arma natural é apresentada em sua descrição.</p>
      </>
    ),
  },
  {
    id: "municoes",
    chip: "Munições",
    title: "Munições",
    content: () => (
      <>
        <p>Projéteis usados em armas de disparo. Munição é vendida em pacotes com projéteis suficientes para 20 ataques. Sempre que você faz um ataque com uma arma de disparo, a munição é perdida, independentemente de o ataque acertar ou não.</p>
        <p>Pacotes de munições podem receber melhorias e encantos como armas (mas efeitos de munições não acumulam com os da arma de disparo). O aumento no preço de um pacote de munição superior ou mágico é metade do aumento de uma arma (uma munição com uma melhoria, por exemplo, custa +T$ 150, em vez de +T$ 300).</p>
      </>
    ),
  },
];

const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

/* ------------------------------------------------------------------ */
/* Filtros do arsenal                                                  */
/* ------------------------------------------------------------------ */

function FilterGroup({
  title,
  options,
  selected,
  onToggle,
}: {
  title: string;
  options: string[];
  selected: string[];
  onToggle: (value: string) => void;
}) {
  return (
    <fieldset className="md:grid md:grid-cols-[8.5rem_1fr] md:items-baseline gap-3">
      <legend className="sr-only">{title}</legend>
      <p className="font-display text-sm font-bold text-[rgb(var(--gilt-rgb))] tracking-wide mb-2 md:mb-0" aria-hidden="true">
        {title}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {options.map((option) => {
          const active = selected.includes(option);
          return (
            <button
              key={option}
              type="button"
              aria-pressed={active}
              onClick={() => onToggle(option)}
              className={`rounded-sm border px-2.5 py-1 text-[0.95rem] transition-colors ${FOCUS} ${
                active
                  ? "border-[rgb(var(--gilt-rgb))] bg-[rgb(var(--gilt-rgb))]/20 text-amber-950 font-semibold"
                  : "border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-inset-rgb))]/60 text-amber-950/80 hover:border-[rgb(var(--gilt-rgb))]/60 hover:text-amber-950"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

/* ------------------------------------------------------------------ */
/* Ficha da arma (modal)                                               */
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

export default function ArmasPage() {
  const [activeTab, setActiveTab] = useState<TabId>("arsenal");
  const [searchTerm, setSearchTerm] = useState("");
  const [originFilter, setOriginFilter] = useState("todos");
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selectedWeapon, setSelectedWeapon] = useState<Weapon | null>(null);
  const rules = useRulesModal(CHAPTER_IDS);
  useItemLink("arma", weapons, selectedWeapon, setSelectedWeapon, () => setActiveTab("arsenal"));
  const weaponBodyRef = useRef<HTMLDivElement>(null);

  /* Abas com link direto: /equipamentos/armas#encantos */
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
    { id: "arsenal", label: "Arsenal", count: weapons.length },
    { id: "encantos", label: "Encantos", count: enchantments.length },
    { id: "especificas", label: "Armas específicas", count: specificWeapons.length },
  ];

  const origins = useMemo(() => {
    if (activeTab === "encantos") return originsOf(enchantments);
    if (activeTab === "especificas") return originsOf(specificWeapons);
    return originsOf(weapons);
  }, [activeTab]);

  const term = searchTerm.toLowerCase();

  /* ----- Arsenal ----- */
  const toggleFilter = (key: keyof Filters, value: string) =>
    setFilters((prev) => ({
      ...prev,
      [key]: prev[key].includes(value) ? prev[key].filter((v) => v !== value) : [...prev[key], value],
    }));

  const activeFilterCount =
    filters.proficiency.length + filters.grip.length + filters.type.length + filters.purpose.length;

  const filteredWeapons = useMemo(() => {
    return weapons
      .filter(
        (w) =>
          (!term ||
            w.name.toLowerCase().includes(term) ||
            w.description.toLowerCase().includes(term) ||
            w.origin.toLowerCase().includes(term)) &&
          matchesOrigin(w.origin, originFilter) &&
          (filters.proficiency.length === 0 || filters.proficiency.includes(w.proficiency)) &&
          (filters.grip.length === 0 || filters.grip.includes(w.grip)) &&
          (filters.type.length === 0 || filters.type.includes(w.type)) &&
          (filters.purpose.length === 0 || filters.purpose.includes(w.purpose))
      )
      .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  }, [term, originFilter, filters]);

  // Ordem de navegação no modal = ordem em que aparecem na tela
  const weaponOrder = filteredWeapons;
  const weaponIndex = selectedWeapon ? weaponOrder.findIndex((w) => w.id === selectedWeapon.id) : -1;
  const prevWeapon = weaponIndex > 0 ? weaponOrder[weaponIndex - 1] : null;
  const nextWeapon = weaponIndex >= 0 && weaponIndex < weaponOrder.length - 1 ? weaponOrder[weaponIndex + 1] : null;

  const openWeapon = (w: Weapon) => {
    setSelectedWeapon(w);
    weaponBodyRef.current?.scrollTo({ top: 0 });
  };

  useEffect(() => {
    if (!selectedWeapon) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" && prevWeapon) openWeapon(prevWeapon);
      if (e.key === "ArrowRight" && nextWeapon) openWeapon(nextWeapon);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  /* ----- Encantos e específicas ----- */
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
      specificWeapons
        .filter(
          (w) =>
            (!term || w.name.toLowerCase().includes(term) || w.description.toLowerCase().includes(term) || w.origin.toLowerCase().includes(term)) &&
            matchesOrigin(w.origin, originFilter)
        )
        .sort((a, b) => a.name.localeCompare(b.name, "pt-BR")),
    [term, originFilter]
  );

  const resultCount =
    activeTab === "arsenal" ? filteredWeapons.length : activeTab === "encantos" ? filteredEnchantments.length : filteredSpecific.length;
  const resultLabel =
    activeTab === "arsenal" ? "Armas Encontradas" : activeTab === "encantos" ? "Encantos Encontrados" : "Armas Específicas Encontradas";

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">

      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      {/* Cabeçalho com o caminho Início / Equipamentos / Armas */}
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
              <span className="text-heading" aria-current="page">Armas</span>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Armas</PageTitle>

        {/* Abas do capítulo: marcadores de livro */}
        <nav aria-label="Seções de armas" className="mb-6 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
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
          searchId="busca-armas"
          searchLabel={activeTab === "arsenal" ? "Buscar arma" : activeTab === "encantos" ? "Buscar encanto" : "Buscar arma específica"}
          placeholder="Buscar por nome, descrição ou origem..."
          searchTerm={searchTerm}
          onSearch={setSearchTerm}
          origins={origins}
          originFilter={originFilter}
          onOrigin={setOriginFilter}
          onOpenRules={rules.openRules}
        />

        {/* ================= Arsenal ================= */}
        {activeTab === "arsenal" && (
          <>
            {/* Filtros: abertos no computador, recolhidos no celular */}
            <div className="mb-8 rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/50">
              <button
                type="button"
                aria-expanded={filtersOpen}
                aria-controls="filtros-arsenal"
                onClick={() => setFiltersOpen((o) => !o)}
                className={`md:hidden w-full flex items-center justify-between gap-3 px-4 py-3 font-display text-sm font-bold tracking-wide ${FOCUS}`}
              >
                <span className="flex items-center gap-2">
                  <FilterGlyph className="text-[rgb(var(--gilt-rgb))]" />
                  Filtros
                  {activeFilterCount > 0 && <span className="rpg-seal !w-6 !h-6 text-xs">{activeFilterCount}</span>}
                </span>
                <span className={`text-xs transition-transform ${filtersOpen ? "rotate-180" : ""}`} aria-hidden="true">▼</span>
              </button>

              <div id="filtros-arsenal" className={`${filtersOpen ? "block" : "hidden"} md:block px-4 pb-4 md:p-5 space-y-3 border-t md:border-t-0 border-[rgb(var(--gilt-rgb))]/20 pt-4`}>
                <FilterGroup title="Proficiência" options={ALL_PROFICIENCIES} selected={filters.proficiency} onToggle={(v) => toggleFilter("proficiency", v)} />
                <FilterGroup title="Empunhadura" options={ALL_GRIPS} selected={filters.grip} onToggle={(v) => toggleFilter("grip", v)} />
                <FilterGroup title="Propósito" options={ALL_PURPOSES} selected={filters.purpose} onToggle={(v) => toggleFilter("purpose", v)} />
                <FilterGroup title="Tipo de dano" options={ALL_DAMAGE_TYPES} selected={filters.type} onToggle={(v) => toggleFilter("type", v)} />
                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setFilters(EMPTY_FILTERS)}
                    className={`font-display text-sm font-bold text-amber-950/70 hover:text-amber-950 underline decoration-dotted underline-offset-4 ${FOCUS}`}
                  >
                    Limpar filtros
                  </button>
                )}
              </div>
            </div>

            <ResultsHeading>{resultCount} {resultLabel}</ResultsHeading>

            {filteredWeapons.length === 0 ? (
              <EmptyResults>Nenhuma arma encontrada com os filtros aplicados.</EmptyResults>
            ) : (
              <div className="mb-16">
                {/* Celular: verbetes compactos */}
                <ul className="md:hidden space-y-2">
                  {filteredWeapons.map((w) => (
                    <li key={w.id}>
                      <button
                        type="button"
                        onClick={() => openWeapon(w)}
                        className={`w-full text-left rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/60 px-3.5 py-3 active:bg-[rgb(var(--bg-card-rgb))] ${FOCUS}`}
                      >
                        <span className="flex items-baseline justify-between gap-3">
                          <span className="font-display text-base font-bold text-amber-950 leading-snug">{w.name}</span>
                          <span className="shrink-0 text-sm font-semibold text-[rgb(var(--gilt-rgb))]">{w.price}</span>
                        </span>
                        <span className="block text-sm text-amber-950/60 mb-2">
                          {w.proficiency}, {w.grip.toLowerCase()}, {w.purpose.toLowerCase()}
                        </span>
                        <span className="grid grid-cols-4 gap-2 text-center">
                          {[
                            ["Dano", w.damage],
                            ["Crítico", w.critical],
                            ["Alcance", w.range],
                            ["Tipo", w.type],
                          ].map(([label, value]) => (
                            <span key={label} className="min-w-0">
                              <span className="block font-display text-[10px] font-bold text-amber-950/55 tracking-wide">{label}</span>
                              <span className={`block truncate text-[0.95rem] ${label === "Dano" ? "font-bold text-heading" : "text-amber-950/90"}`}>{value}</span>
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
                        <th scope="col" className="py-3 px-3 font-bold tracking-wide hidden lg:table-cell">Proficiência</th>
                        <th scope="col" className="py-3 px-3 font-bold tracking-wide hidden lg:table-cell">Empunhadura</th>
                        <th scope="col" className="py-3 px-3 font-bold tracking-wide text-center">Dano</th>
                        <th scope="col" className="py-3 px-3 font-bold tracking-wide text-center">Crítico</th>
                        <th scope="col" className="py-3 px-3 font-bold tracking-wide text-center">Alcance</th>
                        <th scope="col" className="py-3 px-3 font-bold tracking-wide">Tipo</th>
                        <th scope="col" className="py-3 px-3 font-bold tracking-wide text-center">Espaços</th>
                        <th scope="col" className="py-3 px-4 font-bold tracking-wide text-right">Preço</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredWeapons.map((w, i) => (
                        <tr
                          key={w.id}
                          onClick={() => openWeapon(w)}
                          className={`group cursor-pointer border-b border-[rgb(var(--gilt-rgb))]/10 last:border-b-0 transition-colors hover:bg-[rgb(var(--accent-rgb))]/10 ${
                            i % 2 === 0 ? "bg-[rgb(var(--bg-inset-rgb))]" : "bg-[rgb(var(--bg-card-rgb))]/60"
                          }`}
                        >
                          <td className="py-2.5 px-4">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                openWeapon(w);
                              }}
                              className={`text-left font-display text-base font-bold text-amber-950 group-hover:text-heading transition-colors ${FOCUS}`}
                            >
                              {w.name}
                            </button>
                            <span className="block text-sm text-amber-950/55">
                              <span className="lg:hidden">{w.proficiency}, {w.grip.toLowerCase()}, </span>
                              <span className="lg:hidden">{w.purpose.toLowerCase()}</span>
                              <span className="hidden lg:inline">{w.purpose}</span>
                            </span>
                          </td>
                          <td className="py-2.5 px-3 text-amber-950/85 hidden lg:table-cell">{w.proficiency}</td>
                          <td className="py-2.5 px-3 text-amber-950/85 hidden lg:table-cell">{w.grip}</td>
                          <td className="py-2.5 px-3 text-center font-bold text-heading text-lg leading-snug min-w-[5.5rem] max-w-[11rem]">{w.damage}</td>
                          <td className="py-2.5 px-3 text-center text-amber-950/90 leading-snug min-w-[4.5rem] max-w-[10rem]">{w.critical}</td>
                          <td className="py-2.5 px-3 text-center text-amber-950/90">{w.range}</td>
                          <td className="py-2.5 px-3 text-amber-950/90 leading-snug [overflow-wrap:anywhere] max-w-[9rem]">{w.type.replace("/", "/\u200B")}</td>
                          <td className="py-2.5 px-3 text-center text-amber-950/90">{w.spaces}</td>
                          <td className="py-2.5 px-4 text-right font-semibold text-[rgb(var(--gilt-rgb))] whitespace-nowrap">{w.price}</td>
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

        {/* ================= Armas específicas ================= */}
        {activeTab === "especificas" && (
          <>
            <ResultsHeading>{resultCount} {resultLabel}</ResultsHeading>
            {filteredSpecific.length === 0 ? (
              <EmptyResults>Nenhuma arma específica encontrada com o termo aplicado.</EmptyResults>
            ) : (
              <Masonry
                items={filteredSpecific}
                render={(w: SpecificWeapon) => (
                  <MagicEntry key={w.id} name={w.name} origin={w.origin} description={w.description} price={formatMagicPrice(w.price)} />
                )}
              />
            )}
          </>
        )}
      </main>

      {/* ================= Modal: Regras de Armas ================= */}
      {rules.open && (
        <RulesModal
          title="Regras de Armas"
          intro={<p>Armas são classificadas de acordo com a proficiência necessária para usá-la (simples, marciais, exóticas ou de fogo), propósito (ataque corpo a corpo ou à distância) e empunhadura (leve, uma mão ou duas mãos).</p>}
          chapters={CHAPTERS}
          initialChapter={rules.initialChapter}
          onChapter={rules.onChapter}
          onClose={rules.closeRules}
        />
      )}

      {/* ================= Modal: Arma ================= */}
      {selectedWeapon && (
        <ModalShell
          labelledBy="arma-titulo"
          onClose={() => setSelectedWeapon(null)}
          bodyRef={weaponBodyRef}
          header={
            <ModalTitle id="arma-titulo" name={selectedWeapon.name} origin={selectedWeapon.origin} onClose={() => setSelectedWeapon(null)} />
          }
        >
          <div className="px-4 py-6 sm:px-6 md:px-10 md:py-8 space-y-8">
            {/* Ficha da arma */}
            <div className="rpg-frame card-grain relative rounded-sm bg-[rgb(var(--bg-card-rgb))]">
              <Corners />
              <div className="relative z-[2]">
                <div className="grid grid-cols-3 divide-x divide-[rgb(var(--gilt-rgb))]/20 border-b border-[rgb(var(--gilt-rgb))]/25">
                  <StatCell label="Dano" value={selectedWeapon.damage} strong />
                  <StatCell label="Crítico" value={selectedWeapon.critical} strong />
                  <StatCell label="Preço" value={selectedWeapon.price} />
                </div>
                <div className="grid grid-cols-3 divide-x divide-[rgb(var(--gilt-rgb))]/20">
                  <StatCell label="Alcance" value={selectedWeapon.range} />
                  <StatCell label="Tipo" value={selectedWeapon.type} />
                  <StatCell label="Espaços" value={selectedWeapon.spaces} />
                </div>
                <div className="flex flex-wrap justify-center gap-2 px-4 py-3 border-t border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-inset-rgb))]/40">
                  {[
                    ["Proficiência", selectedWeapon.proficiency],
                    ["Empunhadura", selectedWeapon.grip],
                    ["Propósito", selectedWeapon.purpose],
                  ].map(([label, value]) => (
                    <span key={label} className="rounded-sm border border-[rgb(var(--gilt-rgb))]/30 px-2.5 py-1 text-[0.95rem]">
                      <span className="text-amber-950/60">{label}: </span>
                      <span className="font-semibold text-amber-950">{value}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Descrição e imagem */}
            <section className="flow-root">
              {selectedWeapon.image && (
                <figure className="relative mx-auto mb-5 w-full max-w-xs md:float-right md:ml-6 md:mb-3 md:w-56 rounded-sm border border-[rgb(var(--gilt-rgb))]/55 shadow-[inset_0_0_0_3px_rgba(var(--gilt-rgb),0.12)] bg-[rgb(var(--portrait-rgb))] overflow-hidden">
                  <img src={selectedWeapon.image} alt={selectedWeapon.name} className="w-full h-auto p-3 mix-blend-multiply" />
                </figure>
              )}
              <RichText text={selectedWeapon.description} className={`text-amber-950/90 ${READING_TEXT}`} />
            </section>

            {/* Navegação entre armas da lista atual */}
            {(prevWeapon || nextWeapon) && (
              <div className="grid grid-cols-2 gap-3 pt-5 border-t border-[rgb(var(--gilt-rgb))]/25 font-display">
                <div>
                  {prevWeapon && (
                    <button type="button" onClick={() => openWeapon(prevWeapon)} className={`group text-left rounded-sm p-2 -m-2 ${FOCUS}`}>
                      <span className="block text-xs text-amber-950/55 tracking-wide">‹ Anterior</span>
                      <span className="block text-sm sm:text-base font-bold text-amber-950/85 group-hover:text-heading transition-colors">{prevWeapon.name}</span>
                    </button>
                  )}
                </div>
                <div className="text-right">
                  {nextWeapon && (
                    <button type="button" onClick={() => openWeapon(nextWeapon)} className={`group text-right rounded-sm p-2 -m-2 ${FOCUS}`}>
                      <span className="block text-xs text-amber-950/55 tracking-wide">Próxima ›</span>
                      <span className="block text-sm sm:text-base font-bold text-amber-950/85 group-hover:text-heading transition-colors">{nextWeapon.name}</span>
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
          <SwordGlyph className="text-[rgb(var(--gilt-rgb))] w-4 h-4 shrink-0" />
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