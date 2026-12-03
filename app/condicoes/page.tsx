"use client";

import { useState, useMemo, useEffect, type ReactNode } from "react";
import { conditions } from "@/data/conditions";
import { Condition } from "@/types/condition";
import ThemeToggle from "@/components/ThemeToggle";
import {
  FOCUS,
  Corners,
  OpenBookGlyph,
  PageTitle,
  CatalogToolbar,
  EmptyResults,
  RulesModal,
  useRulesModal,
  slugify,
  SiteHeader,
  SiteFooter,
  type RuleChapter,
} from "@/components/Grimorio";

/* ---------- Tipos de efeito (texto de Regras de Jogo, sem alteração) ---------- */

const EFFECT_TYPES: { name: string; text: string }[] = [
  { name: "Arcano", text: "Gerado pelas energias místicas de Arton. Todos efeitos arcanos são mágicos." },
  { name: "Atordoamento", text: "Afeta a capacidade de agir do alvo." },
  { name: "Cansaço", text: "Diminui as capacidades físicas do alvo. Construtos e mortos-vivos são imunes a efeitos de cansaço." },
  { name: "Climático", text: "Gerado pelas forças da natureza." },
  { name: "Cura", text: "Cura pontos de vida do alvo." },
  { name: "Dano", text: "Reduz os PV do alvo. Efeitos deste tipo são subdivididos em tipos de dano." },
  { name: "Divino", text: "Gerado pela energia de um deus, direta ou indiretamente. Todos efeitos divinos são mágicos." },
  { name: "Luz", text: "Relacionados a dano e cura de luz, iluminação e energia positiva." },
  { name: "Mágico", text: "Energizados por forças arcanas ou divinas, envolvem magias ou efeitos de itens mágicos. Podem ser subdivididos em escolas de magia." },
  { name: "Medo", text: "Medo capaz de prejudicar o alvo. Criaturas com Inteligência nula são imunes a medo." },
  { name: "Mental", text: "Afeta a mente do alvo, diminuindo suas capacidades ou influenciando-a. Criaturas com Inteligência nula são imunes." },
  { name: "Metabolismo", text: "Afeta a fisiologia do alvo. Inclui doenças, sangramento e fome. Construtos e mortos-vivos são imunes." },
  { name: "Metamorfose", text: "Altera a forma ou composição corporal do alvo. Inclui petrificação." },
  { name: "Movimento", text: "Afeta ou remove a capacidade de se movimentar do alvo." },
  { name: "Perda de Vida", text: "Reduz os PV do alvo. Ao contrário de dano, não é afetado por redução de dano." },
  { name: "Sentidos", text: "Afeta os sentidos físicos do alvo, por exemplo, deixando-o cego ou surdo." },
  { name: "Trevas", text: "Relacionados a necromancia, escuridão e energia negativa." },
  { name: "Veneno", text: "Efeitos gerados por venenos. Construtos e mortos-vivos são imunes." },
];
const typeText = (t?: string) => EFFECT_TYPES.find((e) => e.name === t)?.text;

/* Cor de cada tipo: só no losango e no filete, o texto continua na cor de leitura */
const TYPE_HUE: Record<string, string> = {
  Medo: "#c0392b",
  Mental: "#8e6bd1",
  Movimento: "#3f8fd1",
  Metabolismo: "#4f9d5b",
  Sentidos: "#d19a2a",
  Cansaço: "#8a8f99",
  Metamorfose: "#2a9d8f",
  Veneno: "#7fae2f",
};
const hue = (t?: string) => (t && TYPE_HUE[t]) || "rgb(var(--gilt-rgb))";

const RULES_TEXT =
  'Condições com os mesmos efeitos não se acumulam; aplique apenas os mais severos. Por exemplo, um personagem desprevenido e vulnerável sofre –5 na Defesa, não –7. A menos que especificado o contrário, condições terminam no fim da cena. Algumas condições possuem um tipo de efeito (veja em "Regras de Jogo").';

