"use client";

import { useState, useMemo, useEffect, type ReactNode } from "react";
import { skills } from "@/data/pericias";
import { Skill, SkillFunction } from "@/types/skill";
import ThemeToggle from "@/components/ThemeToggle";
import {
  FOCUS,
  Corners,
  PageTitle,
  ResultsHeading,
  EmptyResults,
  SearchGlyph,
  OpenBookGlyph,
  RulesModal,
  useRulesModal,
  SiteHeader,
  SiteFooter,
  slugify,
  type RuleChapter,
} from "@/components/Grimorio";

/* ------------------------------------------------------------------ */
/* Dados derivados (o texto das perícias não é alterado)              */
/* ------------------------------------------------------------------ */

const ATTR_ORDER = ["For", "Des", "Con", "Int", "Sab", "Car"];
const ATTR_NAME: Record<string, string> = { For: "Força", Des: "Destreza", Con: "Constituição", Int: "Inteligência", Sab: "Sabedoria", Car: "Carisma" };

const nameOf = (s: Skill) => s.name.trim();
const anchorOf = (s: Skill) => `pericia-${slugify(nameOf(s))}`;

const SORTED = [...skills].sort((a, b) => nameOf(a).localeCompare(nameOf(b), "pt-BR"));
const ATTRS = ATTR_ORDER.filter((a) => skills.some((s) => s.attribute.trim() === a));
const ATTR_COUNT = Object.fromEntries(ATTRS.map((a) => [a, skills.filter((s) => s.attribute.trim() === a).length]));

/* "Amortecer Queda (CD 15, Apenas Treinado)" → título "Amortecer Queda" e etiquetas "CD 15", "Apenas Treinado" */
const splitTitle = (title: string) => {
  const m = title.trim().match(/^(.*?)\s*\(([^)]*)\)\s*$/);
  return m ? { base: m[1], tags: m[2].split(/\s*,\s*/).filter(Boolean) } : { base: title.trim(), tags: [] as string[] };
};

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

const matchesSkill = (s: Skill, term: string) =>
  !term ||
  norm(s.name).includes(term) ||
  norm(s.description).includes(term) ||
  s.functions.some((f) => norm(f.title).includes(term) || norm(f.description).includes(term) || norm(f.footer ?? "").includes(term));

/* ------------------------------------------------------------------ */
/* Destaque do termo buscado (ignora acentos)                          */
/* ------------------------------------------------------------------ */

function Highlight({ text, term }: { text: string; term: string }) {
  if (!term) return <>{text}</>;
  /* normaliza letra a letra para manter as posições iguais às do texto original */
  const n = Array.from(text, (c) => norm(c).charAt(0) || c).join("");
  const parts: ReactNode[] = [];
  let i = 0;
  let k = 0;
  while (true) {
    const j = n.indexOf(term, i);
    if (j < 0) break;
    if (j > i) parts.push(text.slice(i, j));
    parts.push(
      <mark key={k++} className="rounded-sm bg-[rgb(var(--gilt-rgb))]/35 text-inherit px-0.5">
        {text.slice(j, j + term.length)}
      </mark>
    );
    i = j + term.length;
  }
  parts.push(text.slice(i));
  return <>{parts}</>;
}

/* ------------------------------------------------------------------ */
/* Regras de Perícias (texto preservado)                               */
/* ------------------------------------------------------------------ */

const INTRO = "Perícias medem suas capacidades mundanas. São usadas para realizar todo tipo de façanha, de saltar sobre um desfiladeiro a acertar um monstro com sua espada e decifrar um pergaminho antigo.";

