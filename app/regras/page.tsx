"use client";

import Link from "next/link";
import { useState, useMemo, useEffect, useRef, useCallback } from "react";
import { ruleSections, specialSituations, objectStats } from "@/data/rules";
import { RuleSection } from "@/types/rule";
import ThemeToggle from "@/components/ThemeToggle";
import { FOCUS, Corners, PageTitle, EmptyResults, SearchGlyph, SiteHeader, SiteFooter, slugify } from "@/components/Grimorio";

/* ------------------------------------------------------------------ */
/* Organização (o conteúdo continua vindo de data/rules sem mudanças)  */
/* ------------------------------------------------------------------ */

/* "Idades Variadas" já tem página própria em Complicações: fica no data, mas não aparece aqui */
const HIDDEN = new Set(["idades-variadas"]);

const GROUPS: { label: string; ids: string[] }[] = [
  { label: "Personagem", ids: ["atributos-basicos", "caracteristicas-basicas", "habilidades-completo"] },
  { label: "Testes", ids: ["testes-gerais", "testes-estendidos"] },
  { label: "Combate e ação", ids: ["combate-completo", "movimentacao", "situacoes-especiais", "quebrando-objetos"] },
  { label: "Opcionais (Heróis de Arton)", ids: ["objetivos-heroicos", "papeis-grupo"] },
];

const VISIBLE = ruleSections.filter((s) => !HIDDEN.has(s.id));
/* Seções novas que entrarem no data aparecem no fim, em "Outras regras" */
const GROUPED = [
  ...GROUPS.map((g) => ({ label: g.label, sections: g.ids.map((id) => VISIBLE.find((s) => s.id === id)).filter((s): s is RuleSection => !!s) })),
  { label: "Outras regras", sections: VISIBLE.filter((s) => !GROUPS.some((g) => g.ids.includes(s.id))) },
].filter((g) => g.sections.length > 0);

/* "Idades Variadas (Opcional - Herois de Arton)" → "Idades Variadas" (o grupo já diz que é opcional) */
const shortTitle = (t: string) => t.replace(/\s*\((Opcional[^)]*|Regras Gerais)\)\s*$/i, "").trim();

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
/* normaliza letra a letra, mantendo as posições do texto original */
const normKeep = (s: string) => Array.from(s, (c) => norm(c).charAt(0) || c).join("");

/* ------------------------------------------------------------------ */
/* Tabelas complementares                                              */
/* ------------------------------------------------------------------ */

