"use client";

import { useState } from "react";
import { Flame, Minus, Plus } from "lucide-react";
import { powersGeraisTormenta } from "@/data/powers-gerais-tormenta";
import ClassPowersPage, { type ClassTheme } from "@/components/ClassPowers";
import { FOCUS } from "@/components/Grimorio";
import type { Power } from "@/types/power";

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const hrefOf = (id: string) => `#${encodeURIComponent(id)}`;

/* Poderes da Tormenta: vermelho rubro, olho aberrante e tentáculos */
const THEME: ClassTheme = {
  slug: "poderes-gerais-tormenta",
  name: "Tormenta",
  title: "Poderes Gerais da Tormenta",
  icon: Flame,
  accent: { dark: "238,72,72", light: "160,18,30" },
  kicker: "Poderes gerais",
  motif: (
  <g strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" fill="none">
    {/* tentáculos orgânicos externos */}
    <path d="M62 65 C35 48 42 25 23 20 C35 39 17 48 24 63" />
    <path d="M138 65 C165 48 158 25 177 20 C165 39 183 48 176 63" />
    <path d="M63 135 C36 151 42 174 22 180 C34 160 17 151 25 137" />
    <path d="M137 135 C164 151 158 174 178 180 C166 160 183 151 175 137" />

    {/* olho principal */}
    <path d="M39 100 Q100 38 161 100 Q100 162 39 100Z" strokeWidth="1.8" />
    <path d="M49 100 Q100 53 151 100 Q100 147 49 100Z" strokeDasharray="3 4" />

    {/* íris e pupila */}
    <ellipse cx="100" cy="100" rx="23" ry="29" />
    <path d="M100 77 C88 91 88 109 100 123 C112 109 112 91 100 77Z" strokeWidth="1.6" />
    <circle cx="100" cy="100" r="5" fill="currentColor" />

    {/* olhos secundários */}
    <path d="M48 57 Q63 43 78 57 Q63 71 48 57Z" />
    <ellipse cx="63" cy="57" rx="4" ry="6" />
    <circle cx="63" cy="57" r="2" fill="currentColor" />

    <path d="M122 57 Q137 43 152 57 Q137 71 122 57Z" />
    <ellipse cx="137" cy="57" rx="4" ry="6" />
    <circle cx="137" cy="57" r="2" fill="currentColor" />

    <path d="M48 143 Q63 129 78 143 Q63 157 48 143Z" />
    <ellipse cx="63" cy="143" rx="4" ry="6" />
    <circle cx="63" cy="143" r="2" fill="currentColor" />

    <path d="M122 143 Q137 129 152 143 Q137 157 122 143Z" />
    <ellipse cx="137" cy="143" rx="4" ry="6" />
    <circle cx="137" cy="143" r="2" fill="currentColor" />

    {/* dentes superiores */}
    <path d="M66 77 L72 91 L79 81 L85 96 L92 86" />
    <path d="M108 86 L115 96 L121 81 L128 91 L134 77" />

    {/* dentes inferiores */}
    <path d="M66 123 L72 109 L79 119 L85 104 L92 114" />
    <path d="M108 114 L115 104 L121 119 L128 109 L134 123" />

    {/* pequenas pontas aberrantes */}
    <path d="M100 25 L94 39 L103 34 L108 45" />
    <path d="M100 175 L106 161 L97 166 L92 155" />
    <path d="M20 100 L34 94 L29 103 L40 108" />
    <path d="M180 100 L166 106 L171 97 L160 92" />

    {/* marcas orgânicas */}
    <circle cx="100" cy="18" r="2" />
    <circle cx="100" cy="182" r="2" />
    <circle cx="18" cy="100" r="2" />
    <circle cx="182" cy="100" r="2" />
  </g>
),
};

/* ------------------------------------------------------------------ */
/* Regra da página original (texto preservado) + calculadora de Carisma */
/* ------------------------------------------------------------------ */

const TORMENTA_TEXT =
  "Estes poderes oferecem habilidades ligadas à tempestade rubra. Quando escolhe um poder da Tormenta, você perde 1 de Carisma. Para cada dois outros poderes da Tormenta, você perde mais 1 de Carisma. Essa perda representa deformidades físicas e o desaparecimento gradual de sua própria identidade. Um personagem reduzido a menos que Car –5 torna-se um NPC sob controle do mestre.";

