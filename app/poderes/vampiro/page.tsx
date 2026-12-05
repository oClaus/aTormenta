"use client";

import { Droplet, Droplets, Ghost, Moon, PawPrint, Skull, User, type LucideIcon } from "lucide-react";
import { powersVampiro } from "@/data/powers-vampiro";
import ClassPowersPage, { type ClassTheme } from "@/components/ClassPowers";
import { FOCUS } from "@/components/Grimorio";

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/* Identidade do Vampiro: carmesim, lua crescente, asas de morcego e gotas de sangue */
const THEME: ClassTheme = {
  slug: "vampiro",
  name: "Vampiro",
  title: "Poderes do Vampiro",
  icon: Droplets,
  accent: { dark: "226,72,92", light: "146,14,38" },
  motif: (
    <g strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round">
      {/* lua crescente */}
      <path d="M128 28a66 66 0 1 0 44 112 56 56 0 1 1-44-112z" />
      <circle cx="100" cy="100" r="94" strokeDasharray="1 6" strokeWidth="1.6" />
      {/* morcego */}
      <path d="M100 92c-4-6-10-8-16-6-6-10-20-14-34-10 8 4 12 10 12 16-8-2-16 0-22 6 10 0 18 4 22 10 6-4 14-4 20 0 4-6 10-8 18-8 8 0 14 2 18 8 6-4 14-4 20 0 4-6 12-10 22-10-6-6-14-8-22-6 0-6 4-12 12-16-14-4-28 0-34 10-6-2-12 0-16 6z" />
      <path d="M96 92l2-6 2 4 2-4 2 6" />
      {/* gotas */}
      <path d="M70 140c0 5 4 8 7 8s7-3 7-8-7-12-7-12-7 7-7 12zM118 152c0 4 3 6 5 6s5-2 5-6-5-9-5-9-5 5-5 9zM96 168c0 3 2 5 4 5s4-2 4-5-4-7-4-7-4 4-4 7z" />
    </g>
  ),
  facts: [{ label: "Tipo", value: "Morto-vivo" }],
  kicker: "Poderes de raça",
  classLink: "/racas?raca=vampiro",
  linkLabel: "Ver a raça Vampiro",
};

/* ------------------------------------------------------------------ */
/* Dieta de Sangue (texto preservado)                                  */
/* ------------------------------------------------------------------ */

const DIET_INTRO = [
  "Para sobreviver, um vampiro precisa consumir sangue de uma criatura viva, preferencialmente um ser inteligente. Isso torna a vida de vampiros heroicos particularmente desafiadora, ainda que muitos encontrem formas de saciar sua fome de formas mais “humanas”.",
  "Um vampiro precisa de “doses” de sangue para se manter saudável. Uma “dose” é o equivalente a 1 litro de sangue, ou drenar 2d6 pontos de vida de um ser vivo. Fazer isso demora alguns minutos (o equivalente a ingerir uma refeição). A origem do sangue determina seus efeitos sobre o vampiro.",
];
const DIET_LIMIT = "Uma criatura pode perder uma quantidade de doses por semana conforme seu tamanho, sem consequências negativas: 1 dose para seres Pequenos, 2 para Médio ou Grande e 5 para Enorme ou Colossal. Cada vez que esse limite é ultrapassado na mesma semana, ela sofre um efeito: fica fatigada, exausta, inconsciente e então morre, mesmo se for imune a efeitos de cansaço. Cada condição só pode ser curada com sete dias de descanso extremos (ela fica acamada o dia todo) e cuidados prolongados diários.";
const DIET_SIRE = "Alguns vampiros também drenam sangue como forma de criar outros vampiros. Se tal vampiro drenar sangue suficiente de um humanoide ou monstro para matá-lo, a vítima se erguerá como um vampiro na próxima noite e deverá vencer um teste de Vontade oposto contra o vampiro ou ficará sob o controle dele até que ele a liberte ou seja destruído. Essa habilidade representa alguns dos aspectos mais vilanescos dos vampiros, sendo mais apropriada para NPCs.";

