"use client";

import { useState, useMemo, useEffect, type ReactNode } from "react";
import Link from "next/link";
import { complications } from "@/data/complicacoes";
import { ageComplications, ageGroups, ruleSections } from "@/data/rules";
import { classes } from "@/data/classes";
import { Condition } from "@/types/complicacao";
import { AgeComplication } from "@/types/rule";
import ThemeToggle from "@/components/ThemeToggle";
import {
  FOCUS,
  Corners,
  SearchGlyph,
  OpenBookGlyph,
  PageTitle,
  EmptyResults,
  RulesModal,
  useRulesModal,
  slugify,
  SiteHeader,
  SiteFooter,
  type RuleChapter,
} from "@/components/Grimorio";

/* ---------- Glifos ---------- */

function ChainGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <rect x="2.5" y="8.5" width="9" height="7" rx="3.5" transform="rotate(-35 7 12)" />
      <rect x="12.5" y="8.5" width="9" height="7" rx="3.5" transform="rotate(-35 17 12)" />
    </svg>
  );
}

function StarGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M12 2.5l2.6 6.4 6.9.5-5.3 4.4 1.7 6.7L12 16.8l-5.9 3.7 1.7-6.7-5.3-4.4 6.9-.5z" />
    </svg>
  );
}

function HourglassGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M6 3h12M6 21h12M7 3c0 5 10 5 10 9s-10 4-10 9M17 3c0 5-10 5-10 9s10 4 10 9" />
    </svg>
  );
}

function LinkGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1" />
      <path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1" />
    </svg>
  );
}

/* ---------- Capítulos das regras (texto preservado) ---------- */

const idadesVariadas = ruleSections.find((s) => s.id === "idades-variadas");

const CHAPTERS: RuleChapter[] = [
  {
    id: "regras",
    chip: "Complicações",
    title: "Regras e definições",
    content: () => (
      <>
        <p>
          Complicações são restrições e penalidades com as quais seu personagem precisa lidar. Quando você cria seu personagem, pode escolher uma complicação para ele (e apenas uma). Se fizer isso, recebe um poder geral extra. Você é livre para escolher o poder, mas deve preencher seus pré-requisitos.
        </p>
        <p>
          Note que você sempre pode criar adversidades pessoais para seu personagem. Nada o impede de jogar com um bárbaro impulsivo ou um nobre pedante, por exemplo. No entanto, complicações oferecem efeitos em regras para representar isso. Traduzir tudo isso em regras tem duas vantagens: primeiro, garante que essa característica “apareça” nas aventuras e tenha peso na história. Segundo, permite que você tenha um poder a mais sem desequilibrar o jogo, o que por sua vez o ajuda a personalizar ainda mais seu personagem.
        </p>
        <p>
          Em termos de regras, complicações contam como habilidades. Se uma complicação impõe uma condição, você a sofre mesmo que seja imune a ela.
        </p>
      </>
    ),
  },
  {
    id: "tipos",
    chip: "Tipos",
    title: "Tipos de complicações",
    content: () => (
      <p>
        Assim como poderes, complicações são divididas entre gerais e específicas de cada classe. Sua complicação pode ser escolhida entre a lista geral ou entre a lista de sua classe do 1º nível. Se você tiver uma complicação de classe, só recebe e pode usar o poder proveniente dela se pelo menos metade de seus níveis totais forem nessa classe. Por exemplo, se um arcanista 2/guerreiro 2 que tenha uma complicação de arcanista subir de nível de guerreiro, não poderá usar seu poder geral proveniente da complicação.
      </p>
    ),
  },
  {
    id: "comportamentais",
    chip: "Comportamentais †",
    title: "Complicações comportamentais †",
    content: () => (
      <p>
        Certas complicações restringem as ações de um herói, seja por traduzirem uma limitação de sua personalidade, seja por representarem um código ou voto que ele decidiu seguir. Essas complicações são marcadas pelo símbolo <strong className="text-heading">†</strong>. De forma similar aos Códigos de Honra de certas classes (como cavaleiro e paladino), esse símbolo significa que, se você violar a complicação, perde todos os seus PM e só pode recuperá-los a partir do próximo dia.
      </p>
    ),
  },
  {
    id: "idades",
    chip: "Idades variadas",
    title: "Idades Variadas (Opcional — Heróis de Arton)",
    content: () => <div className="rules-age space-y-5">{idadesVariadas?.content}</div>,
  },
];
const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

