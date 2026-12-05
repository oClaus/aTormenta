"use client";

import { Fragment } from "react";
import { ChevronRight, VenetianMask } from "lucide-react";
import { powersLadino } from "@/data/powers-ladino";
import ClassPowersPage, { type ClassTheme } from "@/components/ClassPowers";
import { FOCUS } from "@/components/Grimorio";
import type { Power } from "@/types/power";

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const hrefOf = (id: string) => `#${encodeURIComponent(id)}`;

/* Identidade do Ladino: ameixa de veludo, máscara, buraco de fechadura e gazuas */
const THEME: ClassTheme = {
  slug: "ladino",
  name: "Ladino",
  title: "Poderes do Ladino",
  icon: VenetianMask,
  accent: { dark: "206,128,180", light: "122,38,92" },
  motif: (
  <g strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
    {/* círculo ornamental externo */}
    <circle cx="100" cy="100" r="92" strokeDasharray="2 5" />

    {/* duas gazuas cruzadas atrás do cadeado */}
    <g fill="none" strokeWidth="2">
      {/* gazua esquerda */}
      <path d="M22 165 L83 104 Q87 100 91 104 L96 109" />
      <path d="M22 165 L31 160 L27 153" />

      {/* gazua direita */}
      <path d="M178 165 L117 104 Q113 100 109 104 L104 109" />
      <path d="M178 165 L169 160 L173 153" />
    </g>

    {/* arco do cadeado */}
    <path
      d="M73 91 V70 A27 27 0 0 1 127 70 V91"
      strokeWidth="3"
    />

    {/* corpo do cadeado */}
    <rect x="57" y="83" width="86" height="85" rx="9" />

    {/* detalhe interno do corpo */}
    <rect
      x="64"
      y="90"
      width="72"
      height="71"
      rx="5"
      strokeDasharray="3 4"
    />

    {/* buraco da fechadura */}
    <circle cx="100" cy="119" r="10" />
    <path d="M96 126 L91 148 H109 L104 126" />

    {/* pequenos detalhes metálicos */}
    <circle cx="68" cy="96" r="2" />
    <circle cx="132" cy="96" r="2" />
    <circle cx="68" cy="155" r="2" />
    <circle cx="132" cy="155" r="2" />
  </g>
),
  facts: [
    { label: "PV", value: "12 + Constituição" },
    { label: "PM", value: "4 PM por nível" },
  ],
  classLink: "/classes?classe=ladino",
};

/* ------------------------------------------------------------------ */
/* Mapa do golpe: cadeias de poderes lidas dos pré-requisitos          */
/* ------------------------------------------------------------------ */

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const byName = new Map(powersLadino.map((p) => [p.name.trim(), p]));

/* p exige q quando o nome de q aparece inteiro no pré-requisito de p */
const requires = new Map<Power, Power[]>();
powersLadino.forEach((p) => {
  const pre = p.prerequisite ?? "";
  const found = [...byName.values()].filter(
    (q) => q !== p && new RegExp(`(^|[\\s,])${escapeRe(q.name.trim())}(?=$|[\\s,.])`, "i").test(pre)
  );
  if (found.length) requires.set(p, found);
});

const levelOf = (p: Power) => p.prerequisite?.match(/(\d+)º nível/)?.[1];

/* profundidade = maior caminho até uma raiz */
const depthCache = new Map<Power, number>();
const depthOf = (p: Power): number => {
  if (depthCache.has(p)) return depthCache.get(p)!;
  const reqs = requires.get(p) ?? [];
  const d = reqs.length ? 1 + Math.max(...reqs.map(depthOf)) : 0;
  depthCache.set(p, d);
  return d;
};

/* agrupa em planos (componentes conectados) */
type Plan = { columns: Power[][]; members: Power[]; finale: Power };
const PLANS: Plan[] = (() => {
  const parent = new Map<Power, Power>();
  const find = (x: Power): Power => {
    if (!parent.has(x)) parent.set(x, x);
    const up = parent.get(x)!;
    if (up === x) return x;
    const root = find(up);
    parent.set(x, root);
    return root;
  };
  const union = (a: Power, b: Power) => parent.set(find(a), find(b));
  requires.forEach((reqs, p) => reqs.forEach((q) => union(p, q)));
  const groups = new Map<Power, Power[]>();
  [...parent.keys()].forEach((p) => {
    const r = find(p);
    groups.set(r, [...(groups.get(r) ?? []), p]);
  });
  return [...groups.values()]
    .map((members) => {
      const max = Math.max(...members.map(depthOf));
      const columns = Array.from({ length: max + 1 }, (_, d) =>
        members.filter((m) => depthOf(m) === d).sort((a, b) => a.name.localeCompare(b.name, "pt-BR"))
      );
      return { columns, members, finale: columns[max][0] };
    })
    .sort((a, b) => b.members.length - a.members.length || a.finale.name.localeCompare(b.finale.name, "pt-BR"));
})();

