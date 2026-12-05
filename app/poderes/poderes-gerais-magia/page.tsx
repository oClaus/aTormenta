"use client";

import { Sparkles } from "lucide-react";
import { powersGeraisMagia } from "@/data/powers-gerais-magia";
import ClassPowersPage, { type ClassTheme } from "@/components/ClassPowers";
import { FOCUS } from "@/components/Grimorio";

/* Poderes gerais de magia: azul-arcano, círculos de conjuração concêntricos */
const THEME: ClassTheme = {
  slug: "poderes-gerais-magia",
  name: "Magia",
  title: "Poderes Gerais de Magia",
  icon: Sparkles,
  accent: { dark: "140,156,255", light: "58,62,190" },
  kicker: "Poderes gerais",
  motif: (
  <g strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round">
    {/* círculos arcanos externos */}
    <circle cx="100" cy="100" r="91" strokeDasharray="2 5" />
    <circle cx="100" cy="100" r="82" />
    <circle cx="100" cy="100" r="72" strokeDasharray="5 5" />

    {/* marcas rúnicas ao redor do círculo */}
    {Array.from({ length: 12 }).map((_, i) => (
      <g key={i} transform={`rotate(${i * 30} 100 100)`}>
        <path d="M100 9v8 M96 13h8" />
        <circle cx="100" cy="24" r="2" />
      </g>
    ))}

    {/* órbitas mágicas */}
    <ellipse
      cx="100"
      cy="100"
      rx="53"
      ry="25"
      transform="rotate(-35 100 100)"
      strokeDasharray="3 5"
    />
    <ellipse
      cx="100"
      cy="100"
      rx="53"
      ry="25"
      transform="rotate(35 100 100)"
      strokeDasharray="3 5"
    />

    {/* símbolos nos quatro pontos cardeais */}
    <path d="M100 39l5 9-5 9-5-9z" />
    <path d="M100 143l5 9-5 9-5-9z" />
    <path d="M39 100l9-5 9 5-9 5z" />
    <path d="M143 100l9-5 9 5-9 5z" />

    {/* cristal mágico central */}
    <path
      d="M100 65 L119 91 L100 135 L81 91 Z"
      strokeWidth="1.5"
    />
    <path d="M100 65v70 M81 91h38 M81 91l19 9 19-9 M100 100l-19-9 M100 100l19-9" />

    {/* núcleo de energia */}
    <circle cx="100" cy="100" r="7" />
    <circle cx="100" cy="100" r="2.5" fill="currentColor" />

    {/* pequenas partículas mágicas */}
    <path d="M52 59v10 M47 64h10 M148 59v10 M143 64h10" />
    <path d="M52 131v8 M48 135h8 M148 131v8 M144 135h8" />

    {/* pequenos pontos de energia */}
    <circle cx="65" cy="100" r="2" />
    <circle cx="135" cy="100" r="2" />
    <circle cx="100" cy="52" r="2" />
    <circle cx="100" cy="148" r="2" />
  </g>
),
  badges: [
    { label: "Aprimoramento", test: (p) => /aprimoramento/i.test(p.name) },
    { label: "Encantar", test: (p) => /^encantar /i.test(p.name.trim()) },
  ],
};

/* ------------------------------------------------------------------ */
/* Regras da página original (texto preservado)                        */
/* ------------------------------------------------------------------ */

const MAGIC_TEXT = "Todos os poderes deste grupo possuem como pré-requisito lançar magias.";
const ENHANCE_TEXT =
  "Estes poderes acrescentam melhorias às magias conhecidas pelo conjurador. Eles seguem todas as regras para aprimoramentos. Você pode aplicar quantos aprimoramentos quiser, desde que não ultrapasse seu limite de PM.";
const ENHANCEMENTS = powersGeraisMagia.filter((p) => /aprimoramento/i.test(p.name)).sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));

function MagicNotice() {
  return (
    <aside className="relative overflow-hidden rounded-sm border border-[rgb(var(--cls-rgb))]/40 bg-[rgb(var(--bg-card-rgb))]/70 px-4 sm:px-6 py-5">
      <div className="flex items-start gap-4">
        <span className="hidden sm:grid place-items-center shrink-0 w-12 h-12 rounded-full border border-[rgb(var(--cls-rgb))]/60 bg-[rgb(var(--bg-inset-rgb))] text-[rgb(var(--cls-rgb))] shadow-[0_0_18px_rgba(var(--cls-rgb),0.35)]">
          <Sparkles size={22} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1 text-amber-950/90 text-[1.0625rem] leading-[1.6]">
          <p className="font-display text-base sm:text-lg font-bold text-heading">{MAGIC_TEXT}</p>
          <div className="mt-4 border-t border-[rgb(var(--gilt-rgb))]/20 pt-3">
            <h2 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide">Poderes de Aprimoramento</h2>
            <p className="mt-0.5 text-amber-950/80">{ENHANCE_TEXT}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {ENHANCEMENTS.map((p) => (
                <a
                  key={p.id}
                  href={`#${encodeURIComponent(String(p.id))}`}
                  className={`rounded-sm border border-[rgb(var(--cls-rgb))]/45 bg-[rgb(var(--cls-rgb))]/10 px-2 py-0.5 font-display text-sm font-bold text-amber-950/90 hover:bg-[rgb(var(--cls-rgb))]/20 transition-colors ${FOCUS}`}
                >
                  {p.name.replace(/\s*-\s*aprimoramento\s*$/i, "").trim()}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default function PoderesGeraisMagiaPage() {
  return <ClassPowersPage theme={THEME} powers={powersGeraisMagia} notice={<MagicNotice />} />;
}