/* ---------- Dados derivados ---------- */

const isBehavioral = (c: Condition) => c.description.includes("†");
const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const byName = <T extends { name: string }>(a: T, b: T) => a.name.localeCompare(b.name, "pt-BR");

const GENERAL = complications.filter((c) => !c.efeito || c.efeito === "Geral").sort(byName);
const BY_CLASS = complications.filter((c) => c.efeito && c.efeito !== "Geral");
const CLASS_NAMES = Array.from(new Set(BY_CLASS.map((c) => c.efeito as string))).sort((a, b) => a.localeCompare(b, "pt-BR"));
const classInfo = (name: string) => classes.find((k) => norm(k.name) === norm(name));
const AGES = [...ageComplications].sort((a, b) => a.name.replace(/[“”"]/g, "").localeCompare(b.name.replace(/[“”"]/g, ""), "pt-BR"));
// Quantas complicações de idade cada faixa pede (O Peso da Idade)
const AGE_COUNT: Record<string, number> = { Adulto: 1, Maduro: 2, Velho: 3, Ancião: 4 };

type SectionId = "gerais" | "classe" | "idade";

/* Texto da complicação: parágrafos, com o † em destaque (texto idêntico) */
function Desc({ text }: { text: string }) {
  return (
    <div className="space-y-3">
      {text
        .split(/\n+/)
        .map((t) => t.trim())
        .filter(Boolean)
        .map((p, i) => (
          <p key={i} className="text-amber-950/85 text-[1.0625rem] leading-[1.65]">
            {p.split("†").map((part, j, arr) => (
              <span key={j}>
                {part}
                {j < arr.length - 1 && (
                  <abbr title="Complicação comportamental" className="no-underline font-bold text-heading">
                    †
                  </abbr>
                )}
              </span>
            ))}
          </p>
        ))}
    </div>
  );
}

