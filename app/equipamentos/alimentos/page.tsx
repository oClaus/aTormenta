"use client";

import Link from "next/link";
import { useState, useMemo, useEffect } from "react";
import { food } from "@/data/food";
import { Gear } from "@/types/comidas";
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

type TabId = "pratos" | "bebidas" | "ingredientes";

const CATEGORY: Record<TabId, Gear["category"]> = {
  pratos: "Alimentação",
  bebidas: "Bebida",
  ingredientes: "Ingrediente",
};

const originsOf = (items: { origin: string }[]) =>
  Array.from(new Set(items.map((i) => getOriginGroup(i.origin)))).sort((a, b) => a.localeCompare(b, "pt-BR"));

/* Valor vazio ou só um traço: não mostra a etiqueta */
const has = (v?: string) => !!v && !["-", "—", "–"].includes(v.trim());

const matchesOrigin = (origin: string, filter: string) => filter === "todos" || getOriginGroup(origin) === filter;

/* ------------------------------------------------------------------ */
/* Glifos                                                              */
/* ------------------------------------------------------------------ */

function DishGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M3 15h18" />
      <path d="M4.5 15a7.5 7.5 0 0 1 15 0" />
      <path d="M12 7.5V6M10.5 6h3" />
      <path d="M2.5 18h19" />
    </svg>
  );
}

function MugGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M5 7h11v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z" />
      <path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16" />
      <path d="M6 4.5c1-1 2.5-1 3.5 0s2.5 1 3.5 0 2.5-1 3 0" />
    </svg>
  );
}

function HerbGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M12 21V9" />
      <path d="M12 13c-4 0-6-3-6-6 3 0 6 2 6 6z" />
      <path d="M12 11c4 0 6-3 6-6-3 0-6 2-6 6z" />
      <path d="M12 17c-3 0-5-2-5-4 2 0 5 1 5 4z" />
    </svg>
  );
}

const TAB_ICON: Record<TabId, (p: { className?: string }) => React.ReactElement> = {
  pratos: DishGlyph,
  bebidas: MugGlyph,
  ingredientes: HerbGlyph,
};

/* ------------------------------------------------------------------ */
/* Regras de Alimentação (texto preservado)                            */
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
    id: "pratos-especiais",
    chip: "Pratos especiais",
    title: "Pratos Especiais",
    content: () => (
      <>
        <p>
          Um prato especial deve ser consumido assim que é comprado ou fabricado. O bônus que ele oferece dura um dia, e você só pode receber um bônus de alimentação por dia.
        </p>
        <p>
          Para fabricar um prato especial, você precisa de 1 hora e deve realizar um teste de Ofício (cozinheiro) contra CD 15 (ou a CD listada na tabela de culinária avançada).
        </p>
      </>
    ),
  },
  {
    id: "culinaria-avancada",
    chip: "Culinária avançada",
    title: "Regra Opcional: Culinária Avançada",
    content: () => (
      <>
        <p className="italic text-amber-950/75 border-l-2 border-[rgb(var(--gilt-rgb))]/50 pl-4">Esta seção traz regras alternativas para culinária, com mecânicas mais concretas e detalhadas.</p>
        <h4 className="font-display text-lg font-bold text-amber-950 tracking-wide">Fabricando Pratos Especiais</h4>
        <p>Para preparar um prato especial, você precisa saber sua receita, gastar seus ingredientes e fazer um teste de Ofício (cozinheiro).</p>
        <ul className="space-y-4">
          <RuleItem label="Receitas:">Ao se tornar treinado em Ofício (cozinheiro), você aprende um número de receitas igual a 1 + Inteligência. Aprender novas receitas leva 1 dia e custa T$ 100.</RuleItem>
          <RuleItem label="Ingredientes:">Cada prato exige ingredientes específicos (veja a tabela abaixo).</RuleItem>
          <RuleItem label="Teste:">Exige 1 hora, gasto dos ingredientes e teste de Ofício (cozinheiro). Se passar, você prepara comida suficiente para seu grupo inteiro (aprox. 5 pessoas).</RuleItem>
        </ul>
      </>
    ),
  },
  {
    id: "culinaria-sckharjagar",
    chip: "Culinária Sckharjagar",
    title: "Culinária Sckharjagar",
    content: () => (
      <>
        <p>As receitas dos pratos com &quot;Culinária Sckharjagar&quot; são conhecidas apenas em Sckharshantallas.</p>
        <p>Dizem até que ensinar um estrangeiro a cozinhá-las seria um crime! Isso não passa de boato, mas incentiva muitos cozinheiros a guardarem suas receitas com todas as forças. Um personagem treinado em Ofício (cozinheiro) pode aprender a fabricar esses pratos ouvindo as instruções, lendo uma receita ou observando sua preparação.</p>
      </>
    ),
  },
  {
    id: "eu-bebo-sim",
    chip: "Eu bebo sim",
    title: "Eu Bebo Sim",
    content: () => (
      <>
        <p>Fabricar uma bebida exige um teste de Ofício (cozinheiro) com CD 20 e segue as regras normais de fabricação de itens consumíveis (com 1 dia você faz uma bebida, ou duas se aceitar uma penalidade de –5 no teste).</p>
        <p>Consumir uma bebida leva alguns minutos — embora seja possível tomar alguns goles rapidamente, para receber os benefícios dela você precisa ingeri-la com calma! Benefícios de bebida duram 1 dia e se acumulam com outros benefícios de alimentação (incluindo de bebidas diferentes).</p>
        <div className="space-y-4 border-l-2 border-[rgb(var(--blood-hi-rgb))]/70 pl-4">
          <p>Quando você ingere uma bebida alcoólica, deve fazer um teste de Fortitude (CD indicada no item; cada dose adicional no mesmo dia aumenta a CD em +5). Se falhar, fica embriagado (–2 em testes baseados em Destreza e Carisma). Se já estava embriagado, fica bebum (desprevenido, –5 em testes baseados em Destreza e Carisma). Por fim, se já estava bebum, cai inconsciente. Todas as condições duram até o fim do dia.</p>
          <p>Efeitos que evitem penalidades impostas por bebidas também anulam seus benefícios, pois eles andam lado a lado. Afinal, um personagem só recebe redução de dano ou bônus em perícias sociais ao beber por estar levemente embriagado! Um personagem com imunidade a efeitos prejudiciais de itens ingeríveis (como pelo poder Vida Rústica) pode abrir mão dessa imunidade ao beber para receber os benefícios da bebida. Nesse caso, ele recebe +5 em seu teste de Fortitude.</p>
          <p className="font-semibold text-heading">Use estas regras apenas se todos os membros do grupo forem maiores de idade. E, por mais que tavernas e bebidas alcoólicas sejam comuns em obras de fantasia, não custa lembrar: na vida real, consuma com moderação!</p>
        </div>
      </>
    ),
  },
];

