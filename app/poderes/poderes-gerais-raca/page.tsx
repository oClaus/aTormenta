"use client";

import { Dna } from "lucide-react";
import { powersGeraisRaca } from "@/data/powers-gerais-raca";
import { races } from "@/data/races";
import ClassPowersPage, { type ClassTheme } from "@/components/ClassPowers";
import { FOCUS, slugify } from "@/components/Grimorio";
import type { Power } from "@/types/power";

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const hrefOf = (id: string) => `#${encodeURIComponent(id)}`;
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/* Poderes de raça: azul-turquesa, dupla hélice entre seis silhuetas */
const THEME: ClassTheme = {
  slug: "poderes-gerais-raca",
  name: "Raça",
  title: "Poderes Gerais de Raça",
  icon: Dna,
  accent: { dark: "96,196,236", light: "10,100,150" },
  kicker: "Poderes gerais",
  motif: (
  <g strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" fill="none">
    {/* moldura ornamental */}
    <circle cx="100" cy="100" r="92" strokeDasharray="2 5" />

    {/* duas fitas da dupla hélice */}
    <path
      d="M68 22
         C68 42 132 58 132 78
         C132 98 68 102 68 122
         C68 142 132 158 132 178"
      strokeWidth="2"
    />
    <path
      d="M132 22
         C132 42 68 58 68 78
         C68 98 132 102 132 122
         C132 142 68 158 68 178"
      strokeWidth="2"
    />

    {/* ligações entre as duas fitas */}
    <path d="M76 35 L124 35" />
    <path d="M91 49 L109 49" />
    <path d="M111 64 L89 64" />
    <path d="M128 78 L72 78" />
    <path d="M115 94 L85 94" />
    <path d="M85 106 L115 106" />
    <path d="M72 122 L128 122" />
    <path d="M89 138 L111 138" />
    <path d="M109 153 L91 153" />
    <path d="M124 167 L76 167" />

    {/* pequenos marcadores nas extremidades */}
    <circle cx="68" cy="22" r="3" />
    <circle cx="132" cy="22" r="3" />
    <circle cx="68" cy="178" r="3" />
    <circle cx="132" cy="178" r="3" />
  </g>
),
};

const RACE_TEXT = "Poderes de raça são um novo grupo de poderes gerais. São caracterizados por possuírem como pré-requisito pertencer a uma raça específica. Exceto por isso, funcionam como quaisquer outros poderes gerais e devem ser adquiridos seguindo as regras normais de avanço de nível.";

/* raças conhecidas, do nome mais longo ao mais curto ("Medusa Dracônica" antes de "Medusa") */
const RACE_NAMES = [...new Set(races.map((r) => r.name.replace(/\s*Ω\s*$/, "").replace(/\s*\(.*\)\s*$/, "").trim()))].sort((a, b) => b.length - a.length);
const RACE_RE = RACE_NAMES.map((n) => [n, new RegExp(`(^|[^\\p{L}])${escapeRe(n)}(?![\\p{L}])`, "iu")] as const);

const racesOf = (p: Power) => {
  let pre = p.prerequisite ?? "";
  const found: string[] = [];
  RACE_RE.forEach(([n, re]) => {
    if (re.test(pre)) {
      found.push(n);
      pre = pre.replace(re, "$1");
    }
  });
  return found;
};

const GROUPS = (() => {
  const map = new Map<string, Power[]>();
  powersGeraisRaca.forEach((p) => {
    const rs = racesOf(p);
    (rs.length ? rs : ["Outras exigências"]).forEach((r) => map.set(r, [...(map.get(r) ?? []), p]));
  });
  return [...map.entries()]
    .map(([race, list]) => ({ race, list: list.sort((a, b) => a.name.localeCompare(b.name, "pt-BR")) }))
    .sort((a, b) => (a.race === "Outras exigências" ? 1 : b.race === "Outras exigências" ? -1 : a.race.localeCompare(b.race, "pt-BR")));
})();

