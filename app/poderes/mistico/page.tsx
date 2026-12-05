"use client";

import { Droplet, Flame, Moon, Mountain, Orbit, ScrollText, Sun, Wind, type LucideIcon } from "lucide-react";
import { powersMistico } from "@/data/powers-mistico";
import ClassPowersPage, { type ClassTheme } from "@/components/ClassPowers";
import { FOCUS } from "@/components/Grimorio";

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const hrefOf = (id: string) => `#${encodeURIComponent(id)}`;
const isDictum = (name: string) => /^ditame /i.test(name.trim());
const isPact = (name: string) => /^pacto /i.test(name.trim());

/* Identidade do Místico: ciano de aurora, órbitas e a roda dos seis elementos */
const THEME: ClassTheme = {
  slug: "mistico",
  name: "Místico",
  title: "Poderes do Místico",
  icon: Orbit,
  accent: { dark: "110,212,236", light: "8,110,140" },
  motif: (
    <g strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round">
      {/* órbitas */}
      <ellipse cx="100" cy="100" rx="92" ry="34" />
      <ellipse cx="100" cy="100" rx="92" ry="34" transform="rotate(60 100 100)" />
      <ellipse cx="100" cy="100" rx="92" ry="34" transform="rotate(120 100 100)" />
      {/* hexagrama dos elementos */}
      <path d="M100 46l47 81H53zM100 154 53 73h94z" />
      <circle cx="100" cy="100" r="16" />
      <circle cx="100" cy="100" r="4" />
      {/* seis nós */}
      {Array.from({ length: 6 }).map((_, i) => (
        <circle key={i} cx="100" cy="22" r="6" transform={`rotate(${i * 60} 100 100)`} />
      ))}
    </g>
  ),
  facts: [
    { label: "PV", value: "16 + Constituição" },
    { label: "PM", value: "4 PM por nível" },
  ],
  classLink: "/classes?classe=mistico",
  badges: [
    { label: "Ditame", test: (p) => isDictum(p.name) },
    { label: "Pacto", test: (p) => isPact(p.name) },
  ],
};

/* ------------------------------------------------------------------ */
/* Ditames (texto preservado)                                          */
/* ------------------------------------------------------------------ */

const DICTUM_TEXT = [
  "O místico expande suas magias conhecidas através de ditames, conjuntos temáticos fechados. Ele não tem acesso a habilidades como Conhecimento Mágico, do arcanista, precisando seguir padrões e tradições estabelecidos há muito tempo e passados de geração a geração.",
  "Quando adquire um poder de ditame, se o místico já conhecer uma das magias indicadas, pode trocá-la por outra magia arcana de mesmo círculo, desde que essa magia seja de uma de suas escolas permitidas.",
];
const DICTUMS = powersMistico.filter((p) => isDictum(p.name)).sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));

