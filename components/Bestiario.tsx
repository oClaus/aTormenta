"use client";

/**
 * Bestiário — a ficha de criatura compartilhada por Ameaças e Chefes:
 * selo de ND, escudo de Defesa, gemas de PV/PM, resistências, atributos,
 * ataques com bônus e dano em destaque e habilidades "Nome (Ação): texto".
 * Nada aqui altera o texto das fichas; só a forma como ele aparece.
 */

import type { ReactNode } from "react";
import { Corners, READING_TEXT } from "@/components/Grimorio";

export const signed = (n: number) => (n >= 0 ? `+${n}` : `${n}`);

const ATTR_LABELS = ["For", "Des", "Con", "Int", "Sab", "Car"];

/* ------------------------------------------------------------------ */
/* Texto da ficha: destaca o que o mestre procura sem mudar o texto     */
/* ------------------------------------------------------------------ */

/* Em "Chifres +16 (1d8+6)": bônus de ataque em dourado, dano em vermelho */
export function AttackText({ text }: { text: string }) {
  const parts = text.split(/(\s[+–-]\d+(?=\s|\)|$)|\([^)]*\d+d\d+[^)]*\))/g);
  return (
    <>
      {parts.map((part, i) => {
        if (/^\s[+–-]\d+$/.test(part))
          return (
            <span key={i}>
              {" "}
              <strong className="font-bold text-[rgb(var(--gilt-rgb))]">{part.trim()}</strong>
            </span>
          );
        if (/^\(.*\d+d\d+.*\)$/.test(part))
          return (
            <span key={i} className="font-semibold text-heading">
              {part}
            </span>
          );
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

/* "Nome (Ação): texto" vira nome em destaque + selo da ação + texto */
export function parseAbility(line: string): { name?: string; action?: string; text: string } {
  const withAction = line.match(/^([^:()]{1,80}?)\s*\(([^)]{1,60})\)\s*:\s*([\s\S]*)$/);
  if (withAction) return { name: withAction[1].trim(), action: withAction[2].trim(), text: withAction[3] };
  const plain = line.match(/^([^:.]{1,70}):\s*([\s\S]*)$/);
  if (plain) return { name: plain[1].trim(), text: plain[2] };
  return { text: line };
}

export function AbilityEntry({ text }: { text: string }) {
  const lines = text.split(/\n+/).map((l) => l.trim()).filter(Boolean);
  const first = parseAbility(lines[0] ?? "");
  const rest = lines.slice(1);
  return (
    <article className="py-4 first:pt-0 border-t first:border-t-0 border-[rgb(var(--gilt-rgb))]/15">
      <p className={`text-amber-950/90 ${READING_TEXT}`}>
        {first.name && (
          <strong className="font-display font-bold text-amber-950 tracking-wide mr-1.5">{first.name}</strong>
        )}
        {first.action && (
          <span className="inline-block align-[2px] mr-1.5 rounded-sm border border-[rgb(var(--gilt-rgb))]/45 bg-[rgb(var(--bg-inset-rgb))]/70 px-1.5 py-px font-display text-[11px] font-bold tracking-wide text-[rgb(var(--gilt-rgb))]">
            {first.action}
          </span>
        )}
        {first.text}
      </p>
      {rest.length > 0 && (
        <ul className="mt-2.5 space-y-2.5">
          {rest.map((line, i) => {
            const clean = line.replace(/^•\s*/, "");
            const dot = clean.indexOf(". ");
            const hasName = line.startsWith("•") && dot > 0 && dot < 60;
            return (
              <li key={i} className={`flex items-start gap-2.5 text-amber-950/85 ${READING_TEXT}`}>
                <span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span>
                <span>
                  {hasName ? (
                    <>
                      <strong className="font-semibold text-amber-950">{clean.slice(0, dot + 1)}</strong>
                      {clean.slice(dot + 1)}
                    </>
                  ) : (
                    clean
                  )}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </article>
  );
}

/* Habilidades sem "Nome:" que começam com "•" continuam o item anterior */
export function groupAbilities(habilidades: string[]): string[] {
  const out: string[] = [];
  habilidades.forEach((h) => {
    if (h.trim().startsWith("•") && out.length > 0) out[out.length - 1] += "\n" + h.trim();
    else out.push(h);
  });
  return out;
}


/* Bloco de ataques (corpo a corpo e à distância) */
export function AttackList({ melee, ranged }: { melee?: string; ranged?: string }) {
  if (!melee && !ranged) return <p className="italic text-amber-950/60">Sem ataques listados.</p>;
  return (
    <dl className="space-y-3">
      {melee && (
        <div className="rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/55 px-4 py-3">
          <dt className="font-display text-xs font-bold tracking-wide text-amber-950/65 mb-0.5">Corpo a corpo</dt>
          <dd className={`text-amber-950/90 ${READING_TEXT}`}><AttackText text={melee} /></dd>
        </div>
      )}
      {ranged && (
        <div className="rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/55 px-4 py-3">
          <dt className="font-display text-xs font-bold tracking-wide text-amber-950/65 mb-0.5">À distância</dt>
          <dd className={`text-amber-950/90 ${READING_TEXT}`}><AttackText text={ranged} /></dd>
        </div>
      )}
    </dl>
  );
}

/* ------------------------------------------------------------------ */
/* Peças da ficha                                                      */
/* ------------------------------------------------------------------ */

export function NdSeal({ nd, size = "md" }: { nd: string; size?: "md" | "lg" }) {
  return (
    <span className={`rpg-seal shrink-0 ${size === "lg" ? "seal-lg" : ""}`} title={`Nível de Desafio ${nd}`}>
      <span className="text-[7px] tracking-[0.14em] uppercase opacity-85">ND</span>
      <span className={size === "lg" ? "text-lg" : "text-sm"}>{nd}</span>
    </span>
  );
}

export function Labeled({ label, children }: { label: string; children: ReactNode }) {
  return (
    <span className="inline-flex flex-col items-center gap-1">
      {children}
      <span className="font-display text-[10px] font-bold tracking-wide text-amber-950/60">{label}</span>
    </span>
  );
}


/* Ficha numérica: Defesa, PV, PM, testes, atributos, deslocamento e RD */
export function StatPanel({
  defesa,
  pv,
  pm,
  iniciativa,
  percepcao,
  fort,
  refl,
  von,
  atributos,
  deslocamento,
  resistencias,
}: {
  defesa: number;
  pv: number;
  pm?: number | null;
  iniciativa: number;
  percepcao: number;
  fort: number;
  refl: number;
  von: number;
  atributos: (string | number | String)[];
  deslocamento: string;
  resistencias?: string;
}) {
  return (
    <div className="rpg-frame card-grain relative rounded-sm bg-[rgb(var(--bg-card-rgb))]">
      <Corners />
      <div className="relative z-[2]">
        {/* Defesa, PV e PM */}
        <div className="flex items-end justify-around gap-2 px-3 pt-5 pb-4 border-b border-[rgb(var(--gilt-rgb))]/25">
          <Labeled label="Defesa">
            <span className="rpg-shield shield-lg"><span>{defesa}</span></span>
          </Labeled>
          <Labeled label="Pontos de Vida">
            <span className="rpg-gem gem-lg !w-auto min-w-[3.25rem] px-2">{pv}</span>
          </Labeled>
          {pm != null && (
            <Labeled label="Pontos de Mana">
              <span className="rpg-gem gem-lg gem-mana !w-auto min-w-[3.25rem] px-2">{pm}</span>
            </Labeled>
          )}
        </div>

        {/* Iniciativa, Percepção e resistências */}
        <dl className="grid grid-cols-5 divide-x divide-[rgb(var(--gilt-rgb))]/15 border-b border-[rgb(var(--gilt-rgb))]/25 text-center">
          {[
            ["Inic.", iniciativa, "Iniciativa"],
            ["Perc.", percepcao, "Percepção"],
            ["Fort", fort, "Fortitude"],
            ["Ref", refl, "Reflexos"],
            ["Von", von, "Vontade"],
          ].map(([abbr, value, full]) => (
            <div key={String(abbr)} className="py-2.5">
              <dt className="font-display text-[10px] font-bold tracking-wide text-amber-950/60" title={String(full)}>
                <abbr title={String(full)} className="no-underline">{abbr}</abbr>
              </dt>
              <dd className="text-base font-bold text-amber-950">{signed(Number(value))}</dd>
            </div>
          ))}
        </dl>

        {/* Atributos */}
        <dl className="grid grid-cols-6 divide-x divide-[rgb(var(--gilt-rgb))]/15 border-b border-[rgb(var(--gilt-rgb))]/25 text-center bg-[rgb(var(--bg-inset-rgb))]/40">
          {ATTR_LABELS.map((label, i) => [label, atributos[i]] as const).map(([label, value]) => (
            <div key={String(label)} className="py-2.5">
              <dt className="font-display text-[10px] font-bold tracking-wide text-amber-950/60">{String(label)}</dt>
              <dd className="text-base font-bold text-amber-950">{String(value)}</dd>
            </div>
          ))}
        </dl>

        {/* Deslocamento e defesas especiais */}
        <dl className="px-4 py-3 space-y-2 text-[0.98rem] leading-snug">
          <div>
            <dt className="inline font-display text-xs font-bold tracking-wide text-[rgb(var(--gilt-rgb))] mr-1.5">Deslocamento</dt>
            <dd className="inline text-amber-950/90">{deslocamento}</dd>
          </div>
          {resistencias && (
            <div>
              <dt className="inline font-display text-xs font-bold tracking-wide text-[rgb(var(--gilt-rgb))] mr-1.5">Vantagens/RD</dt>
              <dd className="inline text-amber-950/90">{resistencias}</dd>
            </div>
          )}
        </dl>
      </div>
    </div>
  );
}

export function formatNd(nd: number | string): string {
  if (nd === 0.25 || nd === "0.25") return "1/4";
  if (nd === 0.5 || nd === "0.5") return "1/2";
  return String(nd);
}


/* Texto de lore: linhas TODAS EM MAIÚSCULAS viram subtítulos (o texto é o mesmo) */
export function LoreText({ text, className = "" }: { text: string; className?: string }) {
  const lines = text.split(/\n+/).map((l) => l.trim()).filter(Boolean);
  const isHeading = (l: string) => l.length <= 70 && /\p{L}/u.test(l) && l === l.toUpperCase() && !/[.!?]$/.test(l);
  return (
    <div className="space-y-4">
      {lines.map((line, i) =>
        isHeading(line) ? (
          <h4 key={i} className="font-display text-base sm:text-lg font-bold tracking-wide text-[rgb(var(--gilt-rgb))] pt-2">
            {line}
          </h4>
        ) : (
          <p key={i} className={className}>{line}</p>
        )
      )}
    </div>
  );
}
