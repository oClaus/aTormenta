"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Dices, Flame, Hammer, Snowflake, Trash2, Zap } from "lucide-react";
import { runas } from "@/data/runas";
import type { Runa, RunaElemento } from "@/types/runa";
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
  SiteFooter,
  type RuleChapter,
} from "@/components/Grimorio";

/* ------------------------------------------------------------------ */
/* Elementos                                                           */
/* ------------------------------------------------------------------ */

const ELEMENTOS: Record<RunaElemento, { nome: string; plural: string; cor: string; icon: typeof Flame }> = {
  gelo: { nome: "Gelo", plural: "Runas de Gelo", cor: "14,147,184", icon: Snowflake },
  fogo: { nome: "Fogo", plural: "Runas de Fogo", cor: "217,83,30", icon: Flame },
  ar: { nome: "Ar", plural: "Runas de Ar", cor: "139,92,246", icon: Zap },
};
const ORDEM: RunaElemento[] = ["gelo", "fogo", "ar"];

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/* ------------------------------------------------------------------ */
/* Informações derivadas do texto (o texto em si não muda)             */
/* ------------------------------------------------------------------ */

type Arma = "corpo" | "arremesso" | "disparo" | "perfuracao";
const ARMAS: Record<Arma, string> = {
  corpo: "Corpo a corpo",
  arremesso: "Arremesso",
  disparo: "Disparo",
  perfuracao: "Perfuração",
};

/** "Esta runa só pode ser infundida em…" */
function restricao(r: Runa): Arma | null {
  const m = r.description.match(/só pode ser infundida em (?:uma |umas )?(armas? [^.]+)\./i);
  if (!m) return null;
  const t = norm(m[1]);
  if (t.includes("arremesso")) return "arremesso";
  if (t.includes("disparo")) return "disparo";
  if (t.includes("perfuracao")) return "perfuracao";
  if (t.includes("corpo a corpo")) return "corpo";
  return null;
}

/** custo base em PM (primeiro "N PM" do texto) e ação */
function custo(r: Runa): { pm: string | null; acao: string | null } {
  const d = r.description;
  const pm = d.match(/gastar (?:uma ação (?:padrão|completa) e )?(\d+) PM/i)?.[1] ?? (/igual à 1 \+/.test(d) ? "1+" : null);
  const acao = /ação completa/i.test(d) ? "Completa" : /ação padrão/i.test(d) ? "Padrão" : /ação livre/i.test(d) ? "Livre" : /reação/i.test(d) ? "Reação" : null;
  return { pm: pm ?? (/pagando seu custo normal|custo dessa magia/i.test(d) ? "magia" : null), acao };
}

/** separa a frase de acúmulo ("Para cada runa adicional…" / "Cada runa adicional…") */
function partes(d: string): [string, string] {
  const i = d.search(/(?:Para cada|Cada) runa adicional/);
  return i < 0 ? [d, ""] : [d.slice(0, i).trimEnd(), d.slice(i)];
}

/* links para magias e poderes citados */
const LINKS: [RegExp, string][] = [
  [/Sopro das Uivantes/, "/magias#sopro-das-uivantes"],
  [/Explosão de Chamas/, "/magias#explosao-de-chamas"],
  [/Toque Chocante/, "/magias#toque-chocante"],
  [/Tornado de Dor/, "/poderes/guerreiro#Tornado%20de%20Dor"],
];

function Mark({ text, term }: { text: string; term: string }) {
  if (!term) return <>{text}</>;
  const i = norm(text).indexOf(term);
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <mark className="rounded-sm bg-[rgb(var(--accent-rgb))]/25 px-0.5 text-inherit">{text.slice(i, i + term.length)}</mark>
      <Mark text={text.slice(i + term.length)} term={term} />
    </>
  );
}

