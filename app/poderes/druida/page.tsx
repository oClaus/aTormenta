"use client";

import { Bird, Cat, Dog, Leaf, PawPrint, Rabbit, Rat, Squirrel, Turtle, type LucideIcon } from "lucide-react";
import { powersDruida } from "@/data/powers-druida";
import ClassPowersPage, { type ClassTheme } from "@/components/ClassPowers";
import { FOCUS } from "@/components/Grimorio";

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const hrefOf = (id: string) => `#${encodeURIComponent(id)}`;
const findPower = (name: string) => powersDruida.find((p) => p.name.trim() === name);

/* Identidade do Druida: verde-floresta, roda das estações e folhas em espiral */
const THEME: ClassTheme = {
  slug: "druida",
  name: "Druida",
  title: "Poderes do Druida",
  icon: Leaf,
  accent: { dark: "104,192,112", light: "24,104,44" },
  motif: (
    <g strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round">
      {/* roda das estações */}
      <circle cx="100" cy="100" r="94" />
      <circle cx="100" cy="100" r="80" strokeDasharray="2 4" />
      <path d="M100 6v20M100 174v20M6 100h20M174 100h20" />
      {/* tríscele de folhas */}
      {[0, 120, 240].map((r) => (
        <g key={r} transform={`rotate(${r} 100 100)`}>
          <path d="M100 100c-6-18-2-36 14-50 8 18 4 36-14 50z" />
          <path d="M100 100c4-14 8-26 14-50" />
          <path d="M100 100c20 4 34 16 40 36-20 2-34-10-40-36z" strokeDasharray="3 3" />
        </g>
      ))}
      <circle cx="100" cy="100" r="7" />
      {/* luas nas quatro direções */}
      <circle cx="100" cy="16" r="5" />
      <path d="M184 95a5 5 0 1 0 0 10 4 4 0 1 1 0-10z" />
      <circle cx="16" cy="100" r="5" strokeDasharray="1.5 1.5" />
      <path d="M100 179a5 5 0 1 1 0 10 4 4 0 1 0 0-10z" />
    </g>
  ),
  facts: [
    { label: "PV", value: "16 + Constituição" },
    { label: "PM", value: "4 PM por nível" },
  ],
  classLink: "/classes?classe=druida",
  badges: [
    { label: "Forma", test: (p) => /^forma /i.test(p.name.trim()) },
    { label: "Companheiro", test: (p) => /^companheiro /i.test(p.name.trim()) },
    { label: "Auspício", test: (p) => /^auspício /i.test(p.name.trim()) },
  ],
};

function PowerButton({ name, children }: { name: string; children?: React.ReactNode }) {
  const p = findPower(name);
  if (!p) return null;
  return (
    <a
      href={hrefOf(String(p.id))}
      className={`rounded-sm border border-[rgb(var(--cls-rgb))]/45 bg-[rgb(var(--cls-rgb))]/10 px-3 py-1.5 font-display text-sm font-bold text-amber-950/90 hover:bg-[rgb(var(--cls-rgb))]/20 transition-colors ${FOCUS}`}
    >
      {children ?? `Ler o poder ${name} ›`}
    </a>
  );
}