function DictumNotice() {
  return (
    <aside className="relative overflow-hidden rounded-sm border border-[rgb(var(--cls-rgb))]/40 bg-[rgb(var(--bg-card-rgb))]/70 px-4 sm:px-6 py-5">
      <div className="flex items-start gap-4">
        <span className="hidden sm:grid place-items-center shrink-0 w-12 h-12 rounded-full border border-[rgb(var(--cls-rgb))]/60 bg-[rgb(var(--bg-inset-rgb))] text-[rgb(var(--cls-rgb))] shadow-[0_0_18px_rgba(var(--cls-rgb),0.3)]">
          <ScrollText size={22} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1 text-amber-950/90 text-[1.0625rem] leading-[1.6]">
          <h2 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide">Ditames</h2>
          {DICTUM_TEXT.map((t) => (
            <p key={t} className="mt-1 text-amber-950/80">
              {t}
            </p>
          ))}
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[rgb(var(--gilt-rgb))]/20 pt-3">
            <span className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/55 mr-1">Ditames</span>
            {DICTUMS.map((p) => (
              <a
                key={p.id}
                href={hrefOf(String(p.id))}
                className={`rounded-sm border border-[rgb(var(--cls-rgb))]/45 bg-[rgb(var(--cls-rgb))]/10 px-2 py-0.5 font-display text-sm font-bold text-amber-950/90 hover:bg-[rgb(var(--cls-rgb))]/20 transition-colors ${FOCUS}`}
              >
                {p.name.replace(/^ditame\s*/i, "").trim()}
              </a>
            ))}
          </div>
          <a href="#guias-elementais" className={`mt-3 inline-block font-display text-sm font-bold text-[rgb(var(--cls-rgb))] hover:underline ${FOCUS}`}>
            Ver os Guias Elementais ›
          </a>
        </div>
      </div>
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/* Guias Elementais e Expressão Natural (texto preservado)             */
/* ------------------------------------------------------------------ */

const GUIDE_INTRO = "Guias elementais são um tipo especial de parceiro. Além de atuarem como parceiros iniciantes normais (veja o tipo na tabela “Os Seis Elementos”), eles usam as seguintes regras adicionais:";
const GUIDE_RULES = [
  "Um guia elemental deve ser invocado através de uma expressão natural do seu elemento de qualquer tamanho. Isso requer uma ação de movimento e 2 PM. O guia desaparece no final da cena. No 7º nível você pode gastar +1 PM para invocar seu guia como um parceiro veterano e no 15º nível você pode gastar +2 PM para invocar seu guia como um parceiro mestre.",
  "Em seu turno, você pode dar uma ordem para o guia usando uma ação de movimento. As opções de ordem de cada guia são apresentadas em sua descrição. Algumas destas ordens custam PM. Quaisquer bônus das ordens acumulam com os bônus de parceiro do guia, mas não com os bônus de outros parceiros. Todas essas ações são habilidades mágicas.",
  "Para alguns usos do guia, um teste será necessário. O bônus para testes do guia é igual à sua Sabedoria mais seu círculo máximo de magias. Para situações condizentes com a natureza do guia (como as ordens listadas para cada tipo), esse bônus aumenta em +2 por patamar do guia. Ordens além das listadas (como pedir a um elemental da água que apague um incêndio) também podem receber esse bônus, a critério do mestre. Para situações completamente avessas à natureza do guia (como pedir a um elemental da terra para se mover silenciosamente), aplique um redutor de mesmo valor.",
  "Se você tem um alikunhá, não precisa de uma expressão natural do seu elemento para invocar o guia. Em vez disso, você transforma o alikunhá no guia ao realizar o ritual.",
];
const EXPRESSION_TEXT = [
  "Alguns poderes fazem referência a expressões naturais de um elemento. Isso quer dizer uma manifestação do elemento que ocorra sem que seja alimentada de magia. Uma fogueira pode servir como uma expressão natural de fogo mesmo que tenha sido acesa com uma Bola de Fogo, mas um ber’baram ou outro elemental não poderia, bem como chamas da magia Muralha Elemental.",
  "Para luz, expressões naturais são ambientes iluminados e para trevas são ambientes desprovidos de iluminação. Para água, corpos de água como poças, lagos e rios são expressões naturais, desde que estejam limpos. Para terra, montanhas e extensões de terra fértil são expressões naturais. Para ar, ambientes com ar puro servem como expressões naturais; normalmente, em grandes cidades, elas são encontrados apenas em altitudes elevadas.",
];

type Element = { name: string; icon: LucideIcon; rgb: { dark: string; light: string }; orders: { head: string; text: string }[] };
const ELEMENTS: Element[] = [
  {
    name: "Água",
    icon: Droplet,
    rgb: { dark: "70,150,240", light: "30,90,190" },
    orders: [
      { head: "Bolha.", text: "O guia cria uma bolha esférica contendo ar, até o final da cena. A bolha tem um raio em metros igual à sua Sabedoria x3. Todas as criaturas no interior da bolha podem respirar normalmente, mesmo embaixo d’água. Você pode direcionar o elemental como uma ação de movimento, com deslocamento de natação 9m; além disso, pode gastar PM para aumentar esse deslocamento em +3m por PM (limitado pelo seu círculo máximo de magias) até o final da cena. A bolha estoura caso sofra qualquer dano." },
      { head: "Escudo Hídrico.", text: "O guia se transforma em um disco de água rodopiante e o protege de ataques. Você recebe +2 na Defesa até o começo do seu próximo turno. Se uma criatura o atingir com um ataque corpo a corpo enquanto este efeito estiver ativo, você pode gastar 1 PM para fazer uma manobra de empurrar como reação." },
      { head: "Jato Hidráulico (1 PM).", text: "O guia dispara um jato de água pressurizado em um alvo em alcance curto. O alvo sofre 3d6 pontos de dano de impacto (+1d6 por patamar acima de iniciante) e fica caído (Fortitude CD Sab reduz o dano à metade e evita a condição). Alternativamente, o jato pode empurrar uma criatura voluntária até 6m em uma direção à sua escolha." },
    ],
  },
  {
    name: "Ar",
    icon: Wind,
    rgb: { dark: "170,200,220", light: "80,110,140" },
    orders: [
      { head: "Barreira Eólica.", text: "Você recebe camuflagem contra ataques à distância e +2 em Reflexos por uma rodada." },
      { head: "Bons Ventos.", text: "Ao contrário de outras ações do elemental, esta é uma reação; você pode lançar Queda Suave, mas apenas em você mesmo." },
      { head: "Planar (2 PM).", text: "Uma criatura em alcance curto recebe deslocamento de voo 12m por uma rodada." },
    ],
  },
  {
    name: "Fogo",
    icon: Flame,
    rgb: { dark: "240,100,60", light: "180,50,20" },
    orders: [
      { head: "Aura de Calor.", text: "Até sua próxima rodada, inimigos que terminarem seus turnos adjacentes a você sofrem 2d6+2 pontos de dano de fogo." },
      { head: "Chicote de Chamas (2 PM).", text: "O elemental acerta uma criatura em alcance curto com um jato de chamas que causa 4d6 pontos de dano de fogo (Reflexos CD Sab reduz à metade)." },
      { head: "Labareda Propulsora.", text: "Uma criatura em alcance curto recebe +10 em Atletismo para correr e saltar por uma rodada." },
    ],
  },
  {
    name: "Luz",
    icon: Sun,
    rgb: { dark: "240,206,90", light: "150,110,0" },
    orders: [
      { head: "Brilhar.", text: "Emite luz como uma tocha. Uma criatura dentro do alcance curto fica ofuscada por 1 rodada (Vontade CD Sab evita)." },
      { head: "Curar (2 PM).", text: "Uma criatura dentro do alcance curto cura 4d8 pontos de vida." },
      { head: "Cegar.", text: "Uma criatura dentro do alcance curto fica cega por 1 rodada (apenas uma vez por cena; Vontade CD Sab evita)." },
    ],
  },
  {
    name: "Terra",
    icon: Mountain,
    rgb: { dark: "186,140,90", light: "110,72,30" },
    orders: [
      { head: "Arremesso de Rocha (2 PM).", text: "O elemental arremessa um pedregulho contra um alvo em alcance médio, causando 5d6 pontos de dano de impacto (Reflexos CD Sab evita)." },
      { head: "Muralha.", text: "Você recebe resistência a corte, impacto e perfuração 10 por uma rodada." },
      { head: "Tunelar.", text: "Uma criatura dentro do alcance curto recebe deslocamento de escalada 12m ou escavar 9m por uma rodada." },
    ],
  },
  {
    name: "Trevas",
    icon: Moon,
    rgb: { dark: "170,120,230", light: "90,50,150" },
    orders: [
      { head: "Manto Sombrio.", text: "Uma criatura dentro do alcance curto recebe +10 em Furtividade para se esconder por 1 rodada." },
      { head: "Tentáculo Obscuro (2 PM).", text: "O elemental agarra uma criatura dentro do alcance médio com seu tentáculo." },
      { head: "Apavorar.", text: "Uma criatura dentro do alcance curto fica abalada (Vontade CD Sab evita)." },
    ],
  },
];

/* "Jato Hidráulico (1 PM)." → nome e custo separados para exibir */
const splitHead = (h: string) => {
  const m = h.replace(/\.\s*$/, "").match(/^(.*?)(?:\s*\((.+)\))?$/);
  return { name: m?.[1] ?? h, cost: m?.[2] };
};

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-3 flex items-center gap-3 font-display text-2xl sm:text-3xl font-bold text-heading tracking-wide">
      {children}
      <span className="h-px flex-1 bg-gradient-to-r from-[rgba(var(--cls-rgb),0.5)] to-transparent" aria-hidden="true" />
    </h2>
  );
}

