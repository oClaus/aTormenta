"use client";

import { Sun } from "lucide-react";
import { powersGeraisConcedido } from "@/data/powers-gerais-concedido";
import ClassPowersPage, { type ClassTheme } from "@/components/ClassPowers";
import { FOCUS } from "@/components/Grimorio";
import type { Power } from "@/types/power";

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const hrefOf = (id: string) => `#${encodeURIComponent(id)}`;

/* Poderes concedidos: azul celeste com sol radiante e o círculo do Panteão */
const THEME: ClassTheme = {
  slug: "poderes-gerais-concedidos",
  name: "Concedidos",
  title: "Poderes Gerais Concedidos",
  icon: Sun,
  accent: { dark: "120,184,250", light: "24,92,170" },
  kicker: "Poderes gerais",
  motif: (
    <g strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round">
      {/* vinte nós: o Panteão */}
      <circle cx="100" cy="100" r="86" />
      {Array.from({ length: 20 }).map((_, i) => (
        <circle key={i} cx="100" cy="14" r="4" transform={`rotate(${i * 18} 100 100)`} />
      ))}
      {/* sol */}
      {Array.from({ length: 12 }).map((_, i) => (
        <path key={i} d="M100 40l6 26h-12z" transform={`rotate(${i * 30} 100 100)`} />
      ))}
      <circle cx="100" cy="100" r="30" />
      <circle cx="100" cy="100" r="22" strokeDasharray="2 3" />
    </g>
  ),
};

/* texto de regra da página original (preservado) */
const GRANTED_TEXT = "Todos os poderes desta seção possuem como pré-requisito ser devoto de um dos deuses indicados. O atributo-chave desses poderes é Sabedoria.";

function GrantedNotice() {
  return (
    <aside className="relative overflow-hidden rounded-sm border border-[rgb(var(--cls-rgb))]/40 bg-[rgb(var(--bg-card-rgb))]/70 px-4 sm:px-6 py-4 shadow-[inset_4px_0_0_rgb(var(--cls-rgb))]">
      <div className="flex flex-wrap items-center gap-4">
        <span className="grid place-items-center shrink-0 w-12 h-12 rounded-full border border-[rgb(var(--cls-rgb))]/60 bg-[rgb(var(--bg-inset-rgb))] text-[rgb(var(--cls-rgb))] shadow-[0_0_18px_rgba(var(--cls-rgb),0.35)]">
          <Sun size={22} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <p className="min-w-0 flex-1 text-amber-950/85 text-[1.0625rem] leading-[1.6]">{GRANTED_TEXT}</p>
        <a
          href="#divindades"
          className={`shrink-0 rounded-sm border border-[rgb(var(--cls-rgb))]/50 bg-[rgb(var(--cls-rgb))]/15 px-4 py-2 font-display text-sm font-bold text-amber-950/95 hover:bg-[rgb(var(--cls-rgb))]/25 transition-colors ${FOCUS}`}
        >
          Ver por divindade ›
        </a>
      </div>
    </aside>
  );
}

/* "Arquearia de Outrora (Glórienn)" → divindades entre parênteses no fim do nome */
const deitiesOf = (p: Power) => {
  const m = p.name.match(/\(([^()]+)\)\s*$/);
  return m ? m[1].split(/\s*(?:,|\be\b)\s*/).map((d) => d.trim()).filter(Boolean) : [];
};
const shortName = (p: Power) => p.name.replace(/\s*\([^()]+\)\s*$/, "").trim();

const DEITIES = (() => {
  const map = new Map<string, Power[]>();
  powersGeraisConcedido.forEach((p) => deitiesOf(p).forEach((d) => map.set(d, [...(map.get(d) ?? []), p])));
  return [...map.entries()]
    .map(([name, list]) => ({ name, list: list.sort((a, b) => shortName(a).localeCompare(shortName(b), "pt-BR")) }))
    .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
})();

function Panteao({ term }: { term: string }) {
  const deities = DEITIES.map((d) => ({
    ...d,
    list: !term || norm(d.name).includes(term) ? d.list : d.list.filter((p) => norm(`${p.name} ${p.description}`).includes(term)),
  })).filter((d) => d.list.length);

  return (
    <div className="mb-16">
      <h2 className="font-display text-2xl sm:text-3xl font-bold text-heading tracking-wide">Por divindade</h2>
      <p className="mt-1 mb-4 text-sm italic text-amber-950/65">Os poderes agrupados pela divindade indicada no nome. Um poder de mais de uma divindade aparece em cada uma.</p>

      {/* atalhos do Panteão */}
      <nav aria-label="Divindades" className="mb-8 flex flex-wrap gap-1.5">
        {deities.map((d) => (
          <a
            key={d.name}
            href={`#deus-${encodeURIComponent(d.name)}`}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById(`deus-${d.name}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className={`rounded-full border border-[rgb(var(--cls-rgb))]/40 px-2.5 py-0.5 font-display text-sm font-bold text-amber-950/85 hover:bg-[rgb(var(--cls-rgb))]/15 transition-colors ${FOCUS}`}
          >
            {d.name} <span className="text-xs font-normal text-amber-950/50">{d.list.length}</span>
          </a>
        ))}
      </nav>

      {deities.length === 0 && <p className="py-12 text-center italic text-amber-950/60">Nada encontrado.</p>}
      <ul className="columns-1 md:columns-2 xl:columns-3 gap-5 [&>li]:mb-5">
        {deities.map((d) => (
          <li
            key={d.name}
            id={`deus-${d.name}`}
            className="card-grain break-inside-avoid scroll-mt-6 rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-card-rgb))] overflow-hidden"
          >
            <header className="flex items-center gap-3 border-b border-[rgb(var(--cls-rgb))]/30 bg-[radial-gradient(circle_at_12%_50%,rgba(var(--cls-rgb),0.22),transparent_65%)] px-4 py-2.5">
              <span className="grid place-items-center shrink-0 w-10 h-10 rounded-full border border-[rgb(var(--cls-rgb))]/60 bg-[rgb(var(--bg-inset-rgb))] font-display text-lg font-bold text-[rgb(var(--cls-rgb))]">
                {d.name.charAt(0)}
              </span>
              <h3 className="flex-1 font-display text-lg font-bold text-heading tracking-wide">{d.name}</h3>
              <span className="font-display text-xs font-bold text-amber-950/50">{d.list.length}</span>
            </header>
            <ul className="flex flex-wrap gap-1.5 p-3">
              {d.list.map((p) => (
                <li key={p.id}>
                  <a
                    href={hrefOf(String(p.id))}
                    className={`block rounded-sm border border-[rgb(var(--cls-rgb))]/35 bg-[rgb(var(--cls-rgb))]/[0.07] px-2 py-0.5 text-[0.95rem] text-amber-950/90 hover:bg-[rgb(var(--cls-rgb))]/20 transition-colors ${FOCUS}`}
                  >
                    {shortName(p)}
                  </a>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function PoderesGeraisConcedidosPage() {
  return (
    <ClassPowersPage
      theme={THEME}
      powers={powersGeraisConcedido}
      notice={<GrantedNotice />}
      extraTab={{ id: "divindades", label: "Por divindade", count: DEITIES.length, render: (term) => <Panteao term={term} /> }}
    />
  );
}