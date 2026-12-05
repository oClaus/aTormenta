"use client";

import { Crown } from "lucide-react";
import { powersNobre } from "@/data/powers-nobre";
import ClassPowersPage, { type ClassTheme } from "@/components/ClassPowers";
import { FOCUS } from "@/components/Grimorio";
import type { Power } from "@/types/power";

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const hrefOf = (id: string) => `#${encodeURIComponent(id)}`;
const levelOf = (p: Power) => Number(p.prerequisite?.match(/(\d+)º nível/)?.[1] ?? 0) || null;

/* Identidade do Nobre: púrpura tíria, coroa, louros e flor-de-lis */
const THEME: ClassTheme = {
  slug: "nobre",
  name: "Nobre",
  title: "Poderes do Nobre",
  icon: Crown,
  accent: { dark: "200,118,226", light: "110,30,140" },
  motif: (
    <g strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round">
      {/* coroa de louros */}
      {[1, -1].map((s) => (
        <g key={s} transform={s === -1 ? "translate(200 0) scale(-1 1)" : undefined}>
          <path d="M100 176C58 168 30 132 32 88" />
          {Array.from({ length: 7 }).map((_, i) => {
            const t = 0.12 + i * 0.12;
            const a = Math.PI * (0.55 + t * 0.45);
            const x = (100 + 70 * Math.cos(a)).toFixed(1);
            const y = (100 + 70 * Math.sin(a) * 1.05).toFixed(1);
            return <ellipse key={i} cx={x} cy={y} rx="9" ry="4" transform={`rotate(${(a * 180) / Math.PI + 70} ${x} ${y})`} />;
          })}
        </g>
      ))}
      {/* coroa */}
      <path d="M62 96l12 34h52l12-34-22 16-16-30-16 30z" />
      <path d="M74 140h52M76 130h48" />
      <circle cx="62" cy="92" r="4" />
      <circle cx="100" cy="76" r="4" />
      <circle cx="138" cy="92" r="4" />
      {/* flor-de-lis */}
      <path d="M100 30c-6 8-6 16 0 22 6-6 6-14 0-22zM100 52c-8-6-16-4-18 2 6 0 12 2 18-2zM100 52c8-6 16-4 18 2-6 0-12 2-18-2zM94 54h12" />
    </g>
  ),
  facts: [
    { label: "PV", value: "16 + Constituição" },
    { label: "PM", value: "4 PM por nível" },
  ],
  classLink: "/classes?classe=nobre",
};

/* ------------------------------------------------------------------ */
/* Linhagens: poderes que destravam outros, lidos dos pré-requisitos   */
/* ------------------------------------------------------------------ */

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/* filhos[q] = poderes que exigem q */
const children = new Map<Power, Power[]>();
const hasParent = new Set<Power>();
powersNobre.forEach((p) => {
  const pre = p.prerequisite ?? "";
  powersNobre.forEach((q) => {
    if (q === p) return;
    if (new RegExp(`(^|[\\s,])${escapeRe(q.name.trim())}(?=$|[\\s,.])`, "i").test(pre)) {
      children.set(q, [...(children.get(q) ?? []), p]);
      hasParent.add(p);
    }
  });
});

const byName = (a: Power, b: Power) => a.name.localeCompare(b.name, "pt-BR");
const ROOTS = powersNobre.filter((p) => children.has(p) && !hasParent.has(p)).sort(byName);
const countTree = (p: Power): number => 1 + (children.get(p) ?? []).reduce((n, c) => n + countTree(c), 0);
const treeText = (p: Power): string => [p.name, p.prerequisite ?? "", p.description, ...(children.get(p) ?? []).map(treeText)].join(" ");

/* degraus: poderes que pedem um nível de nobre */
const STEPS = (() => {
  const map = new Map<number, Power[]>();
  powersNobre.forEach((p) => {
    const l = levelOf(p);
    if (l) map.set(l, [...(map.get(l) ?? []), p]);
  });
  return [...map.entries()].sort((a, b) => a[0] - b[0]).map(([level, list]) => ({ level, list: list.sort(byName) }));
})();

function Crest({ p, root = false }: { p: Power; root?: boolean }) {
  const lvl = levelOf(p);
  return (
    <a
      href={hrefOf(String(p.id))}
      className={`group relative inline-flex flex-col items-center text-center rounded-sm ${FOCUS}`}
    >
      {/* escudete */}
      <span
        className={`grid place-items-center border text-[rgb(var(--cls-rgb))] transition-colors group-hover:bg-[rgb(var(--cls-rgb))]/25 ${
          root ? "w-14 h-16 bg-[rgb(var(--cls-rgb))]/20 border-[rgb(var(--cls-rgb))]" : "w-11 h-13 bg-[rgb(var(--cls-rgb))]/10 border-[rgb(var(--cls-rgb))]/60"
        }`}
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 62%, 50% 100%, 0 62%)", height: root ? 64 : 52 }}
        aria-hidden="true"
      >
        <Crown size={root ? 22 : 16} strokeWidth={1.6} className="-mt-2" />
      </span>
      <span className={`mt-1.5 max-w-[11rem] font-display font-bold leading-snug text-heading group-hover:underline underline-offset-4 ${root ? "text-base" : "text-sm"}`}>
        {p.name.trim()}
      </span>
      {lvl && <span className="font-display text-[10px] font-bold uppercase tracking-widest text-amber-950/55">{lvl}º nível</span>}
    </a>
  );
}

