"use client";

import { BowArrow, Bird, Cat, Dog, PawPrint, Squirrel, Turtle, type LucideIcon } from "lucide-react";
import { powersCacador } from "@/data/powers-cacador";
import ClassPowersPage, { type ClassTheme } from "@/components/ClassPowers";
import { FOCUS } from "@/components/Grimorio";

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const isTrap = (name: string) => /^armadilha:/i.test(name.trim());

/* Identidade do Caçador: verde-musgo, mira e rastro de pegadas ao fundo */
const THEME: ClassTheme = {
  slug: "cacador",
  name: "Caçador",
  title: "Poderes do Caçador",
  icon: BowArrow,
  accent: { dark: "150,196,98", light: "62,104,26" },
  motif: (
    <g strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round">
      {/* mira */}
      <circle cx="100" cy="100" r="92" />
      <circle cx="100" cy="100" r="62" strokeDasharray="3 4" />
      <circle cx="100" cy="100" r="30" />
      <circle cx="100" cy="100" r="3" />
      <path d="M100 2v40M100 158v40M2 100h40M158 100h40" />
      <path d="M93 8h14M93 192h14M8 93v14M192 93v14" strokeWidth="1.4" />
      {/* flecha atravessando */}
      <path d="M30 170 150 50M150 50l-12 2M150 50l-2 12M30 170l-6-2 4-4M36 164l-6-2 4-4M42 158l-6-2 4-4" />
      {/* rastro de pegadas */}
      {[
        [52, 64],
        [66, 48],
        [128, 140],
        [144, 126],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          <ellipse cx="0" cy="3" rx="4" ry="3.4" />
          <circle cx="-4.5" cy="-3" r="1.4" />
          <circle cx="-1.5" cy="-5.2" r="1.4" />
          <circle cx="1.8" cy="-5.2" r="1.4" />
          <circle cx="4.8" cy="-3" r="1.4" />
        </g>
      ))}
    </g>
  ),
  facts: [
    { label: "PV", value: "16 + Constituição" },
    { label: "PM", value: "4 PM por nível" },
  ],
  classLink: "/classes?classe=cacador",
  badges: [{ label: "Armadilha", test: (p) => isTrap(p.name) }],
};

/* ------------------------------------------------------------------ */
/* Armadilhas (texto preservado): uma arataca armada no topo do quadro */
/* ------------------------------------------------------------------ */

const TRAP_RULES = [
  "Preparar uma armadilha gasta uma ação completa e 3 PM.",
  "Uma armadilha afeta uma área de 3m de lado adjacente a você e é acionada pela primeira criatura que entrar na área.",
  "Uma criatura que o veja preparando a armadilha saberá que ela está lá. Uma criatura que não o veja preparando a armadilha pode encontrá-la se gastar uma ação padrão procurando e passar em um teste de Investigação (CD Sab).",
  "É possível aplicar veneno a uma armadilha, como se ela fosse uma arma.",
  "Você não precisa de nenhum item para criar a armadilha, pois usa materiais naturais, como galhos e cipós. Porém, precisa estar em um ambiente propício, como uma floresta, um beco repleto de entulhos etc.",
];

const TRAPS = powersCacador.filter((p) => isTrap(p.name)).sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));

function TrapJaw({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 400 12"
      preserveAspectRatio="none"
      className={`absolute inset-x-0 ${flip ? "bottom-0 rotate-180" : "top-0"} h-2.5 w-full text-[rgb(var(--cls-rgb))]`}
      aria-hidden="true"
    >
      <path d="M0 0h400v2L390 12 380 2 370 12 360 2 350 12 340 2 330 12 320 2 310 12 300 2 290 12 280 2 270 12 260 2 250 12 240 2 230 12 220 2 210 12 200 2 190 12 180 2 170 12 160 2 150 12 140 2 130 12 120 2 110 12 100 2 90 12 80 2 70 12 60 2 50 12 40 2 30 12 20 2 10 12 0 2z" fill="currentColor" opacity="0.35" />
    </svg>
  );
}