function Guias({ term }: { term: string }) {
  const has = (t: string) => !term || norm(t).includes(term);
  const rulesVisible = has(GUIDE_INTRO + GUIDE_RULES.join(" "));
  const elements = ELEMENTS.filter((e) => has(`${e.name} ${e.orders.map((o) => o.head + o.text).join(" ")}`));
  const exprVisible = has(EXPRESSION_TEXT.join(" "));

  if (!rulesVisible && !elements.length && !exprVisible) {
    return <p className="py-16 text-center italic text-amber-950/60">Nada encontrado.</p>;
  }

  return (
    <div className="mb-16 space-y-12">
      {/* cores de cada elemento, nos dois temas */}
      <style>{`
        :root { ${ELEMENTS.map((e, i) => `--el-${i}: ${e.rgb.dark};`).join(" ")} }
        [data-theme="light"] { ${ELEMENTS.map((e, i) => `--el-${i}: ${e.rgb.light};`).join(" ")} }
      `}</style>

      {rulesVisible && (
        <section>
          <SectionTitle>Guias Elementais</SectionTitle>
          <p className="max-w-[90ch] text-amber-950/85 text-[1.0625rem] leading-[1.7]">{GUIDE_INTRO}</p>
          <ol className="mt-4 grid gap-3 lg:grid-cols-2">
            {GUIDE_RULES.map((r, i) => (
              <li key={r} className="card-grain flex gap-3 rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-card-rgb))] p-4">
                <span className="grid place-items-center shrink-0 w-8 h-8 rounded-full border border-[rgb(var(--cls-rgb))]/55 font-display text-sm font-bold text-[rgb(var(--cls-rgb))]">
                  {i + 1}
                </span>
                <p className="text-amber-950/85 text-[1rem] leading-[1.6]">{r}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {elements.length > 0 && (
        <section>
          <SectionTitle>Os seis guias</SectionTitle>
          <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {elements.map((e) => {
              const i = ELEMENTS.indexOf(e);
              const c = `var(--el-${i})`;
              const Icon = e.icon;
              return (
                <li
                  key={e.name}
                  className="card-grain relative flex flex-col overflow-hidden rounded-sm border bg-[rgb(var(--bg-card-rgb))]"
                  style={{ borderColor: `rgba(${c},0.45)` }}
                >
                  <header
                    className="flex items-center gap-3 px-4 py-3 border-b"
                    style={{ borderColor: `rgba(${c},0.35)`, background: `radial-gradient(circle at 12% 50%, rgba(${c},0.28), transparent 65%)` }}
                  >
                    <span
                      className="grid place-items-center shrink-0 w-12 h-12 rounded-full border bg-[rgb(var(--bg-inset-rgb))]"
                      style={{ borderColor: `rgba(${c},0.7)`, color: `rgb(${c})`, boxShadow: `0 0 18px rgba(${c},0.35)` }}
                    >
                      <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block font-display text-[10px] font-bold uppercase tracking-[0.3em] text-amber-950/55">Guia de</span>
                      <h3 className="font-display text-xl font-bold text-heading tracking-wide">{e.name}</h3>
                    </div>
                  </header>
                  <ul className="flex-1 divide-y divide-[rgb(var(--gilt-rgb))]/15 px-4">
                    {e.orders.map((o) => {
                      const { name, cost } = splitHead(o.head);
                      return (
                        <li key={o.head} className="py-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-display text-sm font-bold uppercase tracking-wide" style={{ color: `rgb(${c})` }}>
                              {name}
                            </span>
                            <span
                              className="shrink-0 rounded-sm border px-1.5 py-px font-display text-[11px] font-bold text-amber-950/80"
                              style={{ borderColor: `rgba(${c},0.45)`, background: cost ? `rgba(${c},0.14)` : "transparent" }}
                            >
                              {cost ?? "sem custo"}
                            </span>
                          </div>
                          <p className="mt-1 text-amber-950/85 text-[0.98rem] leading-[1.55]">{o.text}</p>
                        </li>
                      );
                    })}
                  </ul>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {exprVisible && (
        <section>
          <SectionTitle>Expressão Natural dos Elementos</SectionTitle>
          <div className="relative rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-inset-rgb))] p-4 sm:p-6">
            {/* faixa com os seis elementos */}
            <div className="mb-4 flex flex-wrap gap-2" aria-hidden="true">
              {ELEMENTS.map((e, i) => {
                const Icon = e.icon;
                return (
                  <span
                    key={e.name}
                    className="grid place-items-center w-8 h-8 rounded-full border"
                    style={{ borderColor: `rgba(var(--el-${i}),0.6)`, color: `rgb(var(--el-${i}))` }}
                  >
                    <Icon size={15} />
                  </span>
                );
              })}
            </div>
            {EXPRESSION_TEXT.map((t) => (
              <p key={t} className="mb-3 last:mb-0 max-w-[95ch] text-amber-950/85 text-[1.0625rem] leading-[1.7]">
                {t}
              </p>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default function MisticoPoderesPage() {
  return (
    <ClassPowersPage
      theme={THEME}
      powers={powersMistico}
      notice={<DictumNotice />}
      extraTab={{ id: "guias-elementais", label: "Guias Elementais", count: ELEMENTS.length, render: (term) => <Guias term={term} /> }}
    />
  );
}