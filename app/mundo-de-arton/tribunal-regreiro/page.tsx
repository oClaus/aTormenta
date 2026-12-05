"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown, Feather, Gavel, Link2, Check, Scale, X } from "lucide-react";
import { regreiroQAs } from "@/data/regreiro";
import { RegreiroQA, formatMagazine } from "@/types/regreiro";
import ThemeToggle from "@/components/ThemeToggle";
import { FOCUS, RichText, SiteFooter, EmptyResults, SearchGlyph } from "@/components/Grimorio";

/* ------------------------------------------------------------------ */
/* Utilidades                                                          */
/* ------------------------------------------------------------------ */

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
/* tira a marcação (**, *, >) para busca e resumos */
const plain = (s: string) => s.replace(/\\n|\n/g, " ").replace(/\*+/g, "").replace(/(^|\s)>\s/g, "$1").replace(/\s+/g, " ").trim();

/* livros e edições citados em itálico não viram "termos" */
const BOOKS = new Set(
  [
    "Heróis de Arton",
    "Tormenta20",
    "Tormenta20 Jogo do Ano",
    "Jogo do Ano",
    "Ameaças de Arton",
    "Deuses de Arton",
    "A Lenda de Ghanor RPG",
    "A Lenda de Ghanor",
    "3DeT Victory",
    "Guia de Deuses Menores",
    "Dragão Brasil",
    "Magias",
    "Atlas de Arton",
    "Tormenta RPG",
    "Heróis",
    "Ameaças",
    "Deuses",
    "Ghanor",
  ].map(norm)
);

/* saudações e frases de cortesia não servem de resumo */
const GREETING =
  /^(ol[áa]|saudaç|prezad|car[oa]s?\b|excel|merit|bo[am] (dia|tarde|noite)|dign|ilustr|salve|opa\b|oi\b|nobres?\b|honrad|senhor|grandi|venho|trago|primeiramente|segundamente|obrigad|agrade|desde j[áa]|tenho (duas|tr[êe]s|uma|algumas|v[áa]rias)|gostaria|espero|sauda|eis|ave\b|salve|bom dia|boa noite|boa tarde|ol[áa]|com respeito|com todo|meus caros|venerand|august|sapient)/i;

type Case = {
  id: string; // id da primeira pergunta (âncora)
  magazine: number;
  parts: RegreiroQA[];
  title?: string;
  summary: string;
  tags: string[];
  questionText: string;
  answerText: string;
  haystack: string;
};

/* cartas divididas em várias entradas ("2) …", "3) …") viram um caso só */
function buildCases(list: RegreiroQA[]): Case[] {
  const groups: RegreiroQA[][] = [];
  list.forEach((qa) => {
    const last = groups[groups.length - 1];
    const continues = last && last[0].magazineNumber === qa.magazineNumber && /^\s*([2-9]|\d{2})\)/.test(qa.question);
    if (continues) last.push(qa);
    else groups.push([qa]);
  });

  return groups.map((parts) => {
    const first = parts[0].question.split(/\\n|\n/)[0].trim();
    const titleCandidate = first.startsWith(">") ? plain(first.slice(1)) : "";
    const title = titleCandidate && titleCandidate.length <= 48 && !GREETING.test(titleCandidate) ? titleCandidate : undefined;

    /* resumo: a primeira frase que pergunta algo, sem saudações */
    const sentences = parts
      .flatMap((p) => p.question.split(/\\n|\n/))
      .map((l) => l.trim())
      .filter((l) => l && !(title && plain(l.replace(/^>\s*/, "")) === title))
      .map((l) => plain(l.replace(/^>\s*/, "")).replace(/^\d+\)\s*/, ""))
      .flatMap((l) => l.match(/[^.!?]+[.!?]*/g) ?? [])
      .map((s) => s.trim())
      .filter((s) => s.length > 12 && !GREETING.test(s));
    const qi = sentences.findIndex((s) => s.includes("?"));
    let pick = qi >= 0 ? sentences[qi] : sentences[0] ?? plain(parts[0].question);
    /* pergunta curta demais ("Qual seria o resultado final?") ganha a frase anterior como contexto */
    if (qi > 0 && pick.length < 70) pick = `${sentences[qi - 1]} ${pick}`;
    const summary = pick.length > 190 ? `${pick.slice(0, 187).trimEnd()}…` : pick;

    const raw = parts.map((p) => `${p.question} ${p.answer}`).join(" ");
    const tags = [
      ...new Set(
        [...raw.matchAll(/(?<!\*)\*([^*\n\\]{2,40})\*(?!\*)/g)].map((m) => m[1].trim()).filter((t) => !BOOKS.has(norm(t)))
      ),
    ];

    const questionText = plain(parts.map((p) => p.question).join(" "));
    const answerText = plain(parts.map((p) => p.answer).join(" "));
    return {
      id: parts[0].id,
      magazine: parts[0].magazineNumber,
      parts,
      title,
      summary,
      tags,
      questionText,
      answerText,
      haystack: norm(`${title ?? ""} ${questionText} ${answerText} ${formatMagazine(parts[0].magazineNumber)}`),
    };
  });
}

