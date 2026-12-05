"use client";

import { useState } from "react";
import { Check, Feather, Flower2, Gavel, HandHeart, Heart, Hourglass, Scale, ShieldPlus, type LucideIcon } from "lucide-react";
import { powersPaladino } from "@/data/powers-paladino";
import ClassPowersPage, { type ClassTheme } from "@/components/ClassPowers";
import { FOCUS } from "@/components/Grimorio";

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const hrefOf = (id: string) => `#${encodeURIComponent(id)}`;
const isJudgment = (name: string) => /^julgamento divino:/i.test(name.trim());
const isVirtue = (name: string) => /^virtude paladinesca:/i.test(name.trim());
const isAura = (name: string) => /^aura /i.test(name.trim());

/* Identidade do Paladino: safira celeste, escudo alado e raios de luz */
const THEME: ClassTheme = {
  slug: "paladino",
  name: "Paladino",
  title: "Poderes do Paladino",
  icon: ShieldPlus,
  accent: { dark: "110,176,255", light: "22,88,186" },
  motif: (
    <g strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round">
      {/* raios */}
      {Array.from({ length: 16 }).map((_, i) => (
        <path key={i} d="M100 6v26" transform={`rotate(${i * 22.5} 100 100)`} strokeDasharray={i % 2 ? "2 3" : undefined} />
      ))}
      {/* asas */}
      {[1, -1].map((s) => (
        <g key={s} transform={s === -1 ? "translate(200 0) scale(-1 1)" : undefined}>
          <path d="M70 92C52 80 30 78 10 86c14 4 24 10 30 18-12-2-22 0-30 6 14 0 26 4 34 12-8 0-14 2-20 8 16-2 32 2 46 10" />
          <path d="M70 102c-12-4-24-4-34 0M70 114c-10-2-20 0-28 4" strokeDasharray="2 3" />
        </g>
      ))}
      {/* escudo com cruz */}
      <path d="M100 58c12 6 24 8 34 6v40c0 24-16 40-34 48-18-8-34-24-34-48V64c10 2 22 0 34-6z" />
      <path d="M100 76v58M80 98h40" strokeWidth="2" />
    </g>
  ),
  facts: [
    { label: "PV", value: "20 + Constituição" },
    { label: "PM", value: "3 PM por nível" },
  ],
  classLink: "/classes?classe=paladino",
  badges: [
    { label: "Julgamento", test: (p) => isJudgment(p.name) },
    { label: "Virtude", test: (p) => isVirtue(p.name) },
    { label: "Aura", test: (p) => isAura(p.name) },
  ],
};

const byName = (a: { name: string }, b: { name: string }) => a.name.localeCompare(b.name, "pt-BR");

/* ------------------------------------------------------------------ */
/* Julgamentos Divinos (texto preservado)                              */
/* ------------------------------------------------------------------ */

const JUDGMENT_INTRO = "Alguns poderes do paladino são Julgamentos Divinos. Esses poderes compartilham as seguintes regras:";
const JUDGMENT_RULES = [
  "Proferir um julgamento gasta uma ação de movimento, a menos que a descrição diga o contrário.",
  "Julgamentos que não têm um efeito instantâneo duram até o fim da cena.",
  "Uma mesma criatura pode ser alvo de vários julgamentos diferentes, mas efeitos do mesmo julgamento não se acumulam.",
];
const JUDGMENTS = powersPaladino.filter((p) => isJudgment(p.name)).sort(byName);

