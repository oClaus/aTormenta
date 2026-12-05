"use client";

import Link from "next/link";
import { Axe, Bird, Dog, Eye, Feather, Flame, Megaphone, PawPrint, Shield, Squirrel, Turtle, Wind, type LucideIcon } from "lucide-react";
import { powersBarbaro } from "@/data/powers-barbaro";
import ClassPowersPage, { type ClassTheme } from "@/components/ClassPowers";
import { FOCUS, EmptyResults } from "@/components/Grimorio";

/* Identidade do Bárbaro: brasa e sangue, marcas de garra e um anel tribal ao fundo */
const THEME: ClassTheme = {
  slug: "barbaro",
  name: "Bárbaro",
  title: "Poderes do Bárbaro",
  icon: Axe,
  accent: { dark: "236,112,58", light: "168,56,18" },
  motif: (
    <g strokeWidth="1.2" strokeLinecap="round">
      {/* anel tribal em zigue-zague */}
      <circle cx="100" cy="100" r="94" />
      <path d="M100 16l8 10 10-7 4 12 12-3-1 12 12 2-5 11 11 6-8 9 9 8-11 5 5 11-12 1 1 12-12-3-4 12-10-7-8 10-8-10-10 7-4-12-12 3 1-12-12-1 5-11-11-5 9-8-8-9 11-6-5-11 12-2-1-12 12 3 4-12 10 7z" strokeWidth="0.9" />
      <circle cx="100" cy="100" r="58" strokeDasharray="3 5" />
      {/* três marcas de garra */}
      <path d="M70 60c10 22 16 50 14 82M96 52c8 26 12 56 8 92M122 58c6 24 8 50 2 80" strokeWidth="5" />
    </g>
  ),
  facts: [
    { label: "PV", value: "24 + Constituição" },
    { label: "PM", value: "3 PM por nível" },
  ],
  classLink: "/classes?classe=barbaro",
  badges: [{ label: "Brado", test: (p) => /^brado/i.test(p.name.trim()) }],
};

/* ------------------------------------------------------------------ */
/* Poderes de brado (texto preservado)                                 */
/* ------------------------------------------------------------------ */

