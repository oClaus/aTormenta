"use client";

import { Check, Footprints, GraduationCap } from "lucide-react";
import { powersGeraisEscola } from "@/data/powers-gerais-escola-de-combate";
import { powersGerais } from "@/data/powers-gerais";
import { powersGeraisDestino } from "@/data/powers-gerais-destino";
import { powersGeraisConcedido } from "@/data/powers-gerais-concedido";
import { powersGeraisMagia } from "@/data/powers-gerais-magia";
import ClassPowersPage, { type ClassTheme } from "@/components/ClassPowers";
import { FOCUS } from "@/components/Grimorio";
import type { Power } from "@/types/power";

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const hrefOf = (id: string) => `#${encodeURIComponent(id)}`;

/* Escolas de combate: azul-aço, pegadas de um kata em espiral */
const THEME: ClassTheme = {
  slug: "poderes-gerais-escola",
  name: "Escolas de Combate",
  title: "Poderes Gerais de Escolas de Combate",
  icon: Footprints,
  accent: { dark: "132,172,226", light: "36,76,138" },
  kicker: "Poderes gerais",
  motif: (
  <g strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" fill="none">
    {/* círculo ornamental externo */}
    <circle cx="100" cy="100" r="92" strokeDasharray="2 5" />

    {/* limite externo da arena */}
    <rect x="32" y="32" width="136" height="136" rx="3" />

    {/* estrutura do ringue */}
    <rect x="48" y="48" width="104" height="104" />

    {/* cordas do ringue */}
    <rect x="54" y="54" width="92" height="92" strokeDasharray="3 3" />

    {/* postes nos quatro cantos */}
    {[
      [48, 48],
      [152, 48],
      [48, 152],
      [152, 152],
    ].map(([x, y], i) => (
      <g key={i}>
        <circle cx={x} cy={y} r="5" strokeWidth="1.4" />
        <circle cx={x} cy={y} r="1.5" />
      </g>
    ))}

    {/* diagonais de sustentação */}
    <path d="M48 48L54 54 M152 48L146 54 M48 152L54 146 M152 152L146 146" />

    {/* marcação central do tatame */}
    <circle cx="100" cy="100" r="27" />
    <circle cx="100" cy="100" r="19" strokeDasharray="2 4" />

    {/* símbolo de impacto no centro */}
    <path
      d="M100 78L106 93L122 87L113 100L126 108L110 110L112 126L100 115L88 126L90 110L74 108L87 100L78 87L94 93Z"
      strokeWidth="1.2"
    />

    {/* marcações do chão */}
    <path d="M100 32V42 M100 158V168 M32 100H42 M158 100H168" />
  </g>
),
};

/* ------------------------------------------------------------------ */
/* Regras das escolas (texto preservado)                               */
/* ------------------------------------------------------------------ */

const SCHOOL_TEXT = [
  "Apresentadas pela primeira vez no Manual do Combate de Tormenta RPG a atualizadas para Tormenta20, as escolas de combate podem ser encaradas como uma evolução dos estilos: representam uma maneira mais específica e até mais eficiente de lutar, mas demandam pré-requisitos mais complexos, por isso é muito difícil que o mesmo personagem conheça mais de uma escola de combate.",
  "Em termos de regras, escolas de combate são consideradas poderes de combate. Entretanto, não é possível usar mais de uma escola ao mesmo tempo (um personagem que conheça mais de uma escola deve declarar, no início de seu turno, qual escola usará até seu próximo turno).",
];

function SchoolNotice() {
  return (
    <aside className="relative overflow-hidden rounded-sm border border-[rgb(var(--cls-rgb))]/40 bg-[rgb(var(--bg-card-rgb))]/70 px-4 sm:px-6 py-5">
      <div className="flex items-start gap-4">
        <span className="hidden sm:grid place-items-center shrink-0 w-12 h-12 rounded-full border border-[rgb(var(--cls-rgb))]/60 bg-[rgb(var(--bg-inset-rgb))] text-[rgb(var(--cls-rgb))] shadow-[0_0_18px_rgba(var(--cls-rgb),0.3)]">
          <GraduationCap size={22} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1 text-amber-950/90 text-[1.0625rem] leading-[1.6]">
          <h2 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide">Escolas de combate</h2>
          {SCHOOL_TEXT.map((t) => (
            <p key={t} className="mt-1.5 text-amber-950/80">
              {t}
            </p>
          ))}
          <a href="#caminhos" className={`mt-3 inline-block font-display text-sm font-bold text-[rgb(var(--cls-rgb))] hover:underline ${FOCUS}`}>
            Ver o caminho de cada escola ›
          </a>
        </div>
      </div>
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/* Caminhos: o pré-requisito de cada escola virou uma trilha de treino */
/* ------------------------------------------------------------------ */

/* poderes gerais que podem aparecer nos pré-requisitos, com a página de cada um */
const SOURCES: { slug: string; list: Power[] }[] = [
  { slug: "poderes-gerais", list: powersGerais },
  { slug: "poderes-gerais-destino", list: powersGeraisDestino },
  { slug: "poderes-gerais-magia", list: powersGeraisMagia },
  { slug: "poderes-gerais-concedidos", list: powersGeraisConcedido },
];
const baseName = (n: string) => norm(n.replace(/\s*\([^()]*\)\s*$/, "").trim());
const LOOKUP = new Map<string, string>();
SOURCES.forEach(({ slug, list }) =>
  list.forEach((p) => {
    const key = baseName(p.name);
    if (!LOOKUP.has(key)) LOOKUP.set(key, `/poderes/${slug}#${encodeURIComponent(String(p.id))}`);
  })
);

type Step = { text: string; href?: string; kind: "poder" | "pericia" };
const stepsOf = (p: Power): Step[] =>
  (p.prerequisite ?? "")
    .replace(/\.\s*$/, "")
    .split(/,\s*/)
    .filter(Boolean)
    .map((text) => {
      if (/^(treinado|proficiente)/i.test(text)) return { text, kind: "pericia" as const };
      /* "Estilo Desarmado (ou Briga)" → procura pelo nome principal */
      const main = text.replace(/\s*\(.*\)\s*$/, "");
      return { text, href: LOOKUP.get(norm(main)), kind: "poder" as const };
    });

const SCHOOLS = powersGeraisEscola.slice().sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));

