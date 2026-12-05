"use client";

/* Página de poderes de uma classe: estrutura comum + identidade própria de cada classe
   (cor, emblema, motivo de fundo e filtros de caminho definidos no "tema" de cada página). */

import Link from "next/link";
import { useState, useMemo, useEffect, useRef, type ReactNode, type CSSProperties } from "react";
import type { LucideIcon } from "lucide-react";
import { Power, formatOrigin, getOriginGroup } from "@/types/power";
import ThemeToggle from "@/components/ThemeToggle";
import {
  FOCUS,
  RichText,
  SearchGlyph,
  OpenBookGlyph,
  ResultsHeading,
  EmptyResults,
  ModalShell,
  ModalTitle,
  EndFlourish,
  RulesModal,
  useRulesModal,
  SiteFooter,
  type RuleChapter,
} from "@/components/Grimorio";

/* ------------------------------------------------------------------ */
/* Tema da classe                                                      */
/* ------------------------------------------------------------------ */

export type ClassTheme = {
  slug: string; // "arcanista"
  name: string; // "Arcanista"
  title: string; // "Poderes do Arcanista"
  icon: LucideIcon;
  /* cor da classe em "r,g,b" para o tema escuro e o claro */
  accent: { dark: string; light: string };
  /* desenho de fundo do cabeçalho (SVG em viewBox 0 0 200 200, traço em currentColor) */
  motif: ReactNode;
  /* fatos da classe vindos de data/classes (PV, PM…), exibidos no cabeçalho */
  facts?: { label: string; value: string }[];
  classLink?: string; // "/classes?classe=arcanista"
  /* textos do cabeçalho para páginas que não são de classe (ex.: a raça Vampiro) */
  kicker?: string; // padrão: "Poderes de classe"
  linkLabel?: string; // padrão: "Ver a classe <nome>"
  /* etiquetas automáticas nas cartas (ex.: "Brado" nos brados do bárbaro) */
  badges?: { label: string; test: (p: Power) => boolean }[];
};

/* Aba extra opcional, com conteúdo próprio da classe (ex.: familiares do arcanista) */
export type ClassExtraTab = {
  id: string;
  label: string;
  count?: number;
  render: (term: string) => ReactNode;
};

/* ------------------------------------------------------------------ */
/* Dados derivados do pré-requisito (o texto não é alterado)          */
/* ------------------------------------------------------------------ */

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const hasPre = (p: Power) => !!p.prerequisite && !!p.prerequisite.trim() && p.prerequisite.trim() !== "-";

/* "Herança Aprimorada, 11º nível de arcanista." → 11 */
const levelOf = (p: Power): number | null => {
  const m = (p.prerequisite ?? "").match(/(\d+)\s*[º°o]\s*n[íi]vel/i);
  return m ? Number(m[1]) : null;
};


const anchorOf = (p: Power) => String(p.id);

/* ------------------------------------------------------------------ */
/* Peças visuais                                                       */
/* ------------------------------------------------------------------ */


/* Selo do nível mínimo, no canto da carta */
function LevelSeal({ n }: { n: number }) {
  return (
    <span
      title={`Exige ${n}º nível`}
      className="grid place-items-center shrink-0 w-9 h-9 rounded-full border border-[rgb(var(--cls-rgb))]/60 bg-[rgb(var(--bg-inset-rgb))] font-display text-[11px] font-bold text-[rgb(var(--cls-rgb))] leading-none"
    >
      {n}º
    </span>
  );
}

