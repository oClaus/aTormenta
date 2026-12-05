"use client";

import { Anchor, Flag, MessageCircle } from "lucide-react";
import { powersBucaneiro } from "@/data/powers-bucaneiro";
import ClassPowersPage, { type ClassTheme } from "@/components/ClassPowers";
import { FOCUS } from "@/components/Grimorio";

/* Identidade do Bucaneiro: verde-mar, rosa dos ventos, corda e ondas ao fundo */
const THEME: ClassTheme = {
  slug: "bucaneiro",
  name: "Bucaneiro",
  title: "Poderes do Bucaneiro",
  icon: Anchor,
  accent: { dark: "72,200,186", light: "14,116,106" },
  motif: (
    <g strokeWidth="0.9" strokeLinejoin="round">
      {/* corda trançada */}
      <circle cx="100" cy="100" r="94" strokeDasharray="6 3" strokeWidth="2.5" />
      <circle cx="100" cy="100" r="88" />
      {/* rosa dos ventos */}
      <path d="M100 18 110 90 100 100 90 90zM100 182 90 110 100 100 110 110zM18 100 90 90 100 100 90 110zM182 100 110 110 100 100 110 90z" />
      <path d="M100 100 142 58M100 100 58 142M100 100 58 58M100 100 142 142" strokeDasharray="2 3" />
      <path d="M100 100 128 72 112 100zM100 100 72 128 88 100z" />
      <circle cx="100" cy="100" r="34" />
      <circle cx="100" cy="100" r="5" />
      <path d="M96 10h8M100 6v8" strokeWidth="1.4" />
      {/* ondas */}
      <path d="M10 168c10-8 20-8 30 0s20 8 30 0 20-8 30 0 20 8 30 0 20-8 30 0 20 8 30 0M14 180c10-8 20-8 30 0s20 8 30 0 20-8 30 0 20 8 30 0 20-8 30 0" />
    </g>
  ),
  facts: [
    { label: "PV", value: "16 + Constituição" },
    { label: "PM", value: "3 PM por nível" },
  ],
  classLink: "/classes?classe=bucaneiro",
  badges: [{ label: "Bravata", test: (p) => /^bravata\b/i.test(p.name.trim()) }],
};

/* ------------------------------------------------------------------ */
/* Bravatas (texto preservado): uma proclamação pregada no mastro      */
/* ------------------------------------------------------------------ */