const CASES = buildCases(regreiroQAs);
const EDITIONS = [...new Set(CASES.map((c) => c.magazine))].sort((a, b) => b - a);
const QUESTIONS_BY_EDITION = regreiroQAs.reduce<Record<number, number>>((acc, q) => {
  acc[q.magazineNumber] = (acc[q.magazineNumber] ?? 0) + 1;
  return acc;
}, {});

/* termos mais citados (em itálico nas perguntas e respostas) */
const TOP_TAGS = (() => {
  const count = new Map<string, number>();
  CASES.forEach((c) => c.tags.forEach((t) => count.set(t, (count.get(t) ?? 0) + 1)));
  return [...count.entries()].filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "pt-BR"));
})();

/* trecho em volta do termo buscado, quando ele não aparece no resumo */
function snippet(text: string, term: string) {
  const i = norm(text).indexOf(term);
  if (i < 0) return null;
  const start = Math.max(0, i - 70);
  const end = Math.min(text.length, i + term.length + 90);
  return { before: (start > 0 ? "…" : "") + text.slice(start, i), match: text.slice(i, i + term.length), after: text.slice(i + term.length, end) + (end < text.length ? "…" : "") };
}

function Highlight({ text, term }: { text: string; term: string }) {
  if (!term) return <>{text}</>;
  const i = norm(text).indexOf(term);
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <mark className="rounded-sm bg-[rgb(var(--accent-rgb))]/25 px-0.5 text-inherit">{text.slice(i, i + term.length)}</mark>
      {text.slice(i + term.length)}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Caso: linha compacta que abre a pergunta e o veredito               */
/* ------------------------------------------------------------------ */

function CaseRow({
  c,
  open,
  onToggle,
  term,
  onTag,
  activeTag,
}: {
  c: Case;
  open: boolean;
  onToggle: () => void;
  term: string;
  onTag: (t: string) => void;
  activeTag: string;
}) {
  const [copied, setCopied] = useState(false);
  const inSummary = !term || norm(`${c.title ?? ""} ${c.summary}`).includes(term);
  const found = !inSummary ? snippet(c.questionText, term) ?? snippet(c.answerText, term) : null;
  const foundInAnswer = !inSummary && !snippet(c.questionText, term);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}${window.location.pathname}#${c.id}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* sem acesso à área de transferência */
    }
  };

  return (
    <article
      id={c.id}
      className={`scroll-mt-6 rounded-sm border bg-[rgb(var(--bg-card-rgb))] transition-colors ${
        open ? "border-[rgb(var(--accent-rgb))]/45 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.6)]" : "border-[rgb(var(--gilt-rgb))]/25 hover:border-[rgb(var(--gilt-rgb))]/55"
      }`}
    >
      <button type="button" onClick={onToggle} aria-expanded={open} className={`flex w-full items-start gap-3 px-4 py-3.5 text-left rounded-sm ${FOCUS}`}>
        <span
          className={`mt-0.5 grid place-items-center shrink-0 w-9 h-9 rounded-full border transition-colors ${
            open ? "border-[rgb(var(--accent-rgb))] bg-[rgb(var(--accent-rgb))]/15 text-[rgb(var(--accent-rgb))]" : "border-[rgb(var(--gilt-rgb))]/45 text-[rgb(var(--gilt-rgb))]"
          }`}
          aria-hidden="true"
        >
          <Scale size={16} strokeWidth={1.6} />
        </span>
        <span className="min-w-0 flex-1">
          {c.title && (
            <span className="block font-display text-[11px] font-bold uppercase tracking-[0.2em] text-[rgb(var(--accent-rgb))]">
              <Highlight text={c.title} term={term} />
            </span>
          )}
          <span className="block font-display text-[1.02rem] sm:text-[1.08rem] font-semibold leading-snug text-amber-950/95">
            <Highlight text={c.summary} term={inSummary ? term : ""} />
          </span>
          {found && (
            <span className="mt-1 block text-sm italic text-amber-950/65">
              <span className="not-italic font-display text-[10px] font-bold uppercase tracking-widest text-amber-950/50 mr-1.5">
                {foundInAnswer ? "No veredito" : "Na pergunta"}
              </span>
              {found.before}
              <mark className="rounded-sm bg-[rgb(var(--accent-rgb))]/25 px-0.5 not-italic text-inherit">{found.match}</mark>
              {found.after}
            </span>
          )}
          <span className="mt-2 flex flex-wrap items-center gap-1.5">
            <span className="rounded-sm border border-[rgb(var(--gilt-rgb))]/35 px-1.5 py-px font-display text-[10px] font-bold uppercase tracking-widest text-amber-950/60">
              DB {c.magazine}
            </span>
            {c.parts.length > 1 && (
              <span className="rounded-sm bg-[rgb(var(--gilt-rgb))]/15 px-1.5 py-px font-display text-[10px] font-bold uppercase tracking-widest text-amber-950/70">
                {c.parts.length} dúvidas
              </span>
            )}
            {c.tags.slice(0, 5).map((t) => (
              <span
                key={t}
                role="link"
                tabIndex={0}
                onClick={(e) => {
                  e.stopPropagation();
                  onTag(t);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    e.stopPropagation();
                    onTag(t);
                  }
                }}
                className={`cursor-pointer rounded-full border px-2 py-px text-xs italic transition-colors ${FOCUS} ${
                  activeTag === t
                    ? "border-[rgb(var(--accent-rgb))] bg-[rgb(var(--accent-rgb))]/20 text-amber-950"
                    : "border-[rgb(var(--gilt-rgb))]/35 text-amber-950/70 hover:border-[rgb(var(--accent-rgb))]/60"
                }`}
              >
                {t}
              </span>
            ))}
            {c.tags.length > 5 && <span className="text-xs text-amber-950/45">+{c.tags.length - 5}</span>}
          </span>
        </span>
        <ChevronDown size={20} className={`mt-2 shrink-0 text-amber-950/50 transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>

      {open && (
        <div className="border-t border-[rgb(var(--gilt-rgb))]/20 px-4 sm:px-6 pb-5 pt-4">
          <div className="space-y-6">
            {c.parts.map((p, i) => (
              <div key={p.id} className="grid gap-3 lg:grid-cols-2">
                {/* pergunta do leitor */}
                <section className="relative rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-inset-rgb))]/70 p-4">
                  <h3 className="mb-2 flex items-center gap-2 font-display text-[11px] font-bold uppercase tracking-[0.25em] text-amber-950/60">
                    <Feather size={14} className="text-[rgb(var(--gilt-rgb))]" aria-hidden="true" />
                    {c.parts.length > 1 ? `Pergunta ${i + 1}` : "Pergunta"}
                  </h3>
                  <RichText text={p.question} className="text-amber-950/85 text-[1.02rem] leading-[1.65]" />
                </section>
                {/* resposta do Tribunal */}
                <section className="relative rounded-sm border border-[rgb(var(--accent-rgb))]/35 bg-[rgb(var(--accent-rgb))]/[0.05] p-4 shadow-[inset_3px_0_0_rgb(var(--accent-rgb))]">
                  <h3 className="mb-2 flex items-center gap-2 font-display text-[11px] font-bold uppercase tracking-[0.25em] text-[rgb(var(--accent-rgb))]">
                    <Gavel size={14} aria-hidden="true" />
                    Veredito
                  </h3>
                  <RichText text={p.answer} className="text-amber-950/90 text-[1.02rem] leading-[1.65]" />
                </section>
              </div>
            ))}
          </div>
          <footer className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[rgb(var(--gilt-rgb))]/15 pt-3">
            <span className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/50">{formatMagazine(c.magazine)}</span>
            <span className="flex gap-2">
              <button
                type="button"
                onClick={copy}
                className={`inline-flex items-center gap-1.5 rounded-sm border border-[rgb(var(--gilt-rgb))]/35 px-2.5 py-1 font-display text-xs font-bold text-amber-950/80 hover:border-[rgb(var(--gilt-rgb))] transition-colors ${FOCUS}`}
              >
                {copied ? <Check size={13} /> : <Link2 size={13} />}
                {copied ? "Link copiado" : "Copiar link"}
              </button>
              <button
                type="button"
                onClick={onToggle}
                className={`inline-flex items-center gap-1.5 rounded-sm border border-[rgb(var(--gilt-rgb))]/35 px-2.5 py-1 font-display text-xs font-bold text-amber-950/80 hover:border-[rgb(var(--gilt-rgb))] transition-colors ${FOCUS}`}
              >
                Fechar
              </button>
            </span>
          </footer>
        </div>
      )}
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export default function TribunalRegreiroPage() {
  const [search, setSearch] = useState("");
  const [edition, setEdition] = useState<"all" | number>("all");
  const [tag, setTag] = useState("");
  const [order, setOrder] = useState<"recentes" | "antigas">("recentes");
  const [openIds, setOpenIds] = useState<Set<string>>(new Set());
  const [allTags, setAllTags] = useState(false);
  const term = norm(search.trim());

  /* link direto: /tribunal-regreiro#DB233-04 abre o caso certo */
  useEffect(() => {
    const go = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      const c = CASES.find((x) => x.id === id || x.parts.some((p) => p.id === id));
      if (!c) return;
      setEdition("all");
      setTag("");
      setSearch("");
      setOpenIds((s) => new Set(s).add(c.id));
      setTimeout(() => document.getElementById(c.id)?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
    };
    go();
    window.addEventListener("hashchange", go);
    return () => window.removeEventListener("hashchange", go);
  }, []);

  const filtered = useMemo(
    () =>
      CASES.filter(
        (c) => (edition === "all" || c.magazine === edition) && (!tag || c.tags.includes(tag)) && (!term || c.haystack.includes(term))
      ),
    [edition, tag, term]
  );

  const groups = useMemo(() => {
    const eds = order === "recentes" ? EDITIONS : [...EDITIONS].reverse();
    return eds.map((ed) => ({ ed, list: filtered.filter((c) => c.magazine === ed) })).filter((g) => g.list.length);
  }, [filtered, order]);

  const countByEdition = useMemo(() => {
    const m = new Map<number, number>();
    CASES.filter((c) => (!tag || c.tags.includes(tag)) && (!term || c.haystack.includes(term))).forEach((c) => m.set(c.magazine, (m.get(c.magazine) ?? 0) + 1));
    return m;
  }, [tag, term]);

  const toggle = (id: string) =>
    setOpenIds((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  const allOpen = filtered.length > 0 && filtered.every((c) => openIds.has(c.id));
  const toggleAll = () => setOpenIds(allOpen ? new Set() : new Set(filtered.map((c) => c.id)));
  const pickTag = (t: string) => {
    setTag((cur) => (cur === t ? "" : t));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const tagsShown = allTags ? TOP_TAGS : TOP_TAGS.slice(0, 18);
  const questionsShown = filtered.reduce((n, c) => n + c.parts.length, 0);

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      {/* Cabeçalho: Início / Mundo de Arton / Tribunal Regreiro */}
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
              <Link href="/mundo-de-arton" className="text-amber-950/70 hover:text-amber-950 transition-colors">Mundo de Arton</Link>
              <span className="text-[rgb(var(--gilt-rgb))]/60" aria-hidden="true">/</span>
              <span className="text-heading" aria-current="page">Tribunal Regreiro</span>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Estandarte do Tribunal */}
        <section
          className="relative mb-8 overflow-hidden rounded-sm border border-[rgb(var(--accent-rgb))]/40 px-5 sm:px-8 py-6 sm:py-8"
          style={{
            background:
              "radial-gradient(ellipse at 12% 50%, rgba(var(--accent-rgb),0.2), transparent 55%), linear-gradient(90deg, rgba(var(--accent-rgb),0.06), transparent 60%), rgb(var(--bg-card-rgb))",
            boxShadow: "inset 0 0 0 3px rgb(var(--bg-card-rgb)), inset 0 0 0 4px rgba(var(--accent-rgb),0.22)",
          }}
        >
          {/* balança ao fundo */}
          <svg viewBox="0 0 200 200" className="pointer-events-none absolute -right-8 -top-10 h-72 w-72 text-[rgb(var(--accent-rgb))] opacity-[0.13]" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
            <circle cx="100" cy="100" r="92" strokeDasharray="2 5" />
            <path d="M100 30v130M70 160h60M60 168h80" />
            <path d="M40 60h120" strokeWidth="2" />
            <circle cx="100" cy="30" r="6" />
            <path d="M48 60 30 108h36zM152 60l-18 48h36z" />
            <path d="M30 108c0 12 36 12 36 0M134 108c0 12 36 12 36 0" />
          </svg>
          <div className="relative flex flex-col sm:flex-row sm:items-center gap-5">
            <span className="grid place-items-center shrink-0 w-20 h-20 rounded-full border border-[rgb(var(--accent-rgb))]/60 bg-[rgb(var(--bg-inset-rgb))] text-[rgb(var(--accent-rgb))] shadow-[0_0_28px_rgba(var(--accent-rgb),0.3)]">
              <Gavel size={34} strokeWidth={1.4} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-[rgb(var(--accent-rgb))]">Mundo de Arton · Dragão Brasil</p>
              <h1 className="mt-1 font-display text-4xl sm:text-5xl font-bold text-heading tracking-wide leading-tight">Supremo Tribunal Regreiro</h1>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="rounded-sm border border-[rgb(var(--accent-rgb))]/50 bg-[rgb(var(--accent-rgb))]/10 px-2.5 py-1 font-display text-xs font-bold text-amber-950/90">
                  {regreiroQAs.length} perguntas
                </span>
                <span className="rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-inset-rgb))]/70 px-2.5 py-1 font-display text-xs font-bold text-amber-950/80">
                  {EDITIONS.length} edições
                </span>
                <span className="rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-inset-rgb))]/70 px-2.5 py-1 font-display text-xs font-bold text-amber-950/80">
                  DB {EDITIONS[EDITIONS.length - 1]} a {EDITIONS[0]}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Busca, edição, ordem */}
        <div className="mb-4 flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <label htmlFor="busca-tribunal" className="sr-only">Buscar nas perguntas e respostas</label>
            <input
              id="busca-tribunal"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar nas perguntas e nos vereditos (ex.: Forma Selvagem, agarrar, crítico)…"
              className="w-full pl-5 pr-12 py-3 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/35 rounded text-base text-amber-950/90 placeholder-amber-900/45 focus:outline-none focus:border-[rgb(var(--gilt-rgb))] focus:ring-1 focus:ring-[rgb(var(--accent-rgb))]/50 transition-colors"
            />
            <SearchGlyph className="absolute right-4 top-1/2 -translate-y-1/2 text-[rgb(var(--gilt-rgb))]/70" />
          </div>
          <div className="flex gap-3">
            <label htmlFor="edicao-tribunal" className="sr-only">Edição</label>
            <select
              id="edicao-tribunal"
              value={edition}
              onChange={(e) => setEdition(e.target.value === "all" ? "all" : Number(e.target.value))}
              className="lg:hidden flex-1 font-display text-sm font-semibold tracking-wide px-4 py-3 rounded border bg-[rgb(var(--bg-card-rgb))] border-[rgb(var(--gilt-rgb))]/35 text-amber-950/85 focus:outline-none focus:border-[rgb(var(--gilt-rgb))] cursor-pointer"
            >
              <option value="all">Todas as edições</option>
              {EDITIONS.map((ed) => (
                <option key={ed} value={ed}>
                  {formatMagazine(ed)}
                </option>
              ))}
            </select>
            <label htmlFor="ordem-tribunal" className="sr-only">Ordem</label>
            <select
              id="ordem-tribunal"
              value={order}
              onChange={(e) => setOrder(e.target.value as "recentes" | "antigas")}
              className="flex-1 md:flex-none font-display text-sm font-semibold tracking-wide px-4 py-3 rounded border bg-[rgb(var(--bg-card-rgb))] border-[rgb(var(--gilt-rgb))]/35 text-amber-950/85 focus:outline-none focus:border-[rgb(var(--gilt-rgb))] cursor-pointer"
            >
              <option value="recentes">Mais recentes</option>
              <option value="antigas">Mais antigas</option>
            </select>
          </div>
        </div>

        {/* Termos mais citados */}
        {TOP_TAGS.length > 0 && (
          <div className="mb-8 rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/60 px-4 py-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/55">Mais citados</span>
              {tagsShown.map(([t, n]) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => pickTag(t)}
                  aria-pressed={tag === t}
                  className={`rounded-full border px-2.5 py-0.5 text-sm italic transition-colors ${FOCUS} ${
                    tag === t
                      ? "border-[rgb(var(--accent-rgb))] bg-[rgb(var(--accent-rgb))]/20 text-amber-950"
                      : "border-[rgb(var(--gilt-rgb))]/35 text-amber-950/80 hover:border-[rgb(var(--accent-rgb))]/60"
                  }`}
                >
                  {t} <span className="not-italic text-xs text-amber-950/45">{n}</span>
                </button>
              ))}
              {TOP_TAGS.length > 18 && (
                <button
                  type="button"
                  onClick={() => setAllTags((v) => !v)}
                  className={`ml-1 font-display text-xs font-bold text-[rgb(var(--accent-rgb))] hover:underline ${FOCUS}`}
                >
                  {allTags ? "mostrar menos" : `+${TOP_TAGS.length - 18} termos`}
                </button>
              )}
            </div>
          </div>
        )}

        <div className="grid gap-8 lg:grid-cols-[13rem_minmax(0,1fr)] items-start">
          {/* Edições (computador) */}
          <aside className="hidden lg:block sticky top-6 max-h-[calc(100vh-3rem)] overflow-y-auto pr-1">
            <h2 className="mb-2 font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/55">Edições</h2>
            <ul className="space-y-0.5">
              {[{ ed: "all" as const, n: [...countByEdition.values()].reduce((a, b) => a + b, 0) }, ...EDITIONS.map((ed) => ({ ed, n: countByEdition.get(ed) ?? 0 }))].map(
                ({ ed, n }) => {
                  const on = edition === ed;
                  return (
                    <li key={String(ed)}>
                      <button
                        type="button"
                        onClick={() => setEdition(ed)}
                        disabled={n === 0 && !on}
                        className={`flex w-full items-center justify-between rounded-sm px-2.5 py-1.5 text-left font-display text-sm transition-colors disabled:opacity-35 ${FOCUS} ${
                          on ? "bg-[rgb(var(--accent-rgb))]/15 font-bold text-heading shadow-[inset_2px_0_0_rgb(var(--accent-rgb))]" : "text-amber-950/80 hover:bg-[rgb(var(--gilt-rgb))]/10"
                        }`}
                      >
                        <span>{ed === "all" ? "Todas" : `Dragão Brasil ${ed}`}</span>
                        <span className="text-xs text-amber-950/50">{n}</span>
                      </button>
                    </li>
                  );
                }
              )}
            </ul>
          </aside>

          <div className="min-w-0">
            {/* resumo dos filtros + abrir tudo */}
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <h2 className="mr-auto font-display text-xl sm:text-2xl font-bold text-heading tracking-wide">
                {filtered.length} {filtered.length === 1 ? "caso" : "casos"}
                <span className="ml-2 font-display text-sm font-normal text-amber-950/55">
                  ({questionsShown} {questionsShown === 1 ? "pergunta" : "perguntas"})
                </span>
              </h2>
              {tag && (
                <button
                  type="button"
                  onClick={() => setTag("")}
                  className={`inline-flex items-center gap-1 rounded-full border border-[rgb(var(--accent-rgb))] bg-[rgb(var(--accent-rgb))]/15 px-2.5 py-0.5 text-sm italic ${FOCUS}`}
                >
                  {tag} <X size={13} aria-label="remover filtro" />
                </button>
              )}
              {edition !== "all" && (
                <button
                  type="button"
                  onClick={() => setEdition("all")}
                  className={`inline-flex items-center gap-1 rounded-full border border-[rgb(var(--gilt-rgb))]/50 px-2.5 py-0.5 font-display text-sm ${FOCUS}`}
                >
                  DB {edition} <X size={13} aria-label="remover filtro" />
                </button>
              )}
              {filtered.length > 0 && (
                <button
                  type="button"
                  onClick={toggleAll}
                  className={`rounded-sm border border-[rgb(var(--gilt-rgb))]/40 px-3 py-1 font-display text-xs font-bold uppercase tracking-widest text-amber-950/80 hover:border-[rgb(var(--gilt-rgb))] transition-colors ${FOCUS}`}
                >
                  {allOpen ? "Fechar todos" : "Abrir todos"}
                </button>
              )}
            </div>

            {groups.length === 0 ? (
              <EmptyResults>Nenhum caso encontrado nos autos.</EmptyResults>
            ) : (
              <div className="space-y-10">
                {groups.map(({ ed, list }) => (
                  <section key={ed} aria-labelledby={`ed-${ed}`}>
                    <div className="mb-3 flex items-center gap-3">
                      <h3 id={`ed-${ed}`} className="font-display text-lg font-bold text-heading tracking-wide whitespace-nowrap">
                        {formatMagazine(ed)}
                      </h3>
                      <span className="font-display text-xs text-amber-950/50 whitespace-nowrap">
                        {list.length} {list.length === 1 ? "caso" : "casos"} · {QUESTIONS_BY_EDITION[ed]} perguntas na edição
                      </span>
                      <span className="h-px flex-1 bg-gradient-to-r from-[rgb(var(--gilt-rgb))]/40 to-transparent" aria-hidden="true" />
                    </div>
                    <div className="space-y-2.5">
                      {list.map((c) => (
                        <CaseRow
                          key={c.id}
                          c={c}
                          open={openIds.has(c.id)}
                          onToggle={() => toggle(c.id)}
                          term={term}
                          onTag={pickTag}
                          activeTag={tag}
                        />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}