const CHAPTERS: RuleChapter[] = [
  {
    id: "regras",
    chip: "Condições",
    title: "Regras de condições",
    content: () => <p>{RULES_TEXT}</p>,
  },
  {
    id: "tipos-de-efeito",
    chip: "Tipos de efeito",
    title: "Tipos de Efeitos",
    content: () => (
      <>
        <p>
          Muitos efeitos são categorizados em um (ou mais de um) dos tipos a seguir. Por si só, a maioria dos tipos não possui efeito em regras. Contudo, indicam como o efeito interage com outros. Por exemplo, uma criatura com imunidade a medo não será afetada por efeitos do tipo medo.
        </p>
        <ul>
          {EFFECT_TYPES.map((e) => (
            <li key={e.name}>
              <strong>{e.name}.</strong> {e.text}
            </li>
          ))}
        </ul>
      </>
    ),
  },
];
const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

/* ---------- Dados derivados ---------- */

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const SORTED = [...conditions].sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
const BY_LOWER = new Map(SORTED.map((c) => [c.name.toLowerCase(), c]));
// Nomes que também são palavras comuns ficam sem link
const NO_LINK = new Set(["leve", "poderoso"]);
const LINKABLE = SORTED.map((c) => c.name.toLowerCase())
  .filter((n) => !NO_LINK.has(n))
  .sort((a, b) => b.length - a.length);
const NAME_RE = new RegExp(`(?<![\\p{L}])(${LINKABLE.map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})(?![\\p{L}])`, "giu");

/* "Se ficar X novamente, em vez disso fica Y": a condição piora */
const NEXT = new Map<string, Condition>();
const PREV = new Map<string, Condition>();
const PREV_COUNT = new Map<string, number>();
SORTED.forEach((c) => {
  const m = c.description.match(/novamente, em vez disso fica ([\p{L}]+)/iu);
  const next = m && BY_LOWER.get(m[1].toLowerCase());
  if (next && next.id !== c.id) {
    NEXT.set(c.id, next);
    PREV.set(next.id, c);
    PREV_COUNT.set(next.id, (PREV_COUNT.get(next.id) ?? 0) + 1);
  }
});

/* Escala completa: da mais leve à mais severa */
function chainOf(c: Condition): Condition[] {
  // Ponto de chegada de mais de uma escala (como Inconsciente): sem trilha
  if ((PREV_COUNT.get(c.id) ?? 0) > 1) return [c];
  let first = c;
  while (PREV.get(first.id) && PREV.get(first.id)!.id !== c.id) first = PREV.get(first.id)!;
  const out = [first];
  while (NEXT.get(out[out.length - 1].id) && out.length < 6) out.push(NEXT.get(out[out.length - 1].id)!);
  return out;
}

const ORIGINS = Array.from(new Set(conditions.map((c) => c.origin)));
const TYPES = Array.from(new Set(conditions.map((c) => c.efeito).filter(Boolean) as string[])).sort((a, b) => a.localeCompare(b, "pt-BR"));
const initial = (c: Condition) => norm(c.name).charAt(0).toUpperCase();
const LETTERS = Array.from(new Set(SORTED.map(initial)));

/* ---------- Peças ---------- */

