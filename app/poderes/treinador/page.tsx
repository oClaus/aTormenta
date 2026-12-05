"use client";

import { forwardRef } from "react";
import { Award, Bird, Bone, HandCoins, Leaf, Milk, Rat, type LucideIcon, type LucideProps } from "lucide-react";
import { powersTreinador } from "@/data/powers-treinador";
import ClassPowersPage, { type ClassTheme } from "@/components/ClassPowers";
import { FOCUS } from "@/components/Grimorio";

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const hrefOf = (id: string) => `#${encodeURIComponent(id)}`;

/* Ícones que a lucide não tem, no mesmo traço dela */
function makeIcon(paths: React.ReactNode) {
  const Icon = forwardRef<SVGSVGElement, LucideProps>(({ size = 24, strokeWidth = 2, ...rest }, ref) => (
    <svg
      ref={ref}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
    >
      {paths}
    </svg>
  ));
  Icon.displayName = "CustomIcon";
  return Icon as unknown as LucideIcon;
}

const ButterflyIcon = makeIcon(
  <>
    <path d="M12 7v13" />
    <path d="M12 9C10 5 4 3 3 6s2 6 9 6" />
    <path d="M12 9c2-4 8-6 9-3s-2 6-9 6" />
    <path d="M12 12c-4 0-7 2-6 5s5 1 6-2" />
    <path d="M12 12c4 0 7 2 6 5s-5 1-6-2" />
    <path d="M12 7 10 4M12 7l2-3" />
  </>
);

const GeckoIcon = makeIcon(
  <>
    <path d="M12 3c1.5 0 2 1.2 2 2.5S13 8 12 8s-2-1.2-2-2.5S10.5 3 12 3z" />
    <path d="M12 8c1.4 0 2 1.6 2 4s-.6 4-2 4-2-1.6-2-4 .6-4 2-4z" />
    <path d="M12 16c0 2.5 1 3.5 3 4.5" />
    <path d="M10.3 10 7 8.5 6 6.5M13.7 10 17 8.5l1-2M10.3 14 7 15.5 6 18M13.7 14l3.3 1.5 1 2.5" />
  </>
);

/* Identidade do Treinador: verde-limão vibrante, roseta de medalha e arena ao fundo */
const THEME: ClassTheme = {
  slug: "treinador",
  name: "Treinador",
  title: "Poderes do Treinador",
  icon: Award,
  accent: { dark: "198,214,88", light: "96,108,8" },
  motif: (
    <g strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round">
      {/* arena */}
      <circle cx="100" cy="100" r="94" />
      <circle cx="100" cy="100" r="86" strokeDasharray="1 5" strokeWidth="2" />
      <path d="M6 100h188" strokeDasharray="4 4" />
      {/* roseta da medalha */}
      {Array.from({ length: 16 }).map((_, i) => (
        <path key={i} d="M100 46l6 16h-12z" transform={`rotate(${i * 22.5} 100 100)`} />
      ))}
      <circle cx="100" cy="100" r="36" />
      <circle cx="100" cy="100" r="28" />
      {/* estrela */}
      <path d="M100 82l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" />
      {/* fitas */}
      <path d="M86 134 74 180l14-8 8 14 10-46M114 134l12 46-14-8-8 14" />
    </g>
  ),
  facts: [
    { label: "PV", value: "12 + Constituição" },
    { label: "PM", value: "4 PM por nível" },
  ],
  classLink: "/classes?classe=treinador",
};

/* ------------------------------------------------------------------ */
/* Mascotes (texto preservado)                                         */
/* ------------------------------------------------------------------ */

const MASCOT_TEXT = [
  "Um mascote é uma criatura com a qual você desenvolveu uma grande afinidade. Em termos de jogo, é um parceiro especial que não conta em seu limite de parceiros e com o qual você pode se comunicar através de gestos em alcance médio. Ele obedece a seus comandos, mas ainda está limitado ao que uma criatura de sua espécie pode fazer.",
  "Mascotes fornecem seus benefícios tanto para você quanto para seus melhores amigos. Se perder um de seus mascotes, você pode treinar um novo com uma semana de trabalho e T$ 100.",
];

const MASCOTS: { name: string; text: string; icon: LucideIcon }[] = [
  { name: "Águia Real.", text: "Uma vez por rodada, fornece +1d6 em uma rolagem de dano com arma.", icon: Bird },
  { name: "Bicho Preguiça.", text: "Agarrado às costas (suas ou de seu melhor amigo), este animal ocupa o espaço de um item vestido, mas fornece um ataque natural de garra (dano 1d6, crítico x2, corte). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, você pode gastar 1 PM para fazer um ataque corpo a corpo extra com essa garra.", icon: Leaf },
  { name: "Camundongo Espiritual.", text: "Aumenta a CD para resistir a habilidades mágicas em +1.", icon: Rat },
  { name: "Fada-Borboleta.", text: "Diminui o custo de habilidades mágicas em –1.", icon: ButterflyIcon },
  { name: "Gekko Malhado.", text: "Fornece +2 na Defesa e em Reflexos.", icon: GeckoIcon },
  { name: "Mico-Leão Dourado.", text: "Permite usar Ladinagem para punga em alcance curto.", icon: HandCoins },
  { name: "Minivaca.", text: "Fornece +1 em testes de ataque. Esse bônus dobra em investidas.", icon: Milk },
  { name: "Ossinhos.", text: "O esqueleto de um animal reanimado. Fornece redução de corte, frio e perfuração 2.", icon: Bone },
];

