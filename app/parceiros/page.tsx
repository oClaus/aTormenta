"use client";

import { useState, useMemo, useEffect } from "react";
import { partners } from "@/data/partners";
import { Partner, PartnerCategory, formatPartnerCategory } from "@/types/partner";
import { formatOrigin, getOriginGroup } from "@/types/power";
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
/* Constantes e dados derivados                                        */
/* ------------------------------------------------------------------ */

type Tier = "iniciante" | "veterano" | "mestre";

const TIERS: { id: Tier; label: string; pips: number }[] = [
  { id: "iniciante", label: "Iniciante", pips: 1 },
  { id: "veterano", label: "Veterano", pips: 2 },
  { id: "mestre", label: "Mestre", pips: 3 },
];

/* Patamar vazio ou só um traço não aparece (vários parceiros específicos só têm um patamar) */
const has = (v?: string) => !!v && !["-", "—", "–"].includes(v.trim());

/* "Hiena (Perseguidor)" → nome "Hiena", tipo "Perseguidor" */
const splitName = (name: string) => {
  const m = name.trim().match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  return m ? { base: m[1], paren: m[2] } : { base: name.trim(), paren: null as string | null };
};

/* Sem categoria nos dados = parceiro específico (criaturas e NPCs nomeados) */
const categoryOf = (p: Partner): PartnerCategory => p.category ?? "especifico";

/* Tipo: o arquétipo informado, o tipo entre parênteses no nome ou, para um arquétipo, o próprio nome */
const typeOf = (p: Partner): string | null =>
  p.archetype ?? splitName(p.name).paren ?? (categoryOf(p) === "arquetipo" ? p.name.trim() : null);

const ORIGINS = Array.from(new Set(partners.map((p) => getOriginGroup(p.origin)))).sort((a, b) => a.localeCompare(b, "pt-BR"));
const TYPES = Array.from(new Set(partners.map(typeOf).filter((t): t is string => !!t))).sort((a, b) => a.localeCompare(b, "pt-BR"));
const COUNTS: Record<PartnerCategory, number> = {
  arquetipo: partners.filter((p) => categoryOf(p) === "arquetipo").length,
  especifico: partners.filter((p) => categoryOf(p) === "especifico").length,
};

/* ------------------------------------------------------------------ */
/* Glifos                                                              */
/* ------------------------------------------------------------------ */

/* Duas mãos apertadas: aliança */
function PactGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M2 11l4-4 4 2 3-2 3 1 6 4" />
      <path d="M2 11l5 5 2-1 2 2 2-1 2 1 3-3 4-3" />
      <path d="M10 9l-2 3 1.5 1.5L12 11l3 3" />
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
/* Regras de Parceiros (texto preservado)                              */
/* ------------------------------------------------------------------ */

const INTRO = "Parceiros são NPCs que se aventuram com o grupo. Podem ser adquiridos através de habilidades, contratados ou comprados (no caso de animais ou construtos) ou mesmo recebidos como recompensa.";

