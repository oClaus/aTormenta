"use client";

import { Swords } from "lucide-react";
import { powersGerais } from "@/data/powers-gerais";
import ClassPowersPage, { type ClassTheme } from "@/components/ClassPowers";
import { buildLineages, LineageGrid } from "@/components/PowerLineage";

/* Poderes gerais de combate: azul dos gerais, espadas cruzadas sobre um alvo */
const THEME: ClassTheme = {
  slug: "poderes-gerais",
  name: "Combate",
  title: "Poderes Gerais de Combate",
  icon: Swords,
  accent: { dark: "110,165,235", light: "37,92,170" },
  kicker: "Poderes gerais",
  motif: (
    <g strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="100" cy="100" r="92" />
      <circle cx="100" cy="100" r="68" strokeDasharray="4 4" />
      <circle cx="100" cy="100" r="44" />
      <circle cx="100" cy="100" r="20" strokeDasharray="2 3" />
      <path d="M34 166 150 50l12-2-2 12L44 176zM166 166 50 50l-12-2 2 12 116 116z" />
      <path d="M44 146l10 10M156 146l-10 10" strokeWidth="2.4" />
    </g>
  ),
  badges: [{ label: "Estilo", test: (p) => /^estilo /i.test(p.name.trim()) }],
};

const LINEAGES = buildLineages(powersGerais);

export default function PoderesGeraisCombatePage() {
  return (
    <ClassPowersPage
      theme={THEME}
      powers={powersGerais}
      extraTab={{
        id: "arvores",
        label: "Árvores de combate",
        count: LINEAGES.length,
        render: (term) => (
          <div className="mb-16">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-heading tracking-wide">Árvores de combate</h2>
            <p className="mt-1 mb-6 text-sm italic text-amber-950/65">
              Poderes que destravam outros, montados a partir dos pré-requisitos: comece pelo escudo maior e desça pelos ramos.
            </p>
            <LineageGrid lineages={LINEAGES} term={term} icon={Swords} label="Linha de" wide={8} />
          </div>
        ),
      }}
    />
  );
}