function JudgmentNotice() {
  return (
    <aside className="relative overflow-hidden rounded-sm border border-[rgb(var(--cls-rgb))]/40 bg-[rgb(var(--bg-card-rgb))]/70 px-4 sm:px-6 py-5">
      {/* feixe de luz descendo */}
      <span
        className="absolute left-10 top-0 h-full w-24 -skew-x-12 opacity-40 pointer-events-none"
        style={{ background: "linear-gradient(180deg, rgba(var(--cls-rgb),0.35), transparent 75%)" }}
        aria-hidden="true"
      />
      <div className="relative flex items-start gap-4">
        <span className="hidden sm:grid place-items-center shrink-0 w-12 h-12 rounded-full border border-[rgb(var(--cls-rgb))]/60 bg-[rgb(var(--bg-inset-rgb))] text-[rgb(var(--cls-rgb))] shadow-[0_0_20px_rgba(var(--cls-rgb),0.4)]">
          <Gavel size={22} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1 text-amber-950/90 text-[1.0625rem] leading-[1.6]">
          <h2 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide">Julgamentos Divinos</h2>
          <p className="mt-0.5 text-amber-950/80">{JUDGMENT_INTRO}</p>
          <ul className="mt-2 space-y-1.5">
            {JUDGMENT_RULES.map((r) => (
              <li key={r} className="flex gap-2.5">
                <span className="text-[rgb(var(--cls-rgb))] text-[10px] mt-[0.7em]" aria-hidden="true">◆</span>
                <span>{r}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[rgb(var(--gilt-rgb))]/20 pt-3">
            <span className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/55 mr-1">Julgamentos</span>
            {JUDGMENTS.map((p) => (
              <a
                key={p.id}
                href={hrefOf(String(p.id))}
                className={`rounded-sm border border-[rgb(var(--cls-rgb))]/45 bg-[rgb(var(--cls-rgb))]/10 px-2 py-0.5 font-display text-sm font-bold text-amber-950/90 hover:bg-[rgb(var(--cls-rgb))]/20 transition-colors ${FOCUS}`}
              >
                {p.name.replace(/^julgamento divino:\s*/i, "").trim()}
              </a>
            ))}
          </div>
          <a href="#virtudes" className={`mt-3 inline-block font-display text-sm font-bold text-[rgb(var(--cls-rgb))] hover:underline ${FOCUS}`}>
            Ver as Virtudes Paladinescas ›
          </a>
        </div>
      </div>
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/* Virtudes Paladinescas: escolha suas virtudes e veja o bônus de PM   */
/* ------------------------------------------------------------------ */

/* texto em pedaços: [1, texto] fica em destaque (os negritos do original) */
const VIRTUE_TEXT: [number, string][] = [
  [0, "Este conjunto de poderes representa obediência veemente a um comportamento específico. Você recebe um bônus progressivo em seu total de pontos de mana de acordo com a quantidade de poderes desse tipo que possui: "],
  [1, "+1 PM"],
  [0, " para uma Virtude, "],
  [1, "+3 PM"],
  [0, " para duas, "],
  [1, "+6 PM"],
  [0, " para três, "],
  [1, "+10 PM"],
  [0, " para quatro e "],
  [1, "+15 PM"],
  [0, " para cinco Virtudes."],
];
const VIRTUE_DUTY = "Virtudes Paladinescas são poderosas, mas possuem uma contrapartida — você deve se comportar de acordo com quaisquer Virtudes que possuir. Um paladino caridoso, por exemplo, deve sempre ajudar os necessitados, enquanto um casto nunca pode cair em tentação. Não seguir uma Virtude Paladinesca que você possua conta como uma violação do Código do Herói. O mestre tem a palavra final sobre o que exatamente constitui uma violação.";

/* bônus progressivo descrito no texto acima: 1, 2, 3, 4 e 5 Virtudes */
const BONUS = [0, 1, 3, 6, 10, 15];

const VIRTUE_ICON: Record<string, LucideIcon> = {
  Caridade: HandHeart,
  Castidade: Flower2,
  Compaixão: Heart,
  Humildade: Feather,
  Paciência: Hourglass,
  Temperança: Scale,
};

const VIRTUES = powersPaladino
  .filter((p) => isVirtue(p.name))
  .sort(byName)
  .map((p) => {
    const short = p.name.replace(/^virtude paladinesca:\s*/i, "").trim();
    return { ...p, short, Icon: VIRTUE_ICON[short] ?? ShieldPlus };
  });

function Virtudes({ term }: { term: string }) {
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const toggle = (id: string) =>
    setPicked((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  const count = picked.size;
  const bonus = BONUS[Math.min(count, 5)];
  const list = VIRTUES.filter((v) => !term || norm(`${v.name} ${v.description}`).includes(term));
  const textVisible = !term || norm(VIRTUE_TEXT.map((x) => x[1]).join("") + VIRTUE_DUTY).includes(term);

  if (!textVisible && !list.length) return <p className="py-16 text-center italic text-amber-950/60">Nada encontrado.</p>;

  return (
    <div className="mb-16">
      <h2 className="font-display text-2xl sm:text-3xl font-bold text-heading tracking-wide">Virtudes Paladinescas</h2>
      {textVisible && (
        <div className="mt-2 space-y-3 max-w-[92ch] text-amber-950/85 text-[1.0625rem] leading-[1.7]">
          <p>
            {VIRTUE_TEXT.map(([strong, t], i) =>
              strong ? (
                <strong key={i} className="font-bold text-[rgb(var(--cls-rgb))]">
                  {t}
                </strong>
              ) : (
                <span key={i}>{t}</span>
              )
            )}
          </p>
          <p>{VIRTUE_DUTY}</p>
        </div>
      )}

      {/* medidor do juramento */}
      <div className="my-8 rounded-sm border border-[rgb(var(--cls-rgb))]/40 bg-[rgb(var(--bg-inset-rgb))] p-4 sm:p-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="block font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/55">Seu juramento</span>
            <span className="text-amber-950/80">
              {count === 0 ? "Marque as Virtudes que seu paladino possui." : `${count} ${count === 1 ? "Virtude" : "Virtudes"}`}
            </span>
          </div>
          <span className="font-display text-4xl font-bold leading-none text-[rgb(var(--cls-rgb))]" aria-live="polite">
            +{bonus} <span className="text-lg">PM</span>
          </span>
        </div>
        <ol className="mt-4 grid grid-cols-5 gap-1.5" aria-label="Bônus por quantidade de Virtudes">
          {BONUS.slice(1).map((b, i) => {
            const on = count >= i + 1;
            return (
              <li
                key={b}
                className="rounded-sm border px-1 py-1.5 text-center transition-colors"
                style={{
                  borderColor: on ? "rgb(var(--cls-rgb))" : "rgba(var(--cls-rgb),0.25)",
                  background: on ? `rgba(var(--cls-rgb),${0.12 + i * 0.07})` : "transparent",
                }}
              >
                <span className="block font-display text-sm font-bold text-amber-950/90">+{b}</span>
                <span className="block text-[11px] text-amber-950/55">{i + 1}</span>
              </li>
            );
          })}
        </ol>
        {count > 5 && <p className="mt-2 text-xs italic text-amber-950/60">O texto descreve o bônus até cinco Virtudes.</p>}
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {list.map(({ id, short, Icon, description, prerequisite }) => {
          const on = picked.has(String(id));
          return (
            <li key={id}>
              <div
                className={`card-grain flex h-full flex-col rounded-sm border bg-[rgb(var(--bg-card-rgb))] transition-colors ${
                  on ? "border-[rgb(var(--cls-rgb))] shadow-[0_0_0_1px_rgb(var(--cls-rgb)),0_0_24px_-6px_rgba(var(--cls-rgb),0.6)]" : "border-[rgb(var(--gilt-rgb))]/30"
                }`}
              >
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(String(id))}
                  className={`flex flex-1 flex-col items-start gap-2 p-4 text-left rounded-sm ${FOCUS}`}
                >
                  <span className="flex w-full items-center gap-3">
                    <span
                      className={`grid place-items-center shrink-0 w-12 h-12 rounded-full border transition-colors ${
                        on ? "border-[rgb(var(--cls-rgb))] bg-[rgb(var(--cls-rgb))]/20" : "border-[rgb(var(--cls-rgb))]/50 bg-[rgb(var(--bg-inset-rgb))]"
                      } text-[rgb(var(--cls-rgb))]`}
                    >
                      <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-[10px] font-bold uppercase tracking-[0.3em] text-amber-950/55">Virtude</span>
                      <span className="block font-display text-xl font-bold text-heading tracking-wide">{short}</span>
                    </span>
                    <span
                      className={`grid place-items-center w-6 h-6 rounded-sm border ${
                        on ? "border-[rgb(var(--cls-rgb))] bg-[rgb(var(--cls-rgb))] text-[rgb(var(--bg-rgb))]" : "border-amber-900/35"
                      }`}
                      aria-hidden="true"
                    >
                      {on && <Check size={14} strokeWidth={3} />}
                    </span>
                  </span>
                  {prerequisite && prerequisite.trim() && (
                    <span className="text-sm text-amber-950/65">
                      <b className="font-display text-[11px] uppercase tracking-widest">Pré-requisito:</b> {prerequisite}
                    </span>
                  )}
                  <span className="text-amber-950/85 text-[1rem] leading-[1.55]">{description}</span>
                </button>
                <a
                  href={hrefOf(String(id))}
                  className={`border-t border-[rgb(var(--gilt-rgb))]/20 px-4 py-2 font-display text-xs font-bold text-[rgb(var(--cls-rgb))] hover:underline ${FOCUS}`}
                >
                  Ver poder ›
                </a>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function PaladinoPoderesPage() {
  return (
    <ClassPowersPage
      theme={THEME}
      powers={powersPaladino}
      notice={<JudgmentNotice />}
      extraTab={{ id: "virtudes", label: "Virtudes Paladinescas", count: VIRTUES.length, render: (term) => <Virtudes term={term} /> }}
    />
  );
}