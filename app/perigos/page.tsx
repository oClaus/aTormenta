"use client";

import { useState, useMemo, useEffect, type ReactNode } from "react";
import { dangers } from "@/data/dangers";
import { DangerItem } from "@/types/danger";
import { formatOrigin, getOriginGroup } from "@/types/power";
import ThemeToggle from "@/components/ThemeToggle";
import {
  FOCUS,
  Corners,
  PageTitle,
  ResultsHeading,
  EmptyResults,
  SearchGlyph,
  SiteHeader,
  SiteFooter,
  slugify,
} from "@/components/Grimorio";

/* ------------------------------------------------------------------ */
/* Dados derivados (o texto dos perigos não é alterado)               */
/* ------------------------------------------------------------------ */

/* Nos dados, "category" é o livro de origem; o tipo do perigo é deduzido do nome */
type Kind = "complexo" | "armadilha" | "doenca" | "tormenta" | "ambiente";

const KINDS: { id: Kind; label: string; hint: string }[] = [
  { id: "ambiente", label: "Ambiente e natureza", hint: "Clima, fogo, queda, sufocamento…" },
  { id: "armadilha", label: "Armadilhas", hint: "Mecânicas, mágicas e vivas" },
  { id: "doenca", label: "Doenças e maldições", hint: "Contágios, pragas e licantropia" },
  { id: "complexo", label: "Perigos complexos", hint: "Cenas de desafio com ND e ações" },
  { id: "tormenta", label: "Tormenta", hint: "A tempestade rubra e seus fenômenos" },
];

const kindOf = (d: DangerItem): Kind => {
  const n = d.name;
  if (/\(ND |perigos complexos/i.test(n)) return "complexo";
  if (/armadilha|vagalh[ãa]o/i.test(n)) return "armadilha";
  if (/doen[çc]a|maldi[çc]|licantropia|l[áa]grimas de hyninn/i.test(n)) return "doenca";
  if (/tormenta|fen[ôo]menos rubros/i.test(n)) return "tormenta";
  return "ambiente";
};

/* "Labirinto (ND 6)" → nome "Labirinto", ND "6" */
const splitND = (name: string) => {
  const m = name.trim().match(/^(.*?)\s*\(ND ([^)]+)\)\s*$/);
  return m ? { base: m[1], nd: m[2] } : { base: name.trim(), nd: null as string | null };
};

/* Âncora única (há nomes repetidos entre livros, como "Areia Movediça") */
const ANCHOR = new Map<DangerItem, string>();
dangers.forEach((d) => {
  const base = `perigo-${slugify(d.name)}`;
  const dup = dangers.filter((x) => slugify(x.name) === slugify(d.name)).length > 1;
  ANCHOR.set(d, dup ? `${base}-${slugify(getOriginGroup(d.category))}` : base);
});

const KIND_ORDER = KINDS.map((k) => k.id);
/* Dentro de cada tipo: as regras gerais ("Perigos Complexos (Regras)") primeiro, depois ordem alfabética */
const isRules = (d: DangerItem) => /^perigos complexos/i.test(d.name);
const SORTED = [...dangers].sort(
  (a, b) =>
    KIND_ORDER.indexOf(kindOf(a)) - KIND_ORDER.indexOf(kindOf(b)) ||
    Number(isRules(b)) - Number(isRules(a)) ||
    splitND(a.name).base.localeCompare(splitND(b.name).base, "pt-BR")
);
const KIND_COUNT = Object.fromEntries(KINDS.map((k) => [k.id, dangers.filter((d) => kindOf(d) === k.id).length]));
const SOURCES = Array.from(new Set(dangers.map((d) => getOriginGroup(d.category)))).sort((a, b) => a.localeCompare(b, "pt-BR"));

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/* Subtítulos "### " do verbete (para o atalho "Neste verbete") */
const headingsOf = (d: DangerItem) =>
  d.content
    .split(/\r\n|\n|\\n/)
    .filter((l) => l.startsWith("### "))
    .map((l) => l.slice(4).trim());

