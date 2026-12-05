"use client";

import { BookOpenText } from "lucide-react";
import { powersFrade } from "@/data/powers-frade";
import ClassPowersPage, { type ClassTheme } from "@/components/ClassPowers";
import { FOCUS } from "@/components/Grimorio";

const hrefOf = (id: string) => `#${encodeURIComponent(id)}`;
const isSanctum = (name: string) => /^sacr[áa]rio /i.test(name.trim());
const isSanctumTweak = (name: string) => !isSanctum(name) && /sacr[áa]rio/i.test(name);
const isSermon = (name: string) => /^serm[ãa]o /i.test(name.trim());

/* Identidade do Frade: sépia de manuscrito, livro aberto com pena e o círculo do sacrário */
const THEME: ClassTheme = {
  slug: "frade",
  name: "Frade",
  title: "Poderes do Frade",
  icon: BookOpenText,
  accent: { dark: "214,166,120", light: "116,70,30" },
  motif: (
    <g strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round">
      {/* círculo consagrado */}
      <circle cx="100" cy="100" r="94" strokeDasharray="5 4" />
      <circle cx="100" cy="100" r="86" />
      {Array.from({ length: 12 }).map((_, i) => (
        <path key={i} d="M100 10v8" transform={`rotate(${i * 30} 100 100)`} />
      ))}
      {/* livro aberto */}
      <path d="M100 74c-14-10-32-12-50-8v66c18-4 36-2 50 8 14-10 32-12 50-8V66c-18-4-36-2-50 8z" />
      <path d="M100 74v66" />
      <path d="M60 82c12-2 24 0 32 5M60 94c12-2 24 0 32 5M60 106c12-2 24 0 32 5M60 118c12-2 24 0 32 5" strokeDasharray="2 2" />
      <path d="M140 82c-12-2-24 0-32 5M140 94c-12-2-24 0-32 5M140 106c-12-2-24 0-32 5" strokeDasharray="2 2" />
      {/* pena */}
      <path d="M150 40c-16 8-28 22-34 40 14-4 26-14 34-40zM116 80l-6 14" />
      <path d="M126 64l10-4M122 72l9-2" />
    </g>
  ),
  facts: [
    { label: "PV", value: "12 + Constituição" },
    { label: "PM", value: "6 PM por nível" },
  ],
  classLink: "/classes?classe=frade",
  badges: [
    { label: "Sacrário", test: (p) => isSanctum(p.name) },
    { label: "Sermão", test: (p) => isSermon(p.name) },
  ],
};

/* ------------------------------------------------------------------ */
/* Sacrários (texto preservado; os destaques em negrito são do original) */
/* ------------------------------------------------------------------ */

const SANCTUM_INTRO = "Alguns poderes de frade são sacrários — uma área consagrada pelo poder divino. Esses poderes compartilham das seguintes regras:";
/* cada regra em pedaços: [1, texto] fica em destaque */
const SANCTUM_RULES: [number, string][][] = [
  [[0, "Criar um sacrário gasta uma "], [1, "ação padrão e 3 PM"], [0, "."]],
  [[0, "Um sacrário ocupa uma esfera de "], [1, "3m de raio em alcance curto"], [0, "."]],
  [[0, "Um sacrário "], [1, "dura até o fim da cena"], [0, ", a menos que sua descrição diga o contrário."]],
  [[0, "Você pode ter um número de sacrários ativos simultâneos igual à sua "], [1, "Sabedoria"], [0, "."]],
  [[0, "Um sacrário não pode ser criado em uma área afetada por outro sacrário ou onde haja um símbolo visível de uma divindade diferente da sua."]],
  [[0, "Para ser afetada, uma criatura precisa estar "], [1, "inteiramente dentro da área"], [0, " do sacrário."]],
];

const byName = (a: { name: string }, b: { name: string }) => a.name.localeCompare(b.name, "pt-BR");
const SANCTUMS = powersFrade.filter((p) => isSanctum(p.name)).sort(byName);
const TWEAKS = powersFrade.filter((p) => isSanctumTweak(p.name)).sort(byName);