function TrapNotice() {
  return (
    <aside className="relative overflow-hidden rounded-sm border border-[rgb(var(--cls-rgb))]/40 bg-[rgb(var(--bg-card-rgb))]/70 px-4 sm:px-6 pt-6 pb-6">
      <TrapJaw />
      <TrapJaw flip />
      <div className="flex items-start gap-4">
        <span className="hidden sm:grid place-items-center shrink-0 w-12 h-12 rotate-45 rounded-sm border border-[rgb(var(--cls-rgb))]/60 bg-[rgb(var(--bg-inset-rgb))] text-[rgb(var(--cls-rgb))] shadow-[0_0_18px_rgba(var(--cls-rgb),0.25)]">
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="-rotate-45" aria-hidden="true">
            {/* arataca */}
            <path d="M3 14a9 9 0 0 1 18 0" />
            <path d="M5 14l1.5-2.5L8 14l1.5-2.5L11 14l1-2.5L13 14l1.5-2.5L16 14l1.5-2.5L19 14" />
            <path d="M2 17h20M12 17v4M8 21h8" />
          </svg>
        </span>
        <div className="min-w-0 flex-1 text-amber-950/90 text-[1.0625rem] leading-[1.6]">
          <h2 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide">Armadilhas</h2>
          <p className="mt-0.5 text-amber-950/80">{"Alguns poderes do caçador são Armadilhas. Esses poderes compartilham as seguintes regras:"}</p>
          <ul className="mt-2 space-y-1.5">
            {TRAP_RULES.map((rule) => (
              <li key={rule} className="flex gap-2.5">
                <span className="text-[rgb(var(--cls-rgb))] text-[10px] mt-[0.7em]" aria-hidden="true">◆</span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>
          {TRAPS.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[rgb(var(--gilt-rgb))]/20 pt-3">
              <span className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/55 mr-1">Armadilhas</span>
              {TRAPS.map((t) => (
                <a
                  key={t.id}
                  href={`#${encodeURIComponent(t.id)}`}
                  className={`rounded-sm border border-[rgb(var(--cls-rgb))]/45 bg-[rgb(var(--cls-rgb))]/10 px-2 py-0.5 font-display text-sm font-bold text-amber-950/90 hover:bg-[rgb(var(--cls-rgb))]/20 transition-colors ${FOCUS}`}
                >
                  {t.name.replace(/^armadilha:\s*/i, "")}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/* Companheiro Animal: as funções viraram um rastro de fichas          */
/* ------------------------------------------------------------------ */

const COMPANION_TEXT = "Um companheiro animal é um amigo valoroso e fiel. Você decide de qual espécie é seu companheiro. Vocês têm um vínculo mental, sendo capazes de entender um ao outro. Seu companheiro animal obedece a você, mesmo que isso arrisque a vida dele. Em termos de jogo, seu companheiro animal é um parceiro ajudante, assassino, atirador, combatente, fortão, guardião, perseguidor, ou uma montaria, do nível iniciante. No 7º nível ele muda para veterano e, no 15º nível, para mestre (se tiver mais de um tipo, todos mudam de nível). Se o companheiro animal morrer, você fica atordoado por uma rodada. Você pode invocar um novo companheiro após um dia inteiro de prece e meditação.";
const EXAMPLES_INTRO = "A seguir, alguns exemplos de animais (mas você é livre para escolher outros):";

const COMPANIONS: { role: string; text: string; icon: LucideIcon }[] = [
  { role: "Ajudante", text: "Corvo, macaco, raposa, serpente ou outro animal ágil ou esperto.", icon: Squirrel },
  { role: "Assassino", text: "Lince, onça ou outro animal treinado para abater presas.", icon: Cat },
  { role: "Atirador", text: "Águia, falcão ou outro animal capaz de mergulhar rapidamente nos alvos de seus ataques à distância.", icon: Bird },
  { role: "Fortão", text: "Crocodilo, javali, leão, lobo ou outro animal capaz de lutar ao seu lado.", icon: PawPrint },
  { role: "Guardião", text: "Alce, cão, coruja, tartaruga, urso ou outro animal pesado ou atento.", icon: Turtle },
  { role: "Perseguidor", text: "Gambá, sabujo ou outro animal farejador.", icon: Dog },
];

const COMPANION_POWER = powersCacador.find((p) => p.name.trim() === "Companheiro Animal");

const STAGES = [
  { level: "1º", label: "Iniciante" },
  { level: "7º", label: "Veterano" },
  { level: "15º", label: "Mestre" },
];

function CompanheiroAnimal({ term }: { term: string }) {
  const list = COMPANIONS.filter((c) => !term || norm(`${c.role} ${c.text}`).includes(term));
  const showIntro = !term || norm(`${COMPANION_TEXT} ${EXAMPLES_INTRO}`).includes(term) || list.length > 0;
  return (
    <div className="mb-16">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-heading tracking-wide">Companheiro Animal</h2>
        {COMPANION_POWER && (
          <a
            href={`#${encodeURIComponent(COMPANION_POWER.id)}`}
            className={`rounded-sm border border-[rgb(var(--cls-rgb))]/45 bg-[rgb(var(--cls-rgb))]/10 px-3 py-1.5 font-display text-sm font-bold text-amber-950/90 hover:bg-[rgb(var(--cls-rgb))]/20 transition-colors ${FOCUS}`}
          >
            Ler o poder Companheiro Animal ›
          </a>
        )}
      </div>

      {showIntro && (
        <div className="mb-8">
          <p className="text-amber-950/85 text-[1.0625rem] leading-[1.7] max-w-[90ch]">{COMPANION_TEXT}</p>
          {/* progressão do parceiro */}
          <ol className="mt-4 flex flex-wrap items-stretch gap-2 max-w-xl" aria-label="Progressão do companheiro">
            {STAGES.map((s, i) => (
              <li
                key={s.label}
                className="flex-1 min-w-[9rem] flex items-center gap-2.5 rounded-sm border border-[rgb(var(--cls-rgb))]/35 bg-[rgb(var(--bg-card-rgb))] px-2.5 py-2"
              >
                <span className="flex gap-0.5 text-[rgb(var(--cls-rgb))]" aria-hidden="true">
                  {Array.from({ length: i + 1 }).map((_, k) => (
                    <PawPrint key={k} size={12} strokeWidth={2} />
                  ))}
                </span>
                <span className="leading-tight">
                  <span className="block font-display text-sm font-bold text-heading">{s.label}</span>
                  <span className="block text-xs text-amber-950/60">{s.level} nível</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      )}

      <p className="mb-5 font-display text-base italic text-amber-950/75">{EXAMPLES_INTRO}</p>

      <ul className="relative grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {list.map(({ role, text, icon: Icon }, i) => (
          <li
            key={role}
            className="card-grain relative flex items-start gap-4 rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-card-rgb))] p-4 shadow-[inset_0_3px_0_rgb(var(--cls-rgb))]"
          >
            <span className="relative grid place-items-center shrink-0 w-14 h-14 rounded-full border border-[rgb(var(--cls-rgb))]/60 bg-[rgb(var(--bg-inset-rgb))] text-[rgb(var(--cls-rgb))] shadow-[0_0_16px_rgba(var(--cls-rgb),0.22)]">
              <span className="absolute inset-1 rounded-full border border-dashed border-[rgb(var(--cls-rgb))]/35" aria-hidden="true" />
              <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h3 className="font-display text-lg font-bold text-heading tracking-wide">{role}</h3>
              <p className="mt-0.5 text-amber-950/85 text-[1rem] leading-[1.55]">{text}</p>
            </div>
            {/* pegada de rastro no canto */}
            <PawPrint
              size={14}
              className="absolute right-3 bottom-3 text-[rgb(var(--cls-rgb))]/30"
              style={{ transform: `rotate(${i % 2 ? 20 : -20}deg)` }}
              aria-hidden="true"
            />
          </li>
        ))}
      </ul>

      {list.length === 0 && !showIntro && (
        <p className="py-12 text-center italic text-amber-950/60">Nada encontrado.</p>
      )}
    </div>
  );
}

export default function CacadorPoderesPage() {
  return (
    <ClassPowersPage
      theme={THEME}
      powers={powersCacador}
      notice={<TrapNotice />}
      extraTab={{
        id: "companheiro-animal",
        label: "Companheiro Animal",
        count: COMPANIONS.length,
        render: (term) => <CompanheiroAnimal term={term} />,
      }}
    />
  );
}