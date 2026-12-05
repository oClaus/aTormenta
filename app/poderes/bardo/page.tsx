"use client";

import { Guitar, Music } from "lucide-react";
import { powersBardo } from "@/data/powers-bardo";
import ClassPowersPage, { type ClassTheme } from "@/components/ClassPowers";
import { FOCUS } from "@/components/Grimorio";

/* Identidade do Bardo: rosa vibrante, roseta de alaúde e pauta musical ao fundo */
const THEME: ClassTheme = {
  slug: "bardo",
  name: "Bardo",
  title: "Poderes do Bardo",
  icon: Guitar,
  accent: { dark: "236,112,182", light: "166,38,118" },
  motif: (
    <g strokeWidth="0.9" strokeLinecap="round">
      {/* roseta da boca do alaúde */}
      <circle cx="100" cy="100" r="92" />
      <circle cx="100" cy="100" r="84" strokeDasharray="1 5" />
      <circle cx="100" cy="100" r="46" />
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse key={i} cx="100" cy="72" rx="9" ry="26" transform={`rotate(${i * 30} 100 100)`} />
      ))}
      <circle cx="100" cy="100" r="12" />
      {/* pauta musical atravessando */}
      <path d="M0 150c40-12 80-12 120 0s60 12 80 0M0 158c40-12 80-12 120 0s60 12 80 0M0 166c40-12 80-12 120 0s60 12 80 0" strokeWidth="0.7" />
      <path d="M40 146v-22M40 124l10 3M150 160v-24M150 136l10 3" strokeWidth="1.4" />
      <ellipse cx="36" cy="147" rx="5" ry="3.5" fill="currentColor" />
      <ellipse cx="146" cy="161" rx="5" ry="3.5" fill="currentColor" />
    </g>
  ),
  facts: [
    { label: "PV", value: "12 + Constituição" },
    { label: "PM", value: "4 PM por nível" },
  ],
  classLink: "/classes?classe=bardo",
  badges: [{ label: "Música", test: (p) => /^m[úu]sica:/i.test(p.name.trim()) }],
};

/* Repertório: as músicas do bardo, para abrir direto */
const SONGS = powersBardo
  .filter((p) => /^m[úu]sica:/i.test(p.name.trim()))
  .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));

/* ------------------------------------------------------------------ */
/* Músicas de Bardo (texto preservado)                                 */
/* ------------------------------------------------------------------ */

function MusicNotice() {
  return (
    <aside className="relative overflow-hidden rounded-sm border border-[rgb(var(--cls-rgb))]/40 bg-[rgb(var(--bg-card-rgb))]/70 px-4 sm:px-6 py-4 shadow-[inset_4px_0_0_rgb(var(--cls-rgb))]">
      {/* notas flutuando ao fundo */}
      <span className="pointer-events-none absolute right-4 -top-2 font-display text-7xl text-[rgb(var(--cls-rgb))] opacity-[0.08] select-none" aria-hidden="true">♪ ♫</span>
      <div className="relative flex flex-col lg:flex-row gap-4 lg:gap-8">
        <div className="flex items-start gap-4 min-w-0 flex-1">
          <span className="grid place-items-center shrink-0 w-12 h-12 rounded-full border border-[rgb(var(--cls-rgb))]/60 bg-[rgb(var(--bg-inset-rgb))] text-[rgb(var(--cls-rgb))] shadow-[0_0_18px_rgba(var(--cls-rgb),0.3)]">
            <Music size={24} strokeWidth={1.5} aria-hidden="true" />
          </span>
          <div className="min-w-0 text-amber-950/90 text-[1.0625rem] leading-[1.6]">
            <h2 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide">Músicas de Bardo</h2>
            <p className="mt-0.5 text-amber-950/75">{"Alguns poderes do bardo são Músicas. Esses poderes compartilham as seguintes regras:"}</p>
            <ul className="mt-2 space-y-1.5">
            <li className="flex gap-2.5">
              <span className="text-[rgb(var(--cls-rgb))] text-[10px] mt-[0.7em]" aria-hidden="true">◆</span>
              <span>{"Para ativar uma música, você precisa ser treinado em Atuação e empunhar um instrumento musical."}</span>
            </li>
            <li className="flex gap-2.5">
              <span className="text-[rgb(var(--cls-rgb))] text-[10px] mt-[0.7em]" aria-hidden="true">◆</span>
              <span>{"Ativar uma música gasta uma ação padrão e 1 PM."}</span>
            </li>
            <li className="flex gap-2.5">
              <span className="text-[rgb(var(--cls-rgb))] text-[10px] mt-[0.7em]" aria-hidden="true">◆</span>
              <span>{"Efeitos de músicas têm alcance curto."}</span>
            </li>
            </ul>
          </div>
        </div>

        {/* repertório: um clique abre a música */}
        <div className="lg:w-80 shrink-0 lg:border-l lg:border-[rgb(var(--cls-rgb))]/25 lg:pl-6">
          <p className="font-display text-[11px] font-bold uppercase tracking-widest text-[rgb(var(--cls-rgb))] mb-2">Repertório · {SONGS.length} músicas</p>
          <ol className="space-y-1">
            {SONGS.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className={`group flex items-baseline gap-2 rounded-sm px-1.5 py-0.5 text-[0.98rem] text-amber-950/85 hover:bg-[rgb(var(--cls-rgb))]/10 hover:text-amber-950 transition-colors ${FOCUS}`}
                >
                  <span className="w-5 shrink-0 text-right font-display text-xs font-bold text-[rgb(var(--cls-rgb))]/70 tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-[rgb(var(--cls-rgb))]/70 text-xs" aria-hidden="true">♪</span>
                  <span className="min-w-0">{s.name.replace(/^m[úu]sica:\s*/i, "")}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </aside>
  );
}

export default function BardoPoderesPage() {
  return <ClassPowersPage theme={THEME} powers={powersBardo} notice={<MusicNotice />} />;
}