function Chip({ id, label }: { id: string; label: string }) {
  return (
    <a
      href={hrefOf(id)}
      className={`rounded-sm border border-[rgb(var(--cls-rgb))]/45 bg-[rgb(var(--cls-rgb))]/10 px-2 py-0.5 font-display text-sm font-bold text-amber-950/90 hover:bg-[rgb(var(--cls-rgb))]/20 transition-colors ${FOCUS}`}
    >
      {label}
    </a>
  );
}

/* diagrama do sacrário: esfera de 3m de raio em alcance curto */
function SanctumDiagram() {
  return (
    <svg viewBox="0 0 160 160" className="w-36 h-36 sm:w-40 sm:h-40 text-[rgb(var(--cls-rgb))]" fill="none" stroke="currentColor" aria-hidden="true">
      <circle cx="80" cy="80" r="70" fill="currentColor" fillOpacity="0.08" strokeWidth="1.2" />
      <circle cx="80" cy="80" r="70" strokeWidth="1" strokeDasharray="3 5" className="origin-center animate-[spin_40s_linear_infinite] motion-reduce:animate-none" style={{ transformBox: "fill-box" }} />
      <circle cx="80" cy="80" r="56" strokeWidth="0.6" strokeDasharray="1 4" />
      {Array.from({ length: 8 }).map((_, i) => (
        <path key={i} d="M80 14v6" strokeWidth="1.2" transform={`rotate(${i * 45} 80 80)`} />
      ))}
      {/* raio */}
      <path d="M80 80h70" strokeWidth="1" />
      <path d="M146 76l4 4-4 4" strokeWidth="1" />
      <text x="114" y="74" textAnchor="middle" fontSize="11" fill="currentColor" stroke="none" className="font-display font-bold">
        3m
      </text>
      {/* cálice no centro */}
      <path d="M70 66h20c0 10-4 16-10 16s-10-6-10-16zM80 82v10M73 94h14" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

function SanctumNotice() {
  return (
    <aside className="relative overflow-hidden rounded-sm border border-[rgb(var(--cls-rgb))]/40 bg-[rgb(var(--bg-card-rgb))]/70 px-4 sm:px-6 py-5">
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
        <div className="shrink-0">
          <SanctumDiagram />
        </div>
        <div className="min-w-0 flex-1 text-amber-950/90 text-[1.0625rem] leading-[1.6]">
          <h2 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide">Sacrários</h2>
          <p className="mt-0.5 text-amber-950/80">{SANCTUM_INTRO}</p>
          <ul className="mt-2 space-y-1.5">
            {SANCTUM_RULES.map((parts, i) => (
              <li key={i} className="flex gap-2.5">
                <span className="text-[rgb(var(--cls-rgb))] text-[10px] mt-[0.7em]" aria-hidden="true">◆</span>
                <span>
                  {parts.map(([strong, t], k) =>
                    strong ? (
                      <strong key={k} className="font-bold text-[rgb(var(--cls-rgb))]">
                        {t}
                      </strong>
                    ) : (
                      <span key={k}>{t}</span>
                    )
                  )}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-4 space-y-2 border-t border-[rgb(var(--gilt-rgb))]/20 pt-3">
            {SANCTUMS.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/55 mr-1">Sacrários</span>
                {SANCTUMS.map((p) => (
                  <Chip key={p.id} id={String(p.id)} label={p.name.replace(/^sacr[áa]rio\s*/i, "").trim()} />
                ))}
              </div>
            )}
            {TWEAKS.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/55 mr-1">Aprimorar</span>
                {TWEAKS.map((p) => (
                  <Chip key={p.id} id={String(p.id)} label={p.name.trim()} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}

export default function FradePoderesPage() {
  return <ClassPowersPage theme={THEME} powers={powersFrade} notice={<SanctumNotice />} />;
}