const SOURCES: { label: string; text: string; icon: LucideIcon }[] = [
  { label: "Animal:", text: "Relativamente abundante, o sangue de animais é consumido por vampiros que não podem ou não querem se alimentar de seres inteligentes. Entretanto, ele é menos nutritivo; um vampiro que se alimenta dessa forma fica fraco e só pode remover essa condição ingerindo sangue de outros tipos de criaturas.", icon: PawPrint },
  { label: "Espírito:", text: "mais valioso dos alimentos, esse sangue carrega parte do poder místico da criatura. Quando o vampiro se alimenta de um espírito, pelas próximas 24h seu total de PM aumenta em +2 por patamar do espírito e ele recebe +2 na CD de suas habilidades mágicas.", icon: Ghost },
  { label: "Humanoide:", text: "O alimento tradicional de vampiros. Não fornece benefícios nem penalidades adicionais.", icon: User },
  { label: "Monstro:", text: "O sangue de monstros carrega uma fração de sua selvageria. Quando se alimenta dessa forma, o vampiro entra em um estado de excitação feral por um dia. Ele recebe +1 em Força mas sofre –2 em testes de perícias baseadas em Carisma (exceto Intimidação).", icon: Skull },
];


/* resumo visual do parágrafo de limite (o texto completo fica logo abaixo) */
const LIMITS = [
  { size: "Pequeno", doses: 1 },
  { size: "Médio ou Grande", doses: 2 },
  { size: "Enorme ou Colossal", doses: 5 },
];
const STAGES = ["fatigada", "exausta", "inconsciente", "morre"];

function DietNotice() {
  return (
    <aside className="relative overflow-hidden rounded-sm border border-[rgb(var(--cls-rgb))]/40 bg-[rgb(var(--bg-card-rgb))]/70 px-4 sm:px-6 py-5">
      {/* sangue escorrendo do topo */}
      <svg viewBox="0 0 400 18" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-4 w-full text-[rgb(var(--cls-rgb))]" aria-hidden="true">
        <path
          d="M0 0h400v4c-6 0-8 3-9 8-1 4-5 4-6 0-1-5-4-8-12-8H300c-5 0-7 2-8 6s-4 4-5 0-3-6-9-6H170c-6 0-8 4-9 10s-5 6-6 0-3-10-9-10H70c-5 0-7 2-8 5s-4 3-5 0-3-5-8-5H0z"
          fill="currentColor"
          opacity="0.5"
        />
      </svg>
      <div className="flex items-start gap-4 pt-2">
        <span className="hidden sm:grid place-items-center shrink-0 w-12 h-12 rounded-full border border-[rgb(var(--cls-rgb))]/60 bg-[rgb(var(--bg-inset-rgb))] text-[rgb(var(--cls-rgb))] shadow-[0_0_18px_rgba(var(--cls-rgb),0.35)]">
          <Droplet size={22} strokeWidth={1.6} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1 text-amber-950/90 text-[1.0625rem] leading-[1.6]">
          <h2 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide">Dieta de Sangue</h2>
          <p className="mt-0.5 text-amber-950/80">{DIET_INTRO[0]}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[rgb(var(--gilt-rgb))]/20 pt-3">
            {SOURCES.map(({ label, icon: Icon }) => (
              <a
                key={label}
                href="#dieta-de-sangue"
                className={`inline-flex items-center gap-1.5 rounded-sm border border-[rgb(var(--cls-rgb))]/45 bg-[rgb(var(--cls-rgb))]/10 px-2 py-0.5 font-display text-sm font-bold text-amber-950/90 hover:bg-[rgb(var(--cls-rgb))]/20 transition-colors ${FOCUS}`}
              >
                <Icon size={14} className="text-[rgb(var(--cls-rgb))]" aria-hidden="true" />
                {label.replace(/:$/, "")}
              </a>
            ))}
            <a href="#dieta-de-sangue" className={`ml-1 font-display text-sm font-bold text-[rgb(var(--cls-rgb))] hover:underline ${FOCUS}`}>
              Ler a Dieta de Sangue ›
            </a>
          </div>
        </div>
      </div>
    </aside>
  );
}