const CHAPTERS: RuleChapter[] = [
  {
    id: "usando-parceiros",
    chip: "Usando",
    title: "Usando Parceiros",
    content: () => (
      <>
        <p>Em Tormenta20, o foco da história são os personagens — eles são os astros, os protagonistas, aqueles que resolvem os problemas. NPCs devem ser no máximo coadjuvantes. Assim, evite parceiros que participem da ação o tempo todo. A menos que sua campanha seja justamente sobre recrutar parceiros, eles devem ser usados apenas em situações especiais; a mais clássica é quando heróis estão perto de enfrentar um vilão poderoso, que não podem derrotar sozinhos. Antes do confronto final, recrutam parceiros para equilibrar a batalha.</p>
        <p>Parceiros podem ser recompensas por boas ideias ou missões completadas. O grupo fez amizade com um guerreiro local? Quando um monstro atacar a cidade, talvez ele apareça para dar uma mãozinha. O grupo salvou um barão? O nobre pode enviar uma cavaleira para acompanhá-los na próxima aventura.</p>
        <p>Por outro lado, evite usar parceiros apenas como bônus. Parceiros devem ter personalidade e fazer parte da história, caso contrário, serão reduzidos a um ajuste na ficha! O mestre não precisa interpretar o parceiro a cada momento — ele é um coadjuvante, não precisa de tanto “tempo de tela”. Mas, às vezes, deve dizer alguma coisa. Parceiros podem ser interpretados pelo próprio jogador que os escolheu, de acordo com a preferência do grupo.</p>
        <p>Parceiros funcionam melhor se usados com parcimônia, para serem algo especial. Mesmo que o parceiro seja amigo do grupo, arranje motivos para que ele não possa se aventurar sempre. O guerreiro precisa proteger a cidade, afinal de contas!</p>
      </>
    ),
  },
  {
    id: "regras-de-parceiros",
    chip: "Regras",
    title: "Regras de Parceiros",
    content: () => (
      <>
        <p>Parceiros não atuam como NPCs completos. Eles não têm um turno e não realizam ações. Em vez disso, cada parceiro ajuda um personagem, fornecendo um bônus. Esse bônus depende do tipo e nível de poder do parceiro (iniciante, veterano ou mestre). Essa classificação é abstrata, não indicando classe e nível do NPC, e fica a cargo do mestre. Parceiros fornecidos por habilidades só mudam de poder (de iniciante para veterano, por exemplo), quando instruído pela habilidade.</p>
        <p>Cada parceiro pode ajudar apenas um personagem por vez. No início do seu turno, você pode gastar uma ação de movimento para passar um parceiro para outro personagem em alcance curto até o fim da cena (para fazer isso com um animal, você precisa ser treinado em Adestramento).</p>
        <p>Personagens iniciantes (até o 4º nível) podem ter um parceiro, personagens veteranos e campeões (do 5º ao 16º nível) podem ter até dois e personagens lenda (do 17º nível em diante) podem ter até três parceiros. Se um efeito fornecer um parceiro temporário além do seu limite, você não se beneficiará dele — mas pode passá-lo para outro personagem como visto acima.</p>
        <p>Parceiros não podem ser alvos de ações hostis. Porém, em situações dramáticas, o mestre pode decidir que algo acontece com ele. Se um personagem é capturado por orcs, o cavalo dele pode acabar a serviço dos humanoides — ou ser devorado!</p>
      </>
    ),
  },
  {
    id: "tipos-de-parceiros",
    chip: "Tipos",
    title: "Tipos de Parceiros",
    content: () => (
      <>
        <p>Estes são exemplos de parceiros. O mestre pode criar outros ou misturar benefícios: por exemplo, um cavaleiro da Luz mestre pode fornecer +2 em testes de ataque e +2 na Defesa (os benefícios de um combatente veterano e um guardião iniciante).</p>
      </>
    ),
  },
  {
    id: "por-que-parceiros",
    chip: "Por quê?",
    title: "Por Que Parceiros?",
    content: () => (
      <>
        <p>Parceiros são mais indicados que NPCs com fichas porque aceleram o jogo e mantêm o foco nos personagens. Se cada parceiro tivesse suas próprias ações, o jogo ficaria lento. Além disso, se agisse independentemente, um parceiro poderia acabar rolando o ataque que mata o vilão, frustrando os jogadores. Com parceiros que oferecem bônus, quem efetivamente age é sempre o jogador.</p>
      </>
    ),
  },
  {
    id: "variante-parceiros-vulneraveis",
    chip: "Vulneráveis",
    title: "Variante: Parceiros Vulneráveis",
    content: () => (
      <>
        <p className="italic border-l-2 border-[rgb(var(--blood-hi-rgb))]/70 pl-4">Com esta variante, parceiros podem se ferir e morrer. Sempre que um personagem sofre dano, deve rolar um dado para cada parceiro. Com um resultado “1”, o parceiro fica ferido. Por si só, isso não tem efeito em jogo. Porém, caso o jogador role um novo 1 para um parceiro que já esteja ferido, esse parceiro morre. O dado rolado depende do poder do parceiro: d4 para iniciantes, d6 para veteranos e d8 para mestres. Esta variante coloca sobre o jogador a decisão de continuar ou não usando um parceiro ferido — o personagem abre mão da ajuda para não arriscar o amigo? Recomendamos esta variante apenas para parceiros circunstanciais, não aqueles recebidos por habilidades de classe.</p>
      </>
    ),
  },
  {
    id: "comprar-parceiros",
    chip: "Comprar",
    title: "Comprar Parceiros (Uma visita a Vectora)",
    content: () => (
      <>
        <p>A seguir estão algumas das criaturas à venda no Empório das Garras. Qualquer personagem pode comprar criaturas de nível iniciante, mas apenas personagens treinados em Adestramento podem comprar criaturas de nível veterano ou mestre — são “bichinhos” que precisam de cuidados avançados e Tibbo os venderá apenas para quem puder cuidar deles. Todas as criaturas contam como parceiros e seguem todas as regras descritas em Tormenta20, p. 260 (incluindo o limite de parceiros). T$ 600 (parceiro iniciante), T$ 3.000 (veterano) e T$ 15.000 (mestre).</p>
      </>
    ),
  },
  {
    id: "engenhomatos",
    chip: "Engenhômatos",
    title: "Engenhômatos como Parceiros (Bestiário de Arton)",
    content: () => (
      <>
        <p>Engenhômatos são máquinas avançadas, que combinam características de engenhocas e de autômatos. Sua criação e manutenção exigem conhecimento e técnicas especializadas; apenas personagens com o poder Autômato podem fabricar e manter engenhômatos.</p>
        <p>Ao adquirir o poder Autômato, no lugar do autômato padrão, você pode escolher um engenhômato que você seja capaz de fabricar. Esse engenhômato não recebe um tipo de parceiro como definido no poder. Entretanto, no 7° nível, ele se torna um parceiro iniciante de um tipo à sua escolha entre os listados no poder e, no 15°, se torna veterano.</p>
        <p>Porém, fabricar um engenhômato segue as mesmas regras para engenhocas, exceto que a magia que ele simula é definida por seu tipo e seu custo de fabricação aumenta em 50% (ou seja, T$ 150 x o custo em PM da magia). Um engenhômato funciona como um parceiro e uma engenhoca e conta no limite de ambos. Entretanto, ele não precisa ser empunhado ou vestido, pode ser ativado com um comando verbal a até 9m e seu efeito se origina dele, e não do personagem. Bônus de parceiro fornecidos por engenhômatos não contam como bônus de itens (apenas de parceiros mesmo).</p>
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
/* Carta do parceiro                                                   */
/* ------------------------------------------------------------------ */

function PartnerCard({ partner, tier }: { partner: Partner; tier: Tier | "todos" }) {
  const { base, paren } = splitName(partner.name);
  const category = categoryOf(partner);
  const type = typeOf(partner);
  const isArchetype = category === "arquetipo";
  const shown = TIERS.filter((t) => has(partner.benefits[t.id]) && (tier === "todos" || t.id === tier));
  return (
    <article className="rpg-frame card-grain group relative rounded-sm bg-[rgb(var(--bg-card-rgb))] px-4 sm:px-5 pt-4 pb-3">
      <Corners className="opacity-40 group-hover:opacity-90 transition-opacity" />

      <div className="relative z-[2]">
        <header className="mb-2">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide leading-snug flex items-start gap-2">
              <PactGlyph className="text-[rgb(var(--gilt-rgb))] w-4 h-4 shrink-0 mt-1" />
              {paren ? base : partner.name.trim()}
            </h3>
            <span
              className={`shrink-0 mt-0.5 rounded-sm border px-2 py-0.5 font-display text-[11px] font-bold uppercase tracking-widest whitespace-nowrap ${
                isArchetype
                  ? "border-[rgb(var(--gilt-rgb))]/50 bg-[rgb(var(--gilt-rgb))]/10 text-[rgb(var(--gilt-rgb))]"
                  : "border-[rgb(var(--accent-rgb))]/40 text-[rgb(var(--accent-rgb))]"
              }`}
            >
              {formatPartnerCategory(category)}
            </span>
          </div>
          {type && !(isArchetype && type === partner.name.trim()) && (
            <p className="mt-1.5">
              <span className="inline-flex items-center gap-1 rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-inset-rgb))]/70 px-1.5 py-0.5 font-display text-[11px] font-bold tracking-wide text-amber-950/75">
                <span className="text-[rgb(var(--gilt-rgb))] text-[9px]" aria-hidden="true">◆</span>
                {type}
              </span>
            </p>
          )}
          {partner.specificSource && (
            <p className="mt-1.5 font-display text-[11px] font-bold uppercase tracking-widest text-[rgb(var(--accent-rgb))]">✦ {partner.specificSource}</p>
          )}
        </header>

        <RichText text={partner.description} className="italic text-amber-950/75 text-[1rem] leading-[1.6]" />

        {/* Escada de patamares: iniciante → veterano → mestre (só os que o parceiro tem) */}
        {shown.length > 0 ? (
          <ol className="relative mt-4 space-y-3">
            {shown.length > 1 && <span className="absolute left-[13px] top-4 bottom-4 w-px bg-[rgb(var(--gilt-rgb))]/30" aria-hidden="true" />}
            {shown.map((t) => (
              <li key={t.id} className="relative flex items-start gap-3">
                <TierSeal pips={t.pips} />
                <div className="min-w-0 flex-1">
                  <p className="font-display text-[11px] font-bold uppercase tracking-widest text-heading leading-7">{t.label}</p>
                  <RichText text={partner.benefits[t.id]} className="text-amber-950/90 text-[1.0625rem] leading-[1.6]" />
                </div>
              </li>
            ))}
          </ol>
        ) : (
          tier !== "todos" && <p className="mt-4 text-sm italic text-amber-950/55">Sem benefício no patamar {TIERS.find((t) => t.id === tier)?.label.toLowerCase()}.</p>
        )}

        <footer className="mt-3 pt-2 border-t border-[rgb(var(--gilt-rgb))]/15">
          <span className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/50">{formatOrigin(partner.origin)}</span>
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

export default function ParceirosPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [originFilter, setOriginFilter] = useState("todos");
  const [category, setCategory] = useState<PartnerCategory | "todos">("todos");
  const [types, setTypes] = useState<string[]>([]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const rules = useRulesModal(CHAPTER_IDS);

  const toggle = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  const activeFilterCount = (category !== "todos" ? 1 : 0) + types.length;

  const filtered = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return partners
      .filter((p) => {
        const type = typeOf(p);
        return (
          (!term ||
            p.name.toLowerCase().includes(term) ||
            p.description.toLowerCase().includes(term) ||
            p.origin.toLowerCase().includes(term) ||
            (p.specificSource ?? "").toLowerCase().includes(term) ||
            (type ?? "").toLowerCase().includes(term) ||
            p.benefits.iniciante.toLowerCase().includes(term) ||
            p.benefits.veterano.toLowerCase().includes(term) ||
            p.benefits.mestre.toLowerCase().includes(term)) &&
          (originFilter === "todos" || getOriginGroup(p.origin) === originFilter) &&
          (category === "todos" || categoryOf(p) === category) &&
          (types.length === 0 || (!!type && types.includes(type)))
        );
      })
      .sort((a, b) => splitName(a.name).base.localeCompare(splitName(b.name).base, "pt-BR"));
  }, [searchTerm, originFilter, category, types]);

  /* Verbete aberto: /parceiros?parceiro=combatente abre direto */
  const entry = useEntryModal("parceiro", partners, filtered);

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">

      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      <SiteHeader current="Parceiros" themeToggle={<ThemeToggle />} />

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Parceiros</PageTitle>

        <CatalogToolbar
          searchId="busca-parceiros"
          searchLabel="Buscar parceiro"
          placeholder="Buscar por nome, tipo ou benefício..."
          searchTerm={searchTerm}
          onSearch={setSearchTerm}
          origins={ORIGINS}
          originFilter={originFilter}
          onOrigin={setOriginFilter}
          onOpenRules={rules.openRules}
        />

        {/* Categoria e tipo: abertos no computador, recolhidos no celular */}
        <div className="mb-8 rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/50">
          <button
            type="button"
            aria-expanded={filtersOpen}
            aria-controls="filtros-parceiros"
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
          <div id="filtros-parceiros" className={`${filtersOpen ? "block" : "hidden"} md:block px-4 pb-4 md:p-5 space-y-3 border-t md:border-t-0 border-[rgb(var(--gilt-rgb))]/20 pt-4`}>
            <FilterRow title="Categoria">
              <Chip active={category === "todos"} onClick={() => setCategory("todos")}>Todos</Chip>
              {(["arquetipo", "especifico"] as PartnerCategory[]).map((c) => (
                <Chip key={c} active={category === c} onClick={() => setCategory(c)}>
                  {c === "arquetipo" ? "Arquétipos" : "Específicos"}
                  <span className="text-xs text-amber-950/50">{COUNTS[c]}</span>
                </Chip>
              ))}
            </FilterRow>
            <FilterRow title="Tipo">
              {TYPES.map((t) => (
                <Chip key={t} active={types.includes(t)} onClick={() => setTypes((p) => toggle(p, t))}>
                  {t}
                </Chip>
              ))}
            </FilterRow>
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  setCategory("todos");
                  setTypes([]);
                }}
                className={`font-display text-sm font-bold text-amber-950/70 hover:text-amber-950 underline decoration-dotted underline-offset-4 ${FOCUS}`}
              >
                Limpar filtros
              </button>
            )}
          </div>
        </div>

        <ResultsHeading>
          {filtered.length} {filtered.length === 1 ? "Parceiro Encontrado" : "Parceiros Encontrados"}
        </ResultsHeading>

        {filtered.length === 0 ? (
          <EmptyResults>Nenhum parceiro encontrado com os filtros aplicados.</EmptyResults>
        ) : (
          <Masonry
            items={filtered}
            render={(p: Partner) => (
              <div key={p.id} {...entryTrigger(() => entry.open(p), `Abrir ${p.name}`)} className={`cursor-pointer rounded-sm transition-transform hover:-translate-y-0.5 ${FOCUS}`}>
                <PartnerCard partner={p} tier="todos" />
              </div>
            )}
          />
        )}
      </main>

      {/* ================= Verbete expandido (link próprio) ================= */}
      {entry.selected && (
        <EntryModal id="parceiro-titulo" entry={entry} origin={formatOrigin(entry.selected.origin)}>
          <div className={`${ENTRY_IN_MODAL} [&_h3]:hidden`}>
            <PartnerCard partner={entry.selected} tier="todos" />
          </div>
        </EntryModal>
      )}

      {/* ================= Modal: Regras ================= */}
      {rules.open && (
        <RulesModal
          title="Regras de Parceiros"
          intro={<p>{INTRO}</p>}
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