/* Botão discreto que copia o link direto da complicação */
function CopyLink({ slug, name }: { slug: string; name: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    const url = `${window.location.origin}${window.location.pathname}?complicacao=${slug}`;
    try {
      await navigator.clipboard.writeText(url);
      setDone(true);
      window.setTimeout(() => setDone(false), 1800);
    } catch {
      window.history.replaceState(null, "", `?complicacao=${slug}`);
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
      {done ? <span aria-hidden="true">✓</span> : <LinkGlyph />}
      <span className="hidden sm:inline">{done ? "Copiado" : "Link"}</span>
    </button>
  );
}

/* Verbete de complicação: texto inteiro visível (o Ctrl+F encontra) */
function FardoCard({
  name,
  text,
  origin,
  behavioral,
  highlighted,
}: {
  name: string;
  text: string;
  origin: string;
  behavioral?: boolean;
  highlighted?: boolean;
}) {
  const slug = slugify(name);
  return (
    <article
      id={`c-${slug}`}
      className={`group relative scroll-mt-28 rounded-sm border bg-[rgb(var(--bg-card-rgb))]/70 px-4 sm:px-5 pt-4 pb-3 transition-[border-color,box-shadow] duration-300 hover:border-[rgb(var(--gilt-rgb))]/60 hover:shadow-[0_8px_28px_rgba(var(--accent-rgb),0.16)] ${
        behavioral ? "border-l-[3px] border-l-[rgb(var(--blood-hi-rgb))] border-[rgb(var(--gilt-rgb))]/25" : "border-[rgb(var(--gilt-rgb))]/25"
      } ${highlighted ? "fardo-alvo" : ""}`}
    >
      <Corners className="opacity-0 group-hover:opacity-80 transition-opacity" />
      <header className="flex items-start justify-between gap-3 mb-2">
        <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide leading-snug">{name}</h3>
        {behavioral && (
          <span className="rpg-seal shrink-0 !w-8 !h-8 text-base -mt-0.5" title="Complicação comportamental: se violar, perde todos os PM até o próximo dia">
            <span aria-hidden="true">†</span>
            <span className="sr-only">Complicação comportamental</span>
          </span>
        )}
      </header>
      <Desc text={text} />
      <footer className="mt-3 pt-2 border-t border-[rgb(var(--gilt-rgb))]/15 flex items-center justify-between gap-2">
        <span className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/50">{origin.replace(/^Herois de Arton$/, "Heróis de Arton")}</span>
        <CopyLink slug={slug} name={name} />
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

function Masonry<T>({ items, render }: { items: T[]; render: (item: T) => ReactNode }) {
  const count = useColumnCount();
  const columns: T[][] = Array.from({ length: count }, () => []);
  items.forEach((item, i) => columns[i % count].push(item));
  return (
    <div className="flex items-start gap-4 sm:gap-5">
      {columns.map((col, c) => (
        <div key={c} className="flex-1 min-w-0 space-y-4 sm:space-y-5">
          {col.map(render)}
        </div>
      ))}
    </div>
  );
}

/* Abertura de cada aba: o título fica para leitores de tela, a explicação à vista */
function PartTitle({ id, title, count, children }: { id: string; glyph?: ReactNode; title: string; count: number; children?: ReactNode }) {
  return (
    <header id={id} className="mb-6">
      <h2 className="sr-only">
        {title} ({count})
      </h2>
      {children && (
        <p className="max-w-[80ch] border-l-2 border-[rgb(var(--gilt-rgb))]/60 pl-4 text-amber-950/80 text-[1.0625rem] leading-[1.65]">{children}</p>
      )}
    </header>
  );
}

/* ---------- Página ---------- */

export default function ComplicacoesPage() {
  const [search, setSearch] = useState("");
  const [classFilter, setClassFilter] = useState("todas");
  const [onlyBehavioral, setOnlyBehavioral] = useState(false);
  const [target, setTarget] = useState<string | null>(null);
  const [tab, setTab] = useState<SectionId>("gerais");
  const rules = useRulesModal(CHAPTER_IDS);
  const [rulesStart, setRulesStart] = useState<string | null>(null);

  const term = norm(search.trim());
  const match = (...texts: (string | undefined)[]) => !term || texts.some((t) => t && norm(t).includes(term));

  const general = useMemo(
    () => GENERAL.filter((c) => (!onlyBehavioral || isBehavioral(c)) && match(c.name, c.description)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [term, onlyBehavioral]
  );
  const byClass = useMemo(
    () =>
      CLASS_NAMES.filter((k) => classFilter === "todas" || classFilter === k)
        .map((k) => ({
          name: k,
          info: classInfo(k),
          items: BY_CLASS.filter((c) => c.efeito === k && (!onlyBehavioral || isBehavioral(c)) && match(c.name, c.description, c.efeito)).sort(byName),
        }))
        .filter((g) => g.items.length),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [term, classFilter, onlyBehavioral]
  );
  const classCount = byClass.reduce((n, g) => n + g.items.length, 0);
  const ages = useMemo(
    () => AGES.filter((c) => match(c.name, c.effect)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [term]
  );

  const sections: { id: SectionId; label: string; short: string; count: number; glyph: ReactNode }[] = [
    { id: "gerais", label: "Gerais", short: "Gerais", count: general.length, glyph: <ChainGlyph className="w-4 h-4" /> },
    { id: "classe", label: "De classe", short: "Classe", count: classCount, glyph: <span className="text-sm leading-none" aria-hidden="true">⚔</span> },
    { id: "idade", label: "De idade", short: "Idade", count: ages.length, glyph: <HourglassGlyph className="w-4 h-4" /> },
  ];

  /* Abas com link direto: /complicacoes#classe. Link de complicação abre a aba dela. */
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash === "classe" || hash === "idade") setTab(hash);
    const slug = new URLSearchParams(window.location.search).get("complicacao");
    if (!slug) return;
    if (BY_CLASS.some((c) => slugify(c.name) === slug)) setTab("classe");
    else if (AGES.some((c) => slugify(c.name) === slug)) setTab("idade");
    else setTab("gerais");
    setTarget(slug);
    window.setTimeout(() => document.getElementById(`c-${slug}`)?.scrollIntoView({ block: "center" }), 120);
    const t = window.setTimeout(() => setTarget(null), 4000);
    return () => window.clearTimeout(t);
  }, []);

  const changeTab = (id: SectionId) => {
    setTab(id);
    const url = new URL(window.location.href);
    url.searchParams.delete("complicacao");
    window.history.replaceState(null, "", url.pathname + url.search + (id === "gerais" ? "" : `#${id}`));
  };

  const filtering = !!term || (tab === "classe" && classFilter !== "todas") || (tab !== "idade" && onlyBehavioral);
  const clearFilters = () => {
    setSearch("");
    setClassFilter("todas");
    setOnlyBehavioral(false);
  };

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      <SiteHeader current="Complicações" themeToggle={<ThemeToggle />} />

      <main className="relative z-10 w-full px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Complicações</PageTitle>
        <p className="-mt-4 mb-8 text-amber-950/80 text-lg leading-relaxed max-w-[70ch]">
          Fraquezas, juramentos e peculiaridades que moldam as imperfeições dos heróis de Arton.
        </p>

        {/* O pacto: o que a complicação custa e o que ela dá */}
        <section aria-label="Como funcionam" className="rpg-frame card-grain relative mb-8 rounded-sm bg-[rgb(var(--bg-card-rgb))] px-4 py-5 sm:px-8 sm:py-6">
          <Corners />
          <div className="grid gap-5 md:grid-cols-[1fr_auto_1fr] md:items-center">
            <div className="flex gap-3">
              <ChainGlyph className="text-heading shrink-0 mt-1" />
              <div>
                <p className="font-display text-sm font-bold tracking-widest uppercase text-heading mb-1">O fardo</p>
                <p className="text-amber-950/85 text-[1.0625rem] leading-[1.6]">
                  Complicações são restrições e penalidades com as quais seu personagem precisa lidar.
                </p>
              </div>
            </div>
            <span className="hidden md:grid place-items-center w-12 h-12 rounded-full border border-[rgb(var(--gilt-rgb))]/50 font-display text-xl text-[rgb(var(--gilt-rgb))]" aria-hidden="true">
              ⇄
            </span>
            <div className="flex gap-3">
              <StarGlyph className="text-[rgb(var(--gilt-rgb))] shrink-0 mt-1" />
              <div>
                <p className="font-display text-sm font-bold tracking-widest uppercase text-[rgb(var(--gilt-rgb))] mb-1">A recompensa</p>
                <p className="text-amber-950/85 text-[1.0625rem] leading-[1.6]">
                  Quando você cria seu personagem, pode escolher uma complicação para ele (e apenas uma). Se fizer isso, recebe um poder geral extra.
                </p>
              </div>
            </div>
          </div>
          <div className="mt-5 pt-4 border-t border-[rgb(var(--gilt-rgb))]/20 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
            <p className="flex-1 flex items-start gap-3 text-amber-950/80 text-[0.98rem] leading-[1.55]">
              <span className="rpg-seal shrink-0 !w-8 !h-8 text-base" aria-hidden="true">†</span>
              <span>
                <strong className="font-display text-amber-950">Comportamentais:</strong> se você violar a complicação, perde todos os seus PM e só pode recuperá-los a partir do próximo dia.
              </span>
            </p>
            <button type="button" onClick={rules.openRules} className={`rpg-btn shrink-0 px-4 py-2.5 text-sm self-start sm:self-auto ${FOCUS}`}>
              <OpenBookGlyph className="text-[rgb(var(--gilt-rgb))]" />
              Ler regras
            </button>
          </div>
        </section>

        {/* Abas do capítulo: marcadores de livro */}
        <nav aria-label="Tipos de complicação" className="mb-6 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex gap-1 border-b border-[rgb(var(--gilt-rgb))]/30 min-w-max">
            {sections.map((s) => {
              const active = s.id === tab;
              return (
                <button
                  key={s.id}
                  type="button"
                  aria-current={active ? "page" : undefined}
                  onClick={() => changeTab(s.id)}
                  className={`relative -mb-px flex items-center gap-2 rounded-t-sm border px-4 py-2.5 font-display text-sm sm:text-base font-bold tracking-wide transition-colors ${FOCUS} ${
                    active
                      ? "border-[rgb(var(--gilt-rgb))]/50 border-b-[rgb(var(--bg-rgb))] bg-[rgb(var(--bg-card-rgb))] text-amber-950"
                      : "border-transparent text-amber-950/60 hover:text-amber-950"
                  }`}
                >
                  {active && <span className="absolute inset-x-3 top-0 h-0.5 bg-[rgb(var(--gilt-rgb))]" aria-hidden="true" />}
                  <span className={active ? "text-[rgb(var(--gilt-rgb))]" : "text-amber-950/45"}>{s.glyph}</span>
                  <span className="sm:hidden">{s.short}</span>
                  <span className="hidden sm:inline">{s.label}</span>
                  <span className={`text-xs font-semibold ${active ? "text-[rgb(var(--gilt-rgb))]" : "text-amber-950/45"}`}>{s.count}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Busca e filtros da aba */}
        <div className="mb-8 flex flex-col md:flex-row gap-3 w-full">
          <div className="relative flex-1">
            <label htmlFor="busca-complicacoes" className="sr-only">Buscar complicação</label>
            <input
              id="busca-complicacoes"
              type="search"
              placeholder={tab === "classe" ? "Buscar por nome, classe ou efeito..." : "Buscar por nome ou efeito..."}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-5 pr-12 py-3 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/35 rounded text-base text-amber-950/90 placeholder-amber-900/45 focus:outline-none focus:border-[rgb(var(--gilt-rgb))] focus:ring-1 focus:ring-[rgb(var(--accent-rgb))]/50 transition-colors"
            />
            <SearchGlyph className="absolute right-4 top-1/2 -translate-y-1/2 text-[rgb(var(--gilt-rgb))]/70" />
          </div>
          {tab !== "idade" && (
            <div className="flex gap-3">
              {tab === "classe" && (
                <>
                  <label htmlFor="filtro-classe" className="sr-only">Filtrar por classe</label>
                  <select
                    id="filtro-classe"
                    value={classFilter}
                    onChange={(e) => setClassFilter(e.target.value)}
                    className="flex-1 md:flex-none md:min-w-48 font-display text-sm font-semibold tracking-wide px-4 py-3 rounded border bg-[rgb(var(--bg-card-rgb))] border-[rgb(var(--gilt-rgb))]/35 text-amber-950/85 hover:border-[rgb(var(--gilt-rgb))]/70 focus:outline-none focus:border-[rgb(var(--gilt-rgb))] transition-colors cursor-pointer"
                  >
                    <option value="todas">Todas as classes</option>
                    {CLASS_NAMES.map((k) => (
                      <option key={k} value={k}>{k}</option>
                    ))}
                  </select>
                </>
              )}
              <button
                type="button"
                aria-pressed={onlyBehavioral}
                onClick={() => setOnlyBehavioral((v) => !v)}
                className={`shrink-0 inline-flex items-center gap-2 rounded border px-4 py-3 font-display text-sm font-bold tracking-wide transition-colors ${FOCUS} ${
                  onlyBehavioral
                    ? "border-[rgb(var(--blood-hi-rgb))] bg-[rgb(var(--blood-rgb))]/80 text-[rgb(var(--parchment-ink-rgb))]"
                    : "border-[rgb(var(--gilt-rgb))]/35 bg-[rgb(var(--bg-card-rgb))] text-amber-950/80 hover:border-[rgb(var(--gilt-rgb))]/70"
                }`}
              >
                <span className="text-base leading-none" aria-hidden="true">†</span>
                <span className="hidden sm:inline">Comportamentais</span>
                <span className="sm:hidden">Comport.</span>
              </button>
            </div>
          )}
        </div>

        {/* Nada encontrado nesta aba: mostra onde há resultados */}
        {sections.find((x) => x.id === tab)!.count === 0 && (
          <div className="mb-10">
            <EmptyResults>Nenhuma complicação encontrada nesta aba.</EmptyResults>
            <div className="-mt-6 flex flex-wrap justify-center gap-3">
              {sections
                .filter((x) => x.id !== tab && x.count > 0 && term)
                .map((x) => (
                  <button key={x.id} type="button" onClick={() => changeTab(x.id)} className={`rpg-btn px-4 py-2 text-sm ${FOCUS}`}>
                    Ver {x.count} em {x.label}
                  </button>
                ))}
              {filtering && (
                <button type="button" onClick={clearFilters} className={`rpg-btn px-4 py-2 text-sm ${FOCUS}`}>
                  Limpar filtros
                </button>
              )}
            </div>
          </div>
        )}

        {/* ================= Gerais ================= */}
        {tab === "gerais" && general.length > 0 && (
          <section className="mb-16">
            <PartTitle id="secao-gerais" glyph={<ChainGlyph />} title="Complicações gerais" count={general.length}>
              Qualquer personagem pode escolher uma destas.
            </PartTitle>
            <Masonry
              items={general}
              render={(c: Condition) => (
                <FardoCard key={c.id} name={c.name} text={c.description} origin={c.origin} behavioral={isBehavioral(c)} highlighted={target === slugify(c.name)} />
              )}
            />
          </section>
        )}

        {/* ================= De classe ================= */}
        {tab === "classe" && classCount > 0 && (
          <section className="mb-16">
            <PartTitle id="secao-classe" glyph={<span className="font-display text-lg font-bold">⚔</span>} title="Complicações de classe" count={classCount}>
              Escolhidas entre a lista de sua classe do 1º nível. Se você tiver uma complicação de classe, só recebe e pode usar o poder proveniente dela se pelo menos metade de seus níveis totais forem nessa classe.
            </PartTitle>

            {/* Atalhos por classe */}
            {byClass.length > 1 && (
              <div className="mb-8 flex flex-wrap gap-2">
                {byClass.map((g) => (
                  <a
                    key={g.name}
                    href={`#classe-${slugify(g.name)}`}
                    className={`group inline-flex items-center gap-2 rounded-full border border-[rgb(var(--gilt-rgb))]/35 bg-[rgb(var(--bg-card-rgb))]/70 py-1 pl-1 pr-3 font-display text-sm font-semibold text-amber-950/80 hover:border-[rgb(var(--gilt-rgb))] hover:text-amber-950 transition-colors ${FOCUS}`}
                  >
                    <span className="w-7 h-7 rounded-full overflow-hidden border border-[rgb(var(--gilt-rgb))]/50 bg-[rgb(var(--portrait-rgb))] shrink-0">
                      {g.info?.image ? <img src={g.info.image} alt="" loading="lazy" className="w-full h-full object-cover object-top mix-blend-multiply" /> : null}
                    </span>
                    {g.name}
                    <span className="text-xs text-amber-950/45">{g.items.length}</span>
                  </a>
                ))}
              </div>
            )}

            <div className="space-y-10">
              {byClass.map((g) => (
                <div key={g.name} id={`classe-${slugify(g.name)}`} className="scroll-mt-24">
                  <div className="mb-4 flex items-end gap-4">
                    <div className="rpg-arch w-14 h-16 sm:w-16 sm:h-[4.5rem] shrink-0 overflow-hidden bg-[rgb(var(--portrait-rgb))]">
                      {g.info?.image ? (
                        <img src={g.info.image} alt="" loading="lazy" className="w-full h-full object-contain object-top pt-1.5 mix-blend-multiply" />
                      ) : (
                        <span className="grid place-items-center w-full h-full font-display text-2xl font-bold text-[rgb(var(--gilt-rgb))]">{g.name.charAt(0)}</span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0 pb-1">
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-amber-950 tracking-wide leading-tight">{g.name}</h3>
                      <p className="text-sm text-amber-950/55">
                        {g.items.length} {g.items.length === 1 ? "complicação" : "complicações"}
                        {g.info && (
                          <>
                            {" · "}
                            <Link href={`/classes?classe=${slugify(g.info.name)}`} className={`underline decoration-dotted decoration-[rgb(var(--gilt-rgb))]/70 underline-offset-4 hover:text-amber-950 ${FOCUS}`}>
                              ver a classe
                            </Link>
                          </>
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="grid gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3 items-start">
                    {g.items.map((c) => (
                      <FardoCard key={c.id} name={c.name} text={c.description} origin={c.origin} behavioral={isBehavioral(c)} highlighted={target === slugify(c.name)} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ================= De idade ================= */}
        {tab === "idade" && ages.length > 0 && (
          <section className="mb-8">
            <PartTitle id="secao-idade" glyph={<HourglassGlyph />} title="Complicações de idade" count={ages.length}>
              Regra opcional de <em>Heróis de Arton</em>. Personagens adultos ou mais velhos precisam escolher uma complicação de idade por faixa etária — ou seja, uma para adultos, duas para maduros, três para velhos e quatro para anciões. Seus efeitos se acumulam!
            </PartTitle>

            {/* Faixas etárias, da mais nova à mais velha */}
            <div className="mb-8">
              <ol className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2" aria-label="Faixas etárias">
                {ageGroups.map((g) => {
                  const n = AGE_COUNT[g.name];
                  return (
                    <li
                      key={g.name}
                      className={`relative rounded-sm border px-3 pt-3 pb-3 ${
                        n ? "border-[rgb(var(--gilt-rgb))]/45 bg-[rgb(var(--bg-card-rgb))]/80" : "border-[rgb(var(--gilt-rgb))]/20 bg-[rgb(var(--bg-card-rgb))]/40"
                      }`}
                    >
                      <p className="font-display text-base font-bold text-amber-950 leading-tight">{g.name}</p>
                      <p className="font-display text-sm font-bold text-heading">{g.age} anos</p>
                      <p className="mt-2 text-[0.9rem] leading-snug text-amber-950/70 italic">{g.modifiers}</p>
                      {n && (
                        <p className="mt-2 inline-flex items-center gap-1.5 font-display text-xs font-bold text-[rgb(var(--gilt-rgb))]" title={`${n} complicação(ões) de idade`}>
                          <span className="flex gap-0.5" aria-hidden="true">
                            {Array.from({ length: n }).map((_, i) => (
                              <span key={i} className="w-2 h-2 rotate-45 bg-[rgb(var(--blood-hi-rgb))]" />
                            ))}
                          </span>
                          {n} de idade
                        </p>
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>

            <Masonry
              items={ages}
              render={(c: AgeComplication) => (
                <FardoCard key={c.name} name={c.name} text={c.effect} origin="Heróis de Arton" highlighted={target === slugify(c.name)} />
              )}
            />
            <p className="mt-6 text-amber-950/70">
              As faixas etárias completas, as idades das raças e como envelhecer estão em{" "}
              <a
                href="#idades"
                onClick={(e) => {
                  e.preventDefault();
                  setRulesStart("idades");
                  rules.onChapter("idades");
                  rules.openRules();
                }}
                className={`underline decoration-dotted decoration-[rgb(var(--gilt-rgb))]/70 underline-offset-4 hover:text-amber-950 ${FOCUS}`}
              >
                Idades Variadas, nas regras
              </a>
              .
            </p>
          </section>
        )}
      </main>

      {rules.open && (
        <RulesModal
          title="Regras de Complicações"
          chapters={CHAPTERS}
          initialChapter={rulesStart ?? rules.initialChapter}
          onChapter={rules.onChapter}
          onClose={() => {
            setRulesStart(null);
            rules.closeRules();
          }}
        />
      )}

      <style jsx global>{`
        .fardo-alvo {
          border-color: rgb(var(--gilt-rgb)) !important;
          box-shadow: 0 0 0 2px rgba(var(--gilt-rgb), 0.55), 0 0 28px rgba(var(--accent-rgb), 0.35);
          animation: fardo-pulso 1.4s ease-in-out 2;
        }
        @keyframes fardo-pulso {
          50% { box-shadow: 0 0 0 4px rgba(var(--gilt-rgb), 0.35), 0 0 36px rgba(var(--accent-rgb), 0.45); }
        }
        @media (prefers-reduced-motion: reduce) {
          .fardo-alvo { animation: none; }
        }
        .rules-age table { width: 100%; }
        .rules-age strong { color: rgb(var(--heading-rgb)); }
      `}</style>

      <SiteFooter />
    </div>
  );
}