function TypeTag({ type, small }: { type?: string; small?: boolean }) {
  if (!type) return null;
  return (
    <span
      title={typeText(type) ? `${type}: ${typeText(type)}` : type}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-inset-rgb))] font-display font-bold uppercase tracking-widest text-amber-950/75 ${
        small ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-1 text-[11px]"
      }`}
    >
      <span className="w-2 h-2 rotate-45 shrink-0" style={{ background: hue(type) }} aria-hidden="true" />
      {type}
    </span>
  );
}

/* Nome de outra condição dentro do texto: mostra o resumo ao passar o mouse e leva até ela */
function CondRef({ word, cond, onGo }: { word: string; cond: Condition; onGo: (c: Condition) => void }) {
  return (
    <span className="relative inline group/ref">
      <button
        type="button"
        onClick={() => onGo(cond)}
        className={`font-semibold text-amber-950 underline decoration-dotted decoration-[rgb(var(--gilt-rgb))] underline-offset-[3px] hover:text-heading ${FOCUS}`}
        aria-label={`${word}: ir para a condição ${cond.name}`}
      >
        {word}
      </button>
      <span
        role="tooltip"
        className="pointer-events-none invisible opacity-0 group-hover/ref:visible group-hover/ref:opacity-100 group-focus-within/ref:visible group-focus-within/ref:opacity-100 transition-opacity absolute left-1/2 -translate-x-1/2 bottom-[calc(100%+8px)] z-40 w-72 max-w-[80vw] rounded-sm border border-[rgb(var(--gilt-rgb))]/50 bg-[rgb(var(--bg-card-rgb))] px-3 py-2.5 text-left shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
      >
        <span className="flex items-center justify-between gap-2 mb-1">
          <span className="font-display text-sm font-bold text-heading">{cond.name}</span>
          <TypeTag type={cond.efeito} small />
        </span>
        <span className="block text-[0.92rem] leading-snug text-amber-950/85 font-normal">{cond.description}</span>
      </span>
    </span>
  );
}

function LinkedText({ text, self, onGo }: { text: string; self: string; onGo: (c: Condition) => void }) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(NAME_RE)) {
    const cond = BY_LOWER.get(m[0].toLowerCase());
    const at = m.index ?? 0;
    if (!cond || cond.id === self) continue;
    parts.push(text.slice(last, at));
    parts.push(<CondRef key={at} word={m[0]} cond={cond} onGo={onGo} />);
    last = at + m[0].length;
  }
  parts.push(text.slice(last));
  return <>{parts}</>;
}

function CopyLink({ slug, name }: { slug: string; name: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    const url = `${window.location.origin}${window.location.pathname}?condicao=${slug}`;
    try {
      await navigator.clipboard.writeText(url);
      setDone(true);
      window.setTimeout(() => setDone(false), 1800);
    } catch {
      window.history.replaceState(null, "", `?condicao=${slug}`);
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={done ? "Link copiado" : `Copiar link de ${name}`}
      title={done ? "Link copiado" : "Copiar link"}
      className={`inline-flex items-center gap-1 rounded-sm px-1.5 py-1 font-display text-[11px] font-bold uppercase tracking-widest transition-colors ${
        done ? "text-[rgb(var(--gilt-rgb))]" : "text-amber-950/45 hover:text-amber-950"
      } ${FOCUS}`}
    >
      {done ? (
        <span aria-hidden="true">✓</span>
      ) : (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1" />
          <path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1" />
        </svg>
      )}
      <span className="hidden sm:inline">{done ? "Copiado" : "Link"}</span>
    </button>
  );
}

function ConditionCard({ c, highlighted, onGo }: { c: Condition; highlighted: boolean; onGo: (c: Condition) => void }) {
  const chain = chainOf(c);
  return (
    <article
      id={`c-${slugify(c.name)}`}
      className={`group relative scroll-mt-24 rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/70 pl-5 pr-4 sm:pr-5 pt-4 pb-3 transition-[border-color,box-shadow] duration-300 hover:z-10 focus-within:z-10 hover:border-[rgb(var(--gilt-rgb))]/60 hover:shadow-[0_8px_28px_rgba(var(--accent-rgb),0.16)] ${
        highlighted ? "cond-alvo" : ""
      }`}
    >
      <span className="absolute left-0 top-3 bottom-3 w-[3px] rounded-full" style={{ background: hue(c.efeito) }} aria-hidden="true" />
      <Corners className="opacity-0 group-hover:opacity-80 transition-opacity" />
      <header className="flex items-start justify-between gap-3 mb-2">
        <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide leading-snug">{c.name}</h3>
        <TypeTag type={c.efeito} />
      </header>
      <p className="text-amber-950/85 text-[1.0625rem] leading-[1.65]">
        <LinkedText text={c.description} self={c.id} onGo={onGo} />
      </p>
      {chain.length > 1 && (
        <div className="mt-3 flex flex-wrap items-center gap-1.5 font-display text-xs font-bold tracking-wide text-amber-950/60" aria-label="Escala da condição">
          {chain.map((x, i) => (
            <span key={x.id} className="inline-flex items-center gap-1.5">
              {i > 0 && <span aria-hidden="true" className="text-[rgb(var(--gilt-rgb))]">›</span>}
              {x.id === c.id ? (
                <span className="rounded-sm border border-[rgb(var(--gilt-rgb))]/60 bg-[rgb(var(--gilt-rgb))]/15 px-2 py-1 text-amber-950" aria-current="true">
                  {x.name}
                </span>
              ) : (
                <button type="button" onClick={() => onGo(x)} className={`rounded-sm border border-[rgb(var(--gilt-rgb))]/30 px-2 py-1 hover:border-[rgb(var(--gilt-rgb))] hover:text-amber-950 ${FOCUS}`}>
                  {x.name}
                </button>
              )}
            </span>
          ))}
          <span className="ml-1 font-serif font-normal italic tracking-normal text-amber-950/50">se repetir</span>
        </div>
      )}
      <footer className="mt-3 pt-2 border-t border-[rgb(var(--gilt-rgb))]/15 flex items-center justify-between gap-2">
        <span className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/50">{c.origin}</span>
        <CopyLink slug={slugify(c.name)} name={c.name} />
      </footer>
    </article>
  );
}

/* Colunas que mantêm a ordem alfabética da esquerda para a direita */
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

/* ---------- Página ---------- */

export default function CondicoesPage() {
  const [search, setSearch] = useState("");
  const [originFilter, setOriginFilter] = useState("todos");
  const [typeFilter, setTypeFilter] = useState("todos");
  const [target, setTarget] = useState<string | null>(null);
  const rules = useRulesModal(CHAPTER_IDS);
  const [rulesStart, setRulesStart] = useState<string | null>(null);
  const columns = useColumnCount();

  const term = norm(search.trim());
  const filtered = useMemo(
    () =>
      SORTED.filter(
        (c) =>
          (originFilter === "todos" || c.origin === originFilter) &&
          (typeFilter === "todos" || (typeFilter === "sem" ? !c.efeito : c.efeito === typeFilter)) &&
          (!term || norm(c.name).includes(term) || norm(c.description).includes(term))
      ),
    [term, originFilter, typeFilter]
  );
  const typeCount = (t: string) =>
    SORTED.filter(
      (c) =>
        (originFilter === "todos" || c.origin === originFilter) &&
        (t === "todos" || (t === "sem" ? !c.efeito : c.efeito === t)) &&
        (!term || norm(c.name).includes(term) || norm(c.description).includes(term))
    ).length;
  const letters = new Set(filtered.map(initial));
  const filtering = !!term || originFilter !== "todos" || typeFilter !== "todos";

  const flash = (slug: string) => {
    setTarget(slug);
    window.setTimeout(() => {
      document.getElementById(`c-${slug}`)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
    }, 60);
    window.setTimeout(() => setTarget((t) => (t === slug ? null : t)), 3200);
  };

  /* Ir para outra condição; se o filtro a esconde, limpa o filtro antes */
  const goTo = (c: Condition) => {
    if (!filtered.some((x) => x.id === c.id)) {
      setSearch("");
      setOriginFilter("todos");
      setTypeFilter("todos");
    }
    flash(slugify(c.name));
  };

  /* Link direto: ?condicao=slug */
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("condicao");
    if (slug && SORTED.some((c) => slugify(c.name) === slug)) flash(slug);
  }, []);

  const goLetter = (l: string) => {
    const first = filtered.find((c) => initial(c) === l);
    if (first) document.getElementById(`c-${slugify(first.name)}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const cols: Condition[][] = Array.from({ length: columns }, () => []);
  filtered.forEach((c, i) => cols[i % columns].push(c));

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      <SiteHeader current="Condições" themeToggle={<ThemeToggle />} />

      <main className="relative z-10 w-full px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Condições</PageTitle>
        <p className="-mt-4 mb-8 text-amber-950/80 text-lg leading-relaxed max-w-[70ch]">
          Os estados que afligem ou fortalecem uma criatura durante a aventura. Passe o mouse sobre uma condição citada no texto para ver o que ela faz.
        </p>

        {/* A regra que vale para todas */}
        <section aria-label="Regra das condições" className="rpg-frame card-grain relative mb-8 rounded-sm bg-[rgb(var(--bg-card-rgb))] px-4 py-5 sm:px-8 sm:py-6">
          <Corners />
          <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
            <div className="flex-1 flex gap-4">
              <span className="rpg-seal shrink-0 !w-10 !h-10 text-lg" aria-hidden="true">◆</span>
              <p className="text-amber-950/90 text-[1.0625rem] leading-[1.65]">{RULES_TEXT}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setRulesStart("tipos-de-efeito");
                rules.onChapter("tipos-de-efeito");
                rules.openRules();
              }}
              className={`rpg-btn shrink-0 px-4 py-2.5 text-sm self-start md:self-center ${FOCUS}`}
            >
              <OpenBookGlyph className="text-[rgb(var(--gilt-rgb))]" />
              Tipos de efeito
            </button>
          </div>
        </section>

        <CatalogToolbar
          searchId="busca-condicoes"
          searchLabel="Buscar condição"
          placeholder="Buscar por nome ou efeito..."
          searchTerm={search}
          onSearch={setSearch}
          origins={ORIGINS}
          originFilter={originFilter}
          onOrigin={setOriginFilter}
          onOpenRules={rules.openRules}
        />

        {/* Tipo de efeito */}
        <div className="-mt-4 mb-4 -mx-4 px-4 sm:mx-0 sm:px-0 flex sm:flex-wrap items-center gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="group" aria-label="Filtrar por tipo de efeito">
          {[["todos", "Todos"], ...TYPES.map((t) => [t, t]), ["sem", "Sem tipo"]].map(([v, label]) => {
            const on = typeFilter === v;
            const n = typeCount(v);
            return (
              <button
                key={v}
                type="button"
                aria-pressed={on}
                disabled={!n && !on}
                onClick={() => setTypeFilter(on && v !== "todos" ? "todos" : v)}
                title={typeText(v)}
                className={`shrink-0 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-display text-sm font-semibold tracking-wide transition-colors disabled:opacity-35 ${FOCUS} ${
                  on ? "border-[rgb(var(--gilt-rgb))] bg-[rgb(var(--gilt-rgb))]/20 text-amber-950" : "border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-card-rgb))]/60 text-amber-950/75 hover:border-[rgb(var(--gilt-rgb))]/70"
                }`}
              >
                {v !== "todos" && v !== "sem" && <span className="w-2 h-2 rotate-45" style={{ background: hue(v) }} aria-hidden="true" />}
                {label}
                <span className="text-xs text-amber-950/45">{n}</span>
              </button>
            );
          })}
        </div>

        {/* Índice alfabético */}
        <nav aria-label="Índice alfabético" className="mb-8 flex flex-wrap items-center gap-1 border-y border-[rgb(var(--gilt-rgb))]/20 py-2">
          {LETTERS.map((l) => (
            <button
              key={l}
              type="button"
              disabled={!letters.has(l)}
              onClick={() => goLetter(l)}
              className={`w-8 h-8 rounded-sm font-display text-sm font-bold text-amber-950/75 hover:bg-[rgb(var(--gilt-rgb))]/15 hover:text-amber-950 disabled:opacity-25 disabled:hover:bg-transparent ${FOCUS}`}
            >
              {l}
            </button>
          ))}
          <span className="ml-auto pl-3 text-sm text-amber-950/55">
            {filtered.length} de {SORTED.length}
            {filtering && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setOriginFilter("todos");
                  setTypeFilter("todos");
                }}
                className={`ml-3 font-display text-xs font-bold uppercase tracking-widest text-amber-950/60 hover:text-amber-950 ${FOCUS}`}
              >
                Limpar
              </button>
            )}
          </span>
        </nav>

        {filtered.length === 0 ? (
          <EmptyResults>Nenhuma condição encontrada.</EmptyResults>
        ) : (
          <div className="flex items-start gap-4 sm:gap-5">
            {cols.map((col, i) => (
              <div key={i} className="flex-1 min-w-0 space-y-4 sm:space-y-5">
                {col.map((c) => (
                  <ConditionCard key={c.id} c={c} highlighted={target === slugify(c.name)} onGo={goTo} />
                ))}
              </div>
            ))}
          </div>
        )}
      </main>

      {rules.open && (
        <RulesModal title="Regras de Condições" chapters={CHAPTERS} initialChapter={rulesStart ?? rules.initialChapter}
          onChapter={rules.onChapter}
          onClose={() => {
            setRulesStart(null);
            rules.closeRules();
          }}
        />
      )}

      <style jsx global>{`
        .cond-alvo {
          border-color: rgb(var(--gilt-rgb)) !important;
          box-shadow: 0 0 0 2px rgba(var(--gilt-rgb), 0.55), 0 0 28px rgba(var(--accent-rgb), 0.35);
          animation: cond-pulso 1.4s ease-in-out 2;
        }
        @keyframes cond-pulso {
          50% { box-shadow: 0 0 0 4px rgba(var(--gilt-rgb), 0.35), 0 0 36px rgba(var(--accent-rgb), 0.45); }
        }
        @media (prefers-reduced-motion: reduce) {
          .cond-alvo { animation: none; }
        }
      `}</style>

      <SiteFooter />
    </div>
  );
}