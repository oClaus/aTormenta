"use client";

import { useState, useMemo, useEffect } from "react";
import { mounts } from "@/data/mounts";
import { Mount } from "@/types/mount";
import { getOriginGroup } from "@/types/power";
import ThemeToggle from "@/components/ThemeToggle";
import {
  FOCUS,
  Corners,
  RichText,
  EntryModal,
  useEntryModal,
  entryTrigger,
  ENTRY_IN_MODAL,
  PageTitle,
  CatalogToolbar,
  ResultsHeading,
  EmptyResults,
  RulesModal,
  useRulesModal,
  SiteHeader,
  SiteFooter,
  type RuleChapter,
} from "@/components/Grimorio";

/* ------------------------------------------------------------------ */
/* Constantes                                                          */
/* ------------------------------------------------------------------ */

type Tier = "iniciante" | "veterano" | "mestre";
type Move = "Voo" | "Natação" | "Escalada" | "Escavação";

const TIERS: { id: Tier; label: string; pips: number }[] = [
  { id: "iniciante", label: "Iniciante", pips: 1 },
  { id: "veterano", label: "Veterano", pips: 2 },
  { id: "mestre", label: "Mestre", pips: 3 },
];

const ORIGINS = Array.from(new Set(mounts.map((m) => getOriginGroup(m.origin)))).sort((a, b) => a.localeCompare(b, "pt-BR"));

/* Tamanhos na ordem do livro (só os que existem nos dados) */
const SIZE_ORDER = ["Minúsculo", "Pequeno", "Médio / Pequeno", "Médio", "Grande", "Enorme", "Colossal"];
const SIZES = Array.from(new Set(mounts.map((m) => m.size.trim()))).sort((a, b) => SIZE_ORDER.indexOf(a) - SIZE_ORDER.indexOf(b));

/* Deslocamentos especiais citados nos benefícios ("deslocamento de voo", "(normal e de voo)" etc.) */
const MOVE_TEST: Record<Move, RegExp> = {
  Voo: /\bvoo\b/i,
  Natação: /nata[çc][ãa]o/i,
  Escalada: /escalada/i,
  Escavação: /escava[çc][ãa]o/i,
};
const MOVES: Move[] = ["Voo", "Natação", "Escalada", "Escavação"];
const movesOf = (m: Mount): Move[] => {
  const text = `${m.benefits.iniciante} ${m.benefits.veterano} ${m.benefits.mestre}`;
  return MOVES.filter((mv) => MOVE_TEST[mv].test(text));
};

/* Só os deslocamentos que mais de uma montaria tem viram filtro */
const MOVE_FILTERS = MOVES.filter((mv) => mounts.filter((m) => movesOf(m).includes(mv)).length > 1);

/* ------------------------------------------------------------------ */
/* Glifos                                                              */
/* ------------------------------------------------------------------ */

/* Ferradura */
function HorseshoeGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M7 21H4.5L4 13a8 8 0 0 1 16 0l-.5 8H17l.4-8a5.4 5.4 0 0 0-10.8 0z" />
      <path d="M5.2 17h1.6M17.2 17h1.6M5 11.5h1.7M17.3 11.5H19" />
    </svg>
  );
}

function MoveGlyph({ move, className = "" }: { move: Move; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {move === "Voo" && <path d="M2 13c3-1 5.5-4 6.5-8 1 3 2.5 5 3.5 6 1-1 2.5-3 3.5-6 1 4 3.5 7 6.5 8-4 0-7 2-10 6-3-4-6-6-10-6z" />}
      {move === "Natação" && <path d="M2 9c2-1.5 4-1.5 5 0s3 1.5 5 0 4-1.5 5 0 3 1.5 5 0M2 15c2-1.5 4-1.5 5 0s3 1.5 5 0 4-1.5 5 0 3 1.5 5 0" />}
      {move === "Escalada" && <path d="M4 20l5-8 3 3 4-9 4 14M14 5l2 1" />}
      {move === "Escavação" && <path d="M4 20h16M7 20l3-6h4l3 6M12 3v8M9 8l3 3 3-3" />}
    </svg>
  );
}