const CHAPTERS: RuleChapter[] = [
  {
    id: "escolhendo-pericias",
    chip: "Escolhendo",
    title: "Escolhendo Perícias",
    content: () => (
      <>
        <p>Ao escolher sua classe, você recebe um número de perícias treinadas (ou seja, nas quais é mais competente). Você também recebe um número de perícias treinadas igual à sua Inteligência. Perícias ganhas por Inteligência não precisam pertencer à lista de sua classe. Você pode ganhar novas perícias treinadas com o poder Treinamento em Perícia ou aumentando sua Inteligência (exceto aumentos temporários).</p>
      </>
    ),
  },
  {
    id: "usando-pericias",
    chip: "Usando",
    title: "Usando Perícias",
    content: () => (
      <>
        <p>A descrição de cada perícia explica o que você pode fazer com ela, junto com exemplos de usos e suas respectivas regras. Testes de perícia seguem a mecânica básica do jogo.</p>
      </>
    ),
  },
  {
    id: "valor-de-pericia",
    chip: "Valor",
    title: "Valor de Perícia",
    content: () => (
      <>
        <p>Quando faz um teste de perícia, você soma seu valor de perícia ao resultado do 1d20. Esse número é uma medida de sua competência com a perícia em questão. Ele é igual à metade do seu nível (arredondado para baixo) + o atributo-chave da perícia (veja a seguir). Nas perícias treinadas, você recebe um bônus de +2. No 7º nível, esse bônus aumenta para +4. No 15º nível, aumenta para +6. Por exemplo, um personagem de 3º nível com Força 4 terá um valor de +5 nas perícias baseadas em Força, no caso, Atletismo e Luta (+1 da metade do nível, +4 da Força). Se for treinado numa dessas perícias, seu valor com ela será +7 (+1 da metade do nível, +4 de Força, +2 do treinamento).</p>
        <div className="rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-card-rgb))]/50 px-4 py-3 shadow-[inset_3px_0_0_rgb(var(--blood-hi-rgb))]">
          <p className="font-semibold italic text-amber-950">Valor de Perícia = Metade do Nível + Atributo-chave + Bônus de Treinamento (se for treinado)*</p>
          <p className="mt-2 text-[0.95rem] text-amber-950/70">*O bônus de treinamento é +2 do 1º ao 6º níveis, +4 do 7º ao 14º níveis e +6 do 15º nível em diante.</p>
        </div>
      </>
    ),
  },
  {
    id: "atributo-chave",
    chip: "Atributo-chave",
    title: "Atributo-Chave",
    content: () => (
      <>
        <p>O atributo usado com a perícia. Por exemplo, Diplomacia envolve lábia e capacidade de argumentação, por isso seu atributo-chave é Carisma. Já Conhecimento envolve estudo e memória, por isso seu atributo-chave é Inteligência. O atributo-chave afeta seu valor de perícia (veja acima).</p>
      </>
    ),
  },
  {
    id: "treinamento-e-testes",
    chip: "Treinamento",
    title: "Treinamento e testes",
    content: () => (
      <>
        <p>Algumas perícias só podem ser usadas quando você é treinado nelas. Por exemplo, se você não é treinado em Ladinagem, não tem o conhecimento necessário para desarmar uma armadilha, independentemente de seu nível ou Destreza. Quando a palavra “treinada” aparece após o nome da perícia, você só poderá usá-la se for treinado nela. Além disso, algumas perícias possuem usos específicos que exigem treinamento.</p>
      </>
    ),
  },
  {
    id: "penalidade-de-armadura",
    chip: "Armadura",
    title: "Penalidade de Armadura",
    content: () => (
      <>
        <p>Algumas perícias exigem liberdade de movimento. Quando a palavra “armadura” aparece após o nome da perícia, você sofrerá uma penalidade nos testes dela se estiver usando armadura ou escudo.</p>
      </>
    ),
  },
];

const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

/* ------------------------------------------------------------------ */
/* Peças visuais                                                       */
/* ------------------------------------------------------------------ */

function AttrSeal({ attr, size = "md" }: { attr: string; size?: "sm" | "md" }) {
  return (
    <span
      title={ATTR_NAME[attr] ?? attr}
      className={`grid place-items-center shrink-0 rounded-full border border-[rgb(var(--gilt-rgb))]/60 bg-[rgb(var(--bg-inset-rgb))] font-display font-bold text-[rgb(var(--gilt-rgb))] uppercase ${
        size === "sm" ? "w-8 h-8 text-[10px] tracking-wide" : "w-12 h-12 text-xs tracking-wider"
      }`}
    >
      {attr}
    </span>
  );
}

function TrainedGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M12 3l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.3 6.8 19l1-5.8L3.6 9.1l5.8-.8z" />
    </svg>
  );
}

function ArmorGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z" />
    </svg>
  );
}