/* ramo da árvore: o nó e, abaixo, seus herdeiros ligados por traços */
function Branch({ p, root = false }: { p: Power; root?: boolean }) {
  const kids = (children.get(p) ?? []).slice().sort(byName);
  return (
    <div className="flex flex-col items-center">
      <Crest p={p} root={root} />
      {kids.length > 0 && (
        <>
          <span className="h-4 w-px bg-[rgb(var(--cls-rgb))]/50" aria-hidden="true" />
          <div className="flex justify-center">
            {kids.map((k, i) => (
              <div key={k.id} className="relative flex flex-col items-center px-2 sm:px-3">
                {/* meia-linha para cada lado, formando a barra que une os irmãos */}
                {i > 0 && <span className="absolute left-0 right-1/2 top-0 h-px bg-[rgb(var(--cls-rgb))]/50" aria-hidden="true" />}
                {i < kids.length - 1 && <span className="absolute left-1/2 right-0 top-0 h-px bg-[rgb(var(--cls-rgb))]/50" aria-hidden="true" />}
                <span className="h-4 w-px bg-[rgb(var(--cls-rgb))]/50" aria-hidden="true" />
                <Branch p={k} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function Corte({ term }: { term: string }) {
  const roots = ROOTS.filter((r) => !term || norm(treeText(r)).includes(term));
  const steps = STEPS.map((s) => ({ ...s, list: s.list.filter((p) => !term || norm(`${p.name} ${p.prerequisite ?? ""} ${p.description}`).includes(term)) })).filter(
    (s) => s.list.length
  );
  if (!roots.length && !steps.length) return <p className="py-16 text-center italic text-amber-950/60">Nada encontrado.</p>;

  return (
    <div className="mb-16 space-y-12">
      {roots.length > 0 && (
        <section>
          <h2 className="flex items-center gap-3 font-display text-2xl sm:text-3xl font-bold text-heading tracking-wide">
            Linhagens
            <span className="h-px flex-1 bg-gradient-to-r from-[rgba(var(--cls-rgb),0.5)] to-transparent" aria-hidden="true" />
          </h2>
          <p className="mt-1 mb-5 text-sm italic text-amber-950/65">Poderes que destravam outros, montados a partir dos pré-requisitos: do patriarca aos herdeiros.</p>
          <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {roots.map((r) => (
              <li
                key={r.id}
                className="card-grain flex flex-col items-center rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-card-rgb))] px-4 pb-5 pt-3"
              >
                <span className="mb-3 self-stretch border-b border-[rgb(var(--gilt-rgb))]/20 pb-2 text-center font-display text-[11px] font-bold uppercase tracking-[0.3em] text-amber-950/55">
                  Casa de {r.name.trim()} · {countTree(r)}
                </span>
                <Branch p={r} root />
              </li>
            ))}
          </ul>
        </section>
      )}

      {steps.length > 0 && (
        <section>
          <h2 className="flex items-center gap-3 font-display text-2xl sm:text-3xl font-bold text-heading tracking-wide">
            Degraus da corte
            <span className="h-px flex-1 bg-gradient-to-r from-[rgba(var(--cls-rgb),0.5)] to-transparent" aria-hidden="true" />
          </h2>
          <p className="mt-1 mb-5 text-sm italic text-amber-950/65">Poderes que pedem um nível mínimo, do mais baixo ao mais alto.</p>
          <ol className="relative space-y-3 pl-8">
            <span className="absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-[rgba(var(--cls-rgb),0.25)] to-[rgba(var(--cls-rgb),0.8)]" aria-hidden="true" />
            {steps.map((s) => (
              <li key={s.level} className="relative">
                <span className="absolute -left-8 top-1 grid place-items-center w-6 h-6 rounded-full border border-[rgb(var(--cls-rgb))] bg-[rgb(var(--bg-card-rgb))] font-display text-[10px] font-bold text-[rgb(var(--cls-rgb))]">
                  {s.level}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="w-20 whitespace-nowrap font-display text-xs font-bold uppercase tracking-widest text-amber-950/55">{s.level}º nível</span>
                  {s.list.map((p) => (
                    <a
                      key={p.id}
                      href={hrefOf(String(p.id))}
                      className={`rounded-sm border border-[rgb(var(--cls-rgb))]/40 bg-[rgb(var(--cls-rgb))]/10 px-2 py-0.5 font-display text-sm font-bold text-amber-950/90 hover:bg-[rgb(var(--cls-rgb))]/20 transition-colors ${FOCUS}`}
                    >
                      {p.name.trim()}
                    </a>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}
    </div>
  );
}

export default function NobrePoderesPage() {
  return (
    <ClassPowersPage
      theme={THEME}
      powers={powersNobre}
      extraTab={{ id: "corte", label: "Linhagens e degraus", count: ROOTS.length, render: (term) => <Corte term={term} /> }}
    />
  );
}