function RaceNotice() {
  return (
    <aside className="relative overflow-hidden rounded-sm border border-[rgb(var(--cls-rgb))]/40 bg-[rgb(var(--bg-card-rgb))]/70 px-4 sm:px-6 py-4 shadow-[inset_4px_0_0_rgb(var(--cls-rgb))]">
      <div className="flex flex-wrap items-center gap-4">
        <span className="grid place-items-center shrink-0 w-12 h-12 rounded-full border border-[rgb(var(--cls-rgb))]/60 bg-[rgb(var(--bg-inset-rgb))] text-[rgb(var(--cls-rgb))] shadow-[0_0_18px_rgba(var(--cls-rgb),0.3)]">
          <Dna size={22} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <p className="min-w-0 flex-1 text-amber-950/85 text-[1.0625rem] leading-[1.6]">{RACE_TEXT}</p>
        <a
          href="#por-raca"
          className={`shrink-0 rounded-sm border border-[rgb(var(--cls-rgb))]/50 bg-[rgb(var(--cls-rgb))]/15 px-4 py-2 font-display text-sm font-bold text-amber-950/95 hover:bg-[rgb(var(--cls-rgb))]/25 transition-colors ${FOCUS}`}
        >
          Ver por raça ›
        </a>
      </div>
    </aside>
  );
}

function PorRaca({ term }: { term: string }) {
  const groups = GROUPS.map((g) => ({
    ...g,
    list: !term || norm(g.race).includes(term) ? g.list : g.list.filter((p) => norm(`${p.name} ${p.prerequisite ?? ""} ${p.description}`).includes(term)),
  })).filter((g) => g.list.length);
  return (
    <div className="mb-16">
      <h2 className="font-display text-2xl sm:text-3xl font-bold text-heading tracking-wide">Por raça</h2>
      <p className="mt-1 mb-6 text-sm italic text-amber-950/65">Os poderes agrupados pela raça exigida no pré-requisito. Um poder que aceita mais de uma raça aparece em cada uma.</p>
      {groups.length === 0 && <p className="py-12 text-center italic text-amber-950/60">Nada encontrado.</p>}
      <ul className="columns-1 md:columns-2 xl:columns-3 gap-5 [&>li]:mb-5">
        {groups.map((g) => {
          const known = g.race !== "Outras exigências";
          return (
            <li key={g.race} className="card-grain break-inside-avoid rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-card-rgb))] overflow-hidden">
              <header className="flex items-center gap-3 border-b border-[rgb(var(--cls-rgb))]/30 bg-[radial-gradient(circle_at_12%_50%,rgba(var(--cls-rgb),0.22),transparent_65%)] px-4 py-2.5">
                <span className="grid place-items-center shrink-0 w-10 h-10 rounded-full border border-[rgb(var(--cls-rgb))]/60 bg-[rgb(var(--bg-inset-rgb))] text-[rgb(var(--cls-rgb))]">
                  {known ? <span className="font-display text-lg font-bold">{g.race.charAt(0)}</span> : <Dna size={18} aria-hidden="true" />}
                </span>
                <h3 className="flex-1 font-display text-lg font-bold text-heading tracking-wide">{g.race}</h3>
                {known && (
                  <a href={`/racas?raca=${slugify(g.race)}`} className={`font-display text-xs font-bold text-[rgb(var(--cls-rgb))] hover:underline ${FOCUS}`}>
                    raça ›
                  </a>
                )}
              </header>
              <ul className="flex flex-wrap gap-1.5 p-3">
                {g.list.map((p) => (
                  <li key={p.id}>
                    <a
                      href={hrefOf(String(p.id))}
                      className={`block rounded-sm border border-[rgb(var(--cls-rgb))]/35 bg-[rgb(var(--cls-rgb))]/[0.07] px-2 py-0.5 text-[0.95rem] text-amber-950/90 hover:bg-[rgb(var(--cls-rgb))]/20 transition-colors ${FOCUS}`}
                    >
                      {p.name.trim()}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function PoderesGeraisRacaPage() {
  return (
    <ClassPowersPage
      theme={THEME}
      powers={powersGeraisRaca}
      notice={<RaceNotice />}
      extraTab={{ id: "por-raca", label: "Por raça", count: GROUPS.filter((g) => g.race !== "Outras exigências").length, render: (term) => <PorRaca term={term} /> }}
    />
  );
}