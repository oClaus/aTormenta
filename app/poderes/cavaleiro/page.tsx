"use client";

import {
  Crown,
  Handshake,
  Heart,
  House,
  Scale,
  Shield,
  ShieldHalf,
  ShieldX,
  Trophy,
  TrendingDown,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { powersCavaleiro } from "@/data/powers-cavaleiro";
import ClassPowersPage, { type ClassTheme } from "@/components/ClassPowers";
import { FOCUS } from "@/components/Grimorio";

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const isPosture = (name: string) => /^postura de combate:/i.test(name.trim());
const isPassion = (name: string) => /^paix[ãa]o:/i.test(name.trim());
const hrefOf = (id: string) => `#${encodeURIComponent(id)}`;

/* Identidade do Cavaleiro: aço polido, brasão com chevron e lanças cruzadas */
const THEME: ClassTheme = {
  slug: "cavaleiro",
  name: "Cavaleiro",
  title: "Poderes do Cavaleiro",
  icon: ShieldHalf,
  accent: { dark: "178,194,222", light: "64,80,116" },
  motif: (
    <g strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round">
      {/* lanças cruzadas */}
      <path d="M22 186 170 38M178 186 30 38" />
      <path d="M170 38l10-14-14 10zM30 38 20 24l14 10z" />
      <path d="M40 160l14 14M160 160l-14 14" strokeWidth="2" />
      {/* escudo heráldico */}
      <path d="M100 30c22 10 42 12 58 10v58c0 38-26 62-58 76-32-14-58-38-58-76V40c16 2 36 0 58-10z" />
      <path d="M100 40c18 8 34 10 48 9v49c0 32-21 52-48 64-27-12-48-32-48-64V49c14 1 30-1 48-9z" strokeDasharray="3 3" />
      {/* chevron e roseta */}
      <path d="M52 112 100 78l48 34M52 126l48-34 48 34" />
      <circle cx="100" cy="132" r="8" />
      <path d="M100 124v16M92 132h16" />
      <circle cx="78" cy="60" r="4" />
      <circle cx="122" cy="60" r="4" />
    </g>
  ),
  facts: [
    { label: "PV", value: "20 + Constituição" },
    { label: "PM", value: "3 PM por nível" },
  ],
  classLink: "/classes?classe=cavaleiro",
  badges: [
    { label: "Postura", test: (p) => isPosture(p.name) },
    { label: "Paixão", test: (p) => isPassion(p.name) },
  ],
};

/* ------------------------------------------------------------------ */
/* Posturas de Combate (texto preservado)                              */
/* ------------------------------------------------------------------ */

const POSTURE_INTRO = "Alguns poderes do cavaleiro são Posturas de Combate. Esses poderes compartilham as seguintes regras:";
const POSTURE_RULES = [
  "Assumir uma postura gasta uma ação de movimento e 2 PM.",
  "Os efeitos de uma postura duram até o final da cena, a menos que sua descrição diga o contrário.",
  "Você só pode manter uma postura por vez.",
];
const POSTURES = powersCavaleiro
  .filter((p) => isPosture(p.name))
  .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));