function Texto({ text, term }: { text: string; term: string }) {
  const out: ReactNode[] = [];
  let rest = text;
  let k = 0;
  while (rest) {
    let best: { i: number; len: number; href: string } | null = null;
    for (const [re, href] of LINKS) {
      const m = rest.match(re);
      if (m && m.index !== undefined && (!best || m.index < best.i)) best = { i: m.index, len: m[0].length, href };
    }
    if (!best) {
      out.push(<Mark key={k++} text={rest} term={term} />);
      break;
    }
    if (best.i > 0) out.push(<Mark key={k++} text={rest.slice(0, best.i)} term={term} />);
    out.push(
      <Link key={k++} href={best.href} className="italic font-semibold text-heading underline decoration-dotted decoration-[rgb(var(--gilt-rgb))]/60 underline-offset-4 hover:decoration-solid">
        <Mark text={rest.slice(best.i, best.i + best.len)} term={term} />
      </Link>
    );
    rest = rest.slice(best.i + best.len);
  }
  return <>{out}</>;
}

/* ------------------------------------------------------------------ */
/* Glifo da runa: pedra com traços gerados a partir do nome            */
/* ------------------------------------------------------------------ */

const RAMOS = [
  "M12 7 L18 12", "M12 7 L6 12", "M12 13 L18 18", "M12 13 L6 18", "M12 19 L18 24", "M12 19 L6 24",
  "M18 12 L12 17", "M6 12 L12 17", "M12 9 L17 6", "M12 9 L7 6", "M12 21 L17 25", "M12 21 L7 25",
  "M7 15 L17 15", "M8 10 L16 20", "M16 10 L8 20",
];
const hashN = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
};

