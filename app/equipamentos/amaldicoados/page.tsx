"use client";

import Link from "next/link";
import { useState, useMemo, useEffect } from "react";
import { enchantments } from "@/data/curseds";
import { Enchantment } from "@/types/cursed";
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

type TabId = "todas" | "armas" | "armaduras";

const TYPE_OF: Record<Exclude<TabId, "todas">, Enchantment["type"]> = {
  armas: "Armas",
  armaduras: "Armaduras e Escudos",
};

const originsOf = (items: { origin: string }[]) =>
  Array.from(new Set(items.map((i) => getOriginGroup(i.origin)))).sort((a, b) => a.localeCompare(b, "pt-BR"));

const matchesOrigin = (origin: string, filter: string) => filter === "todos" || getOriginGroup(origin) === filter;

/* ------------------------------------------------------------------ */
/* Glifos                                                              */
/* ------------------------------------------------------------------ */

function SwordGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M14.5 3.5H20.5V9.5L9 21 3 15z" />
      <path d="M7 13l4 4" />
      <path d="M4.5 19.5l-2 2" />
    </svg>
  );
}

function ShieldGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M12 3l7.5 3v5.5c0 4.5-3.2 8-7.5 9.5-4.3-1.5-7.5-5-7.5-9.5V6z" />
    </svg>
  );
}

/* Caveira rachada: marca das maldições */
function CurseGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M12 3a7 7 0 0 0-7 7c0 2.4 1.2 4.5 3 5.7V19a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-3.3c1.8-1.2 3-3.3 3-5.7a7 7 0 0 0-7-7z" />
      <circle cx="9.3" cy="11" r="1.4" />
      <circle cx="14.7" cy="11" r="1.4" />
      <path d="M12 3l-1 3 1.5 1.5-1 2" />
      <path d="M10.5 20v-2M13.5 20v-2" />
    </svg>
  );
}

const TYPE_ICON: Record<string, (p: { className?: string }) => React.ReactElement> = {
  Armas: SwordGlyph,
  "Armaduras e Escudos": ShieldGlyph,
};

/* ------------------------------------------------------------------ */
/* Regras de Itens Amaldiçoados (texto preservado)                     */
/* ------------------------------------------------------------------ */

const CHAPTERS: RuleChapter[] = [
  {
    id: "removendo-maldicoes",
    chip: "Removendo maldições",
    title: "Removendo Maldições",
    content: () => (
      <>
        <p>Uma vez que um personagem use um item amaldiçoado, ele se torna alvo da maldição. Para esse efeito, “usar” significa vestir o item ou empregá-lo para seu propósito (como atacar com uma arma ou usar uma ferramenta para um teste de Ofício). Uma vez que isso aconteça, o personagem não pode mais se livrar do item até se livrar dessa maldição. Se o item é vestido, ele não consegue removê-lo e, se o item é empunhado, ele surge magicamente em sua mão em qualquer situação na qual poderia ser usado (a critério do mestre). A magia Purificação com o aprimoramento de +3 PM permite que o personagem se livre do item. Entretanto, ela não remove a maldição do item em si.</p>
        <p>Para remover a maldição de um item, é necessário usar uma magia como Desejo ou Intervenção Divina. Alternativamente, a maldição pode ser removida por alguma ação específica, como vingar a morte do antigo dono do item ou banhar o item nas águas de uma fonte específica. A forma exata para remover a maldição de cada item fica a cargo do mestre e descobri-la pode ser uma aventura por si só.</p>
      </>
    ),
  },
  {
    id: "maldicoes-ou-bencaos",
    chip: "Maldições ou bênçãos?",
    title: "Maldições ou Bênçãos?",
    content: () => (
      <>
        <p>Certas maldições, como acalentadora e pró-criatura, têm efeitos que poderiam ser usados em prol dos heróis — anular condições negativas e curar dano, nesses casos. O texto diz explicitamente que as maldições não funcionam para isso, o que pode parecer um pouco arbitrário…</p>
        <p>E é arbitrário mesmo! Itens amaldiçoados são feitos para prejudicar o usuário. Não são magia “neutra”, mas efeitos maldosos, irritantes e incômodos. Sempre pedras no sapato, nunca oportunidades. Em princípio, nenhum uso de itens amaldiçoados que beneficie os personagens é válido.</p>
        <p>Contudo, o mestre pode, em raras exceções, permitir que jogadores com ótimas ideias encontrem um uso benéfico para um item amaldiçoado em uma situação específica. Digamos que a guerreira (usando pela primeira vez uma espada pró-criatura) acabou de fazer um acerto crítico e curou todo o dano do ogro que o grupo está enfrentando, sem saber que isso aconteceria. O bardo então faz um teste de Diplomacia (com todas as penalidades por fazer isso em uma rodada) para acalmar o grandalhão, argumentando que tudo não passa de um mal-entendido — afinal, a guerreira acabou de curá-lo!</p>
        <p>Em casos como esses, itens amaldiçoados podem fornecer um bônus ou dar subsídios para um plano. A criatividade é uma das bases do RPG, afinal. Mas eles nunca devem ser fontes constantes e previsíveis de recursos ou efeitos positivos.</p>
      </>
    ),
  },
];