function Caminhos({ term }: { term: string }) {
  const list = SCHOOLS.filter((s) => !term || norm(`${s.name} ${s.prerequisite ?? ""} ${s.description}`).includes(term));
  return (
    <div className="mb-16">
      <h2 className="font-display text-2xl sm:text-3xl font-bold text-heading tracking-wide">Caminhos de treino</h2>
      <p className="mt-1 mb-6 text-sm italic text-amber-950/65">
        O pré-requisito de cada escola como uma trilha: os poderes levam à página onde estão, e a escola fica no fim do caminho.
      </p>
      {list.length === 0 && <p className="py-12 text-center italic text-amber-950/60">Nada encontrado.</p>}
      <ul className="grid gap-5 lg:grid-cols-2">
        {list.map((s) => {
          const steps = stepsOf(s);
          return (
            <li key={s.id} className="card-grain relative rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-card-rgb))] p-4 sm:p-5">
              <ol className="relative space-y-2 pl-7">
                <span className="absolute left-[0.6rem] top-2 bottom-12 w-px border-l border-dashed border-[rgb(var(--cls-rgb))]/50" aria-hidden="true" />
                {steps.map((st, i) => (
                  <li key={i} className="relative flex items-center gap-2">
                    <span
                      className="absolute -left-7 grid place-items-center w-5 h-5 rounded-full border border-[rgb(var(--cls-rgb))]/60 bg-[rgb(var(--bg-inset-rgb))] text-[rgb(var(--cls-rgb))]"
                      aria-hidden="true"
                    >
                      {st.kind === "pericia" ? <Check size={11} strokeWidth={3} /> : <Footprints size={11} />}
                    </span>
                    {st.href ? (
                      <a
                        href={st.href}
                        className={`rounded-sm border border-[rgb(var(--cls-rgb))]/40 bg-[rgb(var(--cls-rgb))]/10 px-2 py-0.5 font-display text-sm font-bold text-amber-950/90 hover:bg-[rgb(var(--cls-rgb))]/20 transition-colors ${FOCUS}`}
                      >
                        {st.text}
                      </a>
                    ) : (
                      <span className={st.kind === "pericia" ? "text-sm italic text-amber-950/70" : "font-display text-sm font-bold text-amber-950/85"}>{st.text}</span>
                    )}
                  </li>
                ))}
                {/* a escola, no fim da trilha */}
                <li className="relative pt-2">
                  <span
                    className="absolute -left-7 top-3 grid place-items-center w-6 h-6 -ml-0.5 rounded-full border border-[rgb(var(--cls-rgb))] bg-[rgb(var(--cls-rgb))] text-[rgb(var(--bg-rgb))]"
                    aria-hidden="true"
                  >
                    <GraduationCap size={13} />
                  </span>
                  <a href={hrefOf(String(s.id))} className={`group block rounded-sm ${FOCUS}`}>
                    <span className="block font-display text-[10px] font-bold uppercase tracking-[0.3em] text-amber-950/55">Escola</span>
                    <span className="block font-display text-xl font-bold text-heading tracking-wide group-hover:underline underline-offset-4">{s.name.trim()}</span>
                  </a>
                </li>
              </ol>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function PoderesGeraisEscolaPage() {
  return (
    <ClassPowersPage
      theme={THEME}
      powers={powersGeraisEscola}
      notice={<SchoolNotice />}
      extraTab={{ id: "caminhos", label: "Caminhos de treino", count: SCHOOLS.length, render: (term) => <Caminhos term={term} /> }}
    />
  );
}