function Tag({ tone, children }: { tone: "gilt" | "blood" | "plain"; children: ReactNode }) {
  const cls =
    tone === "gilt"
      ? "border-[rgb(var(--gilt-rgb))]/55 bg-[rgb(var(--gilt-rgb))]/10 text-[rgb(var(--gilt-rgb))]"
      : tone === "blood"
      ? "border-[rgb(var(--heading-rgb))]/45 text-heading"
      : "border-[rgb(var(--gilt-rgb))]/30 text-amber-950/75";
  return <span className={`inline-flex items-center gap-1 rounded-sm border px-1.5 py-0.5 font-display text-[11px] font-bold tracking-wide whitespace-nowrap ${cls}`}>{children}</span>;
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

/* Uma forma de usar a perícia, no estilo do livro: "Título. Texto…" */
function SkillUse({ use, term, anchor }: { use: SkillFunction; term: string; anchor: string }) {
  const { base, tags } = splitTitle(use.title);
  return (
    <div id={anchor} className="scroll-mt-24 rounded-sm border border-[rgb(var(--gilt-rgb))]/20 bg-[rgb(var(--bg-inset-rgb))]/55 px-4 py-3">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-1">
        <h4 className="font-display text-base sm:text-lg font-bold text-heading tracking-wide leading-snug">
          <Highlight text={base} term={term} />
        </h4>
        {tags.map((t) => (
          <Tag key={t} tone={/treinad/i.test(t) ? "blood" : "plain"}>
            <Highlight text={t} term={term} />
          </Tag>
        ))}
      </div>
      <p className="text-amber-950/90 text-[1.0625rem] leading-[1.65]">
        <Highlight text={use.description} term={term} />
      </p>
      {use.table && (
        <div className="mt-3 overflow-x-auto rounded-sm border border-[rgb(var(--gilt-rgb))]/30">
          <table className="w-full text-left border-collapse text-[0.95rem]">
            <thead>
              <tr className="bg-[rgb(var(--bg-card-rgb))] border-b border-[rgb(var(--gilt-rgb))]/40">
                {use.table.headers.map((h, i) => (
                  <th key={i} scope="col" className="px-3 py-2 font-display text-xs font-bold uppercase tracking-widest text-amber-950/75">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {use.table.rows.map((row, r) => (
                <tr key={r} className={`border-b border-[rgb(var(--gilt-rgb))]/10 last:border-b-0 ${r % 2 ? "bg-[rgb(var(--bg-card-rgb))]/40" : ""}`}>
                  {row.map((cell, c) => (
                    <td key={c} className={`px-3 py-1.5 align-top text-amber-950/90 ${c === 0 ? "font-semibold whitespace-nowrap" : ""}`}>
                      <Highlight text={cell} term={term} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {use.footer && (
        <p className="mt-3 text-amber-950/90 text-[1.0625rem] leading-[1.65]">
          <Highlight text={use.footer} term={term} />
        </p>
      )}
    </div>
  );
}

/* Verbete completo da perícia */
function SkillEntry({ skill, term }: { skill: Skill; term: string }) {
  const id = anchorOf(skill);
  const attr = skill.attribute.trim();
  return (
    <article id={id} className="rpg-frame card-grain group relative rounded-sm bg-[rgb(var(--bg-card-rgb))] px-4 sm:px-6 pt-5 pb-5 scroll-mt-24">
      <Corners className="opacity-40 group-hover:opacity-90 transition-opacity" />
      <div className="relative z-[2]">
        <header className="flex items-start gap-3 sm:gap-4 mb-3">
          <AttrSeal attr={attr} />
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-heading tracking-wide leading-tight">
              <a href={`#${id}`} className={`hover:underline decoration-[rgb(var(--gilt-rgb))]/50 underline-offset-4 rounded-sm ${FOCUS}`}>
                <Highlight text={nameOf(skill)} term={term} />
              </a>
            </h2>
            <p className="mt-1.5 flex flex-wrap gap-1.5">
              <Tag tone="plain">{ATTR_NAME[attr] ?? attr}</Tag>
              {skill.trainedOnly && (
                <Tag tone="blood">
                  <TrainedGlyph className="w-3 h-3" />
                  Somente treinada
                </Tag>
              )}
              {skill.armorPenalty && (
                <Tag tone="gilt">
                  <ArmorGlyph className="w-3 h-3" />
                  Penalidade de armadura
                </Tag>
              )}
            </p>
          </div>
        </header>

        <p className="text-amber-950/85 text-[1.0625rem] sm:text-lg leading-[1.7]">
          <Highlight text={skill.description} term={term} />
        </p>

        {skill.functions.length > 1 && (
          <nav aria-label={`Usos de ${nameOf(skill)}`} className="mt-3 flex flex-wrap items-center gap-1.5">
            <span className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/50 mr-1">Usos</span>
            {skill.functions.map((f, i) => (
              <a
                key={i}
                href={`#${id}-uso-${i}`}
                className={`rounded-sm border border-[rgb(var(--gilt-rgb))]/25 px-2 py-0.5 text-[0.9rem] text-amber-950/80 hover:border-[rgb(var(--gilt-rgb))]/70 hover:text-amber-950 transition-colors ${FOCUS}`}
              >
                {splitTitle(f.title).base}
              </a>
            ))}
          </nav>
        )}

        {skill.functions.length > 0 && (
          <div className="mt-4 space-y-3">
            {skill.functions.map((f, i) => (
              <SkillUse key={i} use={f} term={term} anchor={`${id}-uso-${i}`} />
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export default function PericiasPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [attrs, setAttrs] = useState<string[]>([]);
  const [onlyTrained, setOnlyTrained] = useState(false);
  const [onlyArmor, setOnlyArmor] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [indexOpen, setIndexOpen] = useState(false);
  const rules = useRulesModal(CHAPTER_IDS);

  const term = norm(searchTerm.trim());

  const filtered = useMemo(
    () =>
      SORTED.filter(
        (s) =>
          matchesSkill(s, term) &&
          (attrs.length === 0 || attrs.includes(s.attribute.trim())) &&
          (!onlyTrained || s.trainedOnly) &&
          (!onlyArmor || s.armorPenalty)
      ),
    [term, attrs, onlyTrained, onlyArmor]
  );

  const filtersOn = attrs.length > 0 || onlyTrained || onlyArmor;

  /* Índice lateral: destaca a perícia que está na tela */
  useEffect(() => {
    const els = filtered.map((s) => document.getElementById(anchorOf(s))).filter((e): e is HTMLElement => !!e);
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

  /* Link com âncora (/pericias#pericia-furtividade) rola até a perícia ao abrir */
  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.replace("#", ""));
    if (!hash || CHAPTER_IDS.includes(hash)) return;
    const t = window.setTimeout(() => document.getElementById(hash)?.scrollIntoView({ block: "start" }), 300);
    return () => window.clearTimeout(t);
  }, []);

  const toggleAttr = (a: string) => setAttrs((p) => (p.includes(a) ? p.filter((x) => x !== a) : [...p, a]));

  const IndexList = ({ onPick }: { onPick?: () => void }) => (
    <ol className="space-y-0.5">
      {filtered.map((s) => {
        const id = anchorOf(s);
        return (
          <li key={s.id}>
            <a
              href={`#${id}`}
              onClick={onPick}
              className={`flex items-center gap-2 border-l-2 pl-2.5 pr-1 py-1 text-[0.95rem] leading-snug transition-colors ${FOCUS} ${
                active === id ? "border-[rgb(var(--gilt-rgb))] text-heading font-semibold" : "border-transparent text-amber-950/75 hover:text-amber-950"
              }`}
            >
              <span className="flex-1 min-w-0 truncate">{nameOf(s)}</span>
              {s.trainedOnly && <TrainedGlyph className="w-3 h-3 shrink-0 text-heading/80" />}
              {s.armorPenalty && <ArmorGlyph className="w-3 h-3 shrink-0 text-[rgb(var(--gilt-rgb))]" />}
              <span className="w-7 shrink-0 text-right font-display text-[10px] font-bold uppercase text-amber-950/50">{s.attribute.trim()}</span>
            </a>
          </li>
        );
      })}
    </ol>
  );

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">

      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      <SiteHeader current="Perícias" themeToggle={<ThemeToggle />} />

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Perícias</PageTitle>

        {/* Busca e regras */}
        <div className="mb-4 flex flex-col md:flex-row gap-3 w-full">
          <div className="relative flex-1">
            <label htmlFor="busca-pericias" className="sr-only">Buscar perícia</label>
            <input
              id="busca-pericias"
              type="search"
              placeholder="Buscar por perícia, uso ou qualquer palavra (ex.: fintar, CD 20, queda)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-5 pr-12 py-3 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/35 rounded text-base text-amber-950/90 placeholder-amber-900/45 focus:outline-none focus:border-[rgb(var(--gilt-rgb))] focus:ring-1 focus:ring-[rgb(var(--accent-rgb))]/50 transition-colors"
            />
            <SearchGlyph className="absolute right-4 top-1/2 -translate-y-1/2 text-[rgb(var(--gilt-rgb))]/70 pointer-events-none" />
          </div>
          <button type="button" onClick={rules.openRules} className={`rpg-btn shrink-0 px-4 py-3 text-sm ${FOCUS}`}>
            <OpenBookGlyph className="text-[rgb(var(--gilt-rgb))]" />
            Ler regras
          </button>
        </div>

        {/* Filtros */}
        <div className="mb-8 rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/50 px-4 py-3.5 md:px-5 flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-6">
          <div role="group" aria-label="Atributo-chave" className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-display text-sm font-bold text-[rgb(var(--gilt-rgb))] tracking-wide">Atributo</span>
            {ATTRS.map((a) => (
              <Chip key={a} active={attrs.includes(a)} onClick={() => toggleAttr(a)}>
                {ATTR_NAME[a]}
                <span className="text-xs text-amber-950/50">{ATTR_COUNT[a]}</span>
              </Chip>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <Chip active={onlyTrained} onClick={() => setOnlyTrained((v) => !v)}>
              <TrainedGlyph className="w-3.5 h-3.5 text-heading" />
              Somente treinada
            </Chip>
            <Chip active={onlyArmor} onClick={() => setOnlyArmor((v) => !v)}>
              <ArmorGlyph className="w-3.5 h-3.5 text-[rgb(var(--gilt-rgb))]" />
              Penalidade de armadura
            </Chip>
            {filtersOn && (
              <button
                type="button"
                onClick={() => {
                  setAttrs([]);
                  setOnlyTrained(false);
                  setOnlyArmor(false);
                }}
                className={`ml-1 font-display text-sm font-bold text-amber-950/70 hover:text-amber-950 underline decoration-dotted underline-offset-4 ${FOCUS}`}
              >
                Limpar
              </button>
            )}
          </div>
        </div>

        <ResultsHeading>
          {filtered.length} {filtered.length === 1 ? "Perícia Encontrada" : "Perícias Encontradas"}
        </ResultsHeading>

        {filtered.length === 0 ? (
          <EmptyResults>Nenhuma perícia encontrada com os filtros aplicados.</EmptyResults>
        ) : (
          <div className="lg:grid lg:grid-cols-[15rem_1fr] lg:gap-8 mb-16">
            {/* Índice: fixo no computador, recolhível no celular */}
            <aside className="mb-5 lg:mb-0">
              <div className="lg:sticky lg:top-6 rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/50">
                <button
                  type="button"
                  aria-expanded={indexOpen}
                  onClick={() => setIndexOpen((o) => !o)}
                  className={`lg:hidden w-full flex items-center justify-between gap-3 px-4 py-3 font-display text-sm font-bold tracking-wide ${FOCUS}`}
                >
                  <span>Índice de perícias</span>
                  <span className={`text-xs transition-transform ${indexOpen ? "rotate-180" : ""}`} aria-hidden="true">▼</span>
                </button>
                <p className="hidden lg:block px-4 pt-3 pb-1 font-display text-xs font-bold uppercase tracking-widest text-[rgb(var(--gilt-rgb))]">Índice</p>
                <div className={`${indexOpen ? "block" : "hidden"} lg:block px-2 pb-3 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto border-t lg:border-t-0 border-[rgb(var(--gilt-rgb))]/20 pt-2 lg:pt-0`}>
                  <IndexList onPick={() => setIndexOpen(false)} />
                  <p className="mt-3 px-2.5 flex flex-wrap gap-x-3 gap-y-1 text-xs text-amber-950/55">
                    <span className="inline-flex items-center gap-1"><TrainedGlyph className="w-3 h-3 text-heading/80" /> só treinada</span>
                    <span className="inline-flex items-center gap-1"><ArmorGlyph className="w-3 h-3 text-[rgb(var(--gilt-rgb))]" /> armadura</span>
                  </p>
                </div>
              </div>
            </aside>

            {/* Verbetes completos */}
            <div className="min-w-0 space-y-6">
              {filtered.map((s) => (
                <SkillEntry key={s.id} skill={s} term={term} />
              ))}
            </div>
          </div>
        )}
      </main>

      {/* ================= Modal: Regras de Perícias ================= */}
      {rules.open && (
        <RulesModal
          title="Regras de Perícias"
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