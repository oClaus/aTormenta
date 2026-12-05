"use client";

import Link from "next/link";
import { useState, useMemo, useEffect, useRef, type ReactNode } from "react";
import { Adventure, AdventureSection } from "@/types/adventure";
import { adventures } from "@/data/adventures";
import ThemeToggle from "@/components/ThemeToggle";
import {
  FOCUS,
  Corners,
  EntryModal,
  useEntryModal,
  entryTrigger,
  PageTitle,
  ResultsHeading,
  EmptyResults,
  SearchGlyph,
  SiteFooter,
} from "@/components/Grimorio";

/* ------------------------------------------------------------------ */
/* Dados derivados (o texto das aventuras não é alterado)             */
/* ------------------------------------------------------------------ */

/* Gêneros amplos a partir do tema livre ("Fantasia, Cultos e Mortos-Vivos" → Fantasia + Terror) */
const GENRES: { id: string; label: string; test: RegExp }[] = [
  { id: "fantasia", label: "Fantasia", test: /fantasia|folclore|conto de fadas|feéric|magia/i },
  { id: "terror", label: "Terror e horror", test: /terror|horror|mortos-vivos|vampir|licantrop|lobisom|abissa/i },
  { id: "misterio", label: "Mistério e investigação", test: /mist[ée]rio|investiga|enigma|conspira|segredo/i },
  { id: "intriga", label: "Intriga", test: /intriga|infiltra|furtiv|trai[çc][ãa]o|cultos?\b|fanatismo/i },
  { id: "exploracao", label: "Exploração", test: /explora|masmorra|ru[íi]na|tumba|tesouro|sobreviv|ermos|mina\b/i },
  { id: "acao", label: "Ação e combate", test: /a[çc][ãa]o|combate|corrida|ca[çc]ada|resgate|escolta|competi|piratas/i },
  { id: "scifi", label: "Ficção científica", test: /espacial|fic[çc][ãa]o cient|cyberpunk|tecno|p[óo]s-apoc|supers|constru/i },
  { id: "faroeste", label: "Faroeste", test: /faroeste/i },
];

const genresOf = (a: Adventure) => GENRES.filter((g) => g.test.test(a.theme)).map((g) => g.id);

const textOf = (a: Adventure) => a.sections.map((s) => s.content ?? "").join(" ");

/* Tempo de leitura (~200 palavras por minuto) */
const minutesOf = (a: Adventure) => Math.max(1, Math.round((a.summary + " " + textOf(a)).split(/\s+/).filter(Boolean).length / 200));

const GENRE_COUNTS = Object.fromEntries(GENRES.map((g) => [g.id, adventures.filter((a) => genresOf(a).includes(g.id)).length]));

/* Títulos com quebra de linha ("ANSIEDADE\nDE SEPARAÇÃO") viram uma linha só */
const oneLine = (s: string) => s.replace(/\s*(\r?\n|\\n)\s*/g, " ").trim();

const sectionId = (i: number) => `secao-${i}`;

/* ------------------------------------------------------------------ */
/* Leitura: blocos de texto                                            */
/* ------------------------------------------------------------------ */

const splitLines = (t: string) => t.split(/\r?\n|\\n/).map((l) => l.trim()).filter(Boolean);

/* Ficha de criatura: várias linhas com Iniciativa e Defesa */
const isStatBlock = (lines: string[]) => lines.length > 3 && lines.some((l) => /^iniciativa\b/i.test(l)) && lines.some((l) => /^defesa\b/i.test(l));

const hasLower = (s: string) => /[a-zà-ÿ]/.test(s);
const isBullet = (l: string) => /^[•\-–]\s+/.test(l);

