"use client";

import { HandFist, Zap } from "lucide-react";
import { powersLutador } from "@/data/powers-lutador";
import ClassPowersPage, { type ClassTheme } from "@/components/ClassPowers";
import { FOCUS } from "@/components/Grimorio";

const hrefOf = (id: string) => `#${encodeURIComponent(id)}`;
const isCombo = (name: string) => /^combina[çc][ãa]o:/i.test(name.trim());
const isThirdHand = (name: string) => /^terceira m[ãa]o/i.test(name.trim());

/* Identidade do Lutador: laranja de cartaz de luta, ringue com cordas e impacto */
const THEME: ClassTheme = {
  slug: "lutador",
  name: "Lutador",
  title: "Poderes do Lutador",
  icon: HandFist,
  accent: { dark: "250,158,56", light: "156,80,0" },
  motif: (
    <g strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round">
      {/* ringue visto de cima: postes e três cordas */}
      {[0, 6, 12].map((o) => (
        <rect key={o} x={28 + o} y={28 + o} width={144 - o * 2} height={144 - o * 2} rx="2" />
      ))}
      {[
        [28, 28],
        [172, 28],
        [28, 172],
        [172, 172],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="6" strokeWidth="1.4" />
      ))}
      {/* estrela de impacto */}
      <path d="M100 52l9 28 28-10-17 24 26 14-30 3 4 30-20-22-20 22 4-30-30-3 26-14-17-24 28 10z" />
      <path d="M100 76l5 15 15-5-9 13 14 8-16 1 2 16-11-12-11 12 2-16-16-1 14-8-9-13 15 5z" strokeDasharray="2 2" />
    </g>
  ),
  facts: [
    { label: "PV", value: "20 + Constituição" },
    { label: "PM", value: "3 PM por nível" },
  ],
  classLink: "/classes?classe=lutador",
  badges: [
    { label: "Combinação", test: (p) => isCombo(p.name) },
    { label: "Terceira Mão", test: (p) => isThirdHand(p.name) },
  ],
};

/* ------------------------------------------------------------------ */
/* Combinações Desarmadas (texto preservado)                           */
/* ------------------------------------------------------------------ */

const COMBO_INTRO = "Poderes de Combinação representam golpes que se aproveitam dos efeitos de ataques anteriores sobre seu oponente. Eles compartilham as seguintes regras:";
const COMBO_RULES = [
  "Combinações só podem ser usadas com ataques desarmados.",
  "Cada Combinação só pode ser usada uma vez por rodada, e apenas uma Combinação pode ser usada por ataque.",
  "Quando acerta um ataque usando um poder de Combinação, você começa uma contagem (individual por oponente). O próximo ataque de Combinação recebe um bônus de contagem (descrito em cada poder). A contagem zera se você passar uma rodada sem acertar um ataque usando um poder de combinação.",
];
const COMBOS = powersLutador.filter((p) => isCombo(p.name)).sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
const MASTER = powersLutador.find((p) => p.name.trim() === "Mestre das Combinações");

/* medidor de combo, ao estilo dos jogos de luta (ilustra a contagem descrita na 3ª regra) */
function ComboMeter() {
  return (
    <div className="flex flex-col items-center gap-1.5" aria-hidden="true">
      <span className="font-display text-[10px] font-bold uppercase tracking-[0.3em] text-amber-950/55">Contagem</span>
      <div className="flex items-end gap-1">
        {[1, 2, 3, 4].map((n) => (
          <span
            key={n}
            className="w-3 rounded-sm border border-[rgb(var(--cls-rgb))]/60 animate-pulse"
            style={{
              height: 10 + n * 8,
              background: `rgba(var(--cls-rgb),${0.15 + n * 0.18})`,
              animationDelay: `${n * 150}ms`,
              animationDuration: "1.8s",
            }}
          />
        ))}
      </div>
      <span className="font-display text-2xl font-bold italic text-[rgb(var(--cls-rgb))] leading-none -skew-x-6">
        COMBO
      </span>
    </div>
  );
}

function ComboNotice() {
  return (
    <aside className="relative overflow-hidden rounded-sm border border-[rgb(var(--cls-rgb))]/40 bg-[rgb(var(--bg-card-rgb))]/70 px-4 sm:px-6 py-5">
      {/* faixas diagonais de cartaz de luta */}
      <span
        className="absolute -right-12 top-0 bottom-0 w-32 opacity-20"
        style={{ backgroundImage: "repeating-linear-gradient(-60deg, rgba(var(--cls-rgb),0.6) 0 6px, transparent 6px 18px)" }}
        aria-hidden="true"
      />
      <div className="relative flex flex-col sm:flex-row items-center sm:items-start gap-5">
        <div className="shrink-0 rounded-sm border border-[rgb(var(--cls-rgb))]/40 bg-[rgb(var(--bg-inset-rgb))] px-4 py-3">
          <ComboMeter />
        </div>
        <div className="min-w-0 flex-1 text-amber-950/90 text-[1.0625rem] leading-[1.6]">
          <h2 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide">Combinações Desarmadas</h2>
          <p className="mt-0.5 text-amber-950/80">{COMBO_INTRO}</p>
          <ol className="mt-2 space-y-1.5">
            {COMBO_RULES.map((r, i) => (
              <li key={r} className="flex gap-2.5">
                <span className="mt-0.5 grid place-items-center shrink-0 w-5 h-5 -skew-x-6 bg-[rgb(var(--cls-rgb))]/20 border border-[rgb(var(--cls-rgb))]/50 font-display text-[11px] font-bold text-[rgb(var(--cls-rgb))]">
                  {i + 1}
                </span>
                <span>{r}</span>
              </li>
            ))}
          </ol>
          {COMBOS.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-[rgb(var(--gilt-rgb))]/20 pt-3">
              <span className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/55 mr-1">Combinações</span>
              {COMBOS.map((p, i) => (
                <span key={p.id} className="flex items-center gap-1.5">
                  <a
                    href={hrefOf(String(p.id))}
                    className={`-skew-x-6 rounded-sm border border-[rgb(var(--cls-rgb))]/45 bg-[rgb(var(--cls-rgb))]/10 px-2 py-0.5 font-display text-sm font-bold text-amber-950/90 hover:bg-[rgb(var(--cls-rgb))]/25 transition-colors ${FOCUS}`}
                  >
                    <span className="inline-block skew-x-6">{p.name.replace(/^combina[çc][ãa]o:\s*/i, "").trim()}</span>
                  </a>
                  {i < COMBOS.length - 1 && <Zap size={11} className="text-[rgb(var(--cls-rgb))]/60" aria-hidden="true" />}
                </span>
              ))}
              {MASTER && (
                <a href={hrefOf(String(MASTER.id))} className={`ml-2 font-display text-sm font-bold text-[rgb(var(--cls-rgb))] hover:underline ${FOCUS}`}>
                  {MASTER.name} ›
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

export default function LutadorPoderesPage() {
  return <ClassPowersPage theme={THEME} powers={powersLutador} notice={<ComboNotice />} />;
}