function Dieta({ term }: { term: string }) {
  const has = (t: string) => !term || norm(t).includes(term);
  const intro = DIET_INTRO.filter(has);
  const sources = SOURCES.filter((s) => has(`${s.label} ${s.text}`));
  const showLimit = has(DIET_LIMIT);
  const showSire = has(DIET_SIRE);

  if (!intro.length && !sources.length && !showLimit && !showSire) {
    return <p className="py-16 text-center italic text-amber-950/60">Nada encontrado.</p>;
  }

  return (
    <div className="mb-16 space-y-10">
      <section>
        <h2 className="mb-3 flex items-center gap-3 font-display text-2xl sm:text-3xl font-bold text-heading tracking-wide">
          Dieta de Sangue
          <span className="h-px flex-1 bg-gradient-to-r from-[rgba(var(--cls-rgb),0.5)] to-transparent" aria-hidden="true" />
        </h2>
        {intro.map((t) => (
          <p key={t} className="mb-3 max-w-[90ch] text-amber-950/85 text-[1.0625rem] leading-[1.7]">
            {t}
          </p>
        ))}
      </section>

      {sources.length > 0 && (
        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {sources.map(({ label, text, icon: Icon }) => (
            <li key={label} className="card-grain relative flex flex-col rounded-sm border border-[rgb(var(--cls-rgb))]/35 bg-[rgb(var(--bg-card-rgb))] px-4 pb-4 pt-12 mt-8">
              {/* gota */}
              <span
                className="absolute left-1/2 -top-8 -translate-x-1/2 grid place-items-center w-16 h-16 bg-[rgb(var(--cls-rgb))]/15 border border-[rgb(var(--cls-rgb))]/60 text-[rgb(var(--cls-rgb))] shadow-[0_0_20px_rgba(var(--cls-rgb),0.3)]"
                style={{ borderRadius: "50% 0 50% 50%", transform: "translateX(-50%) rotate(-45deg)" }}
              >
                <Icon size={26} strokeWidth={1.5} style={{ transform: "rotate(45deg)" }} aria-hidden="true" />
              </span>
              <h3 className="text-center font-display text-xl font-bold text-heading tracking-wide">{label.replace(/:$/, "")}</h3>
              <p className="mt-2 text-amber-950/85 text-[1rem] leading-[1.6]">{text}</p>
            </li>
          ))}
        </ul>
      )}

      {showLimit && (
        <section className="rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-inset-rgb))] p-4 sm:p-6">
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-start">
            <div>
              <h3 className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/55">Doses por semana, sem consequências</h3>
              <ul className="mt-2 flex flex-wrap gap-2">
                {LIMITS.map((l) => (
                  <li key={l.size} className="flex items-center gap-2 rounded-sm border border-[rgb(var(--cls-rgb))]/35 bg-[rgb(var(--bg-card-rgb))] px-2.5 py-1.5">
                    <span className="flex gap-0.5 text-[rgb(var(--cls-rgb))]" aria-hidden="true">
                      {Array.from({ length: l.doses }).map((_, i) => (
                        <Droplet key={i} size={12} fill="currentColor" />
                      ))}
                    </span>
                    <span className="font-display text-sm font-bold text-amber-950/90">{l.size}</span>
                    <span className="text-sm text-amber-950/60">{l.doses}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/55">A cada vez que o limite é ultrapassado</h3>
              <ol className="mt-2 flex flex-wrap items-center gap-1.5">
                {STAGES.map((s, i) => (
                  <li key={s} className="flex items-center gap-1.5">
                    <span
                      className="rounded-sm border px-2 py-1 font-display text-sm font-bold"
                      style={{
                        borderColor: `rgba(var(--cls-rgb),${0.25 + i * 0.2})`,
                        background: `rgba(var(--cls-rgb),${0.05 + i * 0.08})`,
                      }}
                    >
                      {s}
                    </span>
                    {i < STAGES.length - 1 && <span className="text-[rgb(var(--cls-rgb))]/60" aria-hidden="true">›</span>}
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <p className="mt-4 border-t border-[rgb(var(--gilt-rgb))]/20 pt-4 text-amber-950/85 text-[1.0625rem] leading-[1.7]">{DIET_LIMIT}</p>
        </section>
      )}

      {showSire && (
        <section className="relative flex items-start gap-4 rounded-sm border border-[rgb(var(--cls-rgb))]/40 bg-[rgb(var(--cls-rgb))]/[0.06] p-4 sm:p-5 shadow-[inset_4px_0_0_rgb(var(--cls-rgb))]">
          <span className="grid place-items-center shrink-0 w-11 h-11 rounded-full border border-[rgb(var(--cls-rgb))]/60 text-[rgb(var(--cls-rgb))]">
            <Moon size={20} strokeWidth={1.6} aria-hidden="true" />
          </span>
          <p className="text-amber-950/85 text-[1.0625rem] leading-[1.7]">{DIET_SIRE}</p>
        </section>
      )}
    </div>
  );
}

export default function VampiroPoderesPage() {
  return (
    <ClassPowersPage
      theme={THEME}
      powers={powersVampiro}
      notice={<DietNotice />}
      extraTab={{ id: "dieta-de-sangue", label: "Dieta de Sangue", count: SOURCES.length, render: (term) => <Dieta term={term} /> }}
    />
  );
}