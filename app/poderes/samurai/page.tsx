"use client";

import { forwardRef } from "react";
import { type LucideIcon, type LucideProps } from "lucide-react";
import { powersSamurai } from "@/data/powers-samurai";
import ClassPowersPage, { type ClassTheme } from "@/components/ClassPowers";
import { FOCUS } from "@/components/Grimorio";

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const hrefOf = (id: string) => `#${encodeURIComponent(id)}`;

/* Shuriken (a lucide não tem katana nem shurikend), o mesmo desenho da página principal de poderes */
const Shuriken = forwardRef<SVGSVGElement, LucideProps>(({ size = 24, strokeWidth = 1.5, ...rest }, ref) => (
  <svg
    ref={ref}
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...rest}
  >
    {[0, 90, 180, 270].map((r) => (
      <path
        key={r}
        d="M9.8 10.2C10.6 6.6 13 3.9 17.4 2.6 15.6 5.4 14.9 8 14.2 10.6Z"
        transform={`rotate(${r} 12 12)`}
        fill="currentColor"
        fillOpacity="0.18"
      />
    ))}
    <circle cx="12" cy="12" r="2.1" fill="rgb(var(--bg-inset-rgb))" />
  </svg>
));
Shuriken.displayName = "Shuriken";

/* ------------------------------------------------------------------ */
/* Arma ancestral: lido dos pré-requisitos, sem tocar no texto          */
/* ------------------------------------------------------------------ */

type Entry = { id: string; name: string; trait: string; extra: string[]; level10: boolean };

/* "10º nível de samurai, arma ancestral assassina, Ronin." → traço "assassina", extra ["Ronin"] */
function parseAncestral(prereq: string | undefined): Omit<Entry, "id" | "name"> | null {
  if (!prereq) return null;
  const m = prereq.match(/arma ancestral (.+?)\.?\s*$/i);
  if (!m) return null;
  const parts = m[1].split(/,\s*/);
  const trait: string[] = [];
  const extra: string[] = [];
  parts.forEach((part) => (/^[A-ZÁÉÍÓÚÂÊÔÃÕ]/.test(part) && trait.length ? extra : trait).push(part));
  return { trait: trait.join(", "), extra, level10: /10º nível/.test(prereq) };
}

const ANCESTRAL: Entry[] = powersSamurai
  .map((p) => {
    const parsed = parseAncestral(p.prerequisite);
    return parsed ? { id: String(p.id), name: p.name.trim(), ...parsed } : null;
  })
  .filter((e): e is Entry => !!e)
  .sort((a, b) => a.trait.localeCompare(b.trait, "pt-BR"));

/* "de mitral", "de aço-rubi"… são materiais; "de arremesso" é um tipo de arma */
const isMaterial = (e: Entry) => /^de /.test(e.trait) && !/^de arremesso/.test(e.trait);

const GROUPS = [
  { id: "materiais", title: "Materiais", hint: "a arma ancestral feita de um material especial", test: isMaterial },
  { id: "encantos", title: "Encantos e melhorias", hint: "a arma ancestral com um encanto ou melhoria", test: (e: Entry) => !isMaterial(e) },
];