function BravataNotice() {
  return (
    <aside className="relative overflow-hidden rounded-sm border border-[rgb(var(--cls-rgb))]/40 bg-[rgb(var(--bg-card-rgb))]/70 px-4 sm:px-6 py-4 shadow-[inset_4px_0_0_rgb(var(--cls-rgb))]">
      {/* pregos nos cantos */}
      {["left-2 top-2", "right-2 top-2", "left-2 bottom-2", "right-2 bottom-2"].map((pos) => (
        <span key={pos} className={`absolute ${pos} w-1.5 h-1.5 rounded-full bg-[rgb(var(--cls-rgb))]/50`} aria-hidden="true" />
      ))}
      <div className="flex items-start gap-4">
        <span className="grid place-items-center shrink-0 w-12 h-12 rounded-full border border-[rgb(var(--cls-rgb))]/60 bg-[rgb(var(--bg-inset-rgb))] text-[rgb(var(--cls-rgb))] shadow-[0_0_18px_rgba(var(--cls-rgb),0.3)]">
          <Flag size={22} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <div className="min-w-0 text-amber-950/90 text-[1.0625rem] leading-[1.6]">
          <h2 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide">Bravatas</h2>
          <p className="mt-0.5 text-amber-950/80">{"Audazes e imprudentes, bucaneiros têm o costume da bravata — a promessa pública de realizar uma façanha, às vezes atrelada a uma restrição, como “Navegarei até Galrasia com um barco furado!”. Todas as Bravatas compartilham as seguintes regras:"}</p>
          <ul className="mt-2 space-y-1.5">
            <li className="flex gap-2.5">
              <span className="text-[rgb(var(--cls-rgb))] text-[10px] mt-[0.7em]" aria-hidden="true">◆</span>
              <span>{"Uma Bravata deve envolver um desafio real. Em termos de jogo, deve ser uma ação com ND igual ou maior que o nível do bucaneiro."}</span>
            </li>
            <li className="flex gap-2.5">
              <span className="text-[rgb(var(--cls-rgb))] text-[10px] mt-[0.7em]" aria-hidden="true">◆</span>
              <span>{"Você só pode ter uma Bravata de cada tipo ativa por vez. Caso falhe em uma Bravata ou desista dela, você perde todos os seus PM e só pode recuperá-los a partir do próximo dia."}</span>
            </li>
            <li className="flex gap-2.5">
              <span className="text-[rgb(var(--cls-rgb))] text-[10px] mt-[0.7em]" aria-hidden="true">◆</span>
              <span>{"Quando você cumpre uma Bravata, recebe um benefício que dura até o fim da aventura. De acordo com o mestre, caso isso aconteça perto do fim da aventura, o benefício pode se estender até a próxima."}</span>
            </li>
          </ul>
        </div>
      </div>
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/* Introdução Calorosa: a tabela virou uma escada de falas             */
/* ------------------------------------------------------------------ */

const INTRO_STEPS = [
  { intro: "Saudação educada", action: "Livre", benefit: "1 PM temporário", example: "“Olá!”" },
  { intro: "Apresentar o próprio nome", action: "Movimento", benefit: "+2 em perícias baseadas em Carisma", example: "“Meu nome é Lorthan.”" },
  { intro: "Declarar uma ligação pessoal", action: "Padrão", benefit: "+2 em rolagens de dano", example: "“Vocês roubaram a colheita dos camponeses.”" },
  { intro: "Revelar seu objetivo na cena", action: "Completa", benefit: "Pode rolar novamente um único teste de perícia recém-feito", example: "“Eu vim aqui para puni-los!”" },
];

const INTRO_POWER = powersBucaneiro.find((p) => p.name.trim() === "Introdução Calorosa");

function IntroducaoCalorosa({ term }: { term: string }) {
  const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const steps = INTRO_STEPS.map((s, i) => ({ ...s, n: i + 1 })).filter(
    (s) => !term || [s.intro, s.action, s.benefit, s.example].some((t) => norm(t).includes(term))
  );
  return (
    <div className="mb-16">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-heading tracking-wide">Tabela: Introdução Calorosa</h2>
        {INTRO_POWER && (
          <a
            href={`#${INTRO_POWER.id}`}
            className={`rounded-sm border border-[rgb(var(--cls-rgb))]/45 bg-[rgb(var(--cls-rgb))]/10 px-3 py-1.5 font-display text-sm font-bold text-amber-950/90 hover:bg-[rgb(var(--cls-rgb))]/20 transition-colors ${FOCUS}`}
          >
            Ler o poder Introdução Calorosa ›
          </a>
        )}
      </div>

      <ol className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {steps.map((s) => (
          <li key={s.n} className="relative flex flex-col">
            {/* balão de fala com o exemplo */}
            <div className="relative mb-5 min-h-[6.5rem] flex flex-col justify-center rounded-2xl border border-[rgb(var(--cls-rgb))]/50 bg-[rgb(var(--cls-rgb))]/10 px-4 py-3 text-center">
              <MessageCircle size={16} className="absolute -top-2 -left-2 text-[rgb(var(--cls-rgb))] bg-[rgb(var(--bg-rgb))] rounded-full" aria-hidden="true" />
              <span className="block font-display text-[10px] font-bold uppercase tracking-widest text-amber-950/55">Exemplo</span>
              <p className="font-display text-lg italic text-amber-950/95 leading-snug">{s.example}</p>
              <span
                className="absolute left-8 -bottom-[9px] w-4 h-4 rotate-45 border-r border-b border-[rgb(var(--cls-rgb))]/50 bg-[rgb(var(--bg-card-rgb))]"
                style={{ backgroundImage: "linear-gradient(rgba(var(--cls-rgb),0.1), rgba(var(--cls-rgb),0.1))" }}
                aria-hidden="true"
              />
            </div>
            {/* degrau */}
            <div className="card-grain flex-1 rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-card-rgb))] px-4 py-3.5 shadow-[inset_0_3px_0_rgb(var(--cls-rgb))]">
              <div className="flex items-center gap-3">
                <span className="grid place-items-center shrink-0 w-9 h-9 rounded-full border border-[rgb(var(--cls-rgb))]/60 bg-[rgb(var(--bg-inset-rgb))] font-display font-bold text-[rgb(var(--cls-rgb))]">
                  {s.n}
                </span>
                <div className="min-w-0">
                  <span className="block font-display text-[10px] font-bold uppercase tracking-widest text-amber-950/55">Apresentação</span>
                  <h3 className="font-display text-base sm:text-lg font-bold text-heading tracking-wide leading-snug">{s.intro}</h3>
                </div>
              </div>
              <dl className="mt-3 space-y-2 text-[1rem]">
                <div className="flex items-baseline gap-2">
                  <dt className="w-20 shrink-0 font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/55">Ação</dt>
                  <dd className="rounded-sm border border-[rgb(var(--gilt-rgb))]/35 px-1.5 py-px font-display text-xs font-bold text-amber-950/85">{s.action}</dd>
                </div>
                <div className="flex items-baseline gap-2">
                  <dt className="w-20 shrink-0 font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/55">Benefício</dt>
                  <dd className="font-semibold text-[rgb(var(--cls-rgb))] leading-snug">{s.benefit}</dd>
                </div>
              </dl>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function BucaneiroPoderesPage() {
  return (
    <ClassPowersPage
      theme={THEME}
      powers={powersBucaneiro}
      notice={<BravataNotice />}
      extraTab={{ id: "introducao-calorosa", label: "Introdução Calorosa", count: INTRO_STEPS.length, render: (term) => <IntroducaoCalorosa term={term} /> }}
    />
  );
}