function PostureNotice() {
  return (
    <aside className="relative overflow-hidden rounded-sm border border-[rgb(var(--cls-rgb))]/40 bg-[rgb(var(--bg-card-rgb))]/70 px-4 sm:px-6 py-5">
      {/* faixa heráldica listrada no topo */}
      <span
        className="absolute inset-x-0 top-0 h-1.5"
        style={{ backgroundImage: "repeating-linear-gradient(135deg, rgba(var(--cls-rgb),0.55) 0 10px, transparent 10px 20px)" }}
        aria-hidden="true"
      />
      <div className="flex items-start gap-4">
        <span
          className="hidden sm:grid place-items-center shrink-0 w-12 h-14 bg-[rgb(var(--cls-rgb))]/15 border border-[rgb(var(--cls-rgb))]/60 text-[rgb(var(--cls-rgb))]"
          style={{ clipPath: "polygon(0 0, 100% 0, 100% 62%, 50% 100%, 0 62%)" }}
        >
          <Shield size={20} strokeWidth={1.6} className="-mt-2" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1 text-amber-950/90 text-[1.0625rem] leading-[1.6]">
          <h2 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide">Posturas de Combate</h2>
          <p className="mt-0.5 text-amber-950/80">{POSTURE_INTRO}</p>
          <ul className="mt-2 space-y-1.5">
            {POSTURE_RULES.map((rule) => (
              <li key={rule} className="flex gap-2.5">
                <span className="text-[rgb(var(--cls-rgb))] text-[10px] mt-[0.7em]" aria-hidden="true">◆</span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>
          {POSTURES.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[rgb(var(--gilt-rgb))]/20 pt-3">
              <span className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/55 mr-1">Posturas</span>
              {POSTURES.map((p) => (
                <a
                  key={p.id}
                  href={hrefOf(p.id)}
                  className={`rounded-sm border border-[rgb(var(--cls-rgb))]/45 bg-[rgb(var(--cls-rgb))]/10 px-2 py-0.5 font-display text-sm font-bold text-amber-950/90 hover:bg-[rgb(var(--cls-rgb))]/20 transition-colors ${FOCUS}`}
                >
                  {p.name.replace(/^postura de combate:\s*/i, "").trim()}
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
/* Paixões: regras, estandartes das Paixões e o peso das consequências */
/* ------------------------------------------------------------------ */

const PASSION_INTRO = "Paixões são aspectos da vida de um cavaleiro aos quais ele se entrega com dedicação total. São crenças tão importantes que, em nome delas, ele é capaz de se inspirar e sobrepujar quaisquer limitações. Contudo, se um cavaleiro é derrotado enquanto está inspirado por sua Paixão, a vergonha pode abalá-lo profundamente. Esses poderes compartilham as seguintes regras:";
const PASSION_RULES = [
  "Evocar uma Paixão é uma ação livre.",
  "Quando evoca uma Paixão, você faz um teste de Carisma (CD 10 +5 por teste dessa Paixão na mesma aventura). Se passar, recebe o benefício da Paixão. Se falhar, não pode mais usá-la até o fim da aventura.",
  "Paixões que não têm um efeito instantâneo duram até o fim da cena.",
  "Sempre que rola 20 natural em um teste de Paixão, ou obtém uma vitória significativa em uma cena em que usou uma Paixão com sucesso, você recebe um bônus permanente e cumulativo de +1 nos testes de atributo para ativá-la.",
  "Sempre que rola 1 natural em um teste de Paixão, ou sofre uma falha significativa em uma cena em que usou uma Paixão com sucesso, você recebe uma penalidade permanente e cumulativa de –1 nos testes de atributo para ativá-la.",
];
const SIGNIFICANT_INTRO = "Sempre que o cavaleiro evoca uma Paixão, está colocando à prova um sentimento que faz parte das fundações de sua alma. Nenhum cavaleiro que tenha uma Paixão ousa tratá-la como uma mera ferramenta, nem espera que o objeto de sua Paixão o defenda. Pelo contrário: ele está disposto a entregar a vida pelo objeto da Paixão.";
const WIN = ["Assim, uma ", "“vitória significativa”", " ao usar uma Paixão nunca se refere ao próprio cavaleiro. Para que uma vitória seja significativa, deve beneficiar diretamente o alvo da Paixão e não pode servir a interesses pessoais ou egoístas do cavaleiro. Por exemplo, uma cavaleira que tenha Paixão: Amor (sua esposa) pode obter uma vitória significativa ao salvá-la de um vilão, mas não ao derrotar esse mesmo vilão se ela não estiver sendo ameaçada por ele. Se a mesma cavaleira tiver Paixão: Lealdade (a Ordem da Luz), pode obter uma vitória significativa ao defender o Castelo da Luz contra uma invasão, mas não ao vencer os mesmos inimigos em uma circunstância na qual a Ordem não esteja ameaçada."] as const;
const FAIL = ["Da mesma forma, uma ", "“falha significativa”", " é uma circunstância em que o cavaleiro não consegue proteger o alvo de sua Paixão e, por omissão ou incompetência, permite que ele seja prejudicado. A mesma cavaleira teria uma falha significativa se sua esposa fosse aprisionada e levada embora pelo vilão, ou se o Castelo da Luz fosse invadido."] as const;
const MASTER_NOTE = "O mestre tem a palavra final sobre o que é uma vitória ou uma falha significativas no uso de uma Paixão. Como regra geral, o jogador deve se esforçar ao máximo para proteger e beneficiar o alvo da Paixão. Se negligenciá-la ou colocá-la em segundo plano, atrás de coisas como sua própria segurança, uma recompensa ou o grupo de aventureiros, pode sofrer uma penalidade, como se tivesse rolado 1 natural em um teste de Paixão.";

const PASSION_ICON: Record<string, LucideIcon> = {
  Amor: Heart,
  Honra: Crown,
  Hospitalidade: House,
  Lealdade: Handshake,
};

const PASSIONS = powersCavaleiro
  .filter((p) => isPassion(p.name))
  .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"))
  .map((p) => {
    const short = p.name.replace(/^paix[ãa]o:\s*/i, "").trim();
    return { ...p, short, Icon: PASSION_ICON[short] ?? Heart };
  });

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-3 flex items-center gap-3 font-display text-2xl sm:text-3xl font-bold text-heading tracking-wide">
      {children}
      <span className="h-px flex-1 bg-gradient-to-r from-[rgba(var(--cls-rgb),0.5)] to-transparent" aria-hidden="true" />
    </h2>
  );
}

function Highlighted({ parts }: { parts: readonly [string, string, string] | readonly string[] }) {
  return (
    <>
      {parts[0]}
      <span className="font-display font-bold uppercase tracking-wider text-sm text-[rgb(var(--cls-rgb))]">{parts[1]}</span>
      {parts[2]}
    </>
  );
}

function Paixoes({ term }: { term: string }) {
  const has = (...t: string[]) => !term || t.some((x) => norm(x).includes(term));
  const rulesVisible = has(PASSION_INTRO, ...PASSION_RULES);
  const passions = PASSIONS.filter((p) => has(p.name, p.description, p.prerequisite ?? ""));
  const sigVisible = has(SIGNIFICANT_INTRO, WIN.join(""), FAIL.join(""), MASTER_NOTE);
  const [free, test, lasting, up, down] = PASSION_RULES;

  if (!rulesVisible && passions.length === 0 && !sigVisible) {
    return <p className="py-16 text-center italic text-amber-950/60">Nada encontrado.</p>;
  }

  return (
    <div className="mb-16 space-y-12">
      {rulesVisible && (
        <section>
          <SectionTitle>Poderes de Paixão</SectionTitle>
          <p className="max-w-[90ch] text-amber-950/85 text-[1.0625rem] leading-[1.7]">{PASSION_INTRO}</p>
          <ul className="mt-4 space-y-2 text-amber-950/90 text-[1.0625rem] leading-[1.6]">
            {[free, test, lasting].map((rule) => (
              <li key={rule} className="flex gap-2.5">
                <span className="text-[rgb(var(--cls-rgb))] text-[10px] mt-[0.7em]" aria-hidden="true">◆</span>
                <span>{rule}</span>
              </li>
            ))}
          </ul>
          {/* a balança das Paixões: glória e vergonha */}
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {[
              { rule: up, Icon: TrendingUp, tag: "+1", tone: "emerald" },
              { rule: down, Icon: TrendingDown, tag: "–1", tone: "red" },
            ].map(({ rule, Icon, tag, tone }) => (
              <div
                key={tag}
                className={`card-grain flex items-start gap-3 rounded-sm border bg-[rgb(var(--bg-card-rgb))] p-4 ${
                  tone === "emerald"
                    ? "border-emerald-600/35 shadow-[inset_4px_0_0_rgba(16,150,100,0.7)]"
                    : "border-red-700/35 shadow-[inset_4px_0_0_rgba(185,28,28,0.7)]"
                }`}
              >
                <span
                  className={`grid place-items-center shrink-0 w-11 h-11 rounded-full border font-display font-bold ${
                    tone === "emerald" ? "border-emerald-600/50 text-emerald-600" : "border-red-700/50 text-red-700"
                  }`}
                >
                  <Icon size={20} strokeWidth={1.7} aria-label={tag} />
                </span>
                <p className="text-amber-950/90 text-[1.0625rem] leading-[1.6]">{rule}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {passions.length > 0 && (
        <section>
          <SectionTitle>Paixões</SectionTitle>
          <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {passions.map(({ id, short, Icon, description }) => (
              <li key={id}>
                <a
                  href={hrefOf(id)}
                  className={`group relative flex h-full flex-col items-center rounded-sm text-center ${FOCUS}`}
                >
                  {/* estandarte */}
                  <span
                    className="relative flex flex-1 w-full flex-col items-center bg-[rgb(var(--cls-rgb))]/12 border-x border-t border-[rgb(var(--cls-rgb))]/45 px-4 pt-5 pb-10 transition-colors group-hover:bg-[rgb(var(--cls-rgb))]/20"
                    style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% calc(100% - 22px), 0 100%)" }}
                  >
                    <span className="grid place-items-center w-14 h-14 rounded-full border border-[rgb(var(--cls-rgb))]/60 bg-[rgb(var(--bg-inset-rgb))] text-[rgb(var(--cls-rgb))] shadow-[0_0_18px_rgba(var(--cls-rgb),0.25)]">
                      <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span className="mt-2 font-display text-[11px] font-bold uppercase tracking-[0.3em] text-amber-950/55">Paixão</span>
                    <span className="font-display text-xl font-bold text-heading tracking-wide">{short}</span>
                    <span className="mt-2 text-amber-950/85 text-[1rem] leading-[1.55]">{description}</span>
                  </span>
                  <span className="mt-2 font-display text-xs font-bold text-[rgb(var(--cls-rgb))] opacity-80 group-hover:opacity-100">
                    Ver poder ›
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {sigVisible && (
        <section>
          <SectionTitle>Paixões e Resultados Significativos</SectionTitle>
          <p className="max-w-[90ch] text-amber-950/85 text-[1.0625rem] leading-[1.7]">{SIGNIFICANT_INTRO}</p>
          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            {[
              { parts: WIN, Icon: Trophy, tone: "emerald" },
              { parts: FAIL, Icon: ShieldX, tone: "red" },
            ].map(({ parts, Icon, tone }) => (
              <div
                key={parts[1]}
                className={`card-grain relative rounded-sm border bg-[rgb(var(--bg-card-rgb))] p-5 pt-6 ${
                  tone === "emerald" ? "border-emerald-600/35" : "border-red-700/35"
                }`}
              >
                <Icon
                  size={22}
                  strokeWidth={1.6}
                  className={`absolute -top-3 left-4 rounded-full bg-[rgb(var(--bg-rgb))] p-0.5 ${
                    tone === "emerald" ? "text-emerald-600" : "text-red-700"
                  }`}
                  aria-hidden="true"
                />
                <p className="text-amber-950/90 text-[1.0625rem] leading-[1.7]">
                  <Highlighted parts={parts} />
                </p>
              </div>
            ))}
          </div>
          {/* a palavra do mestre, como um selo */}
          <div className="mt-5 flex items-start gap-4 rounded-sm border border-[rgb(var(--gilt-rgb))]/35 bg-[rgb(var(--bg-inset-rgb))] p-4 sm:p-5 shadow-[inset_4px_0_0_rgb(var(--cls-rgb))]">
            <span className="grid place-items-center shrink-0 w-11 h-11 rounded-full border border-[rgb(var(--cls-rgb))]/60 text-[rgb(var(--cls-rgb))]">
              <Scale size={20} strokeWidth={1.6} aria-hidden="true" />
            </span>
            <p className="italic text-amber-950/85 text-[1.0625rem] leading-[1.7]">{MASTER_NOTE}</p>
          </div>
        </section>
      )}
    </div>
  );
}

export default function CavaleiroPoderesPage() {
  return (
    <ClassPowersPage
      theme={THEME}
      powers={powersCavaleiro}
      notice={<PostureNotice />}
      extraTab={{
        id: "paixoes",
        label: "Paixões",
        count: PASSIONS.length,
        render: (term) => <Paixoes term={term} />,
      }}
    />
  );
}