/* Identidade do Samurai: jade do Império, ensō a pincel e katanas cruzadas */
const THEME: ClassTheme = {
  slug: "samurai",
  name: "Samurai",
  title: "Poderes do Samurai",
  icon: Shuriken as unknown as LucideIcon,
  accent: { dark: "64,198,140", light: "8,108,70" },
  motif: (
    <g strokeLinecap="round" strokeLinejoin="round">
      {/* ensō */}
      <path d="M150 52A70 70 0 1 0 164 118" strokeWidth="9" opacity="0.55" />
      <path d="M152 50A72 72 0 1 0 168 116" strokeWidth="1" />
      {/* katanas cruzadas */}
      <g strokeWidth="1">
        <path d="M34 176c40-48 88-98 140-148M40 182c40-48 88-98 140-150" />
        <path d="M58 140l14 14M48 164l10-10" strokeWidth="2.4" />
        <ellipse cx="62" cy="148" rx="9" ry="4" transform="rotate(-45 62 148)" />
        <path d="M166 176c-40-48-88-98-140-148M160 182c-40-48-88-98-140-150" />
        <path d="M142 140l-14 14M152 164l-10-10" strokeWidth="2.4" />
        <ellipse cx="138" cy="148" rx="9" ry="4" transform="rotate(45 138 148)" />
      </g>
      {/* sol nascente */}
      <circle cx="100" cy="86" r="16" strokeWidth="1" />
    </g>
  ),
  facts: [
    { label: "PV", value: "20 + Constituição" },
    { label: "PM", value: "3 PM por nível" },
  ],
  classLink: "/classes?classe=samurai",
  badges: [
    { label: "Arma ancestral", test: (p) => /arma ancestral/i.test(p.prerequisite ?? "") },
    { label: "Serenidade", test: (p) => /serenidade dos kami/i.test(p.prerequisite ?? "") },
  ],
};

/* ------------------------------------------------------------------ */
/* Aba: o arsenal da arma ancestral, organizado pelo traço exigido      */
/* ------------------------------------------------------------------ */

function Arsenal({ term }: { term: string }) {
  const list = ANCESTRAL.filter((e) => !term || norm(`${e.trait} ${e.name} ${e.extra.join(" ")}`).includes(term));
  if (!list.length) return <p className="py-16 text-center italic text-amber-950/60">Nada encontrado.</p>;

  return (
    <div className="mb-16 space-y-12">
      {GROUPS.map((g) => {
        const items = list.filter(g.test);
        if (!items.length) return null;
        return (
          <section key={g.id}>
            <h2 className="flex items-center gap-3 font-display text-2xl sm:text-3xl font-bold text-heading tracking-wide">
              {g.title}
              <span className="font-display text-sm font-bold text-amber-950/50">{items.length}</span>
              <span className="h-px flex-1 bg-gradient-to-r from-[rgba(var(--cls-rgb),0.5)] to-transparent" aria-hidden="true" />
            </h2>
            <p className="mt-1 mb-5 text-sm italic text-amber-950/60">Poderes que exigem {g.hint}.</p>

            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {items.map((e) => (
                <li key={e.id}>
                  <a
                    href={hrefOf(e.id)}
                    className={`group card-grain relative flex h-full items-stretch overflow-hidden rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-card-rgb))] transition-colors hover:border-[rgb(var(--cls-rgb))]/60 ${FOCUS}`}
                  >
                    {/* lâmina: faixa da cor da classe com a tsuba */}
                    <span className="relative w-2 shrink-0 bg-gradient-to-b from-[rgba(var(--cls-rgb),0.85)] to-[rgba(var(--cls-rgb),0.25)]" aria-hidden="true">
                      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-[rgb(var(--cls-rgb))] bg-[rgb(var(--bg-card-rgb))]" />
                    </span>
                    <span className="min-w-0 flex-1 px-3.5 py-2.5">
                      <span className="flex items-start justify-between gap-2">
                        <span className="font-display text-[11px] font-bold uppercase tracking-widest text-[rgb(var(--cls-rgb))] leading-snug">
                          {e.trait}
                        </span>
                        {e.level10 && (
                          <span className="shrink-0 rounded-full border border-[rgb(var(--cls-rgb))]/50 px-1.5 font-display text-[10px] font-bold text-amber-950/70">
                            10º
                          </span>
                        )}
                      </span>
                      <span className="mt-0.5 block font-display text-lg font-bold text-heading leading-snug group-hover:underline underline-offset-4">
                        {e.name}
                      </span>
                      {e.extra.length > 0 && (
                        <span className="mt-0.5 block text-xs text-amber-950/60">também exige {e.extra.join(", ")}</span>
                      )}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

export default function SamuraiPoderesPage() {
  return (
    <ClassPowersPage
      theme={THEME}
      powers={powersSamurai}
      extraTab={{ id: "arma-ancestral", label: "Arma Ancestral", count: ANCESTRAL.length, render: (term) => <Arsenal term={term} /> }}
    />
  );
}