"use client";

import { Clover, Dices } from "lucide-react";
import { powersGeraisDestino } from "@/data/powers-gerais-destino";
import ClassPowersPage, { type ClassTheme } from "@/components/ClassPowers";
import { buildLineages, LineageGrid } from "@/components/PowerLineage";
import { FOCUS } from "@/components/Grimorio";

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const hrefOf = (id: string) => `#${encodeURIComponent(id)}`;
const findPower = (name: string) => powersGeraisDestino.find((p) => p.name.trim() === name);

/* Poderes de destino: azul-esverdeado, trevo de quatro folhas e o fio do destino */
const THEME: ClassTheme = {
  slug: "poderes-gerais-destino",
  name: "Destino",
  title: "Poderes Gerais de Destino",
  icon: Clover,
  accent: { dark: "84,198,190", light: "8,110,104" },
  kicker: "Poderes gerais",
  motif: (
    <g strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round">
      {/* trevo */}
      {[0, 90, 180, 270].map((r) => (
        <path key={r} d="M100 100c-26-8-30-44-8-48 6-1 8 4 8 8 0-4 2-9 8-8 22 4 18 40-8 48z" transform={`rotate(${r} 100 100)`} />
      ))}
      <path d="M100 100c10 30 20 52 44 78" />
      {/* fio do destino */}
      <path d="M8 60c40-30 70 30 100 0s60 20 84-6M8 150c30 20 60-24 96 6s58-2 88-22" strokeDasharray="3 4" />
      <circle cx="100" cy="100" r="94" strokeDasharray="1 6" />
    </g>
  ),
  badges: [{ label: "Dracônico", test: (p) => /coração de dragão/i.test(`${p.name} ${p.prerequisite ?? ""}`) }],
};

/* ------------------------------------------------------------------ */
/* Tabelas (texto preservado)                                          */
/* ------------------------------------------------------------------ */

const progressionData = [
  { level: "6º", benefit: "+2 em uma perícia" },
  { level: "7º", benefit: "+1 na Defesa" },
  { level: "8º", benefit: "+1 nas rolagens de dano" },
  { level: "9º", benefit: "+1 em um atributo" },
  { level: "11º", benefit: "+2 em uma perícia" },
  { level: "12º", benefit: "+2 na Defesa" },
  { level: "13º", benefit: "+2 nas rolagens de dano" },
  { level: "14º", benefit: "+1 em um atributo" },
  { level: "16º", benefit: "+2 em uma perícia" },
  { level: "17º", benefit: "+3 na Defesa" },
  { level: "18º", benefit: "+3 nas rolagens de dano" },
  { level: "19º", benefit: "+1 em um atributo" },
];

const bravataData = [
  { benefit: '“Eu sei lutar.” +1 em testes de ataque', cd: "15" },
  { benefit: '“Eu sei lutar muito bem.” +2 em testes de ataque', cd: "20" },
  { benefit: '“Por Anilatir, como eu luto bem!” +3 em testes de ataque', cd: "25" },
  { benefit: '“Ninguém toca em mim.” +2 na Defesa', cd: "20" },
  { benefit: '“Nada me afeta.” +5 em testes de resistência', cd: "20" },
  { benefit: '“Eu sei fazer isso.” Torna-se treinado em uma perícia', cd: "17" },
  { benefit: '“Eu sou bom demais!” Pode usar um poder cujos pré-requisitos você cumpra', cd: "22" },
];

const LINEAGES = buildLineages(powersGeraisDestino);

function TableHeader({ title, power }: { title: string; power: string }) {
  const p = findPower(power);
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <h2 className="font-display text-2xl sm:text-3xl font-bold text-heading tracking-wide">{title}</h2>
      {p && (
        <a
          href={hrefOf(String(p.id))}
          className={`rounded-sm border border-[rgb(var(--cls-rgb))]/45 bg-[rgb(var(--cls-rgb))]/10 px-3 py-1.5 font-display text-sm font-bold text-amber-950/90 hover:bg-[rgb(var(--cls-rgb))]/20 transition-colors ${FOCUS}`}
        >
          Ler o poder {power} ›
        </a>
      )}
    </div>
  );
}