const MASCOT_POWER = powersTreinador.find((p) => p.name.trim() === "Mascote");

function MascotNotice() {
  return (
    <aside className="relative overflow-hidden rounded-sm border border-[rgb(var(--cls-rgb))]/40 bg-[rgb(var(--bg-card-rgb))]/70 px-4 sm:px-6 py-5">
      <div className="flex items-start gap-4">
        <span className="hidden sm:grid place-items-center shrink-0 w-12 h-12 rounded-full border border-[rgb(var(--cls-rgb))]/60 bg-[rgb(var(--bg-inset-rgb))] text-[rgb(var(--cls-rgb))] shadow-[0_0_18px_rgba(var(--cls-rgb),0.3)]">
          <ButterflyIcon size={22} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1 text-amber-950/90 text-[1.0625rem] leading-[1.6]">
          <h2 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide">Mascotes</h2>
          {MASCOT_TEXT.map((t) => (
            <p key={t} className="mt-1 text-amber-950/80">
              {t}
            </p>
          ))}
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[rgb(var(--gilt-rgb))]/20 pt-3">
            {/* fileira de mascotes que leva à aba */}
            <a
              href="#mascotes"
              className={`group inline-flex items-center gap-3 rounded-sm border border-[rgb(var(--cls-rgb))]/45 bg-[rgb(var(--cls-rgb))]/10 px-3 py-1.5 hover:bg-[rgb(var(--cls-rgb))]/20 transition-colors ${FOCUS}`}
            >
              <span className="flex -space-x-1.5" aria-hidden="true">
                {MASCOTS.map(({ name, icon: Icon }) => (
                  <span
                    key={name}
                    className="grid place-items-center w-7 h-7 rounded-full border border-[rgb(var(--cls-rgb))]/50 bg-[rgb(var(--bg-inset-rgb))] text-[rgb(var(--cls-rgb))]"
                  >
                    <Icon size={14} strokeWidth={1.7} />
                  </span>
                ))}
              </span>
              <span className="font-display text-sm font-bold text-amber-950/90">Ver a Lista de Mascotes ›</span>
            </a>
          </div>
        </div>
      </div>
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/* Lista de Mascotes: um fichário de cartas colecionáveis              */
/* ------------------------------------------------------------------ */

function Mascotes({ term }: { term: string }) {
  const list = MASCOTS.map((m, i) => ({ ...m, n: i + 1 })).filter(
    (m) => !term || norm(`${m.name} ${m.text}`).includes(term)
  );
  return (
    <div className="mb-16">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-heading tracking-wide">Lista de Mascotes</h2>
        {MASCOT_POWER && (
          <a
            href={hrefOf(MASCOT_POWER.id)}
            className={`rounded-sm border border-[rgb(var(--cls-rgb))]/45 bg-[rgb(var(--cls-rgb))]/10 px-3 py-1.5 font-display text-sm font-bold text-amber-950/90 hover:bg-[rgb(var(--cls-rgb))]/20 transition-colors ${FOCUS}`}
          >
            Ler o poder Mascote ›
          </a>
        )}
      </div>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {list.map(({ name, text, icon: Icon, n }) => (
          <li
            key={name}
            className="card-grain group relative flex flex-col overflow-hidden rounded-lg border-2 border-[rgb(var(--cls-rgb))]/45 bg-[rgb(var(--bg-card-rgb))] shadow-[0_6px_18px_-10px_rgba(0,0,0,0.6)] transition-transform hover:-translate-y-0.5"
          >
            {/* janela da carta */}
            <div className="relative grid place-items-center h-28 border-b border-[rgb(var(--cls-rgb))]/35 bg-[radial-gradient(circle_at_50%_60%,rgba(var(--cls-rgb),0.28),transparent_70%)]">
              <span className="absolute left-2.5 top-2 font-display text-xs font-bold tracking-widest text-amber-950/50">
                #{String(n).padStart(2, "0")}
              </span>
              <span className="absolute right-2.5 top-2 font-display text-[10px] font-bold uppercase tracking-widest text-[rgb(var(--cls-rgb))]">
                Mascote
              </span>
              <span className="grid place-items-center w-16 h-16 rounded-full border-2 border-[rgb(var(--cls-rgb))]/60 bg-[rgb(var(--bg-inset-rgb))] text-[rgb(var(--cls-rgb))] shadow-[0_0_22px_rgba(var(--cls-rgb),0.35)] transition-transform group-hover:scale-105">
                <Icon size={30} strokeWidth={1.5} aria-hidden="true" />
              </span>
            </div>
            <div className="flex-1 px-4 py-3">
              <h3 className="font-display text-lg font-bold text-heading tracking-wide">{name.replace(/\.$/, "")}</h3>
              <p className="mt-1 text-amber-950/85 text-[1rem] leading-[1.55]">{text}</p>
            </div>
          </li>
        ))}
      </ul>

      {list.length === 0 && <p className="py-12 text-center italic text-amber-950/60">Nenhum mascote encontrado.</p>}
    </div>
  );
}

export default function TreinadorPoderesPage() {
  return (
    <ClassPowersPage
      theme={THEME}
      powers={powersTreinador}
      notice={<MascotNotice />}
      extraTab={{ id: "mascotes", label: "Mascotes", count: MASCOTS.length, render: (term) => <Mascotes term={term} /> }}
    />
  );
}