function Note({ p, tilt, last }: { p: Power; tilt: number; last: boolean }) {
  const lvl = levelOf(p);
  return (
    <a
      href={hrefOf(String(p.id))}
      className={`group relative block rounded-sm border bg-[rgb(var(--bg-card-rgb))] px-3 pt-4 pb-2.5 shadow-[0_6px_14px_-8px_rgba(0,0,0,0.6)] transition-transform hover:-translate-y-0.5 hover:rotate-0 ${FOCUS} ${
        last ? "border-[rgb(var(--cls-rgb))]/70" : "border-[rgb(var(--gilt-rgb))]/35"
      }`}
      style={{ transform: `rotate(${tilt}deg)` }}
    >
      {/* alfinete */}
      <span
        className="absolute left-1/2 -top-1.5 -translate-x-1/2 w-3 h-3 rounded-full border border-black/30 bg-[rgb(var(--cls-rgb))] shadow-[0_1px_2px_rgba(0,0,0,0.5)]"
        aria-hidden="true"
      />
      <span className="block font-display text-[0.98rem] font-bold leading-snug text-heading group-hover:underline underline-offset-4">{p.name.trim()}</span>
      {lvl && <span className="mt-0.5 block font-display text-[10px] font-bold uppercase tracking-widest text-amber-950/55">{lvl}º nível</span>}
    </a>
  );
}

function MapaDoGolpe({ term }: { term: string }) {
  const plans = PLANS.filter((pl) => !term || pl.members.some((m) => norm(`${m.name} ${m.prerequisite ?? ""} ${m.description}`).includes(term)));
  return (
    <div className="mb-16">
      <div className="mb-6">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-heading tracking-wide">Mapa do golpe</h2>
        <p className="mt-1 max-w-[80ch] text-sm italic text-amber-950/65">
          Poderes que destravam outros, montados a partir dos pré-requisitos: comece pela esquerda e siga até o golpe final.
        </p>
      </div>
      {plans.length === 0 && <p className="py-12 text-center italic text-amber-950/60">Nenhum plano encontrado.</p>}
      <ul className="grid gap-6 xl:grid-cols-2">
        {plans.map((pl, i) => (
          <li
            key={pl.finale.id}
            className="relative overflow-hidden rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-inset-rgb))] p-4 sm:p-5"
            style={{
              backgroundImage:
                "radial-gradient(rgba(var(--cls-rgb),0.10) 1px, transparent 1px)",
              backgroundSize: "14px 14px",
            }}
          >
            <header className="mb-4 flex items-baseline justify-between gap-3">
              <span className="font-display text-[11px] font-bold uppercase tracking-[0.3em] text-amber-950/55">
                Plano {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-display text-sm font-bold text-[rgb(var(--cls-rgb))]">Alvo: {pl.finale.name.trim()}</span>
            </header>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              {pl.columns.map((col, d) => (
                <Fragment key={d}>
                  <div className="flex flex-col gap-3 sm:flex-1 min-w-0">
                    {col.map((p, k) => (
                      <Note key={p.id} p={p} tilt={((d + k) % 3) - 1} last={d === pl.columns.length - 1} />
                    ))}
                  </div>
                  {d < pl.columns.length - 1 && (
                    <span className="self-center text-[rgb(var(--cls-rgb))] rotate-90 sm:rotate-0" aria-hidden="true">
                      <ChevronRight size={22} strokeWidth={2.4} />
                    </span>
                  )}
                </Fragment>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function LadinoPoderesPage() {
  return (
    <ClassPowersPage
      theme={THEME}
      powers={powersLadino}
      extraTab={{ id: "mapa-do-golpe", label: "Mapa do golpe", count: PLANS.length, render: (term) => <MapaDoGolpe term={term} /> }}
    />
  );
}