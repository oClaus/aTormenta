"use client";

import { Church, Flame, HandHeart, Sparkles } from "lucide-react";
import { powersClerigo } from "@/data/powers-clerigo";
import ClassPowersPage, { type ClassTheme } from "@/components/ClassPowers";
import { FOCUS } from "@/components/Grimorio";

const isMass = (name: string) => /^missa:/i.test(name.trim());
const hrefOf = (id: string) => `#${encodeURIComponent(id)}`;
const findPower = (name: string) => powersClerigo.find((p) => p.name.trim() === name);

/* Identidade do Clérigo: ouro de altar, sol radiante e rosácea de vitral ao fundo */
const THEME: ClassTheme = {
  slug: "clerigo",
  name: "Clérigo",
  title: "Poderes do Clérigo",
  icon: Church,
  accent: { dark: "246,206,110", light: "146,98,8" },
  motif: (
    <g strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round">
      {/* raios */}
      {Array.from({ length: 24 }).map((_, i) => {
        const a = (i * Math.PI) / 12;
        const r1 = 60;
        const r2 = i % 2 ? 84 : 96;
        /* arredonda para o SVG ser idêntico no servidor e no navegador */
        const pt = (r: number) => `${(100 + r * Math.cos(a)).toFixed(2)} ${(100 + r * Math.sin(a)).toFixed(2)}`;
        return <path key={i} d={`M${pt(r1)}L${pt(r2)}`} />;
      })}
      {/* rosácea */}
      <circle cx="100" cy="100" r="56" />
      <circle cx="100" cy="100" r="50" strokeDasharray="2 3" />
      {Array.from({ length: 8 }).map((_, i) => (
        <ellipse key={i} cx="100" cy="74" rx="9" ry="20" transform={`rotate(${i * 45} 100 100)`} />
      ))}
      <circle cx="100" cy="100" r="14" />
      <path d="M100 90v20M92 98h16" strokeWidth="1.4" />
    </g>
  ),
  facts: [
    { label: "PV", value: "16 + Constituição" },
    { label: "PM", value: "5 PM por nível" },
  ],
  classLink: "/classes?classe=clerigo",
  badges: [{ label: "Missa", test: (p) => isMass(p.name) }],
};

/* ------------------------------------------------------------------ */
/* Missas e Mestre Celebrante (texto preservado): um vitral de duas     */
/* folhas — à esquerda o rito, à direita como ele se dobra             */
/* ------------------------------------------------------------------ */

const MASS_INTRO = "Alguns poderes do clérigo são Missas. Esses poderes compartilham as seguintes regras:";
const MASS_RULES = [
  "Rezar uma Missa exige uma hora e o gasto de materiais especiais (como velas, incensos, água benta...) no valor de T$ 25. Um mesmo celebrante pode aplicar mais de um poder de Missa na mesma celebração. Cada poder adicional aumenta o custo da Missa em T$ 25.",
  "Uma Missa afeta um número máximo de pessoas igual a 1 + sua Sabedoria. Todas as pessoas precisam estar presentes durante toda a Missa.",
  "Os efeitos de uma Missa duram um dia. Uma mesma criatura só pode receber os benefícios da mesma Missa uma vez por dia.",
];
const MASSES = powersClerigo.filter((p) => isMass(p.name)).sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));

const CELEBRANT_INTRO = ["O poder ", "Mestre Celebrante", " dobra os benefícios de Missas celebradas pelo personagem. Abaixo detalhamos como isso se aplica às novas missas:"] as const;
const CELEBRANT_RULES = [
  { before: "Se a Missa fornece um bônus numérico que se aplica por toda sua duração, como o de ", name: "Mente Abençoada", after: ", esse bônus é dobrado." },
  { before: "Se fornece uma quantidade de PV ou PM, como ", name: "Elevação do Espírito", after: ", essa quantidade é dobrada." },
  { before: "Se permite usar uma habilidade ou receber um benefício uma vez, como ", name: "Compartilhar Milagre", after: ", esse efeito pode ser usado uma vez adicional pela duração da Missa." },
];
const CELEBRANT_POWER = findPower("Mestre Celebrante");

function PowerLink({ name, label }: { name: string; label: string }) {
  const p = findPower(name);
  if (!p) return <>{label}</>;
  return (
    <a
      href={hrefOf(p.id)}
      className={`underline decoration-[rgb(var(--cls-rgb))]/50 underline-offset-2 hover:decoration-[rgb(var(--cls-rgb))] ${FOCUS}`}
    >
      {label}
    </a>
  );
}