const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export default function ItensAmaldicoadosPage() {
  const [activeTab, setActiveTab] = useState<TabId>("todas");
  const [searchTerm, setSearchTerm] = useState("");
  const [originFilter, setOriginFilter] = useState("todos");
  const rules = useRulesModal(CHAPTER_IDS);

  /* Abas com link direto: /equipamentos/amaldicoados#armaduras */
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash === "armas" || hash === "armaduras") setActiveTab(hash);
  }, []);

  const changeTab = (tab: TabId) => {
    setActiveTab(tab);
    setSearchTerm("");
    setOriginFilter("todos");
    const base = window.location.pathname + window.location.search;
    window.history.replaceState(null, "", tab === "todas" ? base : `${base}#${tab}`);
  };

  const byTab = useMemo(() => (activeTab === "todas" ? enchantments : enchantments.filter((e) => e.type === TYPE_OF[activeTab])), [activeTab]);
  const origins = useMemo(() => originsOf(byTab), [byTab]);

  const tabs: { id: TabId; label: string; count: number; icon: React.ReactNode }[] = (
    [
      ["todas", "Todas"],
      ["armas", "Armas"],
      ["armaduras", "Armaduras e escudos"],
    ] as [TabId, string][]
  ).map(([id, label]) => {
    const type = id === "todas" ? null : TYPE_OF[id];
    const Icon = type ? TYPE_ICON[type] : CurseGlyph;
    return {
      id,
      label,
      count: type ? enchantments.filter((e) => e.type === type).length : enchantments.length,
      icon: <Icon className="w-4 h-4" />,
    };
  });

  const filtered = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return byTab
      .filter(
        (enc) =>
          (!term ||
            enc.name.toLowerCase().includes(term) ||
            enc.origin.toLowerCase().includes(term) ||
            enc.description.toLowerCase().includes(term)) &&
          matchesOrigin(enc.origin, originFilter)
      )
      .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  }, [byTab, searchTerm, originFilter]);

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">

      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      {/* Cabeçalho com o caminho Início / Equipamentos / Amaldiçoados */}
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
              <span className="text-heading" aria-current="page">Amaldiçoados</span>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Itens Amaldiçoados</PageTitle>

        {/* Abas do capítulo: marcadores de livro */}
        <nav aria-label="Tipos de maldição" className="mb-6 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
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
          searchId="busca-maldicoes"
          searchLabel="Buscar maldição"
          placeholder="Buscar por nome, descrição ou origem..."
          searchTerm={searchTerm}
          onSearch={setSearchTerm}
          origins={origins}
          originFilter={originFilter}
          onOrigin={setOriginFilter}
          onOpenRules={rules.openRules}
        />

        <ResultsHeading>
          {filtered.length} {filtered.length === 1 ? "Maldição Encontrada" : "Maldições Encontradas"}
        </ResultsHeading>

        {filtered.length === 0 ? (
          <EmptyResults>Nenhuma maldição encontrada com os filtros aplicados.</EmptyResults>
        ) : (
          <>
            {/* Celular: verbetes */}
            <div className="md:hidden space-y-3 mb-16">
              {filtered.map((enc) => (
                <CurseEntry key={enc.id} item={enc} />
              ))}
            </div>
            {/* Computador: tabela de referência */}
            <div className="hidden md:block rpg-frame rounded-sm overflow-x-auto mb-16">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[rgb(var(--bg-card-rgb))] border-b-2 border-[rgb(var(--gilt-rgb))]/40 font-display text-sm text-amber-950/75">
                  <th scope="col" className="py-3 px-4 font-bold tracking-wide">Maldição</th>
                  <th scope="col" className="py-3 px-4 font-bold tracking-wide">Tipo de item</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item, i) => {
                  const TIcon = TYPE_ICON[item.type] ?? CurseGlyph;
                  return (
                  <tr
                    key={item.id}
                    className={`border-b border-[rgb(var(--gilt-rgb))]/10 last:border-b-0 transition-colors hover:bg-[rgb(var(--accent-rgb))]/[0.07] ${i % 2 === 0 ? "bg-[rgb(var(--bg-inset-rgb))]" : "bg-[rgb(var(--bg-card-rgb))]/60"}`}
                  >
                    <td className="py-3 px-4 align-top">
                      <p className="font-display text-base lg:text-lg font-bold text-heading leading-snug flex items-center gap-2"><CurseGlyph className="text-[rgb(var(--blood-hi-rgb))] w-4 h-4 shrink-0" />{item.name}{item.description.includes("†") && <span title="Complicação Comportamental">†</span>}</p>
                      <div className="mt-1">
                        <RichText text={item.description} className="text-amber-950/85 text-[1rem] leading-[1.6]" />
                      </div>
                      <p className="mt-1.5 font-display text-[10px] font-bold uppercase tracking-widest text-amber-950/45">{item.origin}</p>
                    </td>
                    <td className="py-3 px-4 align-top whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-[rgb(var(--gilt-rgb))]">
                        <TIcon className="w-4 h-4" />
                        {item.type}
                      </span>
                    </td>
                  </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          </>
        )}
      </main>

      {/* ================= Modal: Regras de Itens Amaldiçoados ================= */}
      {rules.open && (
        <RulesModal
          title="Regras Gerais e Remoção"
          intro={
            <>
              <p>Itens amaldiçoados são objetos mágicos que, por acidente ou de propósito, receberam efeitos negativos que prejudicam seu portador. Esses efeitos são representados por maldições.</p>
              <p>Em termos de regras, uma maldição funciona de forma semelhante a um encanto. Para criar um item amaldiçoado, o mestre escolhe um item qualquer, com ou sem encantos, e adiciona a ele quantas maldições achar apropriado (até um máximo de três).</p>
            </>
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


/* Verbete da maldição: texto inteiro na página. † marca complicação comportamental. */
function CurseEntry({ item }: { item: Enchantment }) {
  const Icon = TYPE_ICON[item.type] ?? CurseGlyph;
  const isBehavioral = item.description.includes("†");
  return (
    <article
      className="relative overflow-hidden rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/60 px-4 sm:px-5 pt-4 pb-3"
      style={{ backgroundImage: "radial-gradient(ellipse at 100% 0%, rgba(var(--blood-hi-rgb),0.10), transparent 55%)" }}
    >
      <span className="absolute left-0 inset-y-0 w-[3px] bg-[rgb(var(--blood-hi-rgb))]/70" aria-hidden="true" />
      <header className="flex items-start justify-between gap-3 mb-2">
        <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide leading-snug flex items-start gap-2">
          <CurseGlyph className="text-[rgb(var(--blood-hi-rgb))] w-4 h-4 shrink-0 mt-1" />
          {item.name}
          {isBehavioral && (
            <span className="text-heading text-xl leading-none" title="Complicação Comportamental">†</span>
          )}
        </h3>
        {item.type && (
          <span className="shrink-0 mt-0.5 inline-flex items-center gap-1.5 rounded-sm border border-[rgb(var(--gilt-rgb))]/40 bg-[rgb(var(--bg-inset-rgb))]/70 px-2 py-0.5 font-display text-xs font-bold text-[rgb(var(--gilt-rgb))] whitespace-nowrap">
            <Icon className="w-3.5 h-3.5" />
            {item.type}
          </span>
        )}
      </header>

      <RichText text={item.description} className="text-amber-950/85 text-[1.0625rem] leading-[1.65]" />

      <footer className="mt-3 pt-2 border-t border-[rgb(var(--gilt-rgb))]/15">
        <span className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/50">{item.origin}</span>
      </footer>
    </article>
  );
}