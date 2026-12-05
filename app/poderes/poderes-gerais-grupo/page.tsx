"use client";

import { UserX, UsersRound } from "lucide-react";
import { powersGeraisGrupo } from "@/data/powers-gerais-grupo";
import ClassPowersPage, { type ClassTheme } from "@/components/ClassPowers";

/* Poderes de grupo: azul de estandarte, figuras de mãos dadas num círculo */
const THEME: ClassTheme = {
  slug: "poderes-gerais-grupo",
  name: "Grupo",
  title: "Poderes Gerais de Grupo",
  icon: UsersRound,
  accent: { dark: "100,176,240", light: "20,86,166" },
  kicker: "Poderes gerais",
  motif: (
    <g strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="100" cy="100" r="64" strokeDasharray="3 4" />
      {Array.from({ length: 6 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 60} 100 100)`}>
          <circle cx="100" cy="22" r="9" />
          <path d="M84 56c0-14 7-22 16-22s16 8 16 22" />
          <path d="M116 46l22 10" />
        </g>
      ))}
      <circle cx="100" cy="100" r="18" />
    </g>
  ),
};

/* texto em pedaços: [1, texto] fica em destaque (o negrito do original) */
const GROUP_TEXT: [number, string][][] = [
  [[0, "Poderes de grupo fornecem bônus maiores que outros poderes; contudo, "], [1, "só funcionam se houver outro personagem com o mesmo poder na cena"], [0, ". Assim, se apenas você comprar um poder de grupo, ele não terá efeito!"]],
  [[0, "Muitas vezes, poderes de grupo se tornam mais eficientes de acordo com o número de personagens com o mesmo poder na cena. O pré-requisito de ter um aliado com o mesmo poder na cena nunca pode ser cumprido por NPCs, parceiros e outros coadjuvantes — apenas por personagens jogadores. Também não pode ser cumprido por efeitos que permitam a um personagem usar um poder sem possuí-lo. Em suma, funcionam apenas se dois ou mais membros do grupo efetivamente tiverem escolhido o poder."]],
  [[0, "Caso um membro do grupo morra e um poder de grupo fique inativo, você pode gastar tempo entre aventuras para treinar e trocar o poder, ou esperar que o jogador em questão faça outro personagem com o mesmo poder de grupo."]],
];
const ABSENT_TEXT = [
  "Poderes de grupo são feitos para incentivar a integração e o pensamento tático entre os jogadores. Por isso só funcionam para heróis: não estariam “incentivando a integração” se um só jogador pudesse cumprir os requisitos sozinho. Contudo, isso leva a uma questão: o que fazer com personagens cujos jogadores faltaram à sessão? Se eles estiverem sendo tratados como NPCs, continuam contando para cumprir os pré-requisitos?",
  "Isso é uma decisão do grupo como um todo, mas aconselhamos a seguinte regra: se o personagem está em risco na sessão (ou seja, se pode morrer ou sofrer consequências negativas, mesmo com o jogador ausente), então deve contar para o pré-requisito. Caso contrário, não.",
];

function GroupNotice() {
  return (
    <aside className="grid gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] text-amber-950/90 text-[1.0625rem] leading-[1.6]">
      <div className="relative overflow-hidden rounded-sm border border-[rgb(var(--cls-rgb))]/40 bg-[rgb(var(--bg-card-rgb))]/70 px-4 sm:px-6 py-5">
        <div className="flex items-start gap-4">
          {/* duas figuras: o poder só acorda quando há outro igual */}
          <span className="hidden sm:flex shrink-0 items-center -space-x-3" aria-hidden="true">
            {[0, 1].map((i) => (
              <span key={i} className="grid place-items-center w-11 h-11 rounded-full border border-[rgb(var(--cls-rgb))]/60 bg-[rgb(var(--bg-inset-rgb))] text-[rgb(var(--cls-rgb))] shadow-[0_0_16px_rgba(var(--cls-rgb),0.3)]">
                <UsersRound size={18} strokeWidth={1.6} />
              </span>
            ))}
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide">Poderes de grupo</h2>
            {GROUP_TEXT.map((parts, i) => (
              <p key={i} className="mt-1.5 text-amber-950/80">
                {parts.map(([strong, t], k) =>
                  strong ? (
                    <strong key={k} className="font-bold text-[rgb(var(--cls-rgb))]">
                      {t}
                    </strong>
                  ) : (
                    <span key={k}>{t}</span>
                  )
                )}
              </p>
            ))}
          </div>
        </div>
      </div>
      <div className="relative overflow-hidden rounded-sm border border-dashed border-[rgb(var(--cls-rgb))]/50 bg-[rgb(var(--bg-inset-rgb))] px-4 sm:px-6 py-5">
        <div className="flex items-center gap-3">
          <span className="grid place-items-center shrink-0 w-10 h-10 rounded-full border border-dashed border-[rgb(var(--cls-rgb))]/60 text-[rgb(var(--cls-rgb))]">
            <UserX size={18} strokeWidth={1.6} aria-hidden="true" />
          </span>
          <h2 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide">O Dilema do Jogador Ausente</h2>
        </div>
        {ABSENT_TEXT.map((t) => (
          <p key={t} className="mt-2 text-amber-950/80">
            {t}
          </p>
        ))}
      </div>
    </aside>
  );
}

export default function PoderesGeraisGrupoPage() {
  return <ClassPowersPage theme={THEME} powers={powersGeraisGrupo} notice={<GroupNotice />} />;
}