function PowerCardThemed({ power, badges, onOpen }: { power: Power; badges: string[]; onOpen: () => void }) {
  const lvl = levelOf(power);
  return (
    <article
      role="button"
      tabIndex={0}
      aria-label={`Abrir poder ${power.name}`}
      onClick={() => {
        if (window.getSelection()?.toString()) return;
        onOpen();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      className={`card-grain group relative cursor-pointer rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-card-rgb))] px-4 sm:px-5 pt-4 pb-3 shadow-[inset_0_3px_0_rgb(var(--cls-rgb)),0_2px_10px_rgba(0,0,0,0.2)] transition-all hover:-translate-y-0.5 hover:border-[rgb(var(--cls-rgb))]/60 hover:shadow-[inset_0_3px_0_rgb(var(--cls-rgb)),0_10px_28px_rgba(var(--cls-rgb),0.22)] ${FOCUS}`}
    >
      <div className="relative z-[2]">
        <header className="flex items-start gap-3 mb-1.5">
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide leading-snug">{power.name}</h3>
            {badges.length > 0 && (
              <p className="mt-1 flex flex-wrap gap-1">
                {badges.map((b) => (
                  <span key={b} className="rounded-sm border border-[rgb(var(--cls-rgb))]/45 bg-[rgb(var(--cls-rgb))]/10 px-1.5 py-0.5 font-display text-[10px] font-bold uppercase tracking-widest text-[rgb(var(--cls-rgb))]">
                    {b}
                  </span>
                ))}
              </p>
            )}
          </div>
          {lvl !== null && <LevelSeal n={lvl} />}
        </header>
        {hasPre(power) && (
          <p className="mb-2 text-[0.95rem] text-amber-950/75 leading-snug">
            <strong className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/60">Pré-requisito:</strong> {power.prerequisite}
          </p>
        )}
        <RichText text={power.description} className="text-amber-950/90 text-[1.0625rem] leading-[1.6]" />
        <footer className="mt-3 pt-2 border-t border-[rgb(var(--gilt-rgb))]/15 flex items-center justify-between gap-2">
          <span className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/50">{formatOrigin(power.origin)}</span>
          <span className="font-display text-xs font-bold text-[rgb(var(--cls-rgb))] opacity-60 group-hover:opacity-100 transition-opacity">Expandir ›</span>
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

function Masonry<T>({ items, render }: { items: T[]; render: (item: T) => ReactNode }) {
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

export default function ClassPowersPage({
  theme,
  powers,
  rulesTitle,
  rulesIntro,
  chapters = [],
  extraTab,
  extraTabs: extraTabsProp,
  notice,
}: {
  theme: ClassTheme;
  powers: Power[];
  rulesTitle?: string;
  rulesIntro?: ReactNode;
  chapters?: RuleChapter[];
  extraTab?: ClassExtraTab;
  /* várias abas extras (ex.: druida: companheiro animal e forma selvagem) */
  extraTabs?: ClassExtraTab[];
  /* aviso de regra mostrado acima dos poderes (ex.: regras de brado) */
  notice?: ReactNode;
}) {
  const Icon = theme.icon;
  const [searchTerm, setSearchTerm] = useState("");
  const [originFilter, setOriginFilter] = useState("todos");
  const [tab, setTab] = useState<string>("poderes");
  const extras = useMemo(() => [...(extraTab ? [extraTab] : []), ...(extraTabsProp ?? [])], [extraTab, extraTabsProp]);
  const extraIds = extras.map((t) => t.id).join("|");
  const [selected, setSelected] = useState<Power | null>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const chapterIds = useMemo(() => chapters.map((c) => c.id), [chapters]);
  const rules = useRulesModal(chapterIds);

  const origins = useMemo(() => Array.from(new Set(powers.map((p) => getOriginGroup(p.origin)))).sort((a, b) => a.localeCompare(b, "pt-BR")), [powers]);
  const sorted = useMemo(() => [...powers].sort((a, b) => a.name.trim().localeCompare(b.name.trim(), "pt-BR")), [powers]);

  /* Ligações entre poderes: o que este exige (nomes citados no pré-requisito) e o que ele destrava */
  const links = useMemo(() => {
    const req = new Map<Power, Power[]>();
    const unlocks = new Map<Power, Power[]>();
    powers.forEach((p) => {
      const pre = norm(p.prerequisite ?? "");
      const found = powers.filter((q) => q !== p && q.name.trim().length > 3 && new RegExp(`(^|[^a-z])${norm(q.name.trim()).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^a-z]|$)`).test(pre));
      req.set(p, found);
      found.forEach((q) => unlocks.set(q, [...(unlocks.get(q) ?? []), p]));
    });
    return { req, unlocks };
  }, [powers]);

  const term = norm(searchTerm.trim());
  const filtered = useMemo(
    () =>
      sorted.filter(
        (p) =>
          (!term || norm(p.name).includes(term) || norm(p.description).includes(term) || norm(p.prerequisite ?? "").includes(term)) &&
          (originFilter === "todos" || getOriginGroup(p.origin) === originFilter)
      ),
    [sorted, term, originFilter]
  );

  /* Link direto: /poderes/arcanista#<id> abre o poder (os links do índice de poderes usam isso) */
  useEffect(() => {
    const sync = () => {
      const id = decodeURIComponent(window.location.hash.replace("#", ""));
      if (chapterIds.includes(id) || extraIds.split("|").includes(id)) return;
      setSelected(id ? powers.find((p) => anchorOf(p) === id) ?? null : null);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [powers, chapterIds, extraIds]);

  const open = (p: Power) => {
    setSelected(p);
    window.history.replaceState(null, "", `#${anchorOf(p)}`);
    bodyRef.current?.scrollTo({ top: 0 });
  };
  const close = () => {
    setSelected(null);
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
  };

  const idx = selected ? filtered.indexOf(selected) : -1;
  const prev = idx > 0 ? filtered[idx - 1] : null;
  const next = idx >= 0 && idx < filtered.length - 1 ? filtered[idx + 1] : null;

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" && prev) open(prev);
      if (e.key === "ArrowRight" && next) open(next);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  /* Aba pelo endereço: /poderes/arcanista#familiares */
  useEffect(() => {
    const syncTab = () => {
      const hit = extras.find((t) => window.location.hash === `#${t.id}`);
      if (hit) setTab(hit.id);
    };
    syncTab();
    window.addEventListener("hashchange", syncTab);
    return () => window.removeEventListener("hashchange", syncTab);
  }, [extras]);
  const changeTab = (t: string) => {
    setTab(t);
    window.history.replaceState(null, "", t === "poderes" ? window.location.pathname + window.location.search : `#${t}`);
  };
  const activeExtra = extras.find((t) => t.id === tab) ?? null;
  const onExtra = !!activeExtra;
  const badgesOf = (p: Power) => (theme.badges ?? []).filter((b) => b.test(p)).map((b) => b.label);

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">
      {/* Cor da classe disponível também nos modais (que ficam fora desta árvore) */}
      <style>{`:root{--cls-rgb:${theme.accent.dark}}[data-theme="light"]{--cls-rgb:${theme.accent.light}}
        @keyframes cls-turn{to{transform:rotate(360deg)}}
        .cls-turn{animation:cls-turn 90s linear infinite}
        @media (prefers-reduced-motion: reduce){.cls-turn{animation:none}}`}</style>

      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      {/* Cabeçalho: Início / Poderes / Classe */}
      <header className="relative z-10 w-full px-4 py-4 sm:p-6 border-b-4 border-double border-[rgb(var(--gilt-rgb))]/40 bg-[rgb(var(--bg-card-rgb))]/90 backdrop-blur-md shadow-sm font-serif">
        <div className="w-full sm:px-4 flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4">
          <Link href="/" className="inline-block group">
            <span className="block font-display text-3xl sm:text-4xl font-bold tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-b from-red-700 via-red-800 to-red-950 drop-shadow-sm transition-all group-hover:brightness-125">
              a-Tormenta
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <nav aria-label="Navegação" className="font-display flex items-center flex-wrap justify-center gap-x-3 gap-y-1 text-sm font-bold tracking-widest uppercase">
              <Link href="/" className="text-amber-950/70 hover:text-amber-950 transition-colors">Início</Link>
              <span className="text-[rgb(var(--gilt-rgb))]/60" aria-hidden="true">/</span>
              <Link href="/poderes" className="text-amber-950/70 hover:text-amber-950 transition-colors">Poderes</Link>
              <span className="text-[rgb(var(--gilt-rgb))]/60" aria-hidden="true">/</span>
              <span className="text-heading" aria-current="page">{theme.name}</span>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Estandarte da classe */}
        <section
          className="relative mb-8 overflow-hidden rounded-sm border border-[rgb(var(--cls-rgb))]/40 px-5 sm:px-8 py-6 sm:py-8"
          style={{
            background:
              "radial-gradient(ellipse at 15% 50%, rgba(var(--cls-rgb),0.22), transparent 55%), linear-gradient(90deg, rgba(var(--cls-rgb),0.08), transparent 60%), rgb(var(--bg-card-rgb))",
            boxShadow: "inset 0 0 0 3px rgb(var(--bg-card-rgb)), inset 0 0 0 4px rgba(var(--cls-rgb),0.25)",
          }}
        >
          {/* motivo da classe ao fundo, girando bem devagar */}
          <div className="pointer-events-none absolute -right-16 -top-16 w-[22rem] h-[22rem] sm:w-[28rem] sm:h-[28rem] text-[rgb(var(--cls-rgb))] opacity-[0.16]" aria-hidden="true">
            <svg viewBox="0 0 200 200" className="cls-turn w-full h-full" fill="none" stroke="currentColor">
              {theme.motif}
            </svg>
          </div>

          <div className="relative flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-7">
            <span className="relative grid place-items-center shrink-0 w-24 h-24 sm:w-28 sm:h-28 rounded-full self-start sm:self-auto">
              <span className="absolute inset-0 rounded-full border-2 border-dashed border-[rgb(var(--cls-rgb))]/50 cls-turn" aria-hidden="true" />
              <span
                className="absolute inset-2 rounded-full border border-[rgb(var(--cls-rgb))]/70"
                style={{ background: "radial-gradient(circle at 35% 30%, rgba(var(--cls-rgb),0.35), rgb(var(--bg-inset-rgb)) 70%)", boxShadow: "0 0 30px rgba(var(--cls-rgb),0.35)" }}
                aria-hidden="true"
              />
              <Icon size={46} strokeWidth={1.4} className="relative text-[rgb(var(--cls-rgb))] drop-shadow-[0_0_8px_rgba(var(--cls-rgb),0.6)]" aria-hidden="true" />
            </span>

            <div className="min-w-0 flex-1">
              <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-[rgb(var(--cls-rgb))]">{theme.kicker ?? "Poderes de classe"}</p>
              <h1 className="mt-1 font-display text-4xl sm:text-5xl font-bold text-heading tracking-wide leading-tight">{theme.title}</h1>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="rounded-sm border border-[rgb(var(--cls-rgb))]/50 bg-[rgb(var(--cls-rgb))]/10 px-2.5 py-1 font-display text-xs font-bold text-amber-950/90">{powers.length} poderes</span>
                {(theme.facts ?? []).map((f) => (
                  <span key={f.label} className="rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-inset-rgb))]/70 px-2.5 py-1 text-[0.9rem] text-amber-950/80">
                    <b className="font-display text-[11px] uppercase tracking-widest text-amber-950/60 mr-1">{f.label}</b>
                    {f.value}
                  </span>
                ))}
                {theme.classLink && (
                  <Link href={theme.classLink} className={`font-display text-sm font-bold text-[rgb(var(--cls-rgb))] hover:underline underline-offset-4 rounded-sm ${FOCUS}`}>
                    {theme.linkLabel ?? `Ver a classe ${theme.name}`} ›
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Abas: poderes e o conteúdo próprio da classe */}
        {extras.length > 0 && (
          <div role="tablist" aria-label="Seções" className="mb-6 flex gap-1 overflow-x-auto border-b border-[rgb(var(--gilt-rgb))]/30">
            {[
              { id: "poderes", label: "Poderes", count: powers.length },
              ...extras.map((t) => ({ id: t.id, label: t.label, count: t.count })),
            ].map((t) => {
              const on = tab === t.id;
              return (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={on}
                  onClick={() => changeTab(t.id)}
                  className={`-mb-px flex shrink-0 items-center gap-2 whitespace-nowrap border-b-2 px-4 py-2.5 font-display text-base font-bold tracking-wide transition-colors ${FOCUS} ${
                    on ? "border-[rgb(var(--cls-rgb))] text-heading bg-gradient-to-t from-[rgb(var(--cls-rgb))]/12 to-transparent" : "border-transparent text-amber-950/60 hover:text-amber-950"
                  }`}
                >
                  {t.label}
                  {t.count !== undefined && <span className="text-xs font-normal text-amber-950/50">{t.count}</span>}
                </button>
              );
            })}
          </div>
        )}

        {/* Busca + origem (+ regras, se a classe tiver) */}
        <div className="mb-8 flex flex-col md:flex-row gap-3 w-full">
          <div className="relative flex-1">
            <label htmlFor={`busca-${theme.slug}`} className="sr-only">{onExtra ? `Buscar em ${activeExtra!.label}` : `Buscar poder de ${theme.name}`}</label>
            <input
              id={`busca-${theme.slug}`}
              type="search"
              placeholder={onExtra ? `Buscar em ${activeExtra!.label.toLowerCase()}...` : "Buscar por nome, pré-requisito ou texto..."}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-5 pr-12 py-3 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/35 rounded text-base text-amber-950/90 placeholder-amber-900/45 focus:outline-none focus:border-[rgb(var(--cls-rgb))] focus:ring-1 focus:ring-[rgb(var(--cls-rgb))]/40 transition-colors"
            />
            <SearchGlyph className="absolute right-4 top-1/2 -translate-y-1/2 text-[rgb(var(--cls-rgb))]/70 pointer-events-none" />
          </div>
          {!onExtra && (
            <div className="flex gap-3">
              <label htmlFor={`origem-${theme.slug}`} className="sr-only">Filtrar por origem</label>
              <select
                id={`origem-${theme.slug}`}
                value={originFilter}
                onChange={(e) => setOriginFilter(e.target.value)}
                className="flex-1 md:flex-none md:min-w-52 font-display text-sm font-semibold tracking-wide px-4 py-3 rounded border bg-[rgb(var(--bg-card-rgb))] border-[rgb(var(--gilt-rgb))]/35 text-amber-950/85 hover:border-[rgb(var(--gilt-rgb))]/70 focus:outline-none focus:border-[rgb(var(--gilt-rgb))] transition-colors cursor-pointer"
              >
                <option value="todos">Todas as origens</option>
                {origins.map((o) => (
                  <option key={o} value={o}>{formatOrigin(o)}</option>
                ))}
              </select>
              {chapters.length > 0 && (
                <button type="button" onClick={rules.openRules} className={`rpg-btn shrink-0 px-4 py-3 text-sm ${FOCUS}`}>
                  <OpenBookGlyph className="text-[rgb(var(--gilt-rgb))]" />
                  Ler regras
                </button>
              )}
            </div>
          )}
        </div>

        {onExtra ? (
          activeExtra!.render(term)
        ) : (
          <>
            {notice && !term && <div className="mb-8">{notice}</div>}
            <ResultsHeading>
              {filtered.length} {filtered.length === 1 ? "Poder Encontrado" : "Poderes Encontrados"}
            </ResultsHeading>
            {filtered.length === 0 ? (
              <EmptyResults>Nenhum poder encontrado.</EmptyResults>
            ) : (
              <Masonry items={filtered} render={(p: Power) => <PowerCardThemed key={p.id} power={p} badges={badgesOf(p)} onOpen={() => open(p)} />} />
            )}
          </>
        )}
      </main>

      {/* ================= Poder expandido (link #id) ================= */}
      {selected && (
        <ModalShell labelledBy="poder-titulo" onClose={close} bodyRef={bodyRef} header={<ModalTitle id="poder-titulo" name={selected.name} origin={formatOrigin(selected.origin)} onClose={close} />}>
          <div className="px-4 py-5 md:px-8 md:py-6 space-y-5">
            {(levelOf(selected) !== null || badgesOf(selected).length > 0) && (
              <p className="flex flex-wrap items-center gap-1.5">
                {badgesOf(selected).map((b) => (
                  <span key={b} className="rounded-sm border border-[rgb(var(--cls-rgb))]/45 bg-[rgb(var(--cls-rgb))]/10 px-2 py-0.5 font-display text-[11px] font-bold uppercase tracking-widest text-[rgb(var(--cls-rgb))]">
                    {b}
                  </span>
                ))}
                {levelOf(selected) !== null && (
                  <span className="rounded-sm border border-[rgb(var(--gilt-rgb))]/40 px-2 py-0.5 font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/75">
                    A partir do {levelOf(selected)}º nível
                  </span>
                )}
              </p>
            )}
            {hasPre(selected) && (
              <p className="rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-inset-rgb))]/60 px-4 py-2.5 text-[1.0625rem] text-amber-950/85 shadow-[inset_3px_0_0_rgb(var(--cls-rgb))]">
                <strong className="font-display text-xs font-bold uppercase tracking-widest text-amber-950/60">Pré-requisito:</strong> {selected.prerequisite}
              </p>
            )}
            <RichText text={selected.description} className="text-amber-950/90 text-[1.0625rem] sm:text-lg leading-[1.7]" />

            {/* Árvore: o que ele exige e o que ele destrava */}
            {((links.req.get(selected) ?? []).length > 0 || (links.unlocks.get(selected) ?? []).length > 0) && (
              <div className="grid sm:grid-cols-2 gap-3">
                {(links.req.get(selected) ?? []).length > 0 && (
                  <div className="rounded-sm border border-[rgb(var(--gilt-rgb))]/25 px-3 py-2.5">
                    <p className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/55 mb-1.5">Exige</p>
                    <div className="flex flex-wrap gap-1.5">
                      {links.req.get(selected)!.map((q) => (
                        <button key={q.id} type="button" onClick={() => open(q)} className={`rounded-sm border border-[rgb(var(--cls-rgb))]/40 px-2 py-0.5 text-[0.95rem] text-amber-950/85 hover:bg-[rgb(var(--cls-rgb))]/15 transition-colors ${FOCUS}`}>
                          ‹ {q.name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {(links.unlocks.get(selected) ?? []).length > 0 && (
                  <div className="rounded-sm border border-[rgb(var(--gilt-rgb))]/25 px-3 py-2.5">
                    <p className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/55 mb-1.5">Destrava</p>
                    <div className="flex flex-wrap gap-1.5">
                      {links.unlocks.get(selected)!.map((q) => (
                        <button key={q.id} type="button" onClick={() => open(q)} className={`rounded-sm border border-[rgb(var(--cls-rgb))]/40 px-2 py-0.5 text-[0.95rem] text-amber-950/85 hover:bg-[rgb(var(--cls-rgb))]/15 transition-colors ${FOCUS}`}>
                          {q.name} ›
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {(prev || next) && (
              <div className="grid grid-cols-2 gap-3 pt-5 border-t border-[rgb(var(--gilt-rgb))]/25 font-display">
                <div>
                  {prev && (
                    <button type="button" onClick={() => open(prev)} className={`group text-left rounded-sm p-2 -m-2 ${FOCUS}`}>
                      <span className="block text-xs text-amber-950/55 tracking-wide">‹ Anterior</span>
                      <span className="block text-sm sm:text-base font-bold text-amber-950/85 group-hover:text-heading transition-colors">{prev.name}</span>
                    </button>
                  )}
                </div>
                <div className="text-right">
                  {next && (
                    <button type="button" onClick={() => open(next)} className={`group text-right rounded-sm p-2 -m-2 ${FOCUS}`}>
                      <span className="block text-xs text-amber-950/55 tracking-wide">Próximo ›</span>
                      <span className="block text-sm sm:text-base font-bold text-amber-950/85 group-hover:text-heading transition-colors">{next.name}</span>
                    </button>
                  )}
                </div>
              </div>
            )}
            <EndFlourish />
          </div>
        </ModalShell>
      )}

      {/* ================= Regras da classe ================= */}
      {rules.open && chapters.length > 0 && (
        <RulesModal
          title={rulesTitle ?? `Regras de ${theme.name}`}
          intro={rulesIntro}
          chapters={chapters}
          initialChapter={rules.initialChapter}
          onChapter={rules.onChapter}
          onClose={rules.closeRules}
        />
      )}

      <SiteFooter />
    </div>
  );
}

/* Ajuda para montar as listas das regras (rótulo em destaque + texto) */
export function RuleList({ items, style }: { items: [string, string][]; style?: CSSProperties }) {
  return (
    <dl className="grid gap-2 sm:grid-cols-2" style={style}>
      {items.map(([label, text]) => (
        <div key={label} className="rounded-sm border border-[rgb(var(--gilt-rgb))]/20 bg-[rgb(var(--bg-card-rgb))]/50 px-3 py-2 shadow-[inset_3px_0_0_rgb(var(--cls-rgb))]">
          <dt className="font-display text-sm font-bold text-heading">{label}</dt>
          <dd className="text-[0.98rem] leading-snug">{text}</dd>
        </div>
      ))}
    </dl>
  );
}