"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Dices, RotateCcw, Sparkles, Swords, UserRound } from "lucide-react";
import { capitulosDestino, bonusDoDestino, mundosDosDeuses, DESTINO_FONTE } from "@/data/destino";
import type { MundoDosDeuses } from "@/types/destino";
import ThemeToggle from "@/components/ThemeToggle";
import {
  FOCUS,
  Corners,
  RichText,
  PageTitle,
  ResultsHeading,
  EmptyResults,
  SearchGlyph,
  OpenBookGlyph,
  RulesModal,
  useRulesModal,
  SiteFooter,
  slugify,
  type RuleChapter,
} from "@/components/Grimorio";

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

/* ------------------------------------------------------------------ */
/* Dados derivados                                                     */
/* ------------------------------------------------------------------ */

/** "Parceiro: adepto, destruidor, magivocador." → ["adepto", …] */
const tiposDe = (m: MundoDosDeuses) =>
  m.parceiro
    .replace(/^Parceiro:\s*/i, "")
    .replace(/\.$/, "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

const TIPOS = Array.from(new Set(mundosDosDeuses.flatMap(tiposDe).filter((t) => t !== "qualquer"))).sort((a, b) => a.localeCompare(b, "pt-BR"));

/** linha da tabela Bônus do Destino para N destinados */
const linhaDaTabela = (n: number) => bonusDoDestino.find((r) => n >= r.min && n <= r.max) ?? null;

/* ------------------------------------------------------------------ */
/* Regras (texto preservado, em data/destino.ts)                       */
/* ------------------------------------------------------------------ */

function TabelaBonus({ destaque }: { destaque?: number }) {
  return (
    <div className="not-prose my-2 overflow-x-auto">
      <table className="w-full min-w-[19rem] overflow-hidden rounded-sm border border-[rgb(var(--gilt-rgb))]/30 text-[0.95rem] sm:text-[1rem]">
        <thead className="bg-[rgb(var(--bg-card-rgb))]">
          <tr className="font-display text-xs uppercase tracking-[0.12em] text-[rgb(var(--gilt-rgb))]">
            <th scope="col" className="px-2 sm:px-3 py-2.5 text-left">Personagens no diagrama</th>
            <th scope="col" className="px-3 py-2.5 text-center">Destino</th>
            <th scope="col" className="px-3 py-2.5 text-center">Dado</th>
            <th scope="col" className="px-3 py-2.5 text-left">Nível máximo de parceiro</th>
          </tr>
        </thead>
        <tbody>
          {bonusDoDestino.map((r, i) => {
            const on = destaque === r.destino;
            return (
              <tr
                key={r.personagens}
                className={on ? "bg-[rgb(var(--accent-rgb))]/15 font-semibold" : i % 2 ? "bg-[rgb(var(--bg-card-rgb))]/40" : ""}
                aria-current={on ? "true" : undefined}
              >
                <td className="px-3 py-2 tabular-nums">{r.personagens}</td>
                <td className="px-3 py-2 text-center font-display font-bold text-heading">{r.destino}</td>
                <td className="px-3 py-2 text-center font-display">{r.dado}</td>
                <td className="px-3 py-2">{r.nivelParceiro}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

const CHAPTERS: RuleChapter[] = capitulosDestino.map((c) => ({
  id: c.id,
  chip: c.chip,
  title: c.title,
  content: () => (
    <>
      {c.paragrafos.map((p, i) =>
        p === "__TABELA__" ? (
          <TabelaBonus key={i} />
        ) : p.startsWith("__ITEM__") ? (
          <p key={i} className="italic text-[rgb(var(--gilt-rgb))] font-semibold">{p.slice(8)}</p>
        ) : (
          <RichText key={i} text={p} />
        )
      )}
    </>
  ),
}));
const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

/* ------------------------------------------------------------------ */
/* Diagrama salvo no navegador                                         */
/* ------------------------------------------------------------------ */

type Marca = { destinado?: string; recrutado?: boolean; heroi?: string };
type Diagrama = { mundos: Record<string, Marca>; usados: number };
const CHAVE = "a-tormenta-diagrama-destino";
const VAZIO: Diagrama = { mundos: {}, usados: 0 };

/* ------------------------------------------------------------------ */
/* A Bússola da Sina                                                   */
/* ------------------------------------------------------------------ */

function Bussola({
  diagrama, destino, dado, onPick,
}: {
  diagrama: Diagrama; destino: number; dado: string | null; onPick: (id: string) => void;
}) {
  const N = mundosDosDeuses.length;
  const pts = mundosDosDeuses.map((m, i) => {
    const a = (i / N) * Math.PI * 2 - Math.PI / 2;
    return { m, x: +(200 + Math.cos(a) * 138).toFixed(2), y: +(200 + Math.sin(a) * 138).toFixed(2), lx: +(200 + Math.cos(a) * 166).toFixed(2), ly: +(200 + Math.sin(a) * 166).toFixed(2) };
  });
  const lit = pts.filter((p) => diagrama.mundos[p.m.id]?.recrutado);
  const caminho = lit.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join(" ") + (lit.length > 2 ? " Z" : "");
  return (
    <svg viewBox="0 0 400 400" className="w-full max-w-[26rem] mx-auto select-none" role="group" aria-label="Bússola da Sina: os vinte mundos dos deuses">
      <defs>
        <radialGradient id="nevoa" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="rgb(120,170,255)" stopOpacity="0.35" />
          <stop offset="60%" stopColor="rgb(90,120,220)" stopOpacity="0.12" />
          <stop offset="100%" stopColor="rgb(40,40,90)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="aro" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgb(var(--gilt-rgb))" />
          <stop offset="50%" stopColor="rgb(var(--gilt-rgb))" stopOpacity="0.45" />
          <stop offset="100%" stopColor="rgb(var(--gilt-rgb))" />
        </linearGradient>
      </defs>
      {/* losango */}
      <path d="M200 6 L394 200 L200 394 L6 200 Z" fill="rgb(var(--bg-inset-rgb))" stroke="url(#aro)" strokeWidth="3" />
      <path d="M200 22 L378 200 L200 378 L22 200 Z" fill="none" stroke="rgb(var(--gilt-rgb))" strokeOpacity="0.35" strokeWidth="1" />
      <circle cx="200" cy="200" r="152" fill="url(#nevoa)" />
      <circle cx="200" cy="200" r="138" fill="none" stroke="rgb(var(--gilt-rgb))" strokeOpacity="0.25" strokeDasharray="2 6" />
      {/* diagrama: liga os destinados recrutados */}
      {lit.length > 1 && <path d={caminho} fill="rgba(120,170,255,0.06)" stroke="rgb(140,180,255)" strokeOpacity="0.75" strokeWidth="1.4" strokeLinejoin="round" />}
      {/* centro */}
      <circle cx="200" cy="200" r="46" fill="rgb(var(--bg-card-rgb))" stroke="rgb(var(--gilt-rgb))" strokeOpacity="0.6" />
      <text x="200" y="188" textAnchor="middle" className="font-display" fontSize="11" letterSpacing="2" fill="currentColor" opacity="0.6">DESTINO</text>
      <text x="200" y="220" textAnchor="middle" className="font-display" fontSize="30" fontWeight="700" fill="rgb(var(--heading-rgb))">{destino}</text>
      {dado && <text x="200" y="238" textAnchor="middle" className="font-display" fontSize="11" fill="currentColor" opacity="0.7">{dado}</text>}
      {/* pontos */}
      {pts.map(({ m, x, y, lx, ly }) => {
        const k = diagrama.mundos[m.id] || {};
        const on = !!k.recrutado;
        return (
          <g key={m.id} onClick={() => onPick(m.id)} className="cursor-pointer" role="button" tabIndex={0} aria-label={`${m.name}${on ? " (recrutado)" : ""}`} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onPick(m.id)}>
            <title>{`${m.name} — mundo de ${m.deus}`}</title>
            {on && <circle cx={x} cy={y} r="14" fill={`rgba(${m.cor},0.25)`} />}
            <circle cx={x} cy={y} r={on ? 8 : 5.5} fill={`rgb(${m.cor})`} opacity={on ? 1 : 0.45} stroke={on ? "white" : "none"} strokeWidth="1.2" />
            {k.heroi && <circle cx={x} cy={y} r="11.5" fill="none" stroke="rgb(var(--gilt-rgb))" strokeWidth="1.4" strokeDasharray="3 2" />}
            <text x={lx} y={ly + 3} textAnchor="middle" fontSize="9.5" className="font-display" fill="currentColor" opacity={on ? 0.95 : 0.55} fontWeight={on ? 700 : 400}>
              {m.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export default function LigadosPeloDestinoPage() {
  const rules = useRulesModal(CHAPTER_IDS);
  const [busca, setBusca] = useState("");
  const [tipo, setTipo] = useState("todos");
  const [soMarcados, setSoMarcados] = useState(false);
  const [diagrama, setDiagrama] = useState<Diagrama>(VAZIO);
  const [rolagem, setRolagem] = useState<number | null>(null);
  const [destaque, setDestaque] = useState<string | null>(null);
  const term = norm(busca.trim());

  useEffect(() => {
    try {
      const v = JSON.parse(localStorage.getItem(CHAVE) || "null");
      if (v && v.mundos) setDiagrama({ ...VAZIO, ...v });
    } catch {}
  }, []);
  const salvar = (d: Diagrama) => {
    setDiagrama(d);
    try {
      localStorage.setItem(CHAVE, JSON.stringify(d));
    } catch {}
  };
  const marcar = (id: string, patch: Partial<Marca>) => salvar({ ...diagrama, mundos: { ...diagrama.mundos, [id]: { ...diagrama.mundos[id], ...patch } } });

  // link direto: /mundo-de-arton/destino#venomia
  const irPara = (id: string) => {
    setBusca("");
    setTipo("todos");
    setSoMarcados(false);
    setDestaque(id);
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    setTimeout(() => setDestaque(null), 2600);
  };
  useEffect(() => {
    const go = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (mundosDosDeuses.some((m) => m.id === id)) irPara(id);
    };
    go();
    window.addEventListener("hashchange", go);
    return () => window.removeEventListener("hashchange", go);
  }, []);

  const recrutados = mundosDosDeuses.filter((m) => diagrama.mundos[m.id]?.recrutado).length;
  const linha = linhaDaTabela(recrutados);
  const destino = linha?.destino ?? 0;
  const restantes = Math.max(0, destino - diagrama.usados);
  const faces = linha ? Number(linha.dado.slice(1)) : 0;

  const rolar = () => {
    if (!faces || restantes <= 0) return;
    setRolagem(Math.floor(Math.random() * faces) + 1);
    salvar({ ...diagrama, usados: diagrama.usados + 1 });
  };

  const lista = useMemo(
    () =>
      mundosDosDeuses.filter((m) => {
        const k = diagrama.mundos[m.id];
        if (soMarcados && !(k?.recrutado || k?.heroi)) return false;
        if (tipo !== "todos") {
          const t = tiposDe(m);
          if (!t.includes(tipo) && !t.includes("qualquer")) return false;
        }
        return !term || norm(`${m.name} ${m.deus} ${m.descricao} ${m.recrutamento} ${m.parceiro} ${k?.destinado ?? ""} ${k?.heroi ?? ""}`).includes(term);
      }),
    [term, tipo, soMarcados, diagrama]
  );

  const chip = (on: boolean) =>
    `inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-display text-sm font-semibold capitalize transition-colors ${FOCUS} ${
      on ? "border-[rgb(var(--accent-rgb))] bg-[rgb(var(--accent-rgb))]/15 text-amber-950" : "border-[rgb(var(--gilt-rgb))]/35 text-amber-950/75 hover:border-[rgb(var(--gilt-rgb))]/70"
    }`;

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      {/* Cabeçalho: Início / Mundo de Arton / Ligados pelo Destino */}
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
              <span className="text-heading" aria-current="page">Ligados pelo Destino</span>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Ligados pelo Destino</PageTitle>

        {/* Busca + regras */}
        <div className="mb-8 flex flex-col md:flex-row gap-3 w-full">
          <div className="relative flex-1">
            <label htmlFor="busca-destino" className="sr-only">Buscar mundo ou destinado</label>
            <input
              id="busca-destino"
              type="text"
              placeholder="Busque por mundo, deus, tipo de destinado ou nome anotado..."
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

        {/* Bússola + diagrama */}
        <section className="card-grain relative mb-10 grid gap-6 rounded-sm border border-[rgb(var(--gilt-rgb))]/40 bg-[rgb(var(--bg-card-rgb))] p-4 sm:p-6 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] items-center">
          <Corners />
          <div>
            <Bussola diagrama={diagrama} destino={destino} dado={linha?.dado ?? null} onPick={irPara} />
            <p className="mt-2 text-center text-xs text-amber-950/55">Toque num ponto para ir ao mundo. Pontos acesos: destinados recrutados; anel tracejado: herói do grupo.</p>
          </div>

          <div className="min-w-0">
            <h2 className="mb-1 font-display text-xl font-bold text-heading">Diagrama do destino</h2>
            <p className="mb-4 text-sm text-amber-950/65">
              Marque nos mundos abaixo os destinados que o grupo já recrutou. Só os NPCs contam para o destino; os heróis, não. Fica salvo neste navegador.
            </p>

            <div className="mb-4 grid grid-cols-3 gap-3">
              {[
                ["Destinados", `${recrutados}/20`],
                ["Destino", String(destino)],
                ["Parceiro máx.", linha?.nivelParceiro ?? "—"],
              ].map(([l, v]) => (
                <div key={l} className="rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-inset-rgb))]/60 px-3 py-2 text-center">
                  <span className="block font-display text-[10px] font-bold uppercase tracking-widest text-amber-950/55">{l}</span>
                  <span className="block font-display text-xl font-bold text-heading">{v}</span>
                </div>
              ))}
            </div>

            <TabelaBonus destaque={destino || undefined} />

            {/* dado do destino */}
            <div className="mt-4 rounded-sm border border-[rgb(var(--gilt-rgb))]/30 p-4">
              <div className="flex flex-wrap items-center gap-3">
                <button type="button" onClick={rolar} disabled={!faces || restantes <= 0} className={`rpg-btn rpg-btn-blood px-4 py-2.5 text-sm disabled:cursor-not-allowed disabled:!opacity-40 ${FOCUS}`}>
                  <Dices size={16} aria-hidden="true" /> {linha ? `Rolar ${linha.dado}` : "Sem destino ainda"}
                </button>
                <span className="text-sm text-amber-950/75" aria-live="polite">
                  {destino ? (
                    <>
                      <b className="font-display text-heading">{restantes}</b> de {destino} {destino === 1 ? "rolagem" : "rolagens"} nesta sessão
                    </>
                  ) : (
                    "Recrute 1 destinado para ter destino 1."
                  )}
                </span>
                <button type="button" onClick={() => { salvar({ ...diagrama, usados: 0 }); setRolagem(null); }} className={`ml-auto inline-flex items-center gap-1.5 text-sm text-amber-950/60 hover:text-heading ${FOCUS}`}>
                  <RotateCcw size={14} aria-hidden="true" /> Nova sessão
                </button>
              </div>
              {rolagem !== null && (
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
                  <span className="font-display text-4xl font-bold text-heading">{rolagem}</span>
                  <ul className="text-sm text-amber-950/80 leading-relaxed">
                    <li>+{rolagem} no próximo teste de perícia</li>
                    <li>+{rolagem} numa rolagem de dano</li>
                    <li>recupera {rolagem} PM</li>
                    <li>ou recupera {rolagem * 2} PV</li>
                  </ul>
                </div>
              )}
            </div>
            {recrutados > 0 && (
              <button type="button" onClick={() => confirm("Limpar todo o diagrama (destinados, heróis e anotações)?") && salvar(VAZIO)} className={`mt-3 text-xs text-amber-950/50 underline decoration-dotted underline-offset-4 hover:text-heading ${FOCUS}`}>
                Limpar diagrama
              </button>
            )}
          </div>
        </section>

        {/* Filtros */}
        <div className="mb-6 flex flex-wrap items-center gap-2" role="group" aria-label="Tipo de parceiro">
          <span className="mr-1 font-display text-xs font-bold uppercase tracking-widest text-amber-950/55">Parceiro</span>
          <button type="button" aria-pressed={tipo === "todos"} onClick={() => setTipo("todos")} className={chip(tipo === "todos")}>Todos</button>
          {TIPOS.map((t) => (
            <button key={t} type="button" aria-pressed={tipo === t} onClick={() => setTipo(tipo === t ? "todos" : t)} className={chip(tipo === t)}>
              {t}
            </button>
          ))}
          <label className="ml-auto inline-flex items-center gap-2 text-sm">
            <input type="checkbox" checked={soMarcados} onChange={(e) => setSoMarcados(e.target.checked)} /> Só os marcados
          </label>
        </div>

        <ResultsHeading>
          {lista.length} {lista.length === 1 ? "Mundo dos Deuses" : "Mundos dos Deuses"}
        </ResultsHeading>

        {lista.length === 0 ? (
          <EmptyResults>Nenhum mundo encontrado com os filtros aplicados.</EmptyResults>
        ) : (
          <div className="grid gap-5 lg:grid-cols-2 mb-6">
            {lista.map((m) => (
              <MundoCard key={m.id} mundo={m} term={term} marca={diagrama.mundos[m.id] || {}} destaque={destaque === m.id} onMarcar={(p) => marcar(m.id, p)} />
            ))}
          </div>
        )}

        <p className="mt-10 text-center font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/45">
          {DESTINO_FONTE} · “Ligados pelo Destino”, por Thiago Rosa
        </p>
      </main>

      {rules.open && (
        <RulesModal title="Ligados pelo Destino" chapters={CHAPTERS} initialChapter={rules.initialChapter} onChapter={rules.onChapter} onClose={rules.closeRules} />
      )}

      <SiteFooter />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Card do mundo                                                       */
/* ------------------------------------------------------------------ */

function Mark({ text, term }: { text: string; term: string }): ReactNode {
  if (!term) return text;
  const i = norm(text).indexOf(term);
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <mark className="rounded-sm bg-[rgb(var(--accent-rgb))]/25 px-0.5 text-inherit">{text.slice(i, i + term.length)}</mark>
      <Mark text={text.slice(i + term.length)} term={term} />
    </>
  );
}

function MundoCard({
  mundo: m, term, marca, destaque, onMarcar,
}: {
  mundo: MundoDosDeuses; term: string; marca: Marca; destaque: boolean; onMarcar: (p: Partial<Marca>) => void;
}) {
  const tipos = tiposDe(m);
  const on = !!marca.recrutado;
  return (
    <article
      id={m.id}
      className={`card-grain relative scroll-mt-6 flex flex-col rounded-sm border bg-[rgb(var(--bg-card-rgb))] p-5 transition-shadow ${destaque ? "shadow-[0_0_0_2px_rgb(var(--accent-rgb))]" : ""}`}
      style={{ borderColor: on ? `rgba(${m.cor},0.75)` : "rgba(var(--gilt-rgb),0.3)", boxShadow: destaque ? undefined : on ? `0 0 24px -10px rgba(${m.cor},0.9)` : undefined }}
    >
      <header className="mb-3 flex items-start gap-3">
        <span className="relative mt-1 grid place-items-center w-10 h-10 shrink-0 rotate-45 rounded-sm border" style={{ borderColor: `rgba(${m.cor},0.7)`, background: `rgba(${m.cor},${on ? 0.3 : 0.1})` }} aria-hidden="true">
          <span className="w-3 h-3 -rotate-45 rounded-full" style={{ background: `rgb(${m.cor})`, boxShadow: on ? `0 0 10px rgb(${m.cor})` : "none" }} />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-xl font-bold tracking-wide text-heading">
            <Mark text={m.name} term={term} />
          </h3>
          <Link href={`/deuses?deus=${slugify(m.deus)}`} className="font-display text-xs font-bold uppercase tracking-widest text-amber-950/55 hover:text-heading">
            Mundo de <Mark text={m.deus} term={term} />
          </Link>
        </div>
      </header>

      <p className="text-[1rem] leading-[1.65] text-amber-950/85">
        <Mark text={m.descricao} term={term} />
      </p>

      <div className="mt-4 rounded-sm border-l-2 py-1 pl-3" style={{ borderColor: `rgb(${m.cor})`, background: `linear-gradient(90deg, rgba(${m.cor},0.08), transparent)` }}>
        <span className="mb-0.5 flex items-center gap-1.5 font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/60">
          <Swords size={12} aria-hidden="true" /> Recrutamento
        </span>
        <p className="text-[0.98rem] leading-[1.6] text-amber-950/85">
          <Mark text={m.recrutamento} term={term} />
        </p>
      </div>

      <p className="mt-3 flex flex-wrap items-center gap-1.5">
        <span className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/60">Parceiro:</span>
        {tipos.map((t) => (
          <Link
            key={t}
            href="/parceiros#tipos-de-parceiros"
            className="rounded-full border border-[rgb(var(--gilt-rgb))]/40 px-2.5 py-0.5 font-display text-xs font-semibold capitalize text-amber-950/80 hover:border-[rgb(var(--gilt-rgb))] hover:text-heading"
          >
            {t}
          </Link>
        ))}
      </p>

      {/* anotações do diagrama */}
      <footer className="mt-auto pt-4">
        <div className="grid gap-2 border-t border-[rgb(var(--gilt-rgb))]/15 pt-3 sm:grid-cols-2">
          <label className={`flex items-center gap-2 rounded-sm border px-2.5 py-1.5 text-sm ${on ? "" : "border-[rgb(var(--gilt-rgb))]/25"}`} style={on ? { borderColor: `rgba(${m.cor},0.7)`, background: `rgba(${m.cor},0.1)` } : undefined}>
            <input type="checkbox" checked={on} onChange={(e) => onMarcar({ recrutado: e.target.checked })} aria-label={`Destinado de ${m.name} recrutado`} />
            <Sparkles size={14} className="shrink-0 text-[rgb(var(--gilt-rgb))]" aria-hidden="true" />
            <input
              value={marca.destinado ?? ""}
              onChange={(e) => onMarcar({ destinado: e.target.value })}
              placeholder="Destinado (NPC)"
              aria-label={`Nome do destinado de ${m.name}`}
              className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-amber-900/40"
            />
          </label>
          <label className="flex items-center gap-2 rounded-sm border border-[rgb(var(--gilt-rgb))]/25 px-2.5 py-1.5 text-sm">
            <UserRound size={14} className="shrink-0 text-[rgb(var(--gilt-rgb))]" aria-hidden="true" />
            <input
              value={marca.heroi ?? ""}
              onChange={(e) => onMarcar({ heroi: e.target.value })}
              placeholder="Herói do grupo (não conta)"
              aria-label={`Herói associado a ${m.name}`}
              className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-amber-900/40"
            />
          </label>
        </div>
      </footer>
    </article>
  );
}