function Pane({ children, icon: Icon }: { children: React.ReactNode; icon: typeof Flame }) {
  return (
    <div
      className="relative min-w-0 border border-[rgb(var(--cls-rgb))]/40 bg-[rgb(var(--bg-card-rgb))]/70 px-4 sm:px-6 pt-14 pb-5"
      style={{ borderRadius: "999px 999px 4px 4px / 64px 64px 4px 4px" }}
    >
      {/* chama de vela no topo do arco */}
      <span className="absolute left-1/2 top-3 -translate-x-1/2 grid place-items-center w-9 h-9 rounded-full border border-[rgb(var(--cls-rgb))]/60 bg-[rgb(var(--bg-inset-rgb))] text-[rgb(var(--cls-rgb))] shadow-[0_0_20px_rgba(var(--cls-rgb),0.45)]">
        <Icon size={17} strokeWidth={1.6} aria-hidden="true" />
      </span>
      {children}
    </div>
  );
}

function Bullet({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-2.5">
      <span className="text-[rgb(var(--cls-rgb))] text-[10px] mt-[0.7em]" aria-hidden="true">◆</span>
      <span>{children}</span>
    </li>
  );
}

function MassNotice() {
  return (
    <aside className="grid gap-4 lg:grid-cols-2 text-amber-950/90 text-[1.0625rem] leading-[1.6]">
      <Pane icon={Flame}>
        <h2 className="text-center font-display text-lg sm:text-xl font-bold text-heading tracking-wide">Missas</h2>
        <p className="mt-1 text-amber-950/80">{MASS_INTRO}</p>
        <ul className="mt-2 space-y-1.5">
          {MASS_RULES.map((r) => (
            <Bullet key={r}>{r}</Bullet>
          ))}
        </ul>
        {MASSES.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[rgb(var(--gilt-rgb))]/20 pt-3">
            <span className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/55 mr-1">Missas</span>
            {MASSES.map((m) => (
              <a
                key={m.id}
                href={hrefOf(m.id)}
                className={`rounded-sm border border-[rgb(var(--cls-rgb))]/45 bg-[rgb(var(--cls-rgb))]/10 px-2 py-0.5 font-display text-sm font-bold text-amber-950/90 hover:bg-[rgb(var(--cls-rgb))]/20 transition-colors ${FOCUS}`}
              >
                {m.name.replace(/^missa:\s*/i, "").trim()}
              </a>
            ))}
          </div>
        )}
      </Pane>

      <Pane icon={HandHeart}>
        <h2 className="text-center font-display text-lg sm:text-xl font-bold text-heading tracking-wide">Mestre Celebrante</h2>
        <p className="mt-1 text-amber-950/80">
          {CELEBRANT_INTRO[0]}
          {CELEBRANT_POWER ? (
            <a
              href={hrefOf(CELEBRANT_POWER.id)}
              className={`font-display font-bold uppercase tracking-wider text-sm text-[rgb(var(--cls-rgb))] hover:underline ${FOCUS}`}
            >
              {CELEBRANT_INTRO[1]}
            </a>
          ) : (
            <span className="font-display font-bold uppercase tracking-wider text-sm text-[rgb(var(--cls-rgb))]">{CELEBRANT_INTRO[1]}</span>
          )}
          {CELEBRANT_INTRO[2]}
        </p>
        <ul className="mt-3 space-y-2.5">
          {CELEBRANT_RULES.map((r) => (
            <li
              key={r.name}
              className="flex gap-3 rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-inset-rgb))]/70 px-3 py-2"
            >
              <span
                className="grid place-items-center shrink-0 h-7 min-w-7 px-1 mt-0.5 rounded-full border border-[rgb(var(--cls-rgb))]/55 font-display text-xs font-bold text-[rgb(var(--cls-rgb))]"
                aria-hidden="true"
              >
                ×2
              </span>
              <span>
                {r.before}
                <strong className="font-bold italic text-amber-950">
                  <PowerLink name={`Missa: ${r.name}`} label={r.name} />
                </strong>
                {r.after}
              </span>
            </li>
          ))}
        </ul>
        <Sparkles size={14} className="absolute right-4 bottom-4 text-[rgb(var(--cls-rgb))]/40" aria-hidden="true" />
      </Pane>
    </aside>
  );
}

export default function ClerigoPoderesPage() {
  return <ClassPowersPage theme={THEME} powers={powersClerigo} notice={<MassNotice />} />;
}