function Tabelas({ term }: { term: string }) {
  const prog = progressionData.filter((r) => !term || norm(`${r.level} ${r.benefit}`).includes(term));
  const brav = bravataData.filter((r) => !term || norm(`${r.benefit} ${r.cd}`).includes(term));
  if (!prog.length && !brav.length) return <p className="py-16 text-center italic text-amber-950/60">Nada encontrado.</p>;

  /* agrupa a progressão por faixa de níveis (6º–9º, 11º–14º, 16º–19º) */
  const tiers = [prog.slice(0, 4), prog.slice(4, 8), prog.slice(8, 12)].filter((t) => t.length);
  const kinds = (b: string) => (/defesa/i.test(b) ? "Defesa" : /dano/i.test(b) ? "Dano" : /atributo/i.test(b) ? "Atributo" : "Perícia");

  return (
    <div className="mb-16 space-y-12">
      {prog.length > 0 && (
        <section>
          <TableHeader title="Tabela de Benefícios - Ao Sabor do Destino" power="Ao Sabor do Destino" />
          {/* trilha de níveis */}
          <p className="mb-2 flex gap-6 pl-4 font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/55">
            <span>Nível</span>
            <span>Benefício</span>
          </p>
          <div className="grid gap-4 lg:grid-cols-3">
            {(term ? [prog] : tiers).map((tier, t) => (
              <ol key={t} className="card-grain relative rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-card-rgb))] p-4">
                <span className="absolute left-[2.15rem] top-6 bottom-6 w-px bg-gradient-to-b from-[rgba(var(--cls-rgb),0.3)] to-[rgba(var(--cls-rgb),0.8)]" aria-hidden="true" />
                {tier.map((r) => (
                  <li key={r.level + r.benefit} className="relative flex items-center gap-3 py-1.5">
                    <span className="relative z-10 grid place-items-center shrink-0 w-10 h-10 rounded-full border border-[rgb(var(--cls-rgb))]/70 bg-[rgb(var(--bg-inset-rgb))] font-display text-sm font-bold text-[rgb(var(--cls-rgb))]">
                      {r.level}
                    </span>
                    <span className="flex-1 text-amber-950/90 text-[1.0625rem]">{r.benefit}</span>
                    <span className="font-display text-[10px] font-bold uppercase tracking-widest text-amber-950/45">{kinds(r.benefit)}</span>
                  </li>
                ))}
              </ol>
            ))}
          </div>
        </section>
      )}

      {brav.length > 0 && (
        <section>
          <TableHeader title="Tabela: Meditação Autoafirmativa" power="Meditação Autoafirmativa" />
          <ul className="mt-6 grid gap-x-4 gap-y-6 sm:grid-cols-2 xl:grid-cols-4">
            {brav.map((r) => {
              /* separa a frase entre aspas do benefício, sem mudar o texto */
              const m = r.benefit.match(/^(“[^”]*”)\s*(.*)$/);
              return (
                <li key={r.benefit} className="card-grain relative flex flex-col rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-card-rgb))] p-4 pt-5">
                  {/* dado com a CD */}
                  <span className="absolute -top-3 right-4 flex items-center gap-1 rounded-sm border border-[rgb(var(--cls-rgb))]/60 bg-[rgb(var(--bg-rgb))] px-2 py-0.5 font-display text-sm font-bold text-[rgb(var(--cls-rgb))]">
                    <Dices size={14} aria-hidden="true" /> CD {r.cd}
                  </span>
                  {m ? (
                    <>
                      <p className="font-display text-lg italic leading-snug text-heading">{m[1]}</p>
                      <p className="mt-2 text-amber-950/85 text-[1rem]">{m[2]}</p>
                    </>
                  ) : (
                    <p className="text-amber-950/85 text-[1rem]">{r.benefit}</p>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}

export default function PoderesGeraisDestinoPage() {
  return (
    <ClassPowersPage
      theme={THEME}
      powers={powersGeraisDestino}
      extraTabs={[
        { id: "tabelas", label: "Tabelas", count: 2, render: (term) => <Tabelas term={term} /> },
        {
          id: "linhagens",
          label: "Linhagens",
          count: LINEAGES.length,
          render: (term) => (
            <div className="mb-16">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-heading tracking-wide">Linhagens</h2>
              <p className="mt-1 mb-6 text-sm italic text-amber-950/65">Poderes que destravam outros, montados a partir dos pré-requisitos.</p>
              <LineageGrid lineages={LINEAGES} term={term} icon={Clover} wide={8} />
            </div>
          ),
        },
      ]}
    />
  );
}