function SectionTitle({ children, action }: { children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <h2 className="font-display text-2xl sm:text-3xl font-bold text-heading tracking-wide">{children}</h2>
      {action}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Companheiro Animal (texto preservado)                               */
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

const STAGES = [
  { level: "1º", label: "Iniciante" },
  { level: "7º", label: "Veterano" },
  { level: "15º", label: "Mestre" },
];

function CompanheiroAnimal({ term }: { term: string }) {
  const list = COMPANIONS.filter((c) => !term || norm(`${c.role} ${c.text}`).includes(term));
  const showIntro = !term || norm(`${COMPANION_TEXT} ${EXAMPLES_INTRO}`).includes(term) || list.length > 0;
  if (!showIntro) return <p className="py-16 text-center italic text-amber-950/60">Nada encontrado.</p>;
  return (
    <div className="mb-16">
      <SectionTitle action={<PowerButton name="Companheiro Animal" />}>Companheiro Animal</SectionTitle>
      <p className="max-w-[90ch] text-amber-950/85 text-[1.0625rem] leading-[1.7]">{COMPANION_TEXT}</p>
      {/* progressão do parceiro (resumo do texto acima) */}
      <ol className="mt-4 mb-8 flex flex-wrap items-stretch gap-2 max-w-xl" aria-label="Progressão do companheiro">
        {STAGES.map((s, i) => (
          <li key={s.label} className="flex-1 min-w-[9rem] flex items-center gap-2.5 rounded-sm border border-[rgb(var(--cls-rgb))]/35 bg-[rgb(var(--bg-card-rgb))] px-2.5 py-2">
            <span className="flex gap-0.5 text-[rgb(var(--cls-rgb))]" aria-hidden="true">
              {Array.from({ length: i + 1 }).map((_, k) => (
                <Leaf key={k} size={12} strokeWidth={2} />
              ))}
            </span>
            <span className="leading-tight">
              <span className="block font-display text-sm font-bold text-heading">{s.label}</span>
              <span className="block text-xs text-amber-950/60">{s.level} nível</span>
            </span>
          </li>
        ))}
      </ol>

      <p className="mb-5 font-display text-base italic text-amber-950/75">{EXAMPLES_INTRO}</p>
      <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {list.map(({ role, text, icon: Icon }) => (
          <li key={role} className="card-grain relative flex items-start gap-4 rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-card-rgb))] p-4 shadow-[inset_0_3px_0_rgb(var(--cls-rgb))]">
            <span className="relative grid place-items-center shrink-0 w-14 h-14 rounded-full border border-[rgb(var(--cls-rgb))]/60 bg-[rgb(var(--bg-inset-rgb))] text-[rgb(var(--cls-rgb))] shadow-[0_0_16px_rgba(var(--cls-rgb),0.22)]">
              <span className="absolute inset-1 rounded-full border border-dashed border-[rgb(var(--cls-rgb))]/35" aria-hidden="true" />
              <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h3 className="font-display text-lg font-bold text-heading tracking-wide">{role}</h3>
              <p className="mt-0.5 text-amber-950/85 text-[1rem] leading-[1.55]">{text}</p>
            </div>
            <Leaf size={14} className="absolute right-3 bottom-3 text-[rgb(var(--cls-rgb))]/30" aria-hidden="true" />
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Forma Selvagem: cada forma cresce do básico ao superior             */
/* ------------------------------------------------------------------ */

const FORM_TEXT = "Você pode gastar uma ação completa e 3 PM para adquirir a forma de uma criatura selvagem. Em termos de jogo, quando usa esta habilidade você adquire os modificadores de uma das formas abaixo. Características não mencionadas não mudam. Na forma selvagem você não pode falar, empunhar itens ou lançar magias. Seu equipamento desaparece (mas você mantém os benefícios de quaisquer itens vestidos), ressurgindo quando você volta ao normal. Outras criaturas podem fazer um teste de Percepção oposto pelo seu teste de Enganação para perceber que você não é um animal comum (você recebe +10 neste teste). Cada transformação dura pelo tempo que você quiser, mas você reverte à forma normal se ficar inconsciente ou morrer.";

const FORMS: { name: string; icon: LucideIcon; base: string; tiers: { label: string; text: string }[] }[] = [
  {
    name: "Forma Ágil",
    icon: Cat,
    base: "Você recebe Destreza +2 e duas armas naturais que causam 1d6 pontos de dano e possuem margem de ameaça 19. Se atacar com ambas, sofre –2 em todos os testes de ataque até o seu próximo turno.",
    tiers: [
      { label: "Aprimorada:", text: "Você recebe Destreza +4, deslocamento +3m e duas armas naturais (como acima, mas com dano de 1d8). Seu tamanho muda para Grande (–2 em Furtividade, +2 em testes de manobra)." },
      { label: "Superior:", text: "Você recebe Destreza +6, deslocamento +6m e duas armas naturais (como acima, mas com dano de 1d10). Seu tamanho muda para Grande (–2 em Furtividade, +2 em testes de manobra)." },
    ],
  },
  {
    name: "Forma Feroz",
    icon: PawPrint,
    base: "Você recebe Força +3, +2 na Defesa e uma arma natural que causa 1d8 pontos de dano.",
    tiers: [
      { label: "Aprimorada:", text: "Você recebe Força +5, +4 na Defesa e uma arma natural que causa 2d6 pontos de dano. Seu tamanho muda para Grande (–2 em Furtividade, +2 em testes de manobra)." },
      { label: "Superior:", text: "Você recebe Força +10, +6 na Defesa e uma arma natural que causa 4d6 pontos de dano. Seu tamanho muda para Enorme (–5 em Furtividade, +5 em testes de manobra)." },
    ],
  },
  {
    name: "Forma Resistente",
    icon: Turtle,
    base: "Você recebe +5 na Defesa, redução de dano 5 e uma arma natural que causa 1d6 pontos de dano.",
    tiers: [
      { label: "Aprimorada:", text: "Você recebe Força +3, +8 na Defesa, redução de dano 8 e uma arma natural que causa 1d8 pontos de dano. Seu tamanho muda para Grande (–2 em Furtividade, +2 em testes de manobra)." },
      { label: "Superior:", text: "Você recebe Força +5, +10 na Defesa, redução de dano 10 e uma arma natural que causa 2d6 pontos de dano. Seu tamanho muda para Enorme (–5 em Furtividade, +5 em testes de manobra)." },
    ],
  },
  {
    name: "Forma Sorrateira",
    icon: Rat,
    base: "Você recebe Destreza +2 e uma arma natural que causa 1d4 pontos de dano. Seu tamanho muda para Pequeno (+2 em Furtividade, –2 em testes de manobra).",
    tiers: [
      { label: "Aprimorada:", text: "Você recebe Destreza +4. Seu tamanho muda para Minúsculo (+5 em Furtividade, –5 em testes de manobra)." },
      { label: "Superior:", text: "Você recebe Destreza +6 e deslocamento de voo 18m. Seu tamanho muda para Minúsculo (+5 em Furtividade, –5 em testes de manobra)." },
    ],
  },
  {
    name: "Forma Veloz",
    icon: Rabbit,
    base: "Você recebe Destreza +2, uma arma natural que causa 1d6 pontos de dano e um dos benefícios a seguir: deslocamento 15m, deslocamento de escalada 9m ou deslocamento de natação 9m.",
    tiers: [
      { label: "Aprimorada:", text: "Você recebe Destreza +4, uma arma natural que causa 1d6 pontos de dano e um dos benefícios a seguir: deslocamento 18m, deslocamento de escalada 12m ou deslocamento de natação 12m." },
      { label: "Superior:", text: "Você recebe Destreza +6, uma arma natural que causa 1d6 pontos de dano e um dos benefícios a seguir: deslocamento de natação 18m ou deslocamento de voo 24m." },
    ],
  },
];

/* passos de evolução e o poder que libera cada um */
const TIERS = [
  { label: "Básica", power: "Forma Selvagem" },
  { label: "Aprimorada", power: "Forma Selvagem Aprimorada" },
  { label: "Superior", power: "Forma Selvagem Superior" },
];

function TierPips({ n }: { n: number }) {
  return (
    <span className="flex gap-0.5 text-[rgb(var(--cls-rgb))]" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <Leaf key={i} size={11} strokeWidth={2} className={i <= n ? "" : "opacity-25"} fill={i <= n ? "currentColor" : "none"} fillOpacity={0.25} />
      ))}
    </span>
  );
}

function FormaSelvagem({ term }: { term: string }) {
  const forms = FORMS.filter((f) => !term || norm(`${f.name} ${f.base} ${f.tiers.map((t) => t.text).join(" ")}`).includes(term));
  const showIntro = !term || norm(FORM_TEXT).includes(term) || forms.length > 0;
  if (!showIntro) return <p className="py-16 text-center italic text-amber-950/60">Nada encontrado.</p>;
  return (
    <div className="mb-16">
      <SectionTitle>Forma Selvagem</SectionTitle>
      <p className="max-w-[90ch] text-amber-950/85 text-[1.0625rem] leading-[1.7]">{FORM_TEXT}</p>

      {/* os três poderes que fazem a forma evoluir */}
      <div className="mt-4 mb-8 flex flex-wrap items-center gap-2">
        {TIERS.map((t, i) => (
          <span key={t.label} className="flex items-center gap-2">
            <PowerButton name={t.power}>
              <span className="inline-flex items-center gap-2">
                <TierPips n={i} />
                {t.power} ›
              </span>
            </PowerButton>
            {i < TIERS.length - 1 && <span className="text-[rgb(var(--cls-rgb))]/60" aria-hidden="true">→</span>}
          </span>
        ))}
      </div>

      <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {forms.map(({ name, icon: Icon, base, tiers }) => (
          <li key={name} className="card-grain flex flex-col rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-card-rgb))] overflow-hidden">
            <header className="flex items-center gap-3 border-b border-[rgb(var(--cls-rgb))]/30 bg-[radial-gradient(circle_at_15%_50%,rgba(var(--cls-rgb),0.22),transparent_60%)] px-4 py-3">
              <span className="grid place-items-center shrink-0 w-12 h-12 rounded-full border border-[rgb(var(--cls-rgb))]/60 bg-[rgb(var(--bg-inset-rgb))] text-[rgb(var(--cls-rgb))] shadow-[0_0_16px_rgba(var(--cls-rgb),0.3)]">
                <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h3 className="font-display text-xl font-bold text-heading tracking-wide">{name}</h3>
            </header>
            {/* linha de evolução: básica → aprimorada → superior */}
            <ol className="relative flex-1 px-4 py-3">
              <span className="absolute left-[1.55rem] top-5 bottom-5 w-px bg-gradient-to-b from-[rgba(var(--cls-rgb),0.6)] to-[rgba(var(--cls-rgb),0.15)]" aria-hidden="true" />
              {[{ label: "Básica", text: base }, ...tiers].map((t, i) => (
                <li key={t.label} className="relative flex gap-3 py-2">
                  <span
                    className="relative z-10 mt-1 grid place-items-center shrink-0 rounded-full border border-[rgb(var(--cls-rgb))]/70 bg-[rgb(var(--bg-card-rgb))]"
                    style={{ width: 14 + i * 3, height: 14 + i * 3, marginLeft: -i * 1.5, background: `rgba(var(--cls-rgb),${0.15 + i * 0.25})` }}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <span className="font-display text-[11px] font-bold uppercase tracking-widest text-[rgb(var(--cls-rgb))]">
                      {i === 0 ? t.label : t.label.replace(/:$/, "")}
                    </span>
                    <p className="text-amber-950/85 text-[1rem] leading-[1.55]">{t.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function DruidaPoderesPage() {
  return (
    <ClassPowersPage
      theme={THEME}
      powers={powersDruida}
      extraTabs={[
        { id: "companheiro-animal", label: "Companheiro Animal", count: COMPANIONS.length, render: (term) => <CompanheiroAnimal term={term} /> },
        { id: "forma-selvagem", label: "Forma Selvagem", count: FORMS.length, render: (term) => <FormaSelvagem term={term} /> },
      ]}
    />
  );
}