/* 1 poder: –1; a cada dois outros: –1 a mais (1→1, 2→1, 3→2, 4→2, 5→3…) */
const charismaLoss = (n: number) => (n <= 0 ? 0 : 1 + Math.floor((n - 1) / 2));

function TormentaNotice() {
  const [n, setN] = useState(1);
  const [car, setCar] = useState(2);
  const loss = charismaLoss(n);
  const final = car - loss;
  const lost = final < -5;
  const fmt = (v: number) => (v < 0 ? `–${Math.abs(v)}` : `${v}`);
  return (
    <aside className="relative overflow-hidden rounded-sm border border-[rgb(var(--cls-rgb))]/45 bg-[rgb(var(--bg-card-rgb))]/70 px-4 sm:px-6 py-5">
      {/* veios rubros */}
      <span
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{ background: "radial-gradient(circle at 0% 0%, rgba(var(--cls-rgb),0.45), transparent 45%), radial-gradient(circle at 100% 100%, rgba(var(--cls-rgb),0.35), transparent 40%)" }}
        aria-hidden="true"
      />
      <div className="relative grid gap-5 lg:grid-cols-[minmax(0,1fr)_19rem] items-start">
        <div className="flex items-start gap-4">
          <span className="hidden sm:grid place-items-center shrink-0 w-12 h-12 rounded-full border border-[rgb(var(--cls-rgb))]/60 bg-[rgb(var(--bg-inset-rgb))] text-[rgb(var(--cls-rgb))] shadow-[0_0_20px_rgba(var(--cls-rgb),0.45)]">
            <Flame size={22} strokeWidth={1.5} aria-hidden="true" />
          </span>
          <p className="min-w-0 flex-1 text-amber-950/85 text-[1.0625rem] leading-[1.65]">{TORMENTA_TEXT}</p>
        </div>

        {/* calculadora: quanto Carisma a Tormenta leva */}
        <div className="rounded-sm border border-[rgb(var(--cls-rgb))]/50 bg-[rgb(var(--bg-inset-rgb))] p-4">
          <span className="block font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/55">Quanto a Tormenta leva</span>
          {[
            { label: "Poderes da Tormenta", value: n, set: setN, min: 0, max: 20 },
            { label: "Carisma original", value: car, set: setCar, min: -5, max: 10 },
          ].map((f) => (
            <div key={f.label} className="mt-2 flex items-center justify-between gap-2">
              <span className="text-sm text-amber-950/80">{f.label}</span>
              <span className="flex items-center gap-1">
                <button type="button" onClick={() => f.set(Math.max(f.min, f.value - 1))} aria-label={`Menos: ${f.label}`} className={`grid place-items-center w-6 h-6 rounded-sm border border-[rgb(var(--cls-rgb))]/40 ${FOCUS}`}>
                  <Minus size={12} />
                </button>
                <span className="w-8 text-center font-display font-bold tabular-nums text-amber-950/90">{fmt(f.value)}</span>
                <button type="button" onClick={() => f.set(Math.min(f.max, f.value + 1))} aria-label={`Mais: ${f.label}`} className={`grid place-items-center w-6 h-6 rounded-sm border border-[rgb(var(--cls-rgb))]/40 ${FOCUS}`}>
                  <Plus size={12} />
                </button>
              </span>
            </div>
          ))}
          <div className="mt-3 flex items-end justify-between border-t border-[rgb(var(--cls-rgb))]/30 pt-3" aria-live="polite">
            <span>
              <span className="block text-xs text-amber-950/60">Perda</span>
              <span className="font-display text-2xl font-bold text-[rgb(var(--cls-rgb))]">{loss ? `–${loss}` : "0"}</span>
            </span>
            <span className="text-right">
              <span className="block text-xs text-amber-950/60">Carisma final</span>
              <span className="font-display text-2xl font-bold text-heading">Car {fmt(final)}</span>
            </span>
          </div>
          {lost && (
            <p className="mt-2 rounded-sm bg-[rgb(var(--cls-rgb))]/20 px-2 py-1 text-center font-display text-xs font-bold text-amber-950/90">
              Abaixo de Car –5: o personagem se torna um NPC.
            </p>
          )}
        </div>
      </div>
    </aside>
  );
}

