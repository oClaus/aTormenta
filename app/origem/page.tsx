"use client";

import { useState, useMemo, useEffect } from "react";
import { origins } from "@/data/origins";
import { Origin } from "@/types/origin";
import { formatOrigin, getOriginGroup } from "@/types/power";
import ThemeToggle from "@/components/ThemeToggle";
import {
  FOCUS,
  Corners,
  RichText,
  PageTitle,
  CatalogToolbar,
  ResultsHeading,
  EmptyResults,
  RulesModal,
  useRulesModal,
  SiteHeader,
  SiteFooter,
  EntryModal,
  useEntryModal,
  entryTrigger,
  type RuleChapter,
} from "@/components/Grimorio";

/* ------------------------------------------------------------------ */
/* Dados derivados                                                     */
/* ------------------------------------------------------------------ */

type Kind = "escolha" | "fixo";

/* "Anão de Armas (Doherimm)" → nome "Anão de Armas", regiões ["Doherimm"] */
const splitName = (name: string) => {
  const m = name.trim().match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  return m ? { base: m[1], regions: m[2].split(",").map((r) => r.trim()) } : { base: name.trim(), regions: [] as string[] };
};

/* Origens com poder único seguem a regra de escolher dois benefícios; as demais dão um benefício fixo */
const kindOf = (o: Origin): Kind => (o.uniquePower?.name ? "escolha" : "fixo");

/* " Cura, Religião, Vontade (perícias);" → { label: "Perícias", items: ["Cura", "Religião", "Vontade"] } */
type BenefitLine = { label: "Perícias" | "Poderes"; items: string[] } | { label: null; text: string };
const parseBenefit = (line: string): BenefitLine => {
  const m = line.trim().match(/^(.*)\((perícias|poderes)\)[;.]?$/);
  if (!m) return { label: null, text: line.trim() };
  const skills = m[2] === "perícias";
  let items = m[1].trim().replace(/[;,.]$/, "").split(",").map((p) => p.trim()).filter(Boolean);
  // "Atletismo, Furtividade e Sobrevivência" → três perícias
  if (skills) items = items.flatMap((p) => p.split(/\s+e\s+/)).map((p) => p.trim());
  return { label: skills ? "Perícias" : "Poderes", items };
};

const SOURCES = Array.from(new Set(origins.map((o) => getOriginGroup(o.source)))).sort((a, b) => a.localeCompare(b, "pt-BR"));
const REGIONS = Array.from(new Set(origins.flatMap((o) => splitName(o.name).regions))).sort((a, b) => a.localeCompare(b, "pt-BR"));

/* ------------------------------------------------------------------ */
/* Glifos                                                              */
/* ------------------------------------------------------------------ */

/* Trouxa de viajante: o passado do personagem */
function BundleGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M3 21 17 7" />
      <path d="M15.5 8.5c-2-.5-3.5-2-3.5-3.5 0-1.7 1.8-3 4-3s4 1.3 4 3c0 2-1.5 3.5-4.5 3.5z" />
      <path d="M13 4.5c1 .8 2 1 3 1" />
    </svg>
  );
}

function PinGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.3" />
    </svg>
  );
}

function StarGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2.5 14.6 9l6.9.5-5.3 4.4 1.7 6.7L12 17l-5.9 3.6 1.7-6.7L2.5 9.5 9.4 9z" />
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
/* Regras de Origem (texto preservado)                                 */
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
    id: "itens-de-origem",
    chip: "Itens",
    title: "Itens de Origem",
    content: () => <p>Você começa com todos os itens descritos na linha “Itens” de sua origem sem pagar por eles.</p>,
  },
  {
    id: "beneficios-de-origem",
    chip: "Benefícios",
    title: "Benefícios de Origem",
    content: () => (
      <>
        <p>
          Cada origem possui uma lista de benefícios que inclui perícias e poderes gerais. Você escolhe dois benefícios da lista — duas perícias, dois poderes ou uma perícia e um poder. Se preferir regras mais rápidas, escolha apenas perícias.
        </p>
        <ul className="space-y-4">
          <RuleItem label="Perícias:">
            Atuar como batedor aguçou os sentidos do meio-elfo Gorack Misuk. Uma infância na estrada tornou Aivy Karter capaz de cuidar de si mesma nos ermos. Fugir da milícia pelas ruas de Malpetrim fez de Sima, a Astuta, uma pessoa furtiva. Você se torna treinado na perícia escolhida, representando aprendizado adquirido em sua vida pregressa.
          </RuleItem>
          <RuleItem label="Poderes:">
            A vida de apresentações em Valkaria fez da barda Kiim Nomi uma estrela nata. Trabalhar em navios durante a juventude garantiu ao bucaneiro Don Doido contatos com quem conseguir transporte marítimo. Anos servindo no exército de Deheon ensinaram o paladino Rhogar a manejar sua espada. Você recebe o poder escolhido, mas ainda precisa cumprir seus pré-requisitos.
          </RuleItem>
          <RuleItem label="Poder Único:">
            Cada origem tem um poder exclusivo, descrito após os outros benefícios. Ele pode ser escolhido como um de seus dois benefícios. Apenas personagens com essa origem podem escolher esse poder.
          </RuleItem>
        </ul>
        <p className="italic rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-card-rgb))]/50 px-4 py-3 shadow-[inset_3px_0_0_rgb(var(--blood-hi-rgb))]">
          O humano clérigo Pivas, que cresceu isolado nas florestas de Tollon, escolhe a origem eremita. Ele começa com os seguintes itens: uma barraca e uma maleta de medicamentos. Pivas então pode escolher dois benefícios: ele escolhe a perícia Religião e o poder único Busca Interior.
        </p>
      </>
    ),
  },
  {
    id: "origens-regionais",
    chip: "Regionais",
    title: "Origens Regionais (Atlas de Arton)",
    content: () => (
      <>
        <p>
          Origens regionais são relacionadas a um reino ou região de Arton. Você pode escolher uma delas (no lugar de sua origem comum) se for nativo desse local ou tiver passado os seus anos formativos lá.
        </p>
        <p>
          Diferente das origens do livro básico, que representam conceitos amplos, origens regionais fornecem um benefício único, característico do local ao qual pertencem. Se o benefício incluir treinamento em uma perícia na qual você já seja treinado, você pode ser treinado em outra perícia de classe. Para os demais efeitos, use as mesmas regras de origens. Efeitos de origens contam como efeitos de habilidades para fins de acúmulo.
        </p>
      </>
    ),
  },
  {
    id: "personagens-puristas",
    chip: "Puristas",
    title: "Personagens Puristas",
    content: () => (
      <>
        <p>É possível jogar com um purista? A resposta para essa pergunta é simples:</p>
        <p className="italic font-display text-xl text-heading">Não!</p>
        <p>
          Puristas não são uma opção para personagens, pois representam uma cultura de ódio, sendo vilões absolutos. Seu propósito no jogo é servir como alerta das consequências de regimes totalitários — além, é claro, de fornecer ao grupo inimigos nos quais bater sem remorso. A única maneira de jogar com um nativo da Supremacia Purista é escolher a origem Desertor da Supremacia.
        </p>
      </>
    ),
  },
  {
    id: "duplo-feerico",
    chip: "Duplo Feérico",
    title: "Duplo Feérico - Encontrando-se Consigo Mesmo",
    content: () => (
      <>
        <p>
          Quando um duplo encontra sua versão original, tem extrema dificuldade em lidar com o fato de ser uma cópia. Quando isso ocorre, deve passar em um teste de Vontade (CD seu próprio Car). Se falhar, o duplo entra em um frenesi homicida até o fim da cena, tendo como único propósito matar sua versão original.
        </p>
        <p>
          Caso uma das duas criaturas morra nesse encontro, a versão sobrevivente herda todas as lembranças do morto, incluindo uma de suas perícias treinadas, mas perde permanentemente 1 ponto de Carisma — já que, para o bem ou para o mal, perdeu uma parte de si para sempre.
        </p>
      </>
    ),
  },
  {
    id: "por-um-punhado-de-tibares",
    chip: "Procurado",
    title: "Por um Punhado de Tibares",
    content: () => (
      <p>
        Personagens com a origem Procurado: Vivo ou Morto são caçados por pistoleiros e todo tipo de mercenários. Uma vez por aventura, a critério do mestre, você e seu grupo são atacados por caçadores de recompensa (um encontro de ND igual ou inferior ao do grupo). Cruéis e dispostos a qualquer coisa por uma recompensa, esses caçadores tendem a atacar nos momentos mais inconvenientes…
      </p>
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

/* ------------------------------------------------------------------ */
/* Carta da origem                                                     */
/* ------------------------------------------------------------------ */

/* Corpo da origem: usado na carta e no verbete expandido */
function OriginDetails({ origin, big = false }: { origin: Origin; big?: boolean }) {
  const kind = kindOf(origin);
  const unique = origin.uniquePower?.name?.trim();
  const lines = (origin.benefits ?? []).map(parseBenefit);
  const text = big ? "text-[1.0625rem] sm:text-[1.125rem] leading-[1.7]" : "text-[1rem] leading-[1.6]";

  return (
    <>
      <RichText text={origin.description} className={`text-amber-950/80 ${text}`} />

      {/* Itens */}
      {origin.items?.length > 0 && (
        <div className="mt-3">
          <p className="font-display text-[11px] font-bold uppercase tracking-widest text-heading mb-1.5">Itens</p>
          <ul className="flex flex-wrap gap-1.5">
            {origin.items.map((item, i) => (
              <li key={i} className="rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-inset-rgb))]/70 px-2 py-0.5 text-[0.9rem] text-amber-950/85">
                {item.trim()}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Benefícios */}
      {lines.length > 0 && (
        <div className="mt-3">
          <p className="font-display text-[11px] font-bold uppercase tracking-widest text-heading mb-1.5">
            {kind === "escolha" ? "Benefícios (escolha dois)" : "Benefício"}
          </p>
          {kind === "escolha" ? (
            <div className="space-y-1.5">
              {lines.map((l, i) =>
                l.label ? (
                  <div key={i} className="flex items-baseline gap-2">
                    <span className="shrink-0 w-[4.5rem] font-display text-xs font-bold text-amber-950/60">{l.label}</span>
                    <span className="flex flex-wrap gap-1">
                      {l.items.map((it) => {
                        const isUnique = !!unique && it === unique;
                        return (
                          <span
                            key={it}
                            className={`inline-flex items-center gap-1 rounded-sm border px-1.5 py-0.5 text-[0.9rem] ${
                              isUnique
                                ? "border-[rgb(var(--gilt-rgb))] bg-[rgb(var(--gilt-rgb))]/15 text-amber-950 font-semibold"
                                : "border-[rgb(var(--gilt-rgb))]/25 text-amber-950/85"
                            }`}
                          >
                            {isUnique && <StarGlyph className="w-3 h-3 text-[rgb(var(--gilt-rgb))]" />}
                            {it}
                          </span>
                        );
                      })}
                    </span>
                  </div>
                ) : (
                  <p key={i} className={`text-amber-950/90 ${text}`}>{l.text}</p>
                )
              )}
            </div>
          ) : (
            <div className="rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-inset-rgb))]/60 px-3 py-2.5 shadow-[inset_3px_0_0_rgb(var(--gilt-rgb))] space-y-2">
              {origin.benefits.map((b, i) => (
                <RichText key={i} text={b.trim()} className={`text-amber-950/90 ${big ? text : "text-[1.0625rem] leading-[1.6]"}`} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Poder único */}
      {unique && (
        <div className="mt-3 rounded-sm border border-[rgb(var(--gilt-rgb))]/45 bg-[rgb(var(--gilt-rgb))]/[0.07] px-3 py-2.5">
          <p className="flex items-center gap-1.5 font-display text-sm font-bold text-heading">
            <StarGlyph className="w-3.5 h-3.5 text-[rgb(var(--gilt-rgb))]" />
            Poder único: {unique}
          </p>
          <RichText text={origin.uniquePower.description} className={`mt-1 text-amber-950/90 ${text}`} />
        </div>
      )}
    </>
  );
}

function RegionSeals({ regions }: { regions: string[] }) {
  if (regions.length === 0) return null;
  return (
    <p className="mt-1.5 flex flex-wrap gap-1.5">
      {regions.map((r) => (
        <span key={r} className="inline-flex items-center gap-1 rounded-sm border border-[rgb(var(--accent-rgb))]/40 px-1.5 py-0.5 font-display text-[11px] font-bold tracking-wide text-[rgb(var(--accent-rgb))]">
          <PinGlyph />
          {r}
        </span>
      ))}
    </p>
  );
}

/* Carta inteira clicável: abre o verbete com link próprio */
function OriginCard({ origin, onOpen }: { origin: Origin; onOpen: () => void }) {
  const { base, regions } = splitName(origin.name);

  return (
    <article
      {...entryTrigger(onOpen, `Abrir origem ${origin.name}`)}
      className={`rpg-frame card-grain group relative rounded-sm bg-[rgb(var(--bg-card-rgb))] px-4 sm:px-5 pt-4 pb-3 cursor-pointer transition-transform hover:-translate-y-0.5 ${FOCUS}`}
    >
      <Corners className="opacity-40 group-hover:opacity-90 transition-opacity" />
      <div className="relative z-[2]">
        <header className="mb-2">
          <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide leading-snug flex items-start gap-2">
            <BundleGlyph className="text-[rgb(var(--gilt-rgb))] w-4 h-4 shrink-0 mt-1" />
            {base}
          </h3>
          <RegionSeals regions={regions} />
        </header>

        <OriginDetails origin={origin} />

        <footer className="mt-3 pt-2 border-t border-[rgb(var(--gilt-rgb))]/15 flex items-center justify-between gap-2">
          <span className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/50">{formatOrigin(origin.source)}</span>
          <span className="font-display text-xs font-bold text-[rgb(var(--gilt-rgb))] opacity-60 group-hover:opacity-100 transition-opacity whitespace-nowrap">Expandir ›</span>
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

export default function OrigemPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [sourceFilter, setSourceFilter] = useState("todos");
  const [kind, setKind] = useState<Kind | "todas">("todas");
  const [region, setRegion] = useState("todas");
  const rules = useRulesModal(CHAPTER_IDS);

  const counts = useMemo(
    () => ({ escolha: origins.filter((o) => kindOf(o) === "escolha").length, fixo: origins.filter((o) => kindOf(o) === "fixo").length }),
    []
  );

  const filtered = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return origins
      .filter(
        (o) =>
          (!term ||
            o.name.toLowerCase().includes(term) ||
            o.description.toLowerCase().includes(term) ||
            o.source.toLowerCase().includes(term) ||
            o.benefits?.some((b) => b.toLowerCase().includes(term)) ||
            o.items?.some((i) => i.toLowerCase().includes(term)) ||
            (o.uniquePower?.name ?? "").toLowerCase().includes(term) ||
            (o.uniquePower?.description ?? "").toLowerCase().includes(term)) &&
          (sourceFilter === "todos" || getOriginGroup(o.source) === sourceFilter) &&
          (kind === "todas" || kindOf(o) === kind) &&
          (region === "todas" || splitName(o.name).regions.includes(region))
      )
      .sort((a, b) => splitName(a.name).base.localeCompare(splitName(b.name).base, "pt-BR"));
  }, [searchTerm, sourceFilter, kind, region]);

  /* Verbete aberto: /origem?origem=acolito abre direto */
  const entry = useEntryModal("origem", origins, filtered);

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">

      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      <SiteHeader current="Origens" themeToggle={<ThemeToggle />} />

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Origens</PageTitle>

        <CatalogToolbar
          searchId="busca-origens"
          searchLabel="Buscar origem"
          placeholder="Buscar por nome, perícia, poder ou item..."
          searchTerm={searchTerm}
          onSearch={setSearchTerm}
          origins={SOURCES}
          originFilter={sourceFilter}
          onOrigin={setSourceFilter}
          onOpenRules={rules.openRules}
        />

        {/* Tipo de origem e região */}
        <div className="mb-8 rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/50 px-4 py-3.5 md:px-5 flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-6">
          <div role="group" aria-label="Tipo de origem" className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="flex items-center gap-2 font-display text-sm font-bold text-[rgb(var(--gilt-rgb))] tracking-wide">
              <FilterGlyph className="w-4 h-4" />
              Tipo
            </span>
            <div className="flex flex-wrap gap-1.5">
              <Chip active={kind === "todas"} onClick={() => setKind("todas")}>Todas</Chip>
              <Chip active={kind === "escolha"} onClick={() => setKind("escolha")}>
                <StarGlyph className="w-3 h-3 text-[rgb(var(--gilt-rgb))]" />
                Com poder único
                <span className="text-xs text-amber-950/50">{counts.escolha}</span>
              </Chip>
              <Chip active={kind === "fixo"} onClick={() => setKind("fixo")}>
                Benefício fixo
                <span className="text-xs text-amber-950/50">{counts.fixo}</span>
              </Chip>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <label htmlFor="filtro-regiao" className="flex items-center gap-1.5 font-display text-sm font-bold text-[rgb(var(--gilt-rgb))] tracking-wide whitespace-nowrap">
              <PinGlyph className="w-4 h-4" />
              Região
            </label>
            <select
              id="filtro-regiao"
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="flex-1 lg:flex-none lg:min-w-56 font-display text-sm font-semibold tracking-wide px-3 py-2 rounded border bg-[rgb(var(--bg-card-rgb))] border-[rgb(var(--gilt-rgb))]/35 text-amber-950/85 hover:border-[rgb(var(--gilt-rgb))]/70 focus:outline-none focus:border-[rgb(var(--gilt-rgb))] transition-colors cursor-pointer"
            >
              <option value="todas">Todas as regiões</option>
              {REGIONS.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>
        </div>

        <ResultsHeading>
          {filtered.length} {filtered.length === 1 ? "Origem Encontrada" : "Origens Encontradas"}
        </ResultsHeading>

        {filtered.length === 0 ? (
          <EmptyResults>Nenhuma origem encontrada.</EmptyResults>
        ) : (
          <Masonry items={filtered} render={(o: Origin) => <OriginCard key={o.id} origin={o} onOpen={() => entry.open(o)} />} />
        )}
      </main>

      {/* ================= Verbete expandido ================= */}
      {entry.selected && (
        <EntryModal id="origem-titulo" entry={entry} origin={formatOrigin(entry.selected.source)}>
          <RegionSeals regions={splitName(entry.selected.name).regions} />
          <section className="font-serif">
            <OriginDetails origin={entry.selected} big />
          </section>
        </EntryModal>
      )}

      {/* ================= Modal: Regras de Origem ================= */}
      {rules.open && (
        <RulesModal
          title="Regras de Origem"
          intro={
            <div className="space-y-3">
              <p>Enquanto sua raça diz como você nasceu e sua classe diz o que se tornou, sua origem revela sua ocupação antes de ser aventureiro. É o que você fazia até ganhar seu primeiro nível em uma classe.</p>
              <p>Cada origem apresentada a seguir é intencionalmente vaga e breve, apenas uma ideia por onde começar. Você pode usá-la como está, para jogar rapidamente, ou então colorir com quantos detalhes quiser!</p>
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