/* ------------------------------------------------------------------ */
/* Texto: markdown simples (### subtítulo, - lista, > citação, **, *)  */
/* ------------------------------------------------------------------ */

function Highlight({ text, term }: { text: string; term: string }) {
  if (!term) return <>{text}</>;
  /* normaliza letra a letra para manter as posições iguais às do texto original */
  const n = Array.from(text, (c) => norm(c).charAt(0) || c).join("");
  const out: ReactNode[] = [];
  let i = 0;
  let k = 0;
  for (let j = n.indexOf(term); j >= 0; j = n.indexOf(term, i)) {
    if (j > i) out.push(text.slice(i, j));
    out.push(
      <mark key={k++} className="rounded-sm bg-[rgb(var(--gilt-rgb))]/35 text-inherit px-0.5">
        {text.slice(j, j + term.length)}
      </mark>
    );
    i = j + term.length;
  }
  out.push(text.slice(i));
  return <>{out}</>;
}

/* Negrito (**), negrito-itálico (***) e itálico (*) dentro da linha */
function Inline({ text, term }: { text: string; term: string }) {
  const parts = text.split(/(\*\*\*.+?\*\*\*|\*\*.+?\*\*|\*[^*\s][^*]*?\*)/g);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("***") && p.endsWith("***") && p.length > 6)
          return (
            <strong key={i} className="font-semibold italic text-heading">
              <Highlight text={p.slice(3, -3)} term={term} />
            </strong>
          );
        if (p.startsWith("**") && p.endsWith("**") && p.length > 4)
          return (
            <strong key={i} className="font-semibold text-heading">
              <Highlight text={p.slice(2, -2)} term={term} />
            </strong>
          );
        if (p.startsWith("*") && p.endsWith("*") && p.length > 2)
          return (
            <em key={i}>
              <Highlight text={p.slice(1, -1)} term={term} />
            </em>
          );
        return <Highlight key={i} text={p} term={term} />;
      })}
    </>
  );
}

function DangerText({ text, term, anchor }: { text: string; term: string; anchor: string }) {
  const lines = text.split(/\r\n|\n|\\n/);
  const out: ReactNode[] = [];
  let list: string[] = [];
  let h = 0;
  const flush = () => {
    if (!list.length) return;
    out.push(
      <ul key={`l${out.length}`} className="my-3 space-y-2">
        {list.map((l, i) => (
          <li key={i} className="flex gap-2.5">
            <span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.7em] shrink-0" aria-hidden="true">◆</span>
            <span><Inline text={l} term={term} /></span>
          </li>
        ))}
      </ul>
    );
    list = [];
  };
  lines.forEach((raw, i) => {
    const l = raw.trim();
    if (l.startsWith("- ")) return list.push(l.slice(2));
    flush();
    if (!l) return;
    if (l.startsWith("### ")) {
      out.push(
        <h3 key={i} id={`${anchor}-sec-${h++}`} className="scroll-mt-24 mt-6 mb-2 flex items-baseline gap-2 font-display text-lg sm:text-xl font-bold text-heading tracking-wide">
          <span className="text-[rgb(var(--gilt-rgb))] text-xs" aria-hidden="true">◆</span>
          <Highlight text={l.slice(4)} term={term} />
        </h3>
      );
    } else if (l.startsWith("> ")) {
      out.push(
        <blockquote key={i} className="my-4 rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-inset-rgb))]/60 px-4 py-3 italic text-amber-950/85 shadow-[inset_3px_0_0_rgb(var(--blood-hi-rgb))]">
          <Inline text={l.slice(2)} term={term} />
        </blockquote>
      );
    } else {
      out.push(
        <p key={i} className="my-3">
          <Inline text={l} term={term} />
        </p>
      );
    }
  });
  flush();
  return <div className="text-amber-950/90 text-[1.0625rem] sm:text-lg leading-[1.7]">{out}</div>;
}

/* ------------------------------------------------------------------ */
/* Peças visuais                                                       */
/* ------------------------------------------------------------------ */