/* quantos outros poderes da Tormenta o pré-requisito exige */
const WORDS: Record<string, number> = { outro: 1, um: 1, dois: 2, três: 3, quatro: 4, cinco: 5 };
const corruptionOf = (p: Power) => {
  const m = (p.prerequisite ?? "").toLowerCase().match(/(outro|um|dois|três|quatro|cinco)\s+(?:outros?\s+)?poder(?:es)? da tormenta/);
  return m ? WORDS[m[1]] : 0;
};

const LEVELS = (() => {
  const map = new Map<number, Power[]>();
  powersGeraisTormenta.forEach((p) => {
    const n = corruptionOf(p);
    map.set(n, [...(map.get(n) ?? []), p]);
  });
  return [...map.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([n, list]) => ({ n, list: list.sort((a, b) => a.name.localeCompare(b.name, "pt-BR")) }));
})();

function Corrupcao({ term }: { term: string }) {
  const levels = LEVELS.map((l) => ({ ...l, list: l.list.filter((p) => !term || norm(`${p.name} ${p.prerequisite ?? ""} ${p.description}`).includes(term)) })).filter(
    (l) => l.list.length
  );
  const max = Math.max(...LEVELS.map((l) => l.n), 1);
  return (
    <div className="mb-16">
      <h2 className="font-display text-2xl sm:text-3xl font-bold text-heading tracking-wide">Escala da corrupção</h2>
      <p className="mt-1 mb-6 text-sm italic text-amber-950/65">
        Os poderes agrupados por quantos outros poderes da Tormenta o pré-requisito exige: quanto mais fundo, mais aberrante.
      </p>
      {levels.length === 0 && <p className="py-12 text-center italic text-amber-950/60">Nada encontrado.</p>}
      <ol className="space-y-4">
        {levels.map(({ n, list }) => {
          const a = 0.08 + (n / max) * 0.3;
          return (
            <li
              key={n}
              className="relative overflow-hidden rounded-sm border p-4 sm:p-5"
              style={{
                borderColor: `rgba(var(--cls-rgb),${0.25 + (n / max) * 0.6})`,
                background: `linear-gradient(90deg, rgba(var(--cls-rgb),${a}), transparent 70%)`,
              }}
            >
              <div className="mb-3 flex flex-wrap items-center gap-3">
                {/* olhos que se abrem conforme a corrupção cresce */}
                <span className="flex gap-1" aria-hidden="true">
                  {Array.from({ length: max + 1 }).map((_, i) => (
                    <span
                      key={i}
                      className="w-3 h-3 rounded-full border border-[rgb(var(--cls-rgb))]"
                      style={{ background: i <= n ? "rgb(var(--cls-rgb))" : "transparent", opacity: i <= n ? 1 : 0.35 }}
                    />
                  ))}
                </span>
                <h3 className="font-display text-lg font-bold text-heading tracking-wide">
                  {n === 0 ? "Sem outros poderes da Tormenta" : `Exige ${n} ${n === 1 ? "outro poder" : "outros poderes"} da Tormenta`}
                </h3>
                <span className="font-display text-xs font-bold text-amber-950/50">{list.length}</span>
              </div>
              <ul className="flex flex-wrap gap-1.5">
                {list.map((p) => (
                  <li key={p.id}>
                    <a
                      href={hrefOf(String(p.id))}
                      className={`block rounded-sm border border-[rgb(var(--cls-rgb))]/45 bg-[rgb(var(--bg-card-rgb))]/80 px-2 py-0.5 font-display text-sm font-bold text-amber-950/90 hover:bg-[rgb(var(--cls-rgb))]/20 transition-colors ${FOCUS}`}
                    >
                      {p.name.trim()}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default function PoderesGeraisTormentaPage() {
  return (
    <ClassPowersPage
      theme={THEME}
      powers={powersGeraisTormenta}
      notice={<TormentaNotice />}
      extraTab={{ id: "corrupcao", label: "Escala da corrupção", count: LEVELS.length, render: (term) => <Corrupcao term={term} /> }}
    />
  );
}