/* Destaques sem mudar o texto: começo em CAIXA ALTA e rótulos curtos "Objetivo:" ficam em negrito */
function Emphasis({ line }: { line: string }) {
  const caps = line.match(/^([A-ZÀ-ÖØ-Þ0-9][A-ZÀ-ÖØ-Þ0-9 ,'’!?\-–.]{2,}?(?:\s*\([^)]*\))?)(\s+)(?=\S*[a-zà-ÿ])/);
  if (caps && !hasLower(caps[1].replace(/\([^)]*\)/g, ""))) {
    return (
      <>
        <strong className="font-display font-bold tracking-wide text-heading">{caps[1]}</strong>
        {caps[2]}
        {line.slice(caps[0].length)}
      </>
    );
  }
  const label = line.match(/^([A-ZÀ-Ú][^:.!?]{0,30}:)(\s)/);
  if (label && label[1].split(" ").length <= 4) {
    return (
      <>
        <strong className="font-semibold text-heading">{label[1]}</strong>
        {label[2]}
        {line.slice(label[0].length)}
      </>
    );
  }
  return <>{line}</>;
}

const STAT_KEY = /^(Pontos de Vida|Pontos de Mana|Corpo a Corpo|À Distância|A Distância|Iniciativa|Defesa|Deslocamento|Perícias|Equipamento|Tesouro|For)\b/i;

/* Nome da habilidade numa ficha: "Derrubar (livre) Se o…" → "Derrubar (livre)"; "AGARRAR APRIMORADO (livre) …" */
function abilityLabel(line: string): string | null {
  const caps = line.match(/^([A-ZÀ-ÖØ-Þ][A-ZÀ-ÖØ-Þ '’\-]{2,}(?:\s*\([^)]*\))?)(?=\s)/);
  if (caps && !hasLower(caps[1].replace(/\([^)]*\)/g, ""))) return caps[1];
  const words = line.split(" ");
  for (let i = 1; i < Math.min(words.length - 1, 7); i++) {
    if (/^[A-ZÀ-Ú]/.test(words[i]) && /^[a-zà-ÿ]/.test(words[i + 1] ?? "")) return words.slice(0, i).join(" ");
  }
  return null;
}

/* Atributos e "Tesouro" no meio da linha também ficam em negrito */
function StatInline({ text }: { text: string }) {
  const parts = text.split(/(\b(?:For|Des|Con|Int|Sab|Car)\b(?=\s*[+–\-]?\d)|(?<=\.\s)Tesouro\b|(?<=\.\s)TESOURO\b)/);
  return (
    <>
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-semibold text-heading">{p}</strong>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </>
  );
}

function StatBlock({ lines }: { lines: string[] }) {
  const [name, ...rest] = lines;
  const typeLine = rest[0] && !STAT_KEY.test(rest[0]) ? rest[0] : null;
  const body = typeLine ? rest.slice(1) : rest;
  return (
    <aside className="my-6 rounded-sm border border-[rgb(var(--gilt-rgb))]/40 bg-[rgb(var(--bg-card-rgb))]/70 shadow-[inset_0_3px_0_rgb(var(--blood-hi-rgb))] overflow-hidden not-italic">
      <header className="px-4 pt-3 pb-2 border-b border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-inset-rgb))]/50">
        <p className="font-display text-base sm:text-lg font-bold tracking-wide text-heading leading-snug">{name}</p>
        {typeLine && <p className="text-[0.95rem] italic text-amber-950/70">{typeLine}</p>}
      </header>
      <div className="px-4 py-3 space-y-1 text-[0.95rem] sm:text-base leading-[1.55] text-amber-950/90">
        {body.map((l, i) => {
          if (isBullet(l)) {
            return (
              <p key={i} className="flex gap-2 pl-1">
                <span className="text-[rgb(var(--gilt-rgb))]" aria-hidden="true">◆</span>
                <span>{l.replace(/^[•\-–]\s+/, "")}</span>
              </p>
            );
          }
          const key = l.match(STAT_KEY);
          const label = key ? key[0] : abilityLabel(l);
          if (!label) return <p key={i}><StatInline text={l} /></p>;
          return (
            <p key={i}>
              <strong className="font-semibold text-heading">{label}</strong>
              <StatInline text={l.slice(label.length)} />
            </p>
          );
        })}
      </div>
    </aside>
  );
}

/* Um bloco "text": parágrafos corridos, listas e fichas */
function TextBlock({ content }: { content: string }) {
  const lines = splitLines(content);
  if (lines.length === 0) return null;
  if (isStatBlock(lines)) return <StatBlock lines={lines} />;

  const out: ReactNode[] = [];
  let list: string[] = [];
  const flush = () => {
    if (!list.length) return;
    out.push(
      <ul key={`l${out.length}`} className="my-4 space-y-2 pl-1">
        {list.map((l, i) => (
          <li key={i} className="flex gap-2.5">
            <span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.7em] shrink-0" aria-hidden="true">◆</span>
            <span><Emphasis line={l.replace(/^[•\-–]\s+/, "")} /></span>
          </li>
        ))}
      </ul>
    );
    list = [];
  };
  lines.forEach((l, i) => {
    if (isBullet(l)) return list.push(l);
    flush();
    if (!hasLower(l) && l.length < 90 && lines.length > 1) {
      out.push(
        <p key={i} className="mt-5 mb-1 font-display font-bold tracking-wide text-heading">{l}</p>
      );
    } else {
      out.push(
        <p key={i} className="my-4"><Emphasis line={l} /></p>
      );
    }
  });
  flush();
  return <>{out}</>;
}

/* Quebra de cena: discreta, só para respirar entre trechos */
function SceneBreak() {
  return (
    <div className="my-8 flex items-center justify-center gap-3 text-[rgb(var(--gilt-rgb))]/60" aria-hidden="true">
      <span className="h-px w-10 bg-current" />
      <span className="text-xs">◆</span>
      <span className="h-px w-10 bg-current" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Leitor                                                              */
/* ------------------------------------------------------------------ */

const SIZES = [
  { id: "p", label: "Pequena", cls: "text-[1rem] sm:text-[1.0625rem]" },
  { id: "m", label: "Média", cls: "text-[1.0625rem] sm:text-[1.1875rem]" },
  { id: "g", label: "Grande", cls: "text-[1.1875rem] sm:text-[1.3125rem]" },
] as const;
type SizeId = (typeof SIZES)[number]["id"];

function useReadingSize() {
  const [size, setSize] = useState<SizeId>("m");
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("atormenta-leitura-tamanho");
      if (saved === "p" || saved === "m" || saved === "g") setSize(saved);
    } catch {}
  }, []);
  const change = (s: SizeId) => {
    setSize(s);
    try {
      window.localStorage.setItem("atormenta-leitura-tamanho", s);
    } catch {}
  };
  return [size, change] as const;
}

function AdventureReader({ adventure, scrollRef }: { adventure: Adventure; scrollRef: React.RefObject<HTMLDivElement | null> }) {
  const [size, setSize] = useReadingSize();
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState<number | null>(null);
  const [tocOpen, setTocOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  /* Sumário: os subtítulos da aventura */
  const toc = useMemo(
    () =>
      adventure.sections
        .map((s, i) => ({ s, i }))
        .filter(({ s }) => (s.type === "subtitle" || s.type === "title") && s.content?.trim())
        .map(({ s, i }) => ({ i, label: oneLine(s.content!), main: s.type === "title" })),
    [adventure]
  );

  /* Barra de progresso e subtítulo atual */
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    setProgress(0);
    setActive(null);
    const onScroll = () => {
      const max = el.scrollHeight - el.clientHeight;
      setProgress(max > 0 ? Math.min(1, el.scrollTop / max) : 1);
      const top = el.getBoundingClientRect().top + 120;
      let current: number | null = null;
      for (const t of toc) {
        const h = document.getElementById(sectionId(t.i));
        if (h && h.getBoundingClientRect().top <= top) current = t.i;
      }
      setActive(current);
    };
    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [adventure, toc, scrollRef]);

  const goTo = (i: number) => {
    setTocOpen(false);
    document.getElementById(sectionId(i))?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  /* Quebras seguidas viram uma só; quebra antes de subtítulo some (o subtítulo já separa) */
  const blocks = useMemo(() => {
    const list: { s: AdventureSection; i: number }[] = [];
    adventure.sections.forEach((s, i) => {
      if (s.type === "break") {
        const next = adventure.sections.slice(i + 1).find((n) => n.type !== "break");
        const prev = list[list.length - 1];
        if (!prev || prev.s.type === "break" || !next || next.type === "subtitle" || next.type === "title") return;
      }
      list.push({ s, i });
    });
    return list;
  }, [adventure]);

  const sizeCls = SIZES.find((s) => s.id === size)!.cls;

  return (
    <div className="-mx-4 -mt-5 md:-mx-8 md:-mt-6">
      {/* Barra fixa: progresso, sumário (celular) e tamanho da letra */}
      <div className="sticky top-0 z-20 bg-[rgb(var(--bg-inset-rgb))]/95 backdrop-blur border-b border-[rgb(var(--gilt-rgb))]/20">
        <div className="h-[3px] bg-[rgb(var(--gilt-rgb))]/15">
          <div className="h-full bg-[rgb(var(--gilt-rgb))] transition-[width] duration-150" style={{ width: `${progress * 100}%` }} />
        </div>
        <div className="flex items-center justify-between gap-3 px-4 md:px-8 py-2">
          {toc.length > 0 ? (
            <button
              type="button"
              onClick={() => setTocOpen((o) => !o)}
              aria-expanded={tocOpen}
              className={`lg:hidden flex items-center gap-2 min-w-0 font-display text-sm font-bold text-amber-950/80 hover:text-heading rounded-sm ${FOCUS}`}
            >
              <span className="text-[rgb(var(--gilt-rgb))]" aria-hidden="true">☰</span>
              <span className="truncate">{active !== null ? toc.find((t) => t.i === active)?.label : "Sumário"}</span>
            </button>
          ) : (
            <span className="lg:hidden" />
          )}
          <span className="hidden lg:block font-display text-xs font-bold uppercase tracking-widest text-amber-950/50">
            {Math.round(progress * 100)}% lido · ~{minutesOf(adventure)} min
          </span>
          <div role="group" aria-label="Tamanho da letra" className="flex items-center gap-1 shrink-0">
            {SIZES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={size === s.id}
                aria-label={`Letra ${s.label.toLowerCase()}`}
                onClick={() => setSize(s.id)}
                className={`grid place-items-center w-8 h-8 rounded-sm border font-display font-bold transition-colors ${FOCUS} ${
                  size === s.id
                    ? "border-[rgb(var(--gilt-rgb))] bg-[rgb(var(--gilt-rgb))]/20 text-heading"
                    : "border-[rgb(var(--gilt-rgb))]/25 text-amber-950/65 hover:text-amber-950"
                }`}
                style={{ fontSize: `${0.75 + i * 0.15}rem` }}
              >
                A
              </button>
            ))}
          </div>
        </div>
        {tocOpen && (
          <nav aria-label="Sumário da aventura" className="lg:hidden max-h-[50vh] overflow-y-auto border-t border-[rgb(var(--gilt-rgb))]/20 px-4 py-2">
            {toc.map((t) => (
              <button
                key={t.i}
                type="button"
                onClick={() => goTo(t.i)}
                className={`block w-full text-left py-1.5 text-[0.95rem] ${t.i === active ? "text-heading font-semibold" : "text-amber-950/75"} ${FOCUS}`}
              >
                {t.label}
              </button>
            ))}
          </nav>
        )}
      </div>

      <div className={`px-4 md:px-8 pt-6 ${toc.length > 0 ? "lg:grid lg:grid-cols-[13rem_1fr] lg:gap-10" : ""}`}>
        {/* Sumário fixo no computador */}
        {toc.length > 0 && (
          <nav aria-label="Sumário da aventura" className="hidden lg:block">
            <div className="sticky top-20">
              <p className="font-display text-xs font-bold uppercase tracking-widest text-[rgb(var(--gilt-rgb))] mb-2">Sumário</p>
              <ol className="border-l border-[rgb(var(--gilt-rgb))]/25 space-y-0.5">
                {toc.map((t) => (
                  <li key={t.i}>
                    <button
                      type="button"
                      onClick={() => goTo(t.i)}
                      className={`block w-full text-left -ml-px border-l-2 pl-3 py-1 text-sm leading-snug transition-colors ${FOCUS} ${
                        t.i === active
                          ? "border-[rgb(var(--gilt-rgb))] text-heading font-semibold"
                          : "border-transparent text-amber-950/65 hover:text-amber-950"
                      }`}
                    >
                      {t.label}
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          </nav>
        )}

        <article ref={contentRef} className="min-w-0 max-w-[42rem]">
          {/* Capa e resumo */}
          {adventure.image && (
            <figure className="mb-6 rounded-sm overflow-hidden border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--portrait-rgb))]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={adventure.image} alt={adventure.name} className="w-full max-h-[22rem] object-cover" />
            </figure>
          )}
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-display text-xs font-bold uppercase tracking-widest text-amber-950/55 mb-3">
            <span className="text-[rgb(var(--gilt-rgb))]">{adventure.theme}</span>
            <span aria-hidden="true">·</span>
            <span>~{minutesOf(adventure)} min de leitura</span>
          </p>
          <p className="mb-8 border-l-2 border-[rgb(var(--blood-hi-rgb))]/70 pl-4 italic text-amber-950/80 text-[1.0625rem] sm:text-lg leading-[1.65]">
            {adventure.summary}
          </p>

          {/* Texto da aventura */}
          <div className={`text-amber-950/90 leading-[1.75] ${sizeCls}`}>
            {blocks.map(({ s, i }) => {
              if (s.type === "break") return <SceneBreak key={i} />;
              const content = s.content?.trim();
              if (!content) return null;
              if (s.type === "title") {
                return (
                  <h2 key={i} id={sectionId(i)} className="scroll-mt-20 mt-10 mb-4 font-display text-2xl sm:text-3xl font-bold text-heading tracking-wide">
                    {oneLine(content)}
                  </h2>
                );
              }
              if (s.type === "subtitle") {
                return (
                  <h3 key={i} id={sectionId(i)} className="scroll-mt-20 mt-10 mb-3 flex items-baseline gap-2.5 font-display text-xl sm:text-2xl font-bold text-heading tracking-wide leading-snug">
                    <span className="text-[rgb(var(--gilt-rgb))] text-sm" aria-hidden="true">◆</span>
                    {oneLine(content)}
                  </h3>
                );
              }
              return <TextBlock key={i} content={content} />;
            })}
          </div>
        </article>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Carta da aventura (capa)                                            */
/* ------------------------------------------------------------------ */

function TomeGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M4 5.5C4 4.67 4.67 4 5.5 4H12v16H5.5A1.5 1.5 0 0 1 4 18.5v-13z" />
      <path d="M20 5.5c0-.83-.67-1.5-1.5-1.5H12v16h6.5a1.5 1.5 0 0 0 1.5-1.5v-13z" />
      <path d="M12 4v16" />
    </svg>
  );
}

function AdventureCard({ adventure, onOpen }: { adventure: Adventure; onOpen: () => void }) {
  return (
    <article
      {...entryTrigger(onOpen, `Ler ${adventure.name}`)}
      className={`rpg-frame card-grain group relative flex flex-col rounded-sm bg-[rgb(var(--bg-card-rgb))] overflow-hidden cursor-pointer transition-transform hover:-translate-y-0.5 ${FOCUS}`}
    >
      <Corners className="opacity-40 group-hover:opacity-90 transition-opacity" />
      <div className="relative aspect-[16/10] bg-[rgb(var(--portrait-rgb))] border-b border-[rgb(var(--gilt-rgb))]/25 overflow-hidden">
        {adventure.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={adventure.image}
            alt=""
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full grid place-items-center text-amber-950/30">
            <TomeGlyph />
          </div>
        )}
      </div>
      <div className="relative z-[2] flex flex-1 flex-col px-4 pt-3 pb-3">
        <p className="font-display text-[11px] font-bold uppercase tracking-widest text-[rgb(var(--gilt-rgb))] leading-snug">{adventure.theme}</p>
        <h3 className="mt-1 font-display text-lg sm:text-xl font-bold text-heading tracking-wide leading-snug">{adventure.name}</h3>
        <p className="mt-1.5 text-amber-950/80 text-[1rem] leading-[1.55]">{adventure.summary}</p>
        <footer className="mt-auto pt-3 flex items-center justify-between gap-2 border-t border-[rgb(var(--gilt-rgb))]/15">
          <span className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/50">~{minutesOf(adventure)} min de leitura</span>
          <span className="font-display text-xs font-bold text-[rgb(var(--gilt-rgb))] opacity-60 group-hover:opacity-100 transition-opacity">Ler ›</span>
        </footer>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export default function PequenasAventurasPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [genres, setGenres] = useState<string[]>([]);

  const filtered = useMemo(() => {
    const term = searchTerm.toLowerCase().trim();
    return adventures
      .filter(
        (a) =>
          (!term ||
            a.name.toLowerCase().includes(term) ||
            a.theme.toLowerCase().includes(term) ||
            a.summary.toLowerCase().includes(term) ||
            textOf(a).toLowerCase().includes(term)) &&
          (genres.length === 0 || genres.every((g) => genresOf(a).includes(g)))
      )
      .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  }, [searchTerm, genres]);

  /* Aventura aberta: /pequenas-aventuras?aventura=por-vos-esperamos abre direto */
  const entry = useEntryModal("aventura", adventures, filtered);

  const toggleGenre = (g: string) => setGenres((p) => (p.includes(g) ? p.filter((x) => x !== g) : [...p, g]));

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">

      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      {/* Cabeçalho com o caminho Início / Mundo de Arton / Pequenas Aventuras */}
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
            <nav aria-label="Navegação" className="font-display flex items-center flex-wrap justify-center gap-x-3 gap-y-1 text-sm font-bold tracking-widest uppercase">
              <Link href="/" className="text-amber-950/70 hover:text-amber-950 transition-colors">Início</Link>
              <span className="text-[rgb(var(--gilt-rgb))]/60" aria-hidden="true">/</span>
              <Link href="/mundo-de-arton" className="text-amber-950/70 hover:text-amber-950 transition-colors">Mundo de Arton</Link>
              <span className="text-[rgb(var(--gilt-rgb))]/60" aria-hidden="true">/</span>
              <span className="text-heading" aria-current="page">Pequenas Aventuras</span>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Pequenas Aventuras</PageTitle>

        {/* Busca (nome, tema, resumo e texto completo) */}
        <div className="mb-4 relative">
          <label htmlFor="busca-aventuras" className="sr-only">Buscar aventura</label>
          <input
            id="busca-aventuras"
            type="search"
            placeholder="Buscar por nome, tema ou qualquer palavra do texto..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-4 pr-11 py-3 rounded border bg-[rgb(var(--bg-card-rgb))] border-[rgb(var(--gilt-rgb))]/35 text-amber-950 placeholder:text-amber-950/45 focus:outline-none focus:border-[rgb(var(--gilt-rgb))] transition-colors text-[1.0625rem]"
          />
          <SearchGlyph className="absolute right-4 top-1/2 -translate-y-1/2 text-[rgb(var(--gilt-rgb))]/70 pointer-events-none" />
        </div>

        {/* Gêneros */}
        <div role="group" aria-label="Gênero" className="mb-8 flex flex-wrap items-center gap-1.5">
          <span className="mr-1 font-display text-sm font-bold text-[rgb(var(--gilt-rgb))] tracking-wide">Gênero</span>
          {GENRES.filter((g) => GENRE_COUNTS[g.id] > 0).map((g) => {
            const on = genres.includes(g.id);
            return (
              <button
                key={g.id}
                type="button"
                aria-pressed={on}
                onClick={() => toggleGenre(g.id)}
                className={`flex items-center gap-1.5 rounded-sm border px-2.5 py-1 text-[0.95rem] transition-colors ${FOCUS} ${
                  on
                    ? "border-[rgb(var(--gilt-rgb))] bg-[rgb(var(--gilt-rgb))]/20 text-amber-950 font-semibold"
                    : "border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-inset-rgb))]/60 text-amber-950/80 hover:border-[rgb(var(--gilt-rgb))]/60 hover:text-amber-950"
                }`}
              >
                {g.label}
                <span className="text-xs text-amber-950/50">{GENRE_COUNTS[g.id]}</span>
              </button>
            );
          })}
          {genres.length > 0 && (
            <button
              type="button"
              onClick={() => setGenres([])}
              className={`ml-1 font-display text-sm font-bold text-amber-950/70 hover:text-amber-950 underline decoration-dotted underline-offset-4 ${FOCUS}`}
            >
              Limpar
            </button>
          )}
        </div>

        <ResultsHeading>
          {filtered.length} {filtered.length === 1 ? "Aventura Encontrada" : "Aventuras Encontradas"}
        </ResultsHeading>

        {filtered.length === 0 ? (
          <EmptyResults>Nenhuma aventura encontrada com os filtros aplicados.</EmptyResults>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-16">
            {filtered.map((a) => (
              <AdventureCard key={a.id} adventure={a} onOpen={() => entry.open(a)} />
            ))}
          </div>
        )}
      </main>

      {/* ================= Leitor da aventura (link próprio) ================= */}
      {entry.selected && (
        <EntryModal id="aventura-titulo" entry={entry} origin={entry.selected.theme} wide>
          <AdventureReader adventure={entry.selected} scrollRef={entry.bodyRef} />
        </EntryModal>
      )}

      <SiteFooter />
    </div>
  );
}