"use client";

/* ------------------------------------------------------------------ */
/* Linhagens de poderes: árvores montadas a partir dos pré-requisitos   */
/* (um poder é "filho" de outro quando o nome dele aparece inteiro no   */
/* pré-requisito). Usado nas páginas de poderes que não têm regras.     */
/* ------------------------------------------------------------------ */

import type { LucideIcon } from "lucide-react";
import type { Power } from "@/types/power";
import { FOCUS } from "@/components/Grimorio";

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const hrefOf = (id: string) => `#${encodeURIComponent(id)}`;
const levelOf = (p: Power) => p.prerequisite?.match(/(\d+)º nível/)?.[1];
const byName = (a: Power, b: Power) => a.name.localeCompare(b.name, "pt-BR");

export type Lineage = { root: Power; children: Map<Power, Power[]>; size: number; text: string };

/* calcula as árvores (somente as que têm ao menos dois poderes) */
export function buildLineages(powers: Power[]): Lineage[] {
  const children = new Map<Power, Power[]>();
  const hasParent = new Set<Power>();
  const patterns = powers.map((q) => [q, new RegExp(`(^|[\\s,(])${escapeRe(q.name.trim())}(?=$|[\\s,.)])`, "i")] as const);
  powers.forEach((p) => {
    const pre = p.prerequisite ?? "";
    if (!pre) return;
    patterns.forEach(([q, re]) => {
      if (q !== p && re.test(pre)) {
        children.set(q, [...(children.get(q) ?? []), p]);
        hasParent.add(p);
      }
    });
  });
  const seen = new Set<Power>();
  const size = (p: Power): number => {
    if (seen.has(p)) return 0;
    seen.add(p);
    return 1 + (children.get(p) ?? []).reduce((n, c) => n + size(c), 0);
  };
  const text = (p: Power, depth = 0): string =>
    depth > 8 ? "" : [p.name, p.prerequisite ?? "", p.description, ...(children.get(p) ?? []).map((c) => text(c, depth + 1))].join(" ");
  return powers
    .filter((p) => children.has(p) && !hasParent.has(p))
    .map((root) => {
      seen.clear();
      return { root, children, size: size(root), text: text(root) };
    })
    .sort((a, b) => b.size - a.size || byName(a.root, b.root));
}

function Crest({ p, root, icon: Icon }: { p: Power; root?: boolean; icon: LucideIcon }) {
  const lvl = levelOf(p);
  return (
    <a href={hrefOf(String(p.id))} className={`group relative inline-flex flex-col items-center text-center rounded-sm ${FOCUS}`}>
      <span
        className={`grid place-items-center border text-[rgb(var(--cls-rgb))] transition-colors group-hover:bg-[rgb(var(--cls-rgb))]/25 ${
          root ? "w-14 bg-[rgb(var(--cls-rgb))]/20 border-[rgb(var(--cls-rgb))]" : "w-11 bg-[rgb(var(--cls-rgb))]/10 border-[rgb(var(--cls-rgb))]/60"
        }`}
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 62%, 50% 100%, 0 62%)", height: root ? 64 : 52 }}
        aria-hidden="true"
      >
        <Icon size={root ? 22 : 16} strokeWidth={1.6} className="-mt-2" />
      </span>
      <span className={`mt-1.5 max-w-[10rem] font-display font-bold leading-snug text-heading group-hover:underline underline-offset-4 ${root ? "text-base" : "text-sm"}`}>
        {p.name.trim()}
      </span>
      {lvl && <span className="font-display text-[10px] font-bold uppercase tracking-widest text-amber-950/55">{lvl}º nível</span>}
    </a>
  );
}

function Branch({ p, lineage, icon, root = false, depth = 0 }: { p: Power; lineage: Lineage; icon: LucideIcon; root?: boolean; depth?: number }) {
  const kids = depth > 6 ? [] : (lineage.children.get(p) ?? []).slice().sort(byName);
  return (
    <div className="flex flex-col items-center">
      <Crest p={p} root={root} icon={icon} />
      {kids.length > 0 && (
        <>
          <span className="h-4 w-px bg-[rgb(var(--cls-rgb))]/50" aria-hidden="true" />
          {kids.length > 4 ? (
            /* muitos herdeiros: viram uma fileira que quebra linha, sob uma barra única */
            <div className="flex max-w-[44rem] flex-wrap justify-center gap-x-3 gap-y-5 border-t border-[rgb(var(--cls-rgb))]/50 pt-4">
              {kids.map((k) => (
                <Branch key={k.id} p={k} lineage={lineage} icon={icon} depth={depth + 1} />
              ))}
            </div>
          ) : (
          <div className="flex justify-center">
            {kids.map((k, i) => (
              <div key={k.id} className="relative flex flex-col items-center px-1.5 sm:px-2.5">
                {/* meia-linha para cada lado, formando a barra que une os irmãos */}
                {i > 0 && <span className="absolute left-0 right-1/2 top-0 h-px bg-[rgb(var(--cls-rgb))]/50" aria-hidden="true" />}
                {i < kids.length - 1 && <span className="absolute left-1/2 right-0 top-0 h-px bg-[rgb(var(--cls-rgb))]/50" aria-hidden="true" />}
                <span className="h-4 w-px bg-[rgb(var(--cls-rgb))]/50" aria-hidden="true" />
                <Branch p={k} lineage={lineage} icon={icon} depth={depth + 1} />
              </div>
            ))}
          </div>
          )}
        </>
      )}
    </div>
  );
}

/* grade de árvores, com filtro pela busca da aba */
export function LineageGrid({
  lineages,
  term,
  icon,
  label = "Linhagem de",
  wide,
}: {
  lineages: Lineage[];
  term: string;
  icon: LucideIcon;
  label?: string;
  /* árvores com muitos ramos ocupam a linha inteira */
  wide?: number;
}) {
  const list = lineages.filter((l) => !term || norm(l.text).includes(term));
  if (!list.length) return <p className="py-12 text-center italic text-amber-950/60">Nada encontrado.</p>;
  return (
    <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {list.map((l) => {
        const isWide = wide !== undefined && l.size >= wide;
        return (
          <li
            key={l.root.id}
            className={`card-grain flex flex-col items-center overflow-x-auto rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-card-rgb))] px-4 pb-5 pt-3 ${
              isWide ? "sm:col-span-2 xl:col-span-3" : ""
            }`}
          >
            <span className="mb-3 self-stretch border-b border-[rgb(var(--gilt-rgb))]/20 pb-2 text-center font-display text-[11px] font-bold uppercase tracking-[0.3em] text-amber-950/55">
              {label} {l.root.name.trim()} · {l.size}
            </span>
            <Branch p={l.root} lineage={l} icon={icon} root />
          </li>
        );
      })}
    </ul>
  );
}