function RunaGlifo({ runa, size = 56 }: { runa: Runa; size?: number }) {
  const h = hashN(runa.id);
  const a = h % RAMOS.length;
  let b = (h >>> 5) % RAMOS.length;
  if (b === a) b = (b + 4) % RAMOS.length;
  const duplo = (h >>> 11) % 4 === 0;
  const cor = ELEMENTOS[runa.element].cor;
  const pedra = ["M5 4 Q12 0 19 4 Q23 14 20 26 Q12 31 4 26 Q1 14 5 4 Z", "M4 5 Q11 1 20 3 Q23 15 19 27 Q11 31 5 27 Q1 15 4 5 Z", "M6 3 Q13 1 19 5 Q22 16 19 27 Q12 30 5 26 Q2 13 6 3 Z"][h % 3];
  return (
    <svg viewBox="0 0 24 31" width={size} height={size * 1.29} aria-hidden="true" className="shrink-0 drop-shadow-sm">
      <path d={pedra} fill="rgb(var(--bg-inset-rgb))" stroke={`rgba(${cor},0.55)`} strokeWidth="0.8" />
      <path d={pedra} fill={`rgba(${cor},0.08)`} />
      <g stroke={`rgb(${cor})`} strokeWidth="1.6" strokeLinecap="round" fill="none" style={{ filter: `drop-shadow(0 0 1.5px rgba(${cor},0.7))` }}>
        <path d={duplo ? "M9 6 L9 25 M15 6 L15 25" : "M12 6 L12 25"} />
        <path d={RAMOS[a]} />
        <path d={RAMOS[b]} />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Regras (texto preservado)                                           */
/* ------------------------------------------------------------------ */

const CHAPTERS: RuleChapter[] = [
  {
    id: "runas-magicas",
    chip: "As Runas Mágicas",
    title: "As Runas Mágicas",
    content: () => (
      <>
        <p>
          Uma runa é um pequeno objeto de metal ou pedra, marcado com um símbolo místico, que pode ser infundido em uma arma para conceder a ela um poder mágico específico. Em termos de regras, runas contam como encantos e ocupam o mesmo espaço destes (ou seja, uma arma pode ter um total de 3 encantos e/ou runas em qualquer combinação). Entretanto, ao contrário de encantos, infundir uma runa não requer nenhuma habilidade especial nem o pagamento de um custo em PM.
        </p>
        <p>
          Para aplicar uma runa a uma arma, você precisa apenas ter a runa e a arma em mãos e gastar uma ação completa. É possível remover uma runa de uma arma, tanto para aproveitá-la em outra arma quanto para abrir espaço para uma nova runa, mas isso é mais difícil. Para remover uma runa de uma arma, o personagem precisa ser treinado em Ofício (armeiro) ou Religião, gastar um dia de trabalho e T$ 1.000 em materiais.
        </p>
      </>
    ),
  },
  {
    id: "testes-de-resistencia",
    chip: "Testes de Resistência",
    title: "Testes de Resistência contra Runas",
    content: () => (
      <p>
        <strong className="font-display text-heading">Testes de Resistência contra Runas.</strong> Algumas runas permitem um teste de resistência para evitar ou reduzir seus efeitos. O atributo-chave dessa CD é sempre o atributo que o personagem usa em testes de ataque com a arma (mesmo que o efeito em questão não seja parte de um ataque). Isso geralmente será Força para armas de corpo a corpo e Destreza para armas de ataque à distância, mas poderá ser outro atributo, como Sabedoria (para um clérigo sob efeito de Abençoar Arma) ou Carisma (para um bardo sob efeito de Esgrima Mágica).
      </p>
    ),
  },
  {
    id: "obtendo-runas",
    chip: "Obtendo Runas",
    title: "Obtendo Runas",
    content: () => (
      <>
        <p>
          Runas são itens mágicos especiais, que não podem ser fabricados por mortais. São uma dádiva dos deuses (ou de outras entidades igualmente poderosas em sua campanha) e só podem ser obtidas como tesouros ou como recompensas por serviços prestados à estas entidades.
        </p>
        <p>
          Para gerar runas usando as tabelas de tesouro de Tormenta20 e A Lenda de Ghanor, considere que uma runa é equivalente a um item mágico permanente menor. Assim, sempre que um item mágico destes surgir como resultado de um tesouro, há uma chance de 25% (1 em 1d4) de que o tesouro contenha uma runa no lugar do item. Fique à vontade para ajustar essa porcentagem para tornar runas mais raras ou comuns em sua campanha.
        </p>
      </>
    ),
  },
];
const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

/* ------------------------------------------------------------------ */
/* Forja: monta a arma com até 3 encantos/runas                        */
/* ------------------------------------------------------------------ */

const FORJA_KEY = "a-tormenta-forja-runas";
type Forja = { tipo: "corpo" | "arremesso" | "disparo"; perfuracao: boolean; encantos: number; runas: string[] };
const FORJA0: Forja = { tipo: "corpo", perfuracao: false, encantos: 0, runas: [] };

const cabe = (r: Runa, f: Forja) => {
  const x = restricao(r);
  if (!x) return true;
  if (x === "perfuracao") return f.perfuracao;
  if (x === "corpo") return f.tipo === "corpo";
  return f.tipo === x;
};

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export default function RunasPage() {
  const rules = useRulesModal(CHAPTER_IDS);
  const [busca, setBusca] = useState("");
  const [elemento, setElemento] = useState<RunaElemento | "todas">("todas");
  const [arma, setArma] = useState<Arma | "livre" | "todas">("todas");
  const [forja, setForja] = useState<Forja>(FORJA0);
  const [destaque, setDestaque] = useState<string | null>(null);
  const [sorteio, setSorteio] = useState<{ d4: number; runa?: Runa } | null>(null);
  const [nivel, setNivel] = useState("5");
  const [atrib, setAtrib] = useState("3");
  const term = norm(busca.trim());

  // forja salva neste navegador
  useEffect(() => {
    try {
      const v = JSON.parse(localStorage.getItem(FORJA_KEY) || "null");
      if (v && Array.isArray(v.runas)) setForja({ ...FORJA0, ...v, runas: v.runas.filter((id: string) => runas.some((r) => r.id === id)) });
    } catch {}
  }, []);
  const salvar = (f: Forja) => {
    setForja(f);
    try {
      localStorage.setItem(FORJA_KEY, JSON.stringify(f));
    } catch {}
  };

  // link direto: /equipamentos/runas#gume-de-skaldi
  useEffect(() => {
    const go = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!runas.some((r) => r.id === id)) return;
      setBusca("");
      setElemento("todas");
      setArma("todas");
      setDestaque(id);
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
      setTimeout(() => setDestaque(null), 2600);
    };
    go();
    window.addEventListener("hashchange", go);
    return () => window.removeEventListener("hashchange", go);
  }, []);

  const lista = useMemo(
    () =>
      runas.filter((r) => {
        if (elemento !== "todas" && r.element !== elemento) return false;
        const x = restricao(r);
        if (arma === "livre" && x) return false;
        if (arma !== "todas" && arma !== "livre" && x !== arma) return false;
        return !term || norm(`${r.name} ${r.description} ${ELEMENTOS[r.element].nome}`).includes(term);
      }),
    [elemento, arma, term]
  );

  const vagas = Math.max(0, 3 - forja.encantos);
  const cheia = forja.runas.length >= vagas;
  const infundir = (id: string) => {
    if (cheia) return;
    salvar({ ...forja, runas: [...forja.runas, id] });
  };
  const remover = (i: number) => salvar({ ...forja, runas: forja.runas.filter((_, j) => j !== i) });
  const contagem = forja.runas.reduce<Record<string, number>>((o, id) => ((o[id] = (o[id] || 0) + 1), o), {});
  const nivelN = Math.max(1, Math.min(20, Number(nivel) || 1));
  const cd = 10 + Math.floor(nivelN / 2) + (Number(atrib) || 0);

  const sortear = () => {
    const d4 = Math.floor(Math.random() * 4) + 1;
    setSorteio({ d4, runa: d4 === 1 ? runas[Math.floor(Math.random() * runas.length)] : undefined });
  };

  const porElemento = ORDEM.map((el) => ({ el, itens: lista.filter((r) => r.element === el) })).filter((g) => g.itens.length);
  const chip = (on: boolean, cor?: string) =>
    `inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-display text-sm font-semibold transition-colors ${FOCUS} ${
      on
        ? cor
          ? "text-amber-950"
          : "border-[rgb(var(--accent-rgb))] bg-[rgb(var(--accent-rgb))]/15 text-amber-950"
        : "border-[rgb(var(--gilt-rgb))]/35 text-amber-950/75 hover:border-[rgb(var(--gilt-rgb))]/70"
    }`;

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      {/* Cabeçalho: Início / Equipamentos / Runas */}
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
              <Link href="/equipamentos" className="text-amber-950/70 hover:text-amber-950 transition-colors">Equipamentos</Link>
              <span className="text-[rgb(var(--gilt-rgb))]/60" aria-hidden="true">/</span>
              <span className="text-heading" aria-current="page">Runas</span>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Runas</PageTitle>

        {/* Busca + regras */}
        <div className="mb-4 flex flex-col md:flex-row gap-3 w-full">
          <div className="relative flex-1">
            <label htmlFor="busca-runas" className="sr-only">Buscar runa</label>
            <input
              id="busca-runas"
              type="text"
              placeholder="Busque por nome, efeito ou tipo de dano..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              className="w-full pl-5 pr-12 py-3 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/35 rounded text-base text-amber-950/90 placeholder-amber-900/45 focus:outline-none focus:border-[rgb(var(--gilt-rgb))] focus:ring-1 focus:ring-[rgb(var(--accent-rgb))]/50 transition-colors"
            />
            <SearchGlyph className="absolute right-4 top-1/2 -translate-y-1/2 text-[rgb(var(--gilt-rgb))]/70" />
          </div>
          <button type="button" onClick={rules.openRules} className={`rpg-btn shrink-0 px-4 py-3 text-sm ${FOCUS}`}>
            <OpenBookGlyph className="text-[rgb(var(--gilt-rgb))]" />
            Ler regras
          </button>
        </div>

        {/* Filtros */}
        <div className="mb-8 space-y-3">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Elemento">
            <span className="mr-1 w-20 font-display text-xs font-bold uppercase tracking-widest text-amber-950/55">Elemento</span>
            <button type="button" aria-pressed={elemento === "todas"} onClick={() => setElemento("todas")} className={chip(elemento === "todas")}>
              Todas <span className="text-xs font-normal text-amber-950/55">{runas.length}</span>
            </button>
            {ORDEM.map((el) => {
              const E = ELEMENTOS[el];
              const on = elemento === el;
              return (
                <button
                  key={el}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setElemento(on ? "todas" : el)}
                  className={chip(on, E.cor)}
                  style={on ? { borderColor: `rgb(${E.cor})`, background: `rgba(${E.cor},0.14)` } : undefined}
                >
                  <E.icon size={14} style={{ color: `rgb(${E.cor})` }} aria-hidden="true" />
                  {E.nome}
                  <span className="text-xs font-normal text-amber-950/55">{runas.filter((r) => r.element === el).length}</span>
                </button>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Tipo de arma exigido">
            <span className="mr-1 w-20 font-display text-xs font-bold uppercase tracking-widest text-amber-950/55">Exige</span>
            {(
              [
                ["todas", "Qualquer"],
                ["livre", "Sem exigência"],
                ...(Object.entries(ARMAS) as [Arma, string][]),
              ] as [Arma | "livre" | "todas", string][]
            ).map(([id, nome]) => (
              <button key={id} type="button" aria-pressed={arma === id} onClick={() => setArma(id)} className={chip(arma === id)}>
                {nome}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_21rem] items-start">
          {/* Lista */}
          <section className="min-w-0">
            <ResultsHeading>
              {lista.length} {lista.length === 1 ? "Runa Encontrada" : "Runas Encontradas"}
            </ResultsHeading>
            {lista.length === 0 ? (
              <EmptyResults>Nenhuma runa encontrada com os filtros aplicados.</EmptyResults>
            ) : (
              porElemento.map(({ el, itens }) => {
                const E = ELEMENTOS[el];
                return (
                  <div key={el} className="mb-10">
                    <h2 className="mb-4 flex items-center gap-3 font-display text-xl sm:text-2xl font-bold tracking-wide text-heading">
                      <span className="grid place-items-center w-9 h-9 rounded-full border" style={{ borderColor: `rgba(${E.cor},0.6)`, background: `rgba(${E.cor},0.1)` }}>
                        <E.icon size={18} style={{ color: `rgb(${E.cor})` }} aria-hidden="true" />
                      </span>
                      {E.plural}
                      <span className="text-sm font-normal text-amber-950/50">{itens.length}</span>
                      <span className="ml-1 h-px flex-1" style={{ background: `linear-gradient(90deg, rgba(${E.cor},0.5), transparent)` }} />
                    </h2>
                    <div className="grid gap-4 xl:grid-cols-2">
                      {itens.map((r) => (
                        <RunaCard
                          key={r.id}
                          runa={r}
                          term={term}
                          destaque={destaque === r.id}
                          naForja={contagem[r.id] || 0}
                          podeInfundir={!cheia}
                          cabeNaArma={cabe(r, forja)}
                          onInfundir={() => infundir(r.id)}
                        />
                      ))}
                    </div>
                  </div>
                );
              })
            )}
          </section>

          {/* Forja */}
          <aside id="forja" className="lg:sticky lg:top-6 space-y-5 scroll-mt-6" aria-label="Forja da arma">
            <section className="card-grain relative rounded-sm border border-[rgb(var(--gilt-rgb))]/45 bg-[rgb(var(--bg-card-rgb))] p-5 shadow-lg">
              <Corners />
              <h2 className="mb-1 flex items-center gap-2 font-display text-lg font-bold text-heading">
                <Hammer size={18} className="text-[rgb(var(--gilt-rgb))]" aria-hidden="true" /> Forja da arma
              </h2>
              <p className="mb-4 text-sm text-amber-950/65">Monte uma arma e veja como as runas se somam. Fica salvo neste navegador.</p>

              <div className="mb-3 grid grid-cols-3 gap-1 rounded border border-[rgb(var(--gilt-rgb))]/35 p-1" role="group" aria-label="Tipo de arma">
                {(["corpo", "arremesso", "disparo"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    aria-pressed={forja.tipo === t}
                    onClick={() => salvar({ ...forja, tipo: t })}
                    className={`rounded-sm px-1 py-1.5 font-display text-xs font-bold transition-colors ${FOCUS} ${forja.tipo === t ? "bg-[rgb(var(--accent-rgb))]/15 text-heading" : "text-amber-950/60 hover:text-amber-950"}`}
                  >
                    {ARMAS[t]}
                  </button>
                ))}
              </div>
              <label className="mb-3 flex items-center gap-2 text-sm">
                <input type="checkbox" checked={forja.perfuracao} onChange={(e) => salvar({ ...forja, perfuracao: e.target.checked })} />
                Causa dano de perfuração
              </label>
              <label className="mb-4 flex items-center justify-between gap-2 text-sm">
                Encantos que a arma já tem
                <select
                  value={forja.encantos}
                  onChange={(e) => {
                    const enc = Number(e.target.value);
                    salvar({ ...forja, encantos: enc, runas: forja.runas.slice(0, 3 - enc) });
                  }}
                  className="rounded border border-[rgb(var(--gilt-rgb))]/35 bg-[rgb(var(--bg-inset-rgb))] px-2 py-1"
                >
                  {[0, 1, 2, 3].map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </label>

              {/* espaços: encantos + runas = 3 */}
              <ol className="mb-3 grid grid-cols-3 gap-2" aria-label="Espaços de encanto">
                {[0, 1, 2].map((i) => {
                  const enc = i < forja.encantos;
                  const r = enc ? null : runas.find((x) => x.id === forja.runas[i - forja.encantos]);
                  return (
                    <li
                      key={i}
                      className={`relative grid h-24 place-items-center rounded-sm border text-center ${r ? "" : "border-dashed"} ${enc ? "border-[rgb(var(--gilt-rgb))]/40 bg-[rgb(var(--gilt-rgb))]/10" : "border-[rgb(var(--gilt-rgb))]/35"}`}
                      style={r ? { borderColor: `rgba(${ELEMENTOS[r.element].cor},0.6)`, background: `rgba(${ELEMENTOS[r.element].cor},0.07)` } : undefined}
                    >
                      {enc ? (
                        <span className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/60">Encanto</span>
                      ) : r ? (
                        <>
                          <RunaGlifo runa={r} size={30} />
                          <button type="button" onClick={() => remover(i - forja.encantos)} className={`absolute right-1 top-1 text-amber-950/45 hover:text-heading ${FOCUS}`} aria-label={`Remover ${r.name}`}>
                            <Trash2 size={13} />
                          </button>
                        </>
                      ) : (
                        <span className="text-xs text-amber-950/45">vazio</span>
                      )}
                    </li>
                  );
                })}
              </ol>

              {forja.runas.length === 0 ? (
                <p className="text-sm italic text-amber-950/55">Use “Infundir” nas runas para colocá-las aqui.</p>
              ) : (
                <ul className="space-y-3">
                  {Object.entries(contagem).map(([id, n]) => {
                    const r = runas.find((x) => x.id === id)!;
                    const [, acumulo] = partes(r.description);
                    const ok = cabe(r, forja);
                    return (
                      <li key={id} className="rounded-sm border border-[rgb(var(--gilt-rgb))]/20 bg-[rgb(var(--bg-inset-rgb))]/50 p-3">
                        <a href={`#${id}`} className={`font-display font-bold text-heading hover:underline ${FOCUS}`}>
                          {r.name} {n > 1 && <span style={{ color: `rgb(${ELEMENTOS[r.element].cor})` }}>×{n}</span>}
                        </a>
                        {!ok && <p className="mt-1 text-xs font-semibold text-red-700 dark:text-red-400">Não pode ser infundida nesta arma: exige {ARMAS[restricao(r)!].toLowerCase()}.</p>}
                        {n > 1 && acumulo && <p className="mt-1 text-sm leading-snug text-amber-950/80">{acumulo}</p>}
                        {n > 1 && !acumulo && <p className="mt-1 text-xs italic text-amber-950/55">Esta runa não diz o que acontece com cópias extras.</p>}
                      </li>
                    );
                  })}
                </ul>
              )}
              <p className="mt-4 border-t border-[rgb(var(--gilt-rgb))]/20 pt-3 text-xs leading-snug text-amber-950/60">
                Infundir: ação completa, sem custo em PM. Remover: treinado em Ofício (armeiro) ou Religião, um dia de trabalho e T$ 1.000.
              </p>
            </section>

            {/* CD das runas */}
            <section className="rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-card-rgb))]/80 p-5">
              <h2 className="mb-1 font-display text-base font-bold text-heading">CD das runas</h2>
              <p className="mb-3 text-xs text-amber-950/60">Usa o atributo dos seus testes de ataque com a arma.</p>
              <div className="flex items-end gap-3">
                <label className="flex-1 text-xs font-display font-bold uppercase tracking-widest text-amber-950/60">
                  Nível
                  <input type="number" min={1} max={20} value={nivel} onChange={(e) => setNivel(e.target.value)} className="mt-1 w-full rounded border border-[rgb(var(--gilt-rgb))]/35 bg-[rgb(var(--bg-inset-rgb))] px-2 py-1.5 text-base font-normal normal-case tracking-normal" />
                </label>
                <label className="flex-1 text-xs font-display font-bold uppercase tracking-widest text-amber-950/60">
                  Atributo
                  <input type="number" min={-5} max={20} value={atrib} onChange={(e) => setAtrib(e.target.value)} className="mt-1 w-full rounded border border-[rgb(var(--gilt-rgb))]/35 bg-[rgb(var(--bg-inset-rgb))] px-2 py-1.5 text-base font-normal normal-case tracking-normal" />
                </label>
                <div className="text-center">
                  <span className="block font-display text-[10px] font-bold uppercase tracking-widest text-amber-950/55">CD</span>
                  <span className="block font-display text-3xl font-bold text-heading leading-none">{cd}</span>
                </div>
              </div>
              <p className="mt-2 text-xs text-amber-950/50">10 + metade do nível + atributo. Runas que aumentam a CD por cópia somam por cima.</p>
            </section>

            {/* Tesouro */}
            <section className="rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-card-rgb))]/80 p-5">
              <h2 className="mb-1 font-display text-base font-bold text-heading">Runa no tesouro?</h2>
              <p className="mb-3 text-xs text-amber-950/60">Quando o tesouro der um item mágico permanente menor, role 1d4: no 1, vem uma runa no lugar.</p>
              <button type="button" onClick={sortear} className={`rpg-btn rpg-btn-blood w-full px-4 py-2.5 text-sm ${FOCUS}`}>
                <Dices size={16} aria-hidden="true" /> Rolar 1d4
              </button>
              {sorteio && (
                <p className="mt-3 text-sm" aria-live="polite">
                  <b className="font-display text-lg text-heading">{sorteio.d4}</b>{" "}
                  {sorteio.runa ? (
                    <>
                      — uma runa! Sorteio entre as {runas.length}:{" "}
                      <a href={`#${sorteio.runa.id}`} className="font-bold text-heading underline decoration-dotted underline-offset-4">{sorteio.runa.name}</a>
                    </>
                  ) : (
                    "— o item mágico fica como está."
                  )}
                </p>
              )}
            </section>
          </aside>
        </div>
      </main>

      {/* celular: atalho para a forja, que fica no fim da lista */}
      <a
        href="#forja"
        className={`lg:hidden fixed bottom-4 right-4 z-30 inline-flex items-center gap-2 rounded-full border border-[rgb(var(--gilt-rgb))]/60 bg-[rgb(var(--bg-card-rgb))]/95 px-4 py-2.5 font-display text-sm font-bold text-heading shadow-lg backdrop-blur ${FOCUS}`}
      >
        <Hammer size={15} className="text-[rgb(var(--gilt-rgb))]" aria-hidden="true" /> Forja {forja.encantos + forja.runas.length}/3
      </a>

      {rules.open && (
        <RulesModal title="Regras das Runas" chapters={CHAPTERS} initialChapter={rules.initialChapter} onChapter={rules.onChapter} onClose={rules.closeRules} />
      )}

      <SiteFooter />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Card da runa                                                        */
/* ------------------------------------------------------------------ */

function RunaCard({
  runa, term, destaque, naForja, podeInfundir, cabeNaArma, onInfundir,
}: {
  runa: Runa; term: string; destaque: boolean; naForja: number; podeInfundir: boolean; cabeNaArma: boolean; onInfundir: () => void;
}) {
  const E = ELEMENTOS[runa.element];
  const x = restricao(runa);
  const { pm, acao } = custo(runa);
  const [texto, acumulo] = partes(runa.description);
  return (
    <article
      id={runa.id}
      className={`card-grain relative scroll-mt-24 rounded-sm border bg-[rgb(var(--bg-card-rgb))] p-4 sm:p-5 transition-shadow ${destaque ? "shadow-[0_0_0_2px_rgb(var(--accent-rgb))]" : ""}`}
      style={{ borderColor: `rgba(${E.cor},0.35)`, boxShadow: destaque ? undefined : `inset 3px 0 0 rgba(${E.cor},0.7)` }}
    >
      <header className="mb-3 flex items-start gap-3">
        <RunaGlifo runa={runa} size={40} />
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-lg font-bold leading-snug tracking-wide text-heading">
            <Mark text={runa.name} term={term} />
          </h3>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {pm && (
              <span className="rounded-sm border px-1.5 py-px font-display text-[10px] font-bold uppercase tracking-widest" style={{ borderColor: `rgba(${E.cor},0.5)`, color: `rgb(${E.cor})` }}>
                {pm === "magia" ? "Custo da magia" : `${pm} PM`}
              </span>
            )}
            {acao && <span className="rounded-sm border border-[rgb(var(--gilt-rgb))]/40 px-1.5 py-px font-display text-[10px] font-bold uppercase tracking-widest text-amber-950/70">Ação {acao.toLowerCase()}</span>}
            {x && (
              <span className={`rounded-sm border px-1.5 py-px font-display text-[10px] font-bold uppercase tracking-widest ${cabeNaArma ? "border-[rgb(var(--gilt-rgb))]/40 text-amber-950/70" : "border-red-700/50 text-red-700 dark:text-red-400"}`}>
                Só {ARMAS[x].toLowerCase()}
              </span>
            )}
          </div>
        </div>
      </header>

      <p className="text-[1rem] leading-[1.65] text-amber-950/85">
        <Texto text={texto} term={term} />
      </p>
      {acumulo && (
        <p className="mt-3 rounded-sm border-l-2 pl-3 py-1 text-[0.97rem] leading-[1.6] text-amber-950/85" style={{ borderColor: `rgb(${E.cor})`, background: `linear-gradient(90deg, rgba(${E.cor},0.08), transparent)` }}>
          <span className="mr-1.5 font-display text-[10px] font-bold uppercase tracking-widest" style={{ color: `rgb(${E.cor})` }}>
            Acúmulo
          </span>
          <Texto text={acumulo} term={term} />
        </p>
      )}

      <footer className="mt-4 flex items-center justify-between gap-2 border-t border-[rgb(var(--gilt-rgb))]/15 pt-3">
        <span className="text-sm text-amber-950/60">{naForja > 0 ? `Na forja: ${naForja}×` : ""}</span>
        <button
          type="button"
          onClick={onInfundir}
          disabled={!podeInfundir}
          title={!podeInfundir ? "A arma já tem 3 encantos e/ou runas" : !cabeNaArma ? "Esta arma não aceita esta runa" : undefined}
          className={`rpg-btn px-3 py-1.5 text-xs disabled:cursor-not-allowed disabled:!opacity-40 disabled:grayscale ${FOCUS}`}
        >
          <Hammer size={13} className="text-[rgb(var(--gilt-rgb))]" aria-hidden="true" /> Infundir
        </button>
      </footer>
    </article>
  );
}