const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export default function AlimentacaoPage() {
  const [activeTab, setActiveTab] = useState<TabId>("pratos");
  const [searchTerm, setSearchTerm] = useState("");
  const [originFilter, setOriginFilter] = useState("todos");
  const rules = useRulesModal(CHAPTER_IDS);

  /* Abas com link direto: /equipamentos/alimentos#bebidas */
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash === "bebidas" || hash === "ingredientes") setActiveTab(hash);
  }, []);

  const changeTab = (tab: TabId) => {
    setActiveTab(tab);
    setSearchTerm("");
    setOriginFilter("todos");
    const base = window.location.pathname + window.location.search;
    window.history.replaceState(null, "", tab === "pratos" ? base : `${base}#${tab}`);
  };

  const byTab = useMemo(() => food.filter((item) => item.category === CATEGORY[activeTab]), [activeTab]);
  const origins = useMemo(() => originsOf(byTab), [byTab]);

  const tabs: { id: TabId; label: string; count: number; icon: React.ReactNode }[] = (
    [
      ["pratos", "Pratos especiais"],
      ["bebidas", "Bebidas"],
      ["ingredientes", "Ingredientes"],
    ] as [TabId, string][]
  ).map(([id, label]) => {
    const Icon = TAB_ICON[id];
    return {
      id,
      label,
      count: food.filter((i) => i.category === CATEGORY[id]).length,
      icon: <Icon className={id === activeTab ? "text-[rgb(var(--gilt-rgb))]" : "opacity-60"} />,
    };
  });

  const filtered = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return byTab
      .filter(
        (item) =>
          (!term ||
            item.name.toLowerCase().includes(term) ||
            item.origin.toLowerCase().includes(term) ||
            item.description.toLowerCase().includes(term)) &&
          matchesOrigin(item.origin, originFilter)
      )
      .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  }, [byTab, searchTerm, originFilter]);

  const cooking = activeTab !== "ingredientes";
  const Icon = TAB_ICON[activeTab];
  const noun = activeTab === "pratos" ? ["Prato Encontrado", "Pratos Encontrados"] : activeTab === "bebidas" ? ["Bebida Encontrada", "Bebidas Encontradas"] : ["Ingrediente Encontrado", "Ingredientes Encontrados"];

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">

      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      {/* Cabeçalho com o caminho Início / Equipamentos / Alimentação */}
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
              <span className="text-heading" aria-current="page">Alimentação</span>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Alimentação</PageTitle>

        {/* Abas do capítulo: marcadores de livro */}
        <nav aria-label="Tipos de alimento" className="mb-6 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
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
          searchId="busca-alimentos"
          searchLabel="Buscar item"
          placeholder="Buscar por nome, descrição ou origem..."
          searchTerm={searchTerm}
          onSearch={setSearchTerm}
          origins={origins}
          originFilter={originFilter}
          onOrigin={setOriginFilter}
          onOpenRules={rules.openRules}
        />

        <ResultsHeading>
          {filtered.length} {filtered.length === 1 ? noun[0] : noun[1]}
        </ResultsHeading>

        {filtered.length === 0 ? (
          <EmptyResults>Nenhum item encontrado com os filtros aplicados.</EmptyResults>
        ) : (
          <>
            {/* Celular: verbetes */}
            <div className="md:hidden space-y-3 mb-16">
              {filtered.map((item) => (
                <FoodEntry key={item.id} item={item} cooking={cooking} Icon={Icon} />
              ))}
            </div>
            {/* Computador: tabela de referência */}
            <div className="hidden md:block rpg-frame rounded-sm overflow-x-auto mb-16">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[rgb(var(--bg-card-rgb))] border-b-2 border-[rgb(var(--gilt-rgb))]/40 font-display text-sm text-amber-950/75">
                  <th scope="col" className="py-3 px-4 font-bold tracking-wide">Item</th>
                  {cooking && (
                    <>
                      <th scope="col" className="py-3 px-3 font-bold tracking-wide w-[17%]">Ingredientes</th>
                      <th scope="col" className="py-3 px-3 font-bold tracking-wide text-center">Custo</th>
                      <th scope="col" className="py-3 px-3 font-bold tracking-wide text-center">CD</th>
                    </>
                  )}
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
                      <p className="font-display text-base lg:text-lg font-bold text-heading leading-snug">{item.name}</p>
                      <div className="mt-1">
                        <RichText text={item.description} className="text-amber-950/85 text-[1rem] leading-[1.6]" />
                      </div>
                      <p className="mt-1.5 font-display text-[10px] font-bold uppercase tracking-widest text-amber-950/45">{item.origin}</p>
                    </td>
                    {cooking && (
                      <>
                        <td className="py-3 px-3 align-top italic text-amber-950/85 text-[0.95rem] leading-snug">{has(item.ingredients) ? item.ingredients : "—"}</td>
                        <td className="py-3 px-3 align-top text-center text-amber-950/90 whitespace-nowrap">{has(item.cookingCost) ? item.cookingCost : "—"}</td>
                        <td className="py-3 px-3 align-top text-center font-bold text-heading">{has(item.cookingDC) ? item.cookingDC : "—"}</td>
                      </>
                    )}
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

      {/* ================= Modal: Regras de Alimentação ================= */}
      {rules.open && (
        <RulesModal
          title="Regras de Alimentação"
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


/* Verbete do item: texto inteiro na página (o Ctrl+F encontra) */
function FoodEntry({
  item,
  cooking,
  Icon,
}: {
  item: Gear;
  cooking: boolean;
  Icon: (p: { className?: string }) => React.ReactElement;
}) {
  const cells = cooking
    ? ([
        ["Ingredientes", item.ingredients, "ing"],
        ["Custo", item.cookingCost, "cost"],
        ["CD", item.cookingDC, "cd"],
      ] as [string, string | undefined, string][]).filter(([, v]) => has(v))
    : [];
  return (
    <article className="rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/60 px-4 sm:px-5 pt-4 pb-3">
      <header className="flex items-start justify-between gap-3 mb-2">
        <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide leading-snug flex items-start gap-2">
          <Icon className="text-[rgb(var(--gilt-rgb))] w-4 h-4 shrink-0 mt-1" />
          {item.name}
        </h3>
        {has(item.price) && (
          <span className="shrink-0 mt-0.5 rounded-sm border border-[rgb(var(--gilt-rgb))]/40 bg-[rgb(var(--bg-inset-rgb))]/70 px-2 py-0.5 font-display text-xs font-bold text-[rgb(var(--gilt-rgb))] whitespace-nowrap">
            {item.price}
          </span>
        )}
      </header>

      <RichText text={item.description} className="text-amber-950/85 text-[1.0625rem] leading-[1.65]" />

      {/* Receita (culinária avançada) */}
      {cells.length > 0 && (
        <dl
          className="mt-3 grid gap-px overflow-hidden rounded-sm border border-[rgb(var(--gilt-rgb))]/20 bg-[rgb(var(--gilt-rgb))]/15 text-[0.95rem]"
          style={{ gridTemplateColumns: cells.map(([, , k]) => (k === "ing" ? "1fr" : "auto")).join(" ") }}
        >
          {cells.map(([label, value, k]) => (
            <div key={k} className={`bg-[rgb(var(--bg-inset-rgb))]/85 px-2.5 py-1.5 min-w-0 ${k === "ing" ? "" : "text-center"}`}>
              <dt className="font-display text-[10px] font-bold uppercase tracking-widest text-amber-950/55">{label}</dt>
              <dd className={`leading-snug ${k === "ing" ? "italic text-amber-950/90" : k === "cd" ? "font-bold text-heading" : "text-amber-950/90 whitespace-nowrap"}`}>{value}</dd>
            </div>
          ))}
        </dl>
      )}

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