function BradoNotice() {
  return (
    <aside className="relative overflow-hidden rounded-sm border border-[rgb(var(--cls-rgb))]/40 bg-[rgb(var(--bg-card-rgb))]/70 px-4 sm:px-6 py-4 shadow-[inset_4px_0_0_rgb(var(--cls-rgb))]">
      <div className="flex items-start gap-4">
        <span className="grid place-items-center shrink-0 w-12 h-12 rounded-full border border-[rgb(var(--cls-rgb))]/60 bg-[rgb(var(--bg-inset-rgb))] text-[rgb(var(--cls-rgb))] shadow-[0_0_18px_rgba(var(--cls-rgb),0.3)]">
          <Megaphone size={24} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <div className="min-w-0 text-amber-950/90 text-[1.0625rem] leading-[1.6]">
          <h2 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide">Poderes de Brado</h2>
          <p className="mt-0.5 text-amber-950/75">{"Poderes de brado compartilham as seguintes regras:"}</p>
          <ul className="mt-2 space-y-1.5">
            <li className="flex gap-2.5"><span className="text-[rgb(var(--cls-rgb))] text-[10px] mt-[0.7em]" aria-hidden="true">◆</span><span>{"Emitir um brado gasta uma ação de movimento e 1 PM, a menos que a descrição diga o contrário."}</span></li>
            <li className="flex gap-2.5"><span className="text-[rgb(var(--cls-rgb))] text-[10px] mt-[0.7em]" aria-hidden="true">◆</span><span>{"Brados têm alcance curto."}</span></li>
          </ul>
          <p className="mt-2 italic text-amber-950/65 text-[0.98rem]">{"A critério do mestre, habilidades raciais baseadas em gritos, como o Rugido Imponente do moreau do leão, podem ser consideradas poderes de brado para um bárbaro."}</p>
        </div>
      </div>
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/* Animais totêmicos (texto preservado; o nome sem os dois-pontos)     */
/* ------------------------------------------------------------------ */

type Totem = { name: string; icon: LucideIcon; text: string; spell: string };

const TOTEMS: Totem[] = [
  { name: "Coruja", icon: Bird, text: "A sábia coruja guia seus discípulos. Você pode lançar Orientação.", spell: "Orientação" },
  { name: "Corvo", icon: Feather, text: "Um seguidor do corvo enxerga além do véu. Você pode lançar Visão Mística.", spell: "Visão Mística" },
  { name: "Falcão", icon: Eye, text: "Sempre atento, o falcão permite que você lance Detectar Ameaças.", spell: "Detectar Ameaças" },
  { name: "Grifo", icon: Wind, text: "O mais veloz dos animais, o grifo permite que você lance Primor Atlético.", spell: "Primor Atlético" },
  { name: "Lobo", icon: Dog, text: "O lobo é feroz e letal. Você pode lançar Concentração de Combate.", spell: "Concentração de Combate" },
  { name: "Raposa", icon: Squirrel, text: "A sagaz raposa nunca está onde se espera. Você pode lançar Imagem Espelhada.", spell: "Imagem Espelhada" },
  { name: "Tartaruga", icon: Turtle, text: "A tartaruga protege os seus. Você pode lançar Armadura Arcana.", spell: "Armadura Arcana" },
  { name: "Urso", icon: PawPrint, text: "O vigoroso urso permite que você lance Vitalidade Fantasma e possa usar seus aprimoramentos como se tivesse acesso aos mesmos círculos de magia que um druida de seu nível.", spell: "Vitalidade Fantasma" },
  { name: "Dragão", icon: Flame, text: "Dragões não são animais, mas algumas tribos bárbaras veneram dragões e os adotam como seu totem. Isso os torna uma opção para animal totêmico. Implacável, o dragão permite que seus bárbaros lancem Arma Mágica. (Dragão Brasil - 200)", spell: "Arma Mágica" },
  { name: "Texugo", icon: Shield, text: "O corajoso texugo permite que você lance Arma Espiritual. A arma se manifesta como um texugo espectral que causa dano de perfuração com sua mordida. (Dragão Brasil - 208)", spell: "Arma Espiritual" },
];

const TOTEM_INTRO = "A seguir está uma lista de animais venerados por tribos bárbaras de Arton.";

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
/* mesmo formato de link da página de Magias (/magias#nome-da-magia) */
const spellHash = (name: string) => norm(name).replace(/\s+/g, "-");

/* Totem entalhado: cabeça do animal no topo de um poste, com a magia que ele concede */
function TotemCard({ t }: { t: Totem }) {
  const Icon = t.icon;
  return (
    <article className="group relative flex flex-col items-center text-center">
      {/* cabeça do totem */}
      <span className="relative z-[1] grid place-items-center w-20 h-20 transition-transform duration-300 group-hover:-translate-y-1">
        <span
          className="absolute inset-0 border border-[rgb(var(--cls-rgb))]/70 shadow-[0_6px_18px_rgba(0,0,0,0.35)] group-hover:shadow-[0_0_24px_rgba(var(--cls-rgb),0.45)] transition-shadow"
          style={{ clipPath: "polygon(50% 0, 100% 22%, 100% 78%, 50% 100%, 0 78%, 0 22%)", background: "radial-gradient(circle at 40% 30%, rgba(var(--cls-rgb),0.35), rgb(var(--bg-inset-rgb)) 72%)" }}
          aria-hidden="true"
        />
        <Icon size={32} strokeWidth={1.5} className="relative text-[rgb(var(--cls-rgb))]" aria-hidden="true" />
      </span>
      {/* poste */}
      <div className="card-grain relative -mt-4 w-full flex-1 rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-card-rgb))] px-4 pt-7 pb-4 shadow-[0_2px_10px_rgba(0,0,0,0.2)] transition-colors group-hover:border-[rgb(var(--cls-rgb))]/55">
        {/* entalhes laterais */}
        <span className="absolute left-1.5 inset-y-4 w-px bg-[repeating-linear-gradient(to_bottom,rgba(var(--cls-rgb),0.45)_0_6px,transparent_6px_12px)]" aria-hidden="true" />
        <span className="absolute right-1.5 inset-y-4 w-px bg-[repeating-linear-gradient(to_bottom,rgba(var(--cls-rgb),0.45)_0_6px,transparent_6px_12px)]" aria-hidden="true" />
        <h3 className="font-display text-xl font-bold text-heading tracking-wide">{t.name}</h3>
        <span className="my-2 mx-auto block h-px w-14 bg-gradient-to-r from-transparent via-[rgb(var(--cls-rgb))]/60 to-transparent" aria-hidden="true" />
        <p className="text-amber-950/90 text-[1rem] leading-[1.55]">{t.text}</p>
        {t.spell && (
          <Link
            href={`/magias#${spellHash(t.spell)}`}
            className={`mt-3 inline-flex items-center gap-1.5 rounded-sm border border-[rgb(var(--cls-rgb))]/45 bg-[rgb(var(--cls-rgb))]/10 px-2 py-0.5 font-display text-xs font-bold text-amber-950/85 hover:bg-[rgb(var(--cls-rgb))]/20 transition-colors ${FOCUS}`}
          >
            Ler a magia {t.spell} ›
          </Link>
        )}
      </div>
    </article>
  );
}

function Totens({ term }: { term: string }) {
  const shown = TOTEMS.filter((t) => !term || norm(t.name).includes(term) || norm(t.text).includes(term));
  if (!shown.length) return <EmptyResults>Nenhum animal totêmico encontrado.</EmptyResults>;
  return (
    <div className="mb-16">
      {!term && <p className="mb-8 text-amber-950/80 text-[1.0625rem] italic">{TOTEM_INTRO}</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-x-4 gap-y-8">
        {shown.map((t) => (
          <TotemCard key={t.name} t={t} />
        ))}
      </div>
    </div>
  );
}

export default function BarbaroPoderesPage() {
  return (
    <ClassPowersPage
      theme={THEME}
      powers={powersBarbaro}
      notice={<BradoNotice />}
      extraTab={{ id: "totens", label: "Animais Totêmicos", count: TOTEMS.length, render: (term) => <Totens term={term} /> }}
    />
  );
}