function GemGlyph({ size = 9 }: { size?: number }) {
  return (
    <svg viewBox="0 0 12 12" width={size} height={size} aria-hidden="true" className="shrink-0">
      <path d="M6 0.6 11.4 6 6 11.4 0.6 6z" fill="rgba(var(--gilt-rgb),0.85)" stroke="rgb(var(--gilt-rgb))" strokeWidth="0.8" />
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

/* Selo do patamar: 1, 2 ou 3 pontos dourados */
function TierSeal({ pips }: { pips: number }) {
  return (
    <span className="relative z-[1] grid place-items-center shrink-0 w-7 h-7 rounded-full border border-[rgb(var(--gilt-rgb))]/60 bg-[rgb(var(--bg-inset-rgb))]" aria-hidden="true">
      <span className="flex gap-[3px]">
        {Array.from({ length: pips }, (_, i) => (
          <span key={i} className="w-[4px] h-[4px] rounded-full bg-[rgb(var(--gilt-rgb))]" />
        ))}
      </span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Regras de Montarias (texto preservado)                              */
/* ------------------------------------------------------------------ */

const CHAPTERS: RuleChapter[] = [
  {
    id: "combate-montado",
    chip: "Combate montado",
    title: "Combate Montado",
    content: () => (
      <>
        <p className="italic border-l-2 border-[rgb(var(--gilt-rgb))]/50 pl-4">
                    Montarias são um tipo específico de parceiro. Elas usam as seguintes regras especiais:
                </p>

                <ul className="space-y-4">
                  <li className="flex items-start gap-2.5"><span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span><span>Para usar um parceiro montaria você precisa montar nele. Para passá-lo para outro aliado, precisa desmontar antes. Ambas são ações de movimento.</span>
                  </li>
                  <li className="flex items-start gap-2.5"><span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span><span>Uma vez montado, você precisa gastar uma ação de movimento e fazer um teste de Cavalgar (CD 10) por turno para guiar a montaria. Se passar, recebe os benefícios dela. Se falhar, perde a ação de movimento. Se falhar por 5 ou mais, cai da montaria e sofre 1d6 pontos de dano. Se for treinado em Cavalgar, você recebe os bônus da montaria automaticamente, sem precisar gastar a ação ou fazer o teste.</span>
                  </li>
                  <li className="flex items-start gap-2.5"><span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span><span>Se você sofrer dano, deve fazer um teste de Cavalgar (CD igual ao dano). Se falhar, cai da montaria e sofre 1d6 pontos de dano. Se possuir o poder Ginete, você não precisa fazer esse teste.</span>
                  </li>
                  <li className="flex items-start gap-2.5"><span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span><span>Cada parceiro montaria possui uma categoria de tamanho (indicada ao lado do nome do parceiro). Um personagem só pode montar uma montaria maior do que ele mesmo, e enquanto estiver montado usa o tamanho da montaria para efeitos do espaço que ocupa e para modificador de Furtividade.</span>
                  </li>
                  <li className="flex items-start gap-2.5"><span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span><span>O balanço da montaria em movimento torna mais difícil atacar à distância (–2 em testes de ataque) e conta como condição ruim para lançar magias. Se possuir o poder Ginete, você não sofre nenhuma dessas penalidades.</span>
                  </li>
                </ul>

                <p>Montarias podem ser compradas ou recebidas por habilidades. No primeiro caso, são sempre parceiros <strong className="text-heading font-semibold">iniciantes</strong>. No segundo, seu poder é definido pela habilidade em questão. Note que embora alguns animais sejam facilmente comprados, como cavalos e trobos, outros são raros. Encontrar um grifo à venda é quase impossível!</p>
      </>
    ),
  },
  {
    id: "montaria-especial-dragao",
    chip: "Dragão",
    title: "Montaria Especial: Dragão",
    content: () => (
      <>
        <p>Dragões, mesmo os jovens, são criaturas orgulhosas e de personalidade forte. Assim, para se tornar o cavaleiro de um dragão, um personagem precisa primeiro conquistar sua amizade e, sobretudo, seu respeito! Isso significa que um dragão montaria não pode simplesmente ser escolhido como opção de uma habilidade (como o poder Parceiro). Conquistar um dragão deve fazer parte da história e ser a recompensa por ações do personagem durante o jogo. Os detalhes exatos de como isso ocorre dependem de cada campanha, mas, em geral, envolvem encontrar um dragão e conquistar seu respeito por meio de um favor, demonstração de poder ou qualquer ato que mostre ao dragão que você é digno de ser seu cavaleiro.</p>
                <p>Um dragão jovem conta como dois parceiros para efeitos do limite de parceiros que você pode ter. Isso significa que um personagem de nível 4 ou menor dificilmente poderá ter um dragão jovem como parceiro, a menos que consiga aumentar seu limite de parceiros ou escolha o poder Coração de Dragão.</p>
      </>
    ),
  },
  {
    id: "treinando-montarias-selvagens",
    chip: "Treinando selvagens",
    title: "Treinando Montarias Selvagens",
    content: () => (
      <>
        <p>As duas formas mais comuns para um personagem obter uma montaria é por meio de uma habilidade, como Companheiro Animal e Montaria Sagrada, ou usando tibares para comprar um cavalo, trobo ou outra das montarias comumente disponíveis nos mercados de Arton. Entretanto, existe outra maneira: treinar uma criatura selvagem.</p>
                <p>O primeiro passo para treinar uma criatura é domá-la. Para isso, você precisa capturar a criatura (por meio de uma armadilha, magia etc.) ou derrotá-la em combate. Após isso, deve fazer um teste de Adestramento (CD 15 + ND da criatura). Se passar, você doma a criatura e pode começar a treiná-la. Se falhar, a criatura é muito selvagem para ser treinada.</p>
                <p>Uma vez que a criatura seja domada, é hora de começar seu treinamento. Isso é um teste estendido de Adestramento (CD 15 + ND da criatura), no qual é necessário um total de sucessos igual a 3 + ND da criatura antes de 3 falhas. Cada teste representa um dia de trabalho e você recebe um bônus cumulativo de +1 para cada sucesso consecutivo. Se passar no teste estendido, transforma a criatura em um parceiro montaria iniciante. Se falhar, precisa começar o treinamento do início.</p>
                <p>Treinar uma criatura selvagem exige tempo e dedicação. O treinador se torna responsável pela criatura e deve cuidar de sua alimentação, saúde e segurança. Além disso, precisa passar tempo suficiente a seu lado para que ela se acostume com sua presença. Por isso, durante o período de treinamento, você sofre uma penalidade de –2 em testes de perícia e sua recuperação de PM por descanso diminui em um nível.</p>
                <p>A critério do mestre, estas regras também podem ser usadas para treinar outros tipos de parceiros irracionais (como um animal perseguidor ou vigilante).</p>
      </>
    ),
  },
  {
    id: "montarias-para-cavaleiros-e-paladinos",
    chip: "Cavaleiros e paladinos",
    title: "Montarias para Cavaleiros e Paladinos",
    content: () => (
      <>
        <p>A critério do mestre, quando um personagem recebe uma montaria específica (como o cavalo de guerra concedido por Caminho do Cavaleiro), pode escolher outro tipo de montaria. Se permitir essa opção, o mestre pode limitar os tipos de montarias disponíveis para cada habilidade ou pedir que o personagem cumpra algum requisito adicional para receber a montaria, como viajar até uma região específica ou encontrar um filhote e treiná-lo desde jovem.</p>
      </>
    ),
  },
  {
    id: "variante-parceiros-vulneraveis",
    chip: "Parceiros vulneráveis",
    title: "Variante: Parceiros Vulneráveis",
    content: () => (
      <>
        <p className="italic border-l-2 border-[rgb(var(--blood-hi-rgb))]/70 pl-4">Com esta variante, parceiros podem se ferir e morrer. Sempre que um personagem sofre dano, deve rolar um dado para cada parceiro. Com um resultado “1”, o parceiro fica ferido. Por si só, isso não tem efeito em jogo. Porém, caso o jogador role um novo 1 para um parceiro que já esteja ferido, esse parceiro morre. O dado rolado depende do poder do parceiro: d4 para iniciantes, d6 para veteranos e d8 para mestres. Esta variante coloca sobre o jogador a decisão de continuar ou não usando um parceiro ferido — o personagem abre mão da ajuda para não arriscar o amigo? Recomendamos esta variante apenas para parceiros circunstanciais, não aqueles recebidos por habilidades de classe.</p>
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
    <div role="group" aria-label={title} className="md:grid md:grid-cols-[8rem_1fr] md:items-baseline gap-3">
      <p className="font-display text-sm font-bold text-[rgb(var(--gilt-rgb))] tracking-wide mb-2 md:mb-0" aria-hidden="true">
        {title}
      </p>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Carta da montaria                                                   */
/* ------------------------------------------------------------------ */

function MountCard({ mount, tier }: { mount: Mount; tier: Tier | "todos" }) {
  const moves = movesOf(mount);
  const shown = tier === "todos" ? TIERS : TIERS.filter((t) => t.id === tier);
  return (
    <article className="rpg-frame card-grain group relative rounded-sm bg-[rgb(var(--bg-card-rgb))] px-4 sm:px-5 pt-4 pb-3">
      <Corners className="opacity-40 group-hover:opacity-90 transition-opacity" />

      <div className="relative z-[2]">
        <header className="mb-2">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide leading-snug flex items-start gap-2">
              <HorseshoeGlyph className="text-[rgb(var(--gilt-rgb))] w-4 h-4 shrink-0 mt-1" />
              {mount.name.trim()}
            </h3>
            <span className="shrink-0 mt-0.5 inline-flex items-center gap-1.5 rounded-sm border border-[rgb(var(--gilt-rgb))]/40 bg-[rgb(var(--bg-inset-rgb))]/70 px-2 py-0.5 font-display text-xs font-bold text-[rgb(var(--gilt-rgb))] whitespace-nowrap">
              <GemGlyph size={8} />
              {mount.size.trim()}
            </span>
          </div>
          {moves.length > 0 && (
            <p className="mt-1.5 flex flex-wrap gap-1.5">
              {moves.map((mv) => (
                <span key={mv} className="inline-flex items-center gap-1 rounded-sm border border-[rgb(var(--accent-rgb))]/40 px-1.5 py-0.5 font-display text-[11px] font-bold tracking-wide text-[rgb(var(--accent-rgb))]">
                  <MoveGlyph move={mv} />
                  {mv}
                </span>
              ))}
            </p>
          )}
        </header>

        <RichText text={mount.description} className="italic text-amber-950/75 text-[1rem] leading-[1.6]" />

        {/* Escada de patamares: iniciante → veterano → mestre */}
        <ol className="relative mt-4 space-y-3">
          {shown.length > 1 && <span className="absolute left-[13px] top-4 bottom-4 w-px bg-[rgb(var(--gilt-rgb))]/30" aria-hidden="true" />}
          {shown.map((t) => (
            <li key={t.id} className="relative flex items-start gap-3">
              <TierSeal pips={t.pips} />
              <div className="min-w-0 flex-1">
                <p className="font-display text-[11px] font-bold uppercase tracking-widest text-heading leading-7">{t.label}</p>
                <RichText text={mount.benefits[t.id]} className="text-amber-950/90 text-[1.0625rem] leading-[1.6]" />
              </div>
            </li>
          ))}
        </ol>

        {mount.extra && (
          <div className="mt-4 rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-inset-rgb))]/60 px-3 py-2.5 shadow-[inset_3px_0_0_rgb(var(--gilt-rgb))]">
            <RichText text={String(mount.extra)} className="text-amber-950/85 text-[1rem] leading-[1.6]" />
          </div>
        )}

        <footer className="mt-3 pt-2 border-t border-[rgb(var(--gilt-rgb))]/15">
          <span className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/50">{mount.origin}</span>
        </footer>
      </div>
    </article>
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

/* Mosaico que mantém a ordem alfabética da esquerda para a direita */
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

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export default function MontariasPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [originFilter, setOriginFilter] = useState("todos");
  const [sizes, setSizes] = useState<string[]>([]);
  const [moves, setMoves] = useState<Move[]>([]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const rules = useRulesModal(CHAPTER_IDS);

  const toggle = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  const activeFilterCount = sizes.length + moves.length;

  const filtered = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return mounts
      .filter(
        (m) =>
          (!term ||
            m.name.toLowerCase().includes(term) ||
            m.description.toLowerCase().includes(term) ||
            m.benefits.iniciante.toLowerCase().includes(term) ||
            m.benefits.veterano.toLowerCase().includes(term) ||
            m.benefits.mestre.toLowerCase().includes(term) ||
            m.origin.toLowerCase().includes(term)) &&
          (originFilter === "todos" || getOriginGroup(m.origin) === originFilter) &&
          (sizes.length === 0 || sizes.includes(m.size.trim())) &&
          (moves.length === 0 || moves.every((mv) => movesOf(m).includes(mv)))
      )
      .sort((a, b) => a.name.trim().localeCompare(b.name.trim(), "pt-BR"));
  }, [searchTerm, originFilter, sizes, moves]);

  /* Verbete aberto: /montarias?montaria=cavalo abre direto */
  const entry = useEntryModal("montaria", mounts, filtered);

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">

      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      <SiteHeader current="Montarias" themeToggle={<ThemeToggle />} />

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Montarias</PageTitle>

        <CatalogToolbar
          searchId="busca-montarias"
          searchLabel="Buscar montaria"
          placeholder="Buscar por nome, descrição ou benefício..."
          searchTerm={searchTerm}
          onSearch={setSearchTerm}
          origins={ORIGINS}
          originFilter={originFilter}
          onOrigin={setOriginFilter}
          onOpenRules={rules.openRules}
        />

        {/* Tamanho e deslocamento: abertos no computador, recolhidos no celular */}
        <div className="mb-8 rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/50">
          <button
            type="button"
            aria-expanded={filtersOpen}
            aria-controls="filtros-montarias"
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
          <div id="filtros-montarias" className={`${filtersOpen ? "block" : "hidden"} md:block px-4 pb-4 md:p-5 space-y-3 border-t md:border-t-0 border-[rgb(var(--gilt-rgb))]/20 pt-4`}>
            <FilterRow title="Tamanho">
              {SIZES.map((s) => (
                <Chip key={s} active={sizes.includes(s)} onClick={() => setSizes((p) => toggle(p, s))}>
                  {s}
                </Chip>
              ))}
            </FilterRow>
            <FilterRow title="Deslocamento">
              {MOVE_FILTERS.map((mv) => (
                <Chip key={mv} active={moves.includes(mv)} onClick={() => setMoves((p) => toggle(p, mv))}>
                  <MoveGlyph move={mv} className="text-[rgb(var(--accent-rgb))]" />
                  {mv}
                </Chip>
              ))}
            </FilterRow>
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  setSizes([]);
                  setMoves([]);
                }}
                className={`font-display text-sm font-bold text-amber-950/70 hover:text-amber-950 underline decoration-dotted underline-offset-4 ${FOCUS}`}
              >
                Limpar filtros
              </button>
            )}
          </div>
        </div>

        <ResultsHeading>
          {filtered.length} {filtered.length === 1 ? "Montaria Encontrada" : "Montarias Encontradas"}
        </ResultsHeading>

        {filtered.length === 0 ? (
          <EmptyResults>Nenhuma montaria encontrada com os filtros aplicados.</EmptyResults>
        ) : (
          <Masonry items={filtered} render={(m: Mount) => (
              <div key={m.id} {...entryTrigger(() => entry.open(m), `Abrir ${m.name}`)} className={`cursor-pointer rounded-sm transition-transform hover:-translate-y-0.5 ${FOCUS}`}>
                <MountCard mount={m} tier="todos" />
              </div>
            )} />
        )}
      </main>

      {/* ================= Verbete expandido (link próprio) ================= */}
      {entry.selected && (
        <EntryModal id="montaria-titulo" entry={entry} origin={entry.selected.origin}>
          <div className={`${ENTRY_IN_MODAL} [&_h3]:hidden [&>article>span]:hidden`}>
            <MountCard mount={entry.selected} tier="todos" />
          </div>
        </EntryModal>
      )}

      {/* ================= Modal: Regras ================= */}
      {rules.open && (
        <RulesModal
          title="Regras de Montarias"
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