function KindGlyph({ kind, className = "" }: { kind: Kind; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {kind === "ambiente" && <path d="M3 19l6-10 4 6 2-3 6 7z M15 6a2 2 0 1 0 0-.01" />}
      {kind === "armadilha" && <path d="M4 18h16M6 18l2-6M18 18l-2-6M8 12l4-7 4 7M8 12h8M10 15l2 3 2-3" />}
      {kind === "doenca" && <path d="M12 4a3 3 0 0 1 3 3v1h2a3 3 0 1 1 0 6h-2v3a3 3 0 1 1-6 0v-3H7a3 3 0 1 1 0-6h2V7a3 3 0 0 1 3-3z" />}
      {kind === "complexo" && <path d="M4 4h7v7H4zM13 13h7v7h-7zM14 4l6 6M20 4l-6 6M4 14l6 6M10 14l-6 6" />}
      {kind === "tormenta" && <path d="M7 15a4 4 0 1 1 1.5-7.7A5 5 0 0 1 18 9a3 3 0 0 1 0 6M12 13l-2 4h3l-2 4" />}
    </svg>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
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

function DangerEntry({ danger, term }: { danger: DangerItem; term: string }) {
  const id = ANCHOR.get(danger)!;
  const { base, nd } = splitND(danger.name);
  const kind = kindOf(danger);
  const heads = headingsOf(danger);
  return (
    <article id={id} className="rpg-frame card-grain group relative rounded-sm bg-[rgb(var(--bg-card-rgb))] px-4 sm:px-6 pt-5 pb-4 scroll-mt-24">
      <Corners className="opacity-40 group-hover:opacity-90 transition-opacity" />
      <div className="relative z-[2]">
        <header className="flex items-start gap-3 sm:gap-4 mb-2">
          <span className="grid place-items-center shrink-0 w-11 h-11 rounded-full border border-[rgb(var(--gilt-rgb))]/60 bg-[rgb(var(--bg-inset-rgb))] text-[rgb(var(--gilt-rgb))]">
            <KindGlyph kind={kind} />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-heading tracking-wide leading-tight">
                <a href={`#${id}`} className={`hover:underline decoration-[rgb(var(--gilt-rgb))]/50 underline-offset-4 rounded-sm ${FOCUS}`}>
                  <Highlight text={base} term={term} />
                </a>
              </h2>
              {nd && (
                <span className="shrink-0 mt-1 rounded-sm border border-[rgb(var(--heading-rgb))]/50 bg-[rgb(var(--heading-rgb))]/10 px-2 py-0.5 font-display text-xs font-bold tracking-wide text-heading whitespace-nowrap">
                  ND {nd}
                </span>
              )}
            </div>
            <p className="mt-1 font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/55">
              {KINDS.find((k) => k.id === kind)!.label} · {formatOrigin(danger.category)}
            </p>
          </div>
        </header>

        {heads.length > 1 && (
          <nav aria-label={`Seções de ${base}`} className="mt-3 flex flex-wrap items-center gap-1.5">
            <span className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/50 mr-1">Neste verbete</span>
            {heads.map((t, i) => (
              <a
                key={i}
                href={`#${id}-sec-${i}`}
                className={`rounded-sm border border-[rgb(var(--gilt-rgb))]/25 px-2 py-0.5 text-[0.9rem] text-amber-950/80 hover:border-[rgb(var(--gilt-rgb))]/70 hover:text-amber-950 transition-colors ${FOCUS}`}
              >
                {t}
              </a>
            ))}
          </nav>
        )}

        <DangerText text={danger.content} term={term} anchor={id} />
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export default function PerigosPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [source, setSource] = useState("todos");
  const [kinds, setKinds] = useState<Kind[]>([]);
  const [active, setActive] = useState<string | null>(null);
  const [indexOpen, setIndexOpen] = useState(false);

  const term = norm(searchTerm.trim());

  const filtered = useMemo(
    () =>
      SORTED.filter(
        (d) =>
          (!term || norm(d.name).includes(term) || norm(d.content).includes(term)) &&
          (source === "todos" || getOriginGroup(d.category) === source) &&
          (kinds.length === 0 || kinds.includes(kindOf(d)))
      ),
    [term, source, kinds]
  );

  const groups = useMemo(
    () => KINDS.map((k) => ({ ...k, items: filtered.filter((d) => kindOf(d) === k.id) })).filter((g) => g.items.length > 0),
    [filtered]
  );

  /* Índice lateral: destaca o perigo que está na tela */
  useEffect(() => {
    const els = filtered.map((d) => document.getElementById(ANCHOR.get(d)!)).filter((e): e is HTMLElement => !!e);
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-15% 0px -70% 0px" }
    );
    els.forEach((e) => obs.observe(e));
    return () => obs.disconnect();
  }, [filtered]);

  /* Link com âncora (/perigos#perigo-lava) rola até o perigo ao abrir */
  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.replace("#", ""));
    if (!hash) return;
    const t = window.setTimeout(() => document.getElementById(hash)?.scrollIntoView({ block: "start" }), 300);
    return () => window.clearTimeout(t);
  }, []);

  const toggleKind = (k: Kind) => setKinds((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">

      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      <SiteHeader current="Perigos" themeToggle={<ThemeToggle />} />

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Perigos</PageTitle>

        {/* Busca e livro */}
        <div className="mb-4 flex flex-col md:flex-row gap-3 w-full">
          <div className="relative flex-1">
            <label htmlFor="busca-perigos" className="sr-only">Buscar perigo</label>
            <input
              id="busca-perigos"
              type="search"
              placeholder="Buscar por nome ou qualquer palavra (ex.: veneno, Fortitude, desarmar)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-5 pr-12 py-3 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/35 rounded text-base text-amber-950/90 placeholder-amber-900/45 focus:outline-none focus:border-[rgb(var(--gilt-rgb))] focus:ring-1 focus:ring-[rgb(var(--accent-rgb))]/50 transition-colors"
            />
            <SearchGlyph className="absolute right-4 top-1/2 -translate-y-1/2 text-[rgb(var(--gilt-rgb))]/70 pointer-events-none" />
          </div>
          <label htmlFor="perigos-origem" className="sr-only">Filtrar por origem</label>
          <select
            id="perigos-origem"
            value={source}
            onChange={(e) => setSource(e.target.value)}
            className="md:min-w-52 font-display text-sm font-semibold tracking-wide px-4 py-3 rounded border bg-[rgb(var(--bg-card-rgb))] border-[rgb(var(--gilt-rgb))]/35 text-amber-950/85 hover:border-[rgb(var(--gilt-rgb))]/70 focus:outline-none focus:border-[rgb(var(--gilt-rgb))] transition-colors cursor-pointer"
          >
            <option value="todos">Todas as origens</option>
            {SOURCES.map((s) => (
              <option key={s} value={s}>{formatOrigin(s)}</option>
            ))}
          </select>
        </div>

        {/* Tipo de perigo */}
        <div role="group" aria-label="Tipo de perigo" className="mb-8 rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/50 px-4 py-3.5 md:px-5 flex flex-wrap items-center gap-1.5">
          <span className="mr-1 font-display text-sm font-bold text-[rgb(var(--gilt-rgb))] tracking-wide">Tipo</span>
          {KINDS.map((k) => (
            <Chip key={k.id} active={kinds.includes(k.id)} onClick={() => toggleKind(k.id)}>
              <KindGlyph kind={k.id} className="w-4 h-4 text-[rgb(var(--gilt-rgb))]" />
              {k.label}
              <span className="text-xs text-amber-950/50">{KIND_COUNT[k.id]}</span>
            </Chip>
          ))}
          {kinds.length > 0 && (
            <button
              type="button"
              onClick={() => setKinds([])}
              className={`ml-1 font-display text-sm font-bold text-amber-950/70 hover:text-amber-950 underline decoration-dotted underline-offset-4 ${FOCUS}`}
            >
              Limpar
            </button>
          )}
        </div>

        <ResultsHeading>
          {filtered.length} {filtered.length === 1 ? "Perigo Encontrado" : "Perigos Encontrados"}
        </ResultsHeading>

        {filtered.length === 0 ? (
          <EmptyResults>Nenhum perigo encontrado com os filtros aplicados.</EmptyResults>
        ) : (
          <div className="lg:grid lg:grid-cols-[16rem_1fr] lg:gap-8 mb-16">
            {/* Índice por tipo: fixo no computador, recolhível no celular */}
            <aside className="mb-5 lg:mb-0">
              <div className="lg:sticky lg:top-6 rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/50">
                <button
                  type="button"
                  aria-expanded={indexOpen}
                  onClick={() => setIndexOpen((o) => !o)}
                  className={`lg:hidden w-full flex items-center justify-between gap-3 px-4 py-3 font-display text-sm font-bold tracking-wide ${FOCUS}`}
                >
                  <span>Índice de perigos</span>
                  <span className={`text-xs transition-transform ${indexOpen ? "rotate-180" : ""}`} aria-hidden="true">▼</span>
                </button>
                <div className={`${indexOpen ? "block" : "hidden"} lg:block px-2 pb-3 pt-2 lg:max-h-[calc(100vh-4rem)] lg:overflow-y-auto border-t lg:border-t-0 border-[rgb(var(--gilt-rgb))]/20`}>
                  {groups.map((g) => (
                    <div key={g.id} className="mb-2">
                      <p className="flex items-center gap-1.5 px-2.5 pt-2 pb-1 font-display text-[11px] font-bold uppercase tracking-widest text-[rgb(var(--gilt-rgb))]">
                        <KindGlyph kind={g.id} className="w-3.5 h-3.5" />
                        {g.label}
                      </p>
                      <ol className="space-y-0.5">
                        {g.items.map((d) => {
                          const id = ANCHOR.get(d)!;
                          const { base, nd } = splitND(d.name);
                          const dup = dangers.filter((x) => x.name === d.name).length > 1;
                          return (
                            <li key={id}>
                              <a
                                href={`#${id}`}
                                onClick={() => setIndexOpen(false)}
                                className={`flex items-baseline gap-2 border-l-2 pl-2.5 pr-1 py-1 text-[0.95rem] leading-snug transition-colors ${FOCUS} ${
                                  active === id ? "border-[rgb(var(--gilt-rgb))] text-heading font-semibold" : "border-transparent text-amber-950/75 hover:text-amber-950"
                                }`}
                              >
                                <span className="flex-1 min-w-0">
                                  {base}
                                  {dup && <span className="block text-[11px] text-amber-950/45">{d.category}</span>}
                                </span>
                                {nd && <span className="shrink-0 font-display text-[10px] font-bold text-heading/80">ND {nd}</span>}
                              </a>
                            </li>
                          );
                        })}
                      </ol>
                    </div>
                  ))}
                </div>
              </div>
            </aside>

            {/* Verbetes completos, agrupados por tipo */}
            <div className="min-w-0 space-y-10">
              {groups.map((g) => (
                <section key={g.id} aria-labelledby={`tipo-${g.id}`}>
                  <div className="flex items-center gap-3 mb-4">
                    <KindGlyph kind={g.id} className="w-5 h-5 text-[rgb(var(--gilt-rgb))]" />
                    <h2 id={`tipo-${g.id}`} className="font-display text-xl sm:text-2xl font-bold text-[rgb(var(--gilt-rgb))] tracking-wide whitespace-nowrap">
                      {g.label}
                    </h2>
                    <span className="text-sm text-amber-950/55 whitespace-nowrap">{g.items.length}</span>
                    <div className="h-px flex-1 bg-gradient-to-r from-[rgb(var(--gilt-rgb))]/45 to-transparent" />
                  </div>
                  <div className="space-y-6">
                    {g.items.map((d) => (
                      <DangerEntry key={ANCHOR.get(d)} danger={d} term={term} />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}