const SpecialSituationsTable = ({ data }: { data: typeof specialSituations }) => (
  <div className="overflow-x-auto rounded-sm border border-[rgb(var(--gilt-rgb))]/35 mt-6 bg-[rgb(var(--bg-card-rgb))] font-serif">
    <table className="min-w-full divide-y divide-[rgb(var(--gilt-rgb))]/25">
      <caption className="font-display p-4 md:p-5 text-xl md:text-2xl font-bold text-heading bg-[rgb(var(--bg-card-rgb))] border-b-2 border-[rgb(var(--gilt-rgb))]/30 text-left uppercase tracking-wide">
        Tabela: Situações Especiais
      </caption>
      <thead className="bg-[rgb(var(--bg-edge-rgb))] text-amber-950/80">
        <tr>
          <th className="font-display px-4 py-3 text-left text-xs md:text-sm font-bold uppercase tracking-widest">Condição</th>
          <th className="font-display px-4 py-3 text-left text-xs md:text-sm font-bold uppercase tracking-widest">Modificador</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-[rgb(var(--gilt-rgb))]/10 bg-[rgb(var(--bg-inset-rgb))]">
        <tr className="bg-[rgb(var(--bg-card-rgb))]/50 border-b-2 border-[rgb(var(--gilt-rgb))]/30"><td colSpan={2} className="font-display px-4 py-3 text-xs md:text-sm font-bold text-heading uppercase tracking-widest">O ATACANTE ESTÁ... (no ataque)</td></tr>
        {data.attacker.map((item) => (
          <tr key={item.condition} className="hover:bg-[rgb(var(--bg-card-rgb))]/50 transition-colors">
            <td className="px-4 py-3 text-sm md:text-base text-amber-950/85 font-medium">{item.condition}</td>
            <td className="px-4 py-3 text-sm md:text-base text-heading font-bold">{item.modifier}</td>
          </tr>
        ))}
        <tr className="bg-[rgb(var(--bg-card-rgb))]/50 border-b-2 border-[rgb(var(--gilt-rgb))]/30 border-t-2 border-[rgb(var(--gilt-rgb))]/30"><td colSpan={2} className="font-display px-4 py-3 text-xs md:text-sm font-bold text-heading uppercase tracking-widest">O ALVO ESTÁ... (na defesa)</td></tr>
        {data.target.map((item) => (
          <tr key={item.condition} className="hover:bg-[rgb(var(--bg-card-rgb))]/50 transition-colors">
            <td className="px-4 py-3 text-sm md:text-base text-amber-950/85 font-medium">{item.condition}</td>
            <td className="px-4 py-3 text-sm md:text-base text-heading font-bold">{item.modifier}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const ObjectStatsTable = ({ data }: { data: typeof objectStats }) => (
  <div className="overflow-x-auto rounded-sm border border-[rgb(var(--gilt-rgb))]/35 mt-6 bg-[rgb(var(--bg-card-rgb))] font-serif">
    <table className="min-w-full divide-y divide-[rgb(var(--gilt-rgb))]/25">
      <caption className="font-display p-4 md:p-5 text-xl md:text-2xl font-bold text-heading bg-[rgb(var(--bg-card-rgb))] border-b-2 border-[rgb(var(--gilt-rgb))]/30 text-left uppercase tracking-wide">
        Tabela: Estatísticas de Objetos
      </caption>
      <thead className="bg-[rgb(var(--bg-edge-rgb))] text-amber-950/80">
        <tr>
          <th className="font-display px-4 py-3 text-left text-xs md:text-sm font-bold uppercase tracking-widest">Exemplo</th>
          <th className="font-display px-4 py-3 text-left text-xs md:text-sm font-bold uppercase tracking-widest">Tam.</th>
          <th className="font-display px-4 py-3 text-left text-xs md:text-sm font-bold uppercase tracking-widest">Def</th>
          <th className="font-display px-4 py-3 text-left text-xs md:text-sm font-bold uppercase tracking-widest">RD</th>
          <th className="font-display px-4 py-3 text-left text-xs md:text-sm font-bold uppercase tracking-widest">PV</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-[rgb(var(--gilt-rgb))]/10 bg-[rgb(var(--bg-inset-rgb))] text-sm md:text-base">
        <tr className="bg-[rgb(var(--bg-card-rgb))]/50 border-b-2 border-[rgb(var(--gilt-rgb))]/30"><td colSpan={5} className="font-display px-4 py-3 font-bold text-heading uppercase tracking-widest text-xs md:text-sm">OBJETOS GERAIS</td></tr>
        {data.geral.map((obj) => (
          <tr key={obj.example} className="hover:bg-[rgb(var(--bg-card-rgb))]/50 transition-colors">
            <td className="px-4 py-3 text-amber-950/85 font-medium">{obj.example}</td>
            <td className="px-4 py-3 text-amber-950/70 font-medium">{obj.size}</td>
            <td className="px-4 py-3 text-amber-950/70 font-medium">{obj.def}</td>
            <td className="px-4 py-3 text-amber-950/70 font-medium">{obj.rd}</td>
            <td className="px-4 py-3 text-amber-950/70 font-medium">{obj.pv}</td>
          </tr>
        ))}
        <tr className="bg-[rgb(var(--bg-card-rgb))]/50 border-b-2 border-[rgb(var(--gilt-rgb))]/30 border-t-2 border-[rgb(var(--gilt-rgb))]/30"><td colSpan={5} className="font-display px-4 py-3 font-bold text-heading uppercase tracking-widest text-xs md:text-sm">ARMAS, ARMADURAS E ESCUDOS*</td></tr>
        {data.equipamento.map((item) => (
          <tr key={item.example} className="hover:bg-[rgb(var(--bg-card-rgb))]/50 transition-colors">
            <td colSpan={3} className="px-4 py-3 text-amber-950/85 font-medium">{item.example}</td>
            <td className="px-4 py-3 text-amber-950/70 font-medium">{item.rd}</td>
            <td className="px-4 py-3 text-amber-950/70 font-medium">{item.pv}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <div className="p-4 md:p-5 text-xs md:text-sm text-amber-950/70 bg-[rgb(var(--bg-edge-rgb))]/50 border-t-2 border-[rgb(var(--gilt-rgb))]/30 italic font-medium">
      *Divida por 2 para itens reduzidos, multiplique por 2 para aumentados e por 5 para gigantes.
    </div>
  </div>
);


/* Conteúdo extra que algumas seções exibem depois do texto */
function SectionExtras({ id }: { id: string }) {
  if (id === "situacoes-especiais") return <SpecialSituationsTable data={specialSituations} />;
  if (id === "quebrando-objetos") return <ObjectStatsTable data={objectStats} />;
  if (id === "alvos-areas")
    return (
      <figure className="mt-8 flex flex-col items-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/regras/area.png" alt="Diagrama de Áreas de Efeito" className="w-full max-w-2xl rounded-sm border border-[rgb(var(--gilt-rgb))]/35 bg-white p-3" />
        <figcaption className="mt-3 text-center text-sm italic text-amber-950/60">Diagrama: Tipos de Áreas de Efeito e Posicionamento no Grid.</figcaption>
      </figure>
    );
  return null;
}

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

type Sub = { id: string; label: string };

export default function RegrasPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [texts, setTexts] = useState<Record<string, string>>({});
  const [subs, setSubs] = useState<Record<string, Sub[]>>({});
  const [active, setActive] = useState<string | null>(null);
  const [indexOpen, setIndexOpen] = useState(false);
  const [hits, setHits] = useState(0);
  const [hitIndex, setHitIndex] = useState(0);
  const rangesRef = useRef<Range[]>([]);
  const refs = useRef<Record<string, HTMLElement | null>>({});

  const term = norm(searchTerm.trim());

  /* Lê o texto de cada seção já renderizada (a busca funciona no texto de verdade, inclusive nas tabelas)
     e numera os subtítulos para o índice e os atalhos */
  useEffect(() => {
    const t: Record<string, string> = {};
    const s: Record<string, Sub[]> = {};
    VISIBLE.forEach((sec) => {
      const el = refs.current[sec.id];
      if (!el) return;
      t[sec.id] = norm(el.textContent ?? "");
      const used = new Set<string>();
      s[sec.id] = Array.from(el.querySelectorAll<HTMLElement>(".regra-texto h4")).map((h) => {
        let id = `${sec.id}--${slugify(h.textContent ?? "")}`;
        while (used.has(id)) id += "-2";
        used.add(id);
        h.id = id;
        h.classList.add("scroll-mt-24");
        return { id, label: (h.textContent ?? "").trim() };
      });
    });
    setTexts(t);
    setSubs(s);
  }, []);

  const matches = useMemo(() => {
    if (!term) return new Set(VISIBLE.map((s) => s.id));
    return new Set(VISIBLE.filter((s) => norm(s.title).includes(term) || (texts[s.id] ?? "").includes(term)).map((s) => s.id));
  }, [term, texts]);

  /* Destaque das ocorrências sem mexer no HTML (CSS Custom Highlight API) */
  const paint = useCallback((current: number) => {
    const reg = (globalThis as unknown as { CSS?: { highlights?: Map<string, unknown> } }).CSS?.highlights;
    const HL = (globalThis as unknown as { Highlight?: new (...r: Range[]) => unknown }).Highlight;
    if (!reg || !HL) return;
    const all = rangesRef.current;
    reg.set("regra-busca", new HL(...all));
    if (all[current]) reg.set("regra-atual", new HL(all[current]));
    else reg.delete("regra-atual");
  }, []);

  useEffect(() => {
    const ranges: Range[] = [];
    if (term) {
      VISIBLE.forEach((sec) => {
        const el = refs.current[sec.id];
        if (!el || !matches.has(sec.id)) return;
        const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
        for (let n = walker.nextNode(); n; n = walker.nextNode()) {
          const txt = normKeep(n.textContent ?? "");
          for (let i = txt.indexOf(term); i >= 0; i = txt.indexOf(term, i + term.length)) {
            const r = document.createRange();
            r.setStart(n, i);
            r.setEnd(n, i + term.length);
            ranges.push(r);
          }
        }
      });
    }
    rangesRef.current = ranges;
    setHits(ranges.length);
    setHitIndex(0);
    paint(0);
    if (!ranges.length) {
      const reg = (globalThis as unknown as { CSS?: { highlights?: Map<string, unknown> } }).CSS?.highlights;
      reg?.delete("regra-busca");
      reg?.delete("regra-atual");
    }
  }, [term, matches, paint]);

  const goHit = (i: number) => {
    const all = rangesRef.current;
    if (!all.length) return;
    const k = (i + all.length) % all.length;
    setHitIndex(k);
    paint(k);
    const rect = all[k].getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + rect.top - window.innerHeight / 3, behavior: "smooth" });
  };

  /* Índice: destaca a seção que está na tela */
  useEffect(() => {
    const els = VISIBLE.map((s) => refs.current[s.id]).filter((e): e is HTMLElement => !!e && matches.has(e.dataset.sec ?? ""));
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive((vis[0].target as HTMLElement).dataset.sec ?? null);
      },
      { rootMargin: "-15% 0px -70% 0px" }
    );
    els.forEach((e) => obs.observe(e));
    return () => obs.disconnect();
  }, [matches]);

  /* Link com âncora (/regras#combate-completo) rola até a seção ao abrir */
  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.replace("#", ""));
    if (!hash) return;
    const t = window.setTimeout(() => document.getElementById(hash)?.scrollIntoView({ block: "start" }), 400);
    return () => window.clearTimeout(t);
  }, []);

  const visibleCount = matches.size;

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">

      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      {/* Texto das regras: estilos no padrão do site para as marcações que vêm do data (sem alterar o data) */}
      <style>{`
        ::highlight(regra-busca){background-color:rgba(var(--gilt-rgb),.35);color:inherit}
        ::highlight(regra-atual){background-color:rgba(var(--blood-hi-rgb),.55);color:inherit}
        .regra-texto{color:rgba(var(--ink-rgb),.9);font-size:1.0625rem;line-height:1.7}
        @media(min-width:640px){.regra-texto{font-size:1.125rem}}
        .regra-texto p{margin:.75rem 0}
        .regra-texto h4{font-family:var(--font-cinzel),Cambria,serif;font-weight:700;font-size:1.2rem;color:rgb(var(--heading-rgb));margin:2rem 0 .75rem;padding-bottom:.4rem;border-bottom:1px solid rgba(var(--gilt-rgb),.3);letter-spacing:.02em}
        .regra-texto h5{font-family:var(--font-cinzel),Cambria,serif;font-weight:700;color:rgb(var(--gilt-rgb));margin:1.25rem 0 .4rem}
        .regra-texto strong{color:rgb(var(--heading-rgb));font-weight:600}
        .regra-texto ul{list-style:none;margin:.75rem 0;padding-left:0}
        .regra-texto ul>li{position:relative;padding-left:1.4rem;margin:.45rem 0}
        .regra-texto ul>li::before{content:"◆";position:absolute;left:.1rem;top:.15em;font-size:.6rem;color:rgb(var(--gilt-rgb))}
        .regra-texto blockquote{margin:1rem 0;padding:.75rem 1rem;border:1px solid rgba(var(--gilt-rgb),.25);border-radius:2px;background:rgba(var(--bg-inset-rgb),.6);box-shadow:inset 3px 0 0 rgb(var(--blood-hi-rgb));font-style:italic}
        .regra-texto table{width:100%;border-collapse:collapse}
        .regra-texto th{font-family:var(--font-cinzel),Cambria,serif;font-size:.75rem;letter-spacing:.08em;text-transform:uppercase}
        .regra-texto .text-red-800,.regra-texto .text-red-700,.regra-texto .text-red-900{color:rgb(var(--heading-rgb))}
        .regra-texto [class*="border-amber-900"],.regra-texto [class*="divide-amber-900"]>*{border-color:rgba(var(--gilt-rgb),.25)}
        .regra-texto [class*="rounded-xl"],.regra-texto [class*="rounded-lg"]{border-radius:3px}
        .regra-texto [class*="shadow-md"],.regra-texto [class*="shadow-sm"]{box-shadow:none}
        .regra-texto img{background:#fff;padding:.5rem;mix-blend-mode:normal;filter:none}
      `}</style>

      <SiteHeader current="Regras do Jogo" themeToggle={<ThemeToggle />} />

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Regras do Jogo</PageTitle>

        {/* Busca no texto: filtra as seções e destaca cada ocorrência */}
        <div className="mb-8">
          <div className="relative">
            <label htmlFor="busca-regras" className="sr-only">Buscar nas regras</label>
            <input
              id="busca-regras"
              type="search"
              placeholder="Buscar qualquer palavra das regras (ex.: flanquear, crítico, terreno difícil)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && hits) {
                  e.preventDefault();
                  goHit(hitIndex + (e.shiftKey ? -1 : 1));
                }
              }}
              className="w-full pl-5 pr-12 py-3 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/35 rounded text-base text-amber-950/90 placeholder-amber-900/45 focus:outline-none focus:border-[rgb(var(--gilt-rgb))] focus:ring-1 focus:ring-[rgb(var(--accent-rgb))]/50 transition-colors"
            />
            <SearchGlyph className="absolute right-4 top-1/2 -translate-y-1/2 text-[rgb(var(--gilt-rgb))]/70 pointer-events-none" />
          </div>
          {term && (
            <div className="mt-2 flex flex-wrap items-center gap-3 text-[0.95rem] text-amber-950/75">
              <span>
                {hits ? (
                  <>
                    <b className="text-heading">{hits}</b> {hits === 1 ? "ocorrência" : "ocorrências"} em {visibleCount} {visibleCount === 1 ? "seção" : "seções"}
                  </>
                ) : (
                  "Nenhuma ocorrência"
                )}
              </span>
              {hits > 0 && (
                <span className="flex items-center gap-1.5">
                  <button type="button" onClick={() => goHit(hitIndex - 1)} className={`rpg-btn px-2.5 py-1 text-xs ${FOCUS}`} aria-label="Ocorrência anterior">
                    ‹ Anterior
                  </button>
                  <span className="font-display text-xs font-bold text-amber-950/60 tabular-nums">
                    {hitIndex + 1}/{hits}
                  </span>
                  <button type="button" onClick={() => goHit(hitIndex + 1)} className={`rpg-btn px-2.5 py-1 text-xs ${FOCUS}`} aria-label="Próxima ocorrência">
                    Próxima ›
                  </button>
                  <span className="hidden sm:inline text-xs text-amber-950/50">(Enter / Shift+Enter)</span>
                </span>
              )}
            </div>
          )}
        </div>

        <div className="lg:grid lg:grid-cols-[16rem_1fr] lg:gap-8 mb-16">
          {/* Índice: fixo no computador, recolhível no celular */}
          <aside className="mb-5 lg:mb-0">
            <div className="lg:sticky lg:top-6 rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/50">
              <button
                type="button"
                aria-expanded={indexOpen}
                onClick={() => setIndexOpen((o) => !o)}
                className={`lg:hidden w-full flex items-center justify-between gap-3 px-4 py-3 font-display text-sm font-bold tracking-wide ${FOCUS}`}
              >
                <span>Índice das regras</span>
                <span className={`text-xs transition-transform ${indexOpen ? "rotate-180" : ""}`} aria-hidden="true">▼</span>
              </button>
              <nav aria-label="Índice das regras" className={`${indexOpen ? "block" : "hidden"} lg:block px-2 pb-3 pt-2 lg:max-h-[calc(100vh-4rem)] lg:overflow-y-auto border-t lg:border-t-0 border-[rgb(var(--gilt-rgb))]/20`}>
                {GROUPED.map((g) => {
                  const list = g.sections.filter((s) => matches.has(s.id));
                  if (!list.length) return null;
                  return (
                    <div key={g.label} className="mb-2">
                      <p className="px-2.5 pt-2 pb-1 font-display text-[11px] font-bold uppercase tracking-widest text-[rgb(var(--gilt-rgb))]">{g.label}</p>
                      <ol className="space-y-0.5">
                        {list.map((s) => (
                          <li key={s.id}>
                            <a
                              href={`#${s.id}`}
                              onClick={() => setIndexOpen(false)}
                              className={`block border-l-2 pl-2.5 pr-1 py-1 text-[0.95rem] leading-snug transition-colors ${FOCUS} ${
                                active === s.id ? "border-[rgb(var(--gilt-rgb))] text-heading font-semibold" : "border-transparent text-amber-950/75 hover:text-amber-950"
                              }`}
                            >
                              {shortTitle(s.title)}
                            </a>
                            {/* Subtítulos da seção que está na tela */}
                            {active === s.id && (subs[s.id]?.length ?? 0) > 1 && (
                              <ol className="ml-3 mt-0.5 mb-1 border-l border-[rgb(var(--gilt-rgb))]/20">
                                {subs[s.id].map((h) => (
                                  <li key={h.id}>
                                    <a
                                      href={`#${h.id}`}
                                      onClick={() => setIndexOpen(false)}
                                      className={`block pl-3 py-0.5 text-[0.85rem] leading-snug text-amber-950/65 hover:text-amber-950 transition-colors ${FOCUS}`}
                                    >
                                      {h.label}
                                    </a>
                                  </li>
                                ))}
                              </ol>
                            )}
                          </li>
                        ))}
                      </ol>
                    </div>
                  );
                })}
                <p className="mt-3 mx-2.5 pt-3 border-t border-[rgb(var(--gilt-rgb))]/15 text-[0.85rem] text-amber-950/60">
                  Idades variadas e complicações de idade estão em{" "}
                  <Link href="/complicacoes" className="text-heading underline decoration-dotted underline-offset-2 hover:decoration-solid">
                    Complicações
                  </Link>
                  .
                </p>
              </nav>
            </div>
          </aside>

          {/* Seções: sempre renderizadas (a busca lê o texto delas); as que não batem ficam escondidas */}
          <div className="min-w-0">
            {visibleCount === 0 && <EmptyResults>Nenhuma regra encontrada com esse termo.</EmptyResults>}
            {GROUPED.map((g) => {
              const anyVisible = g.sections.some((s) => matches.has(s.id));
              return (
                <section key={g.label} className={anyVisible ? "mb-10" : "hidden"}>
                  <div className="flex items-center gap-3 mb-4">
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-[rgb(var(--gilt-rgb))] tracking-wide">{g.label}</h2>
                    <div className="h-px flex-1 bg-gradient-to-r from-[rgb(var(--gilt-rgb))]/45 to-transparent" />
                  </div>
                  <div className="space-y-6">
                    {g.sections.map((s) => (
                      <article
                        key={s.id}
                        id={s.id}
                        data-sec={s.id}
                        ref={(el) => {
                          refs.current[s.id] = el;
                        }}
                        hidden={!matches.has(s.id)}
                        className="rpg-frame card-grain group relative rounded-sm bg-[rgb(var(--bg-card-rgb))] px-4 sm:px-7 pt-5 pb-6 scroll-mt-24"
                      >
                        <Corners className="opacity-40 group-hover:opacity-90 transition-opacity" />
                        <div className="relative z-[2]">
                          <h3 className="font-display text-2xl sm:text-3xl font-bold text-heading tracking-wide leading-tight">
                            <a href={`#${s.id}`} className={`hover:underline decoration-[rgb(var(--gilt-rgb))]/50 underline-offset-4 rounded-sm ${FOCUS}`}>
                              {shortTitle(s.title)}
                            </a>
                          </h3>
                          {(subs[s.id]?.length ?? 0) > 1 && (
                            <nav aria-label={`Tópicos de ${shortTitle(s.title)}`} className="mt-3 flex flex-wrap items-center gap-1.5">
                              <span className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/50 mr-1">Tópicos</span>
                              {subs[s.id].map((h) => (
                                <a
                                  key={h.id}
                                  href={`#${h.id}`}
                                  className={`rounded-sm border border-[rgb(var(--gilt-rgb))]/25 px-2 py-0.5 text-[0.9rem] text-amber-950/80 hover:border-[rgb(var(--gilt-rgb))]/70 hover:text-amber-950 transition-colors ${FOCUS}`}
                                >
                                  {h.label}
                                </a>
                              ))}
                            </nav>
                          )}
                          <div className="regra-texto mt-2">
                            {s.content}
                            <SectionExtras id={s.id} />
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}