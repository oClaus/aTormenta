"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import { spells } from "@/data/spells";
import { Spell, SpellType, SpellSchool } from "@/types/speel";
import { formatOrigin, getOriginGroup } from "@/types/power";
import ThemeToggle from "@/components/ThemeToggle";
import {
  FOCUS,
  READING_TEXT,
  Corners,
  RichText,
  EndFlourish,
  PageTitle,
  CatalogToolbar,
  EmptyResults,
  ModalShell,
  ModalTitle,
  RulesModal,
  useRulesModal,
  SiteHeader,
  SiteFooter,
  type RuleChapter,
} from "@/components/Grimorio";

/* ------------------------------------------------------------------ */
/* Constantes                                                          */
/* ------------------------------------------------------------------ */

const ALL_SPELL_TYPES: SpellType[] = ["Arcana", "Divina", "Universal"];
const ALL_SPELL_SCHOOLS: SpellSchool[] = [
  "Abjuração",
  "Adivinhação",
  "Convocação",
  "Encantamento",
  "Evocação",
  "Ilusão",
  "Necromancia",
  "Transmutação",
];
const ALL_CIRCLES = [1, 2, 3, 4, 5];

/* Custo em PM por círculo (tabela das regras) */
const PM_COST: Record<number, string> = { 1: "1 PM", 2: "3 PM", 3: "6 PM", 4: "10 PM", 5: "15 PM" };

/* Abreviações das escolas, como no livro */
const SCHOOL_ABBR: Record<string, string> = {
  Abjuração: "Abjur",
  Adivinhação: "Adiv",
  Convocação: "Conv",
  Encantamento: "Encan",
  Evocação: "Evoc",
  Ilusão: "Ilusão",
  Necromancia: "Necro",
  Transmutação: "Trans",
};

/* Cada tipo tem um tom próprio, legível nos dois temas
   (--uni-rgb é definido no <style> da página) */
const TYPE_TONE: Record<string, string> = {
  Arcana: "--accent-rgb",
  Divina: "--gilt-rgb",
  Universal: "--uni-rgb",
};
const toneOf = (type: string) => TYPE_TONE[type] ?? "--gilt-rgb";

/* Link direto: /magias#bola-de-fogo (mesmo formato de sempre) */
const createUrlSafeId = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/\s+/g, "-");


/* ------------------------------------------------------------------ */
/* Glifos                                                              */
/* ------------------------------------------------------------------ */

function TypeSigil({ type, size = 12 }: { type: string; size?: number }) {
  const tone = toneOf(type);
  const fill = `rgba(var(${tone}),0.85)`;
  const stroke = `rgb(var(${tone}))`;
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} aria-hidden="true" className="shrink-0">
      {type === "Arcana" && <path d="M8 1 9.6 6.4 15 8 9.6 9.6 8 15 6.4 9.6 1 8 6.4 6.4z" fill={fill} stroke={stroke} strokeWidth="0.6" />}
      {type === "Divina" && (
        <>
          <circle cx="8" cy="8" r="3.4" fill={fill} stroke={stroke} strokeWidth="0.6" />
          <path d="M8 1v2.4M8 12.6V15M1 8h2.4M12.6 8H15M3 3l1.7 1.7M11.3 11.3 13 13M13 3l-1.7 1.7M4.7 11.3 3 13" stroke={stroke} strokeWidth="1.1" strokeLinecap="round" />
        </>
      )}
      {type !== "Arcana" && type !== "Divina" && (
        <>
          <circle cx="8" cy="8" r="6" fill="none" stroke={stroke} strokeWidth="1.1" />
          <path d="M8 3.5 12 8 8 12.5 4 8z" fill={fill} />
        </>
      )}
    </svg>
  );
}

function FilterGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M4 5h16l-6 7.5V19l-4 1.5v-8z" />
    </svg>
  );
}

/* Selo do círculo: anel com runas e o número no centro */
function CircleSeal({ circle, type, big = false }: { circle: number; type: string; big?: boolean }) {
  const tone = toneOf(type);
  const s = big ? 64 : 46;
  return (
    <span className="relative inline-grid place-items-center shrink-0" style={{ width: s, height: s }} aria-label={`${circle}º círculo`}>
      <svg viewBox="0 0 48 48" width={s} height={s} aria-hidden="true" className="absolute inset-0">
        <circle cx="24" cy="24" r="22" fill="rgb(var(--bg-inset-rgb))" stroke={`rgba(var(${tone}),0.65)`} strokeWidth="1.2" />
        <circle cx="24" cy="24" r="18" fill="none" stroke={`rgba(var(${tone}),0.35)`} strokeWidth="0.8" strokeDasharray="1.5 3" />
        {Array.from({ length: circle }, (_, i) => {
          const a = (-90 + (360 / circle) * i) * (Math.PI / 180);
          return <circle key={i} cx={24 + 22 * Math.cos(a)} cy={24 + 22 * Math.sin(a)} r="2" fill={`rgb(var(${tone}))`} />;
        })}
      </svg>
      <span className={`relative font-display font-bold leading-none ${big ? "text-2xl" : "text-base"}`} style={{ color: `rgb(var(${tone}))` }}>
        {circle}º
      </span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Tabela de custo (usada dentro das regras)                           */
/* ------------------------------------------------------------------ */

function CircleCostTable() {
  return (
    <table className="w-full max-w-xs overflow-hidden rounded-sm border border-[rgb(var(--gilt-rgb))]/30 text-[1rem] not-italic">
      <thead className="bg-[rgb(var(--bg-card-rgb))]">
        <tr className="font-display text-xs uppercase tracking-[0.14em] text-[rgb(var(--gilt-rgb))]">
          <th scope="col" className="px-4 py-2.5 text-center border-r border-[rgb(var(--gilt-rgb))]/20">Círculo</th>
          <th scope="col" className="px-4 py-2.5 text-center">Custo</th>
        </tr>
      </thead>
      <tbody>
        {[{ c: "1°", cost: "1 PM" }, { c: "2°", cost: "3 PM" }, { c: "3°", cost: "6 PM" }, { c: "4°", cost: "10 PM" }, { c: "5°", cost: "15 PM" }].map((row, i) => (
          <tr key={i} className={i % 2 ? "bg-[rgb(var(--bg-card-rgb))]/40" : ""}>
            <td className="px-4 py-2 text-center font-display font-bold text-heading border-r border-[rgb(var(--gilt-rgb))]/15">{row.c}</td>
            <td className="px-4 py-2 text-center font-semibold text-amber-950">{row.cost}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ------------------------------------------------------------------ */
/* Regras das Magias (texto preservado)                                */
/* ------------------------------------------------------------------ */

const RULES_INTRO = "Dádiva da deusa Wynna, a magia é a força mais poderosa de Arton, capaz de produzir efeitos diversos. Uma magia pode criar uma bola de fogo ou curar ferimentos; fazer alguém adormecer ou distorcer o próprio tempo e espaço. Esta página traz as regras para lançar magias, além da lista e descrição de todas elas.";

const CHAPTERS: RuleChapter[] = [
  {
    id: "regras-classificacao",
    chip: "Classificação",
    title: "Classificação",
    content: () => (
      <>
        <p>Todas as magias são classificadas em tipos (arcana ou divina) e círculos (do 1º ao 5º).</p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-2.5"><span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span><span><strong className="text-heading font-semibold">Magia Arcana: </strong>Manipula diretamente as energias do mundo, permitindo ao conjurador violar as leis naturais e alterar a realidade. Este tipo de mágica pode ser dominado por estudo ou aptidão natural. Seus efeitos costumam ser impressionantes, destruidores e fantásticos — como produzir relâmpagos, metamorfosear criaturas, transportar por longas distâncias e criar imagens ilusórias.</span>
                  </li>
                  <li className="flex items-start gap-2.5"><span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span><span><strong className="text-heading font-semibold">Magia Divina: </strong>Provém de uma causa ou entidade poderosa — normalmente um deus maior. Através da devoção a essa causa ou entidade, o conjurador recebe poder mágico. A magia divina geralmente envolve proteção, fortalecimento e cura.</span>
                  </li>
                  <li className="flex items-start gap-2.5"><span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span><span><strong className="text-heading font-semibold">Círculos: </strong>Magias são divididas em círculos, do 1º ao 5º. Quanto mais alto o círculo da magia, mais poderosa ela é. Magias de 1º círculo são pouco mais que truques, mal excedendo capacidades mundanas. Já magias de 5º círculo podem invocar chuvas de meteoros, parar o tempo e até mesmo realizar desejos!</span>
                  </li>
                </ul>
      </>
    ),
  },
  {
    id: "regras-atributo-chave",
    chip: "Atributo-chave",
    title: "Atributo-chave",
    content: () => (
      <>
        <p>A magia é intensa em Arton e pode ser dominada de várias formas.</p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-2.5"><span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span><span><strong className="text-heading font-semibold">Inteligência: </strong>Atributo-chave dos bruxos e magos. Eles seguem métodos e fórmulas antigas, herméticas, registradas em livros e pergaminhos. Para eles, magia é ciência.</span>
                  </li>
                  <li className="flex items-start gap-2.5"><span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span><span><strong className="text-heading font-semibold">Sabedoria: </strong>Atributo-chave dos clérigos e druidas. É a magia espiritual, baseada no contato com os deuses e a percepção da natureza. Para eles, magia é fé.</span>
                  </li>
                  <li className="flex items-start gap-2.5"><span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span><span><strong className="text-heading font-semibold">Carisma: </strong>Atributo-chave dos bardos e feiticeiros. Eles invocam seu próprio poder interior, alimentando magias com autoconfiança e força de personalidade. Para eles, magia é arte.</span>
                  </li>
                </ul>
                <p>O atributo-chave afeta seus pontos de mana e a CD dos testes de resistência para resistir a suas magias.</p>
      </>
    ),
  },
  {
    id: "regras-aprendendo-magias",
    chip: "Aprendendo Magias",
    title: "Aprendendo Magias",
    content: () => (
      <>
        <p>Sua classe diz que tipo de magia você pode lançar: arcanistas e bardos lançam magias arcanas; clérigos e druidas lançam magias divinas. Sua classe também diz com quantas magias você começa e quantas ganha por nível. Algumas habilidades permitem que você aprenda magias novas. Caso a habilidade não diga qual magia você aprende, você pode escolher qualquer magia de um tipo e círculo que possa lançar.</p>
      </>
    ),
  },
  {
    id: "regras-lancando-magias",
    chip: "Lançando Magias",
    title: "Lançando Magias",
    content: () => (
      <>
        <p>Magias são habilidades mágicas e seguem todas as regras impostas no jogo.</p>
                <p><strong className="text-heading font-semibold">Custo em PM: </strong>Lançar uma magia exige gastar uma ação (varia de magia para magia) e pontos de mana (de acordo com o círculo da magia).</p>

                <CircleCostTable />

                <p><strong className="text-heading font-semibold">Gestos e Palavras: </strong>Lançar uma magia envolve pronunciar palavras mágicas e gesticular com pelo menos uma mão livre. É um ato chamativo, perceptível por aqueles ao redor. Um conjurador amordaçado ou incapaz de usar as mãos não pode lançar magias.</p>
                <p><strong className="text-heading font-semibold">Concentração: </strong>Lançar uma magia também exige calma e concentração. Por isso, um conjurador em situação difícil deve passar em um teste de Vontade. Se falhar no teste a magia é perdida, mas os PM são gastos mesmo assim.</p>

                <ul className="space-y-4">
                  <li className="flex items-start gap-2.5"><span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span><span><strong className="text-heading font-semibold">Ser ferido durante a execução da magia: </strong>CD igual ao dano. Para magias que exigem uma ação padrão ou menos, o conjurador só pode ser ferido durante a execução se for atacado como uma reação ou se estiver sofrendo dano contínuo (por chamas ou veneno, por exemplo).</span>
                  </li>
                  <li className="flex items-start gap-2.5"><span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span><span><strong className="text-heading font-semibold">Condição ruim: </strong>CD 15 + custo em PM da magia. Exemplos incluem movimento vigoroso, como montado a galope, caído ou em uma tempestade.</span>
                  </li>
                  <li className="flex items-start gap-2.5"><span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span><span><strong className="text-heading font-semibold">Condição terrível: </strong>CD 20 + custo em PM da magia. Exemplos incluem movimento violento, como uma carroça desgovernada, agarrado ou em um terremoto.</span>
                  </li>
                </ul>
                <p><strong className="text-heading font-semibold">Armaduras e Magia Arcana: </strong>O uso de armaduras atrapalha os gestos necessários para lançar magias arcanas. Lançar uma magia arcana usando armadura exige um teste de Misticismo (CD 20 + o custo em PM da magia). O teste sofre penalidade de armadura. Se falhar, a magia não funciona, mas gasta PM. Magias lançadas por habilidades de raça, poderes ou itens mágicos não sofrem esta limitação.</p>
      </>
    ),
  },
  {
    id: "regras-aprimoramentos",
    chip: "Aprimoramentos",
    title: "Aprimoramentos",
    content: () => (
      <>
        <p>Algumas magias permitem gastar mais pontos de mana ao serem lançadas para aumentar seu efeito. Estas opções são chamadas de aprimoramentos.</p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-2.5"><span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span><span><strong className="text-heading font-semibold">Limite de PM: </strong>Como qualquer habilidade com custo variável, o máximo de PM que você pode gastar ao lançar uma magia obedece às regras para gasto de PM.</span>
                  </li>
                  <li className="flex items-start gap-2.5"><span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span><span><strong className="text-heading font-semibold">Aprimoramentos Cumulativos: </strong>Para aprimoramentos que aumentam um valor (o texto começa com a palavra “aumenta”), você pode gastar aquela quantidade de PM várias vezes para acumular o aumento. A magia Bola de Fogo causa 6d6 pontos de dano e tem um aprimoramento que aumenta esse dano em +2d6 por +2 PM. Um arcanista de 11º nível pode gastar até 11 PM ao lançar essa magia, causando 14d6 pontos de dano.</span>
                  </li>
                  <li className="flex items-start gap-2.5"><span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span><span><strong className="text-heading font-semibold">Aprimoramentos que Mudam Magias: </strong>Alguns aprimoramentos alteram a descrição da magia (o texto começa com a palavra “muda”). Nesse caso, a magia continua igual em tudo, exceto a parte mudada pelo aprimoramento. Mudanças na mesma característica da magia nunca se acumulam.</span>
                  </li>
                  <li className="flex items-start gap-2.5"><span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span><span><strong className="text-heading font-semibold">Truque: </strong>Este aprimoramento transforma a magia em uma versão mais simples e reduz seu custo em PM para zero. Truques não podem ser usados em conjunto com outros aprimoramentos.</span>
                  </li>
                  <li className="flex items-start gap-2.5"><span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span><span><strong className="text-heading font-semibold">Pré-requisitos: </strong>Alguns aprimoramentos exigem que você seja capaz de lançar magias de determinado círculo. Para magias de classe, você deve cumprir o requisito com a classe com a qual aprendeu a magia. Para magias aprendidas de outra forma, você não tem como cumprir esses pré-requisitos.</span>
                  </li>
                </ul>
      </>
    ),
  },
  {
    id: "regras-escolas",
    chip: "Escolas",
    title: "Escolas",
    content: () => (
      <>
        <p>Todas as magias, sejam arcanas ou divinas, pertencem a uma escola. A escolha de uma magia indica como ela utiliza e manipula energia.</p>
                <p>Escolas de magia contam como tipos de efeitos, o que indica sua relação com outros efeitos. Por exemplo, um bônus em testes de resistência contra ilusões se aplica contra quaisquer magias de ilusão.</p>

                <ul className="space-y-4">
                  <li className="flex items-start gap-2.5"><span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span><span><strong className="text-heading font-semibold">Abjuração (Abjur): </strong>Magias de proteção, que anulam outras magias ou expulsam criaturas invocadas de volta a seus planos de existência nativos.</span>
                  </li>
                  <li className="flex items-start gap-2.5"><span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span><span><strong className="text-heading font-semibold">Adivinhação (Adiv): </strong>Magias de detecção ou que vasculham passado e futuro.</span>
                  </li>
                  <li className="flex items-start gap-2.5"><span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span><span><strong className="text-heading font-semibold">Convocação (Conv): </strong>Magias que transportam matéria. Esse transporte é realizado através do Éter Entre Mundos; por isso, qualquer efeito que bloqueia viagens etéreas também impede convocações. Criaturas convocadas surgem em uma superfície desocupada e, quando destruídas, desaparecem e são devolvidas a seus mundos nativos.</span>
                  </li>
                  <li className="flex items-start gap-2.5"><span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span><span><strong className="text-heading font-semibold">Encantamento (Encan): </strong>Magias que afetam a mente. Todas as magias de encantamento são efeitos mentais.</span>
                  </li>
                  <li className="flex items-start gap-2.5"><span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span><span><strong className="text-heading font-semibold">Evocação (Evoc): </strong>Magias que manipulam ou geram energia pura. Ácido, eletricidade, fogo e frio são as energias geradas pelos quatro elementos, respectivamente terra, ar, fogo e água. Magias de fogo funcionam sob a água, mas criam vapor quente em vez de chamas abertas. Luz é energia positiva, cuja manifestação é capaz de iluminar, curar e causar dano de luz. Por fim, essência é energia mágica pura.</span>
                  </li>
                  <li className="flex items-start gap-2.5"><span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span><span><strong className="text-heading font-semibold">Ilusão: </strong>Essas magias fazem outros perceberem algo que não existe ou ignorarem algo real. Todas as magias de ilusão são efeitos mentais.</span>
                  </li>
                  <li className="flex items-start gap-2.5"><span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span><span><strong className="text-heading font-semibold">Necromancia (Necro): </strong>Magias que canalizam energia negativa, criando escuridão, drenando a força vital de criaturas vivas e criando mortos-vivos. Magias de necromancia são efeitos de trevas.</span>
                  </li>
                  <li className="flex items-start gap-2.5"><span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span><span><strong className="text-heading font-semibold">Transmutação (Trans): </strong>Magias que alteram as propriedades físicas de uma criatura ou objeto.</span>
                  </li>
                </ul>
      </>
    ),
  },
  {
    id: "regras-execucao",
    chip: "Execução",
    title: "Execução",
    content: () => (
      <>
        <p>A ação necessária para lançar a magia.</p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-2.5"><span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span><span><strong className="text-heading font-semibold">Ação Livre: </strong>Você só pode lançar uma magia com execução de ação livre por rodada. Isso inclui magias afetadas por habilidades como Magia Acelerada.</span>
                  </li>
                  <li className="flex items-start gap-2.5"><span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span><span><strong className="text-heading font-semibold">Reação: </strong>Magias com execução de reação só podem ser lançadas em reação àquilo contra o qual se aplicam (por exemplo, uma magia que fornece bônus na Defesa pode ser lançada em reação a um ataque).</span>
                  </li>
                  <li className="flex items-start gap-2.5"><span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span><span><strong className="text-heading font-semibold">Ação Completa: </strong>No caso de magias com execução maior do que uma ação completa, você fica desprevenido enquanto estiver lançando a magia.</span>
                  </li>
                </ul>
      </>
    ),
  },
  {
    id: "regras-alcance",
    chip: "Alcance",
    title: "Alcance",
    content: () => (
      <>
        <p>Indica a distância máxima a partir do conjurador que a magia alcança.</p>
      </>
    ),
  },
  {
    id: "regras-efeito",
    chip: "Efeito",
    title: "Efeito",
    content: () => (
      <>
        <p>Determina se a magia afeta um alvo, uma área ou cria algo.</p>
      </>
    ),
  },
  {
    id: "regras-duracao",
    chip: "Duração",
    title: "Duração",
    content: () => (
      <>
        <p>A duração indica por quanto tempo a magia mantém seu efeito. Quando ela termina, a energia mágica se dissipa e a magia acaba. Uma magia permanente ainda pode ser dissipada para encerrar sua duração.</p>
      </>
    ),
  },
  {
    id: "regras-resistencia",
    chip: "Resistência",
    title: "Resistência",
    content: () => (
      <>
        <p>Magias prejudiciais normalmente permitem que seus alvos façam um teste de resistência para evitar ou reduzir seus efeitos.</p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-2.5"><span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span><span><strong className="text-heading font-semibold">Dificuldade: </strong>A CD do teste de resistência contra uma magia é 10 + metade do nível do personagem + atributo-chave da magia. (Samira é uma qareen feiticeira de 8º nível com Carisma 5. A CD para resistir a suas magias é 19 (10 +4 +5 = 19).)</span>
                  </li>
                  <li className="flex items-start gap-2.5"><span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span><span><strong className="text-heading font-semibold">Sucesso em Testes de Resistência: </strong>Uma criatura que passe em seu teste contra uma magia sem efeitos óbvios sente um tipo de formigamento ou força hostil, mas não pode deduzir a natureza exata do ataque. O conjurador também sente que a magia falhou — não é possível fingir ter sido enfeitiçado por Enfeitiçar, pois o conjurador saberá. No entanto, você não sabe se um alvo passou em um teste de resistência contra magias de área ou efeito.</span>
                  </li>
                </ul>
      </>
    ),
  },
  {
    id: "regras-custos-especiais",
    chip: "Custos Especiais",
    title: "Custos Especiais",
    content: () => (
      <>
        <p>Algumas magias poderosas exigem outros custos além de pontos de mana. Se uma magia possuir custo especial, isso estará indicado no fim do texto descritivo dela.</p>
      </>
    ),
  },
  {
    id: "regras-anulando-magias",
    chip: "Anulando Magias",
    title: "Anulando Magias",
    content: () => (
      <>
        <p>Você pode anular uma magia conjurada por outra pessoa, fazendo uma contramágica. Para isso, use a ação preparar para agir quando uma criatura lançar uma magia. Nesse instante, você deve lançar uma magia que possa anular a magia original.</p>
                <p>Normalmente, uma magia só pode ser anulada por outra igual — se um inimigo lança Bola de Fogo, você deve lançar outra Bola de Fogo para anulá-la. Mas algumas magias podem anular outras: por exemplo, Luz anula Escuridão (e vice-versa). Em caso de dúvida, cabe ao mestre julgar se uma magia anula outra. Como regra geral, uma magia nunca pode anular outra de círculo maior.</p>
                <p>Dissipar Magia é uma exceção — pode ser usada para anular qualquer magia (mesmo de círculos maiores), mas você deve fazer um teste de Misticismo oposto por Misticismo ou Vontade de quem está lançando a magia (o que for maior). Se você vencer, seu Dissipar Magia funciona como contramágica.</p>
                <p>Tanto a magia anulada quanto a usada como contramágica desfazem-se instantaneamente.</p>
      </>
    ),
  },
  {
    id: "regras-mas-e-outro-deus",
    chip: "Outro deus",
    title: "“Mas é outro deus!”",
    content: () => (
      <>
        <p>Algumas magias trazem o nome de um deus no título. Isso significa que a magia é tipicamente ofertada (ou foi criada) por aquela divindade. Mas então, sendo devoto de outra fé, ainda posso aprendê-la e lançá-la?</p>
                <p>A resposta é sim. Embora existam rivalidades e inimizades, deuses maiores ainda formam um Panteão, são irmãos unidos sob uma mesma liderança. Poderes divinos são exclusivos, mas magias não (exceto quando sua descrição diz o contrário). Além disso, apesar de suas naturezas díspares, deuses são orgulhosos e vaidosos. Ficam satisfeitos quando devotos de outros entoam seu nome, recorrem a seus milagres. A divindade padroeira, contudo, talvez se aborreça um pouquinho...</p>
                <p>Como regra opcional, quando você lança uma magia com o nome de um deus inimigo ou rival, o mestre pode estabelecer que essa transgressão cobra um pequeno preço. Se falhar em um teste de Religião (CD 20) para conseguir perdão adequado, você sofre –2 em seu próximo teste de perícia e recebe uma breve visão de sua divindade, levemente desapontada...</p>
      </>
    ),
  },
];
const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

/* ------------------------------------------------------------------ */
/* Filtros                                                             */
/* ------------------------------------------------------------------ */

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`flex items-center gap-1.5 rounded-sm border px-2.5 py-1 text-[0.95rem] transition-colors ${FOCUS} ${
        active
          ? "border-[rgb(var(--gilt-rgb))] bg-[rgb(var(--gilt-rgb))]/20 text-amber-950 font-semibold"
          : "border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-inset-rgb))]/60 text-amber-950/80 hover:border-[rgb(var(--gilt-rgb))]/60 hover:text-amber-950"
      }`}
    >
      {children}
    </button>
  );
}

function FilterRow({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div role="group" aria-label={title} className="md:grid md:grid-cols-[6.5rem_1fr] md:items-baseline gap-3">
      <p className="font-display text-sm font-bold text-[rgb(var(--gilt-rgb))] tracking-wide mb-2 md:mb-0" aria-hidden="true">
        {title}
      </p>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Carta da magia                                                      */
/* ------------------------------------------------------------------ */

function ExpandGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />
    </svg>
  );
}

/* Verbete completo: o texto inteiro fica na página (dá para ler sem abrir e o Ctrl+F encontra).
   Clicar em qualquer parte abre a magia expandida, com link e navegação. */
function SpellCard({ spell, onOpen }: { spell: Spell; onOpen: () => void }) {
  const tone = toneOf(spell.type);
  return (
    <article
      id={createUrlSafeId(spell.id)}
      role="button"
      tabIndex={0}
      aria-label={`Abrir ${spell.name}`}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      className={`group rpg-frame card-grain relative flex flex-col rounded-sm bg-[rgb(var(--bg-card-rgb))] px-4 sm:px-5 pt-4 pb-3 scroll-mt-6 cursor-pointer transition-all duration-300 sm:hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(var(--accent-rgb),0.22)] ${FOCUS}`}
      style={{ backgroundImage: `radial-gradient(ellipse at 12% 0%, rgba(var(${tone}),0.10), transparent 55%)` }}
    >
      <Corners className="opacity-50 group-hover:opacity-100 transition-opacity" />

      <header className="relative z-[2] flex items-start gap-3">
        <CircleSeal circle={spell.circle} type={spell.type} />
        <div className="min-w-0 flex-1 pt-0.5">
          <h3 className="font-display text-lg sm:text-xl font-bold tracking-wide leading-snug">
            <span className="text-heading">{spell.name}</span>
          </h3>
          <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[0.95rem]">
            <span className="flex items-center gap-1.5 font-semibold" style={{ color: `rgb(var(${tone}))` }}>
              <TypeSigil type={spell.type} />
              {spell.type}
            </span>
            <span className="text-[rgb(var(--gilt-rgb))]/50" aria-hidden="true">·</span>
            <span className="italic text-amber-950/75">{spell.school}</span>
          </p>
        </div>
        <span
          aria-hidden="true"
          className="shrink-0 grid place-items-center w-8 h-8 rounded-full border border-[rgb(var(--gilt-rgb))]/35 text-amber-950/60 group-hover:text-amber-950 group-hover:border-[rgb(var(--gilt-rgb))] transition-colors"
        >
          <ExpandGlyph />
        </span>
      </header>

      {/* Faixa de características */}
      <dl className="relative z-[2] mt-3 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-[rgb(var(--gilt-rgb))]/20 bg-[rgb(var(--gilt-rgb))]/15 text-[0.95rem]">
        {[
          ["Execução", spell.execution],
          ["Alcance", spell.range],
          ["Duração", spell.duration],
          ["Resistência", spell.resistance],
          ["Alvo/Área", spell.target],
        ].map(([label, value]) => (
          <div key={label} className={`bg-[rgb(var(--bg-inset-rgb))]/85 px-2.5 py-1.5 min-w-0 ${label === "Alvo/Área" ? "col-span-2" : ""}`}>
            <dt className="font-display text-[10px] font-bold uppercase tracking-widest text-amber-950/55">{label}</dt>
            <dd className="text-amber-950/90 leading-snug">{value || "—"}</dd>
          </div>
        ))}
      </dl>

      <div className="relative z-[2] mt-3">
        <RichText text={spell.description} className="text-amber-950/85 text-[1.0625rem] leading-[1.65]" />
      </div>

      {spell.enhancements && spell.enhancements.length > 0 && (
        <div className="relative z-[2] mt-4 rounded-sm border border-[rgb(var(--gilt-rgb))]/20 bg-[rgb(var(--bg-inset-rgb))]/50 px-3 py-2.5">
          <p className="font-display text-[11px] font-bold uppercase tracking-widest text-[rgb(var(--gilt-rgb))] mb-2">◆ Aprimoramentos</p>
          <ul className="space-y-2">
            {spell.enhancements.map((enh, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="shrink-0 mt-0.5 rounded-sm border border-[rgb(var(--uni-rgb))]/45 bg-[rgb(var(--uni-rgb))]/10 px-1.5 py-px font-display text-xs font-bold text-[rgb(var(--uni-rgb))] whitespace-nowrap">
                  {enh.cost}
                </span>
                <div className="min-w-0 flex-1">
                  <RichText text={enh.effect} className="text-amber-950/85 text-[1rem] leading-[1.6]" />
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      <footer className="relative z-[2] mt-3 pt-2 border-t border-[rgb(var(--gilt-rgb))]/15">
        <span className="font-display text-[10px] font-bold uppercase tracking-widest text-amber-950/50">{formatOrigin(spell.origin)}</span>
      </footer>
    </article>
  );
}

/* Quantas colunas cabem: 1 no celular, 2 no tablet/desktop, 3 em telas largas */
function useColumnCount() {
  const [count, setCount] = useState(1);
  useEffect(() => {
    const md = window.matchMedia("(min-width: 768px)");
    const xl = window.matchMedia("(min-width: 1280px)");
    const update = () => setCount(xl.matches ? 3 : md.matches ? 2 : 1);
    update();
    md.addEventListener("change", update);
    xl.addEventListener("change", update);
    return () => {
      md.removeEventListener("change", update);
      xl.removeEventListener("change", update);
    };
  }, []);
  return count;
}

/* Mosaico que mantém a ordem alfabética da esquerda para a direita
   (cartas de alturas diferentes sem buracos entre elas) */
function Masonry<T>({ items, render }: { items: T[]; render: (item: T) => React.ReactNode }) {
  const count = useColumnCount();
  const columns: T[][] = Array.from({ length: count }, () => []);
  items.forEach((item, i) => columns[i % count].push(item));
  return (
    <div className="flex items-start gap-5">
      {columns.map((col, c) => (
        <div key={c} className="flex-1 min-w-0 space-y-5">
          {col.map(render)}
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export default function MagiasPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [originFilter, setOriginFilter] = useState("todos");
  const [selectedType, setSelectedType] = useState<SpellType | "Todos">("Todos");
  const [selectedSchools, setSelectedSchools] = useState<SpellSchool[]>([]);
  const [selectedCircle, setSelectedCircle] = useState<number | "Todos">("Todos");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [activeSpell, setActiveSpell] = useState<Spell | null>(null);
  const rules = useRulesModal(CHAPTER_IDS);
  const bodyRef = useRef<HTMLDivElement>(null);

  /* Link direto pelo # (o mesmo formato que a ficha e a busca usam) */
  useEffect(() => {
    const fromHash = () => {
      const hash = decodeURIComponent(window.location.hash.replace("#", ""));
      if (!hash || CHAPTER_IDS.includes(hash)) {
        setActiveSpell(null);
        return;
      }
      setActiveSpell(spells.find((s) => createUrlSafeId(s.id) === hash || s.id === hash || createUrlSafeId(s.name) === hash) ?? null);
    };
    fromHash();
    window.addEventListener("popstate", fromHash);
    return () => window.removeEventListener("popstate", fromHash);
  }, []);

  const openSpell = (spell: Spell, replace = false) => {
    setActiveSpell(spell);
    bodyRef.current?.scrollTo({ top: 0 });
    const url = `${window.location.pathname}${window.location.search}#${createUrlSafeId(spell.id)}`;
    if (replace) window.history.replaceState(null, "", url);
    else window.history.pushState(null, "", url);
  };

  const closeSpell = () => {
    setActiveSpell(null);
    window.history.pushState(null, "", window.location.pathname + window.location.search);
  };

  const toggleSchool = (school: SpellSchool) =>
    setSelectedSchools((prev) => (prev.includes(school) ? prev.filter((s) => s !== school) : [...prev, school]));

  const origins = useMemo(
    () => Array.from(new Set(spells.map((s) => getOriginGroup(s.origin)))).sort((a, b) => a.localeCompare(b, "pt-BR")),
    []
  );

  /* Tudo menos o círculo: serve para contar quantas magias há em cada aba */
  const baseFiltered = useMemo(() => {
    const q = searchTerm.toLowerCase();
    return spells.filter(
      (spell) =>
        (selectedType === "Todos" || spell.type === selectedType) &&
        (selectedSchools.length === 0 || selectedSchools.includes(spell.school)) &&
        (originFilter === "todos" || getOriginGroup(spell.origin) === originFilter) &&
        (!q ||
          spell.name.toLowerCase().includes(q) ||
          spell.description.toLowerCase().includes(q) ||
          spell.origin.toLowerCase().includes(q) ||
          spell.school.toLowerCase().includes(q) ||
          spell.type.toLowerCase().includes(q) ||
          spell.execution.toLowerCase().includes(q) ||
          spell.range.toLowerCase().includes(q) ||
          spell.target.toLowerCase().includes(q) ||
          spell.duration.toLowerCase().includes(q) ||
          spell.resistance.toLowerCase().includes(q) ||
          (spell.enhancements && spell.enhancements.some((enh) => enh.effect.toLowerCase().includes(q))))
    );
  }, [searchTerm, selectedType, selectedSchools, originFilter]);

  const circleCounts = useMemo(() => {
    const counts: Record<string, number> = { Todos: baseFiltered.length };
    ALL_CIRCLES.forEach((c) => (counts[c] = baseFiltered.filter((s) => s.circle === c).length));
    return counts;
  }, [baseFiltered]);

  const filteredSpells = useMemo(
    () =>
      baseFiltered
        .filter((s) => selectedCircle === "Todos" || s.circle === selectedCircle)
        .sort((a, b) => (a.circle !== b.circle ? a.circle - b.circle : a.name.localeCompare(b.name, "pt-BR"))),
    [baseFiltered, selectedCircle]
  );

  /* Agrupado por círculo, na ordem do grimório */
  const groups = useMemo(
    () => ALL_CIRCLES.map((c) => ({ circle: c, items: filteredSpells.filter((s) => s.circle === c) })).filter((g) => g.items.length > 0),
    [filteredSpells]
  );

  const activeFilterCount = (selectedType !== "Todos" ? 1 : 0) + selectedSchools.length;

  // Navegação no modal = ordem da tela
  const idx = activeSpell ? filteredSpells.findIndex((s) => s.id === activeSpell.id) : -1;
  const prevSpell = idx > 0 ? filteredSpells[idx - 1] : null;
  const nextSpell = idx >= 0 && idx < filteredSpells.length - 1 ? filteredSpells[idx + 1] : null;

  useEffect(() => {
    if (!activeSpell) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" && prevSpell) openSpell(prevSpell, true);
      if (e.key === "ArrowRight" && nextSpell) openSpell(nextSpell, true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const tabs: { id: number | "Todos"; label: string; sub?: string }[] = [
    { id: "Todos", label: "Todos" },
    ...ALL_CIRCLES.map((c) => ({ id: c, label: `${c}º círculo`, sub: PM_COST[c] })),
  ];

  return (
    <div className="magias-page min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">
      <style>{`:root{--uni-rgb:110,176,242}[data-theme="light"]{--uni-rgb:30,96,170}`}</style>

      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      <SiteHeader current="Magias" themeToggle={<ThemeToggle />} />

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Magias</PageTitle>

        {/* Círculos: marcadores de livro com o custo em PM */}
        <nav aria-label="Círculos de magia" className="mb-6 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex gap-1 border-b border-[rgb(var(--gilt-rgb))]/30 min-w-max">
            {tabs.map((tab) => {
              const active = tab.id === selectedCircle;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-current={active ? "page" : undefined}
                  onClick={() => setSelectedCircle(tab.id)}
                  className={`relative -mb-px flex flex-col items-start rounded-t-sm border px-4 py-2 font-display tracking-wide transition-colors ${FOCUS} ${
                    active
                      ? "border-[rgb(var(--gilt-rgb))]/50 border-b-[rgb(var(--bg-rgb))] bg-[rgb(var(--bg-card-rgb))] text-amber-950"
                      : "border-transparent text-amber-950/60 hover:text-amber-950"
                  }`}
                >
                  {active && <span className="absolute inset-x-3 top-0 h-0.5 bg-[rgb(var(--gilt-rgb))]" aria-hidden="true" />}
                  <span className="flex items-center gap-2 text-sm sm:text-base font-bold">
                    {tab.label}
                    <span className={`text-xs font-semibold ${active ? "text-[rgb(var(--gilt-rgb))]" : "text-amber-950/45"}`}>{circleCounts[tab.id]}</span>
                  </span>
                  <span className={`text-[11px] font-semibold ${tab.sub ? "" : "invisible"} ${active ? "text-[rgb(var(--gilt-rgb))]" : "text-amber-950/45"}`}>
                    {tab.sub ?? "—"}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>

        <CatalogToolbar
          searchId="busca-magias"
          searchLabel="Buscar magia"
          placeholder="Buscar por nome, descrição, escola ou efeito..."
          searchTerm={searchTerm}
          onSearch={setSearchTerm}
          origins={origins}
          originFilter={originFilter}
          onOrigin={setOriginFilter}
          onOpenRules={rules.openRules}
        />

        {/* Tipo e escola: abertos no computador, recolhidos no celular */}
        <div className="mb-8 rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/50">
          <button
            type="button"
            aria-expanded={filtersOpen}
            aria-controls="filtros-magias"
            onClick={() => setFiltersOpen((o) => !o)}
            className={`md:hidden w-full flex items-center justify-between gap-3 px-4 py-3 font-display text-sm font-bold tracking-wide ${FOCUS}`}
          >
            <span className="flex items-center gap-2">
              <FilterGlyph className="text-[rgb(var(--gilt-rgb))]" />
              Tipo e escola
              {activeFilterCount > 0 && <span className="rpg-seal !w-6 !h-6 text-xs">{activeFilterCount}</span>}
            </span>
            <span className={`text-xs transition-transform ${filtersOpen ? "rotate-180" : ""}`} aria-hidden="true">▼</span>
          </button>
          <div id="filtros-magias" className={`${filtersOpen ? "block" : "hidden"} md:block px-4 pb-4 md:p-5 space-y-3 border-t md:border-t-0 border-[rgb(var(--gilt-rgb))]/20 pt-4`}>
            <FilterRow title="Tipo">
              <Chip active={selectedType === "Todos"} onClick={() => setSelectedType("Todos")}>Todos</Chip>
              {ALL_SPELL_TYPES.map((type) => (
                <Chip key={type} active={selectedType === type} onClick={() => setSelectedType(type)}>
                  <TypeSigil type={type} size={13} />
                  {type}
                </Chip>
              ))}
            </FilterRow>
            <FilterRow title="Escola">
              <Chip active={selectedSchools.length === 0} onClick={() => setSelectedSchools([])}>Todas</Chip>
              {ALL_SPELL_SCHOOLS.map((school) => (
                <Chip key={school} active={selectedSchools.includes(school)} onClick={() => toggleSchool(school)}>
                  {school}
                </Chip>
              ))}
            </FilterRow>
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  setSelectedType("Todos");
                  setSelectedSchools([]);
                }}
                className={`font-display text-sm font-bold text-heading underline decoration-dotted underline-offset-4 ${FOCUS}`}
              >
                Limpar tipo e escola
              </button>
            )}
          </div>
        </div>

        {/* Grimório: magias agrupadas por círculo */}
        {filteredSpells.length === 0 ? (
          <EmptyResults>Nenhuma magia encontrada com os filtros aplicados.</EmptyResults>
        ) : (
          <div className="space-y-12 mb-16">
            {groups.map((g) => (
              <section key={g.circle} aria-labelledby={`circulo-${g.circle}`}>
                <div className="flex items-center gap-3 mb-5">
                  <h2 id={`circulo-${g.circle}`} className="font-display text-xl sm:text-2xl font-bold text-heading tracking-wide whitespace-nowrap">
                    {g.circle}º Círculo
                  </h2>
                  <span className="rounded-sm border border-[rgb(var(--gilt-rgb))]/40 px-2 py-0.5 font-display text-xs font-bold text-[rgb(var(--gilt-rgb))] whitespace-nowrap">
                    {PM_COST[g.circle]}
                  </span>
                  <span className="text-sm text-amber-950/55 whitespace-nowrap">
                    {g.items.length} {g.items.length === 1 ? "magia" : "magias"}
                  </span>
                  <div className="h-px flex-1 bg-gradient-to-r from-[rgb(var(--gilt-rgb))]/45 to-transparent" />
                </div>
                <Masonry items={g.items} render={(spell: Spell) => <SpellCard key={spell.id} spell={spell} onOpen={() => openSpell(spell)} />} />
              </section>
            ))}
          </div>
        )}
      </main>

      {/* ================= Modal: Regras das Magias ================= */}
      {rules.open && (
        <RulesModal
          title="Regras das Magias"
          intro={<p>{RULES_INTRO}</p>}
          chapters={CHAPTERS}
          initialChapter={rules.initialChapter}
          onChapter={rules.onChapter}
          onClose={rules.closeRules}
        />
      )}

      {/* ================= Modal: Magia ================= */}
      {activeSpell && (
        <ModalShell
          labelledBy="magia-titulo"
          onClose={closeSpell}
          bodyRef={bodyRef}
          header={<ModalTitle id="magia-titulo" name={activeSpell.name} origin={formatOrigin(activeSpell.origin)} onClose={closeSpell} />}
        >
          <div className="px-4 py-6 sm:px-6 md:px-10 md:py-8 space-y-8">
            {/* Ficha da magia */}
            <div className="rpg-frame card-grain relative rounded-sm bg-[rgb(var(--bg-card-rgb))]">
              <Corners />
              <div className="relative z-[2]">
                <div className="flex items-center gap-4 px-4 py-4 border-b border-[rgb(var(--gilt-rgb))]/25">
                  <CircleSeal circle={activeSpell.circle} type={activeSpell.type} big />
                  <div className="min-w-0">
                    <p className="font-display text-lg sm:text-xl font-bold text-amber-950">
                      {activeSpell.circle}º círculo <span className="text-[rgb(var(--gilt-rgb))]">· {PM_COST[activeSpell.circle]}</span>
                    </p>
                    <p className="mt-1 flex flex-wrap items-center gap-x-2 text-[1.0625rem]">
                      <span className="flex items-center gap-1.5 font-semibold" style={{ color: `rgb(var(${toneOf(activeSpell.type)}))` }}>
                        <TypeSigil type={activeSpell.type} size={14} />
                        {activeSpell.type}
                      </span>
                      <span className="text-[rgb(var(--gilt-rgb))]/50" aria-hidden="true">·</span>
                      <span className="italic text-amber-950/80">
                        {activeSpell.school} <span className="not-italic text-amber-950/50 text-sm">({SCHOOL_ABBR[activeSpell.school] ?? activeSpell.school})</span>
                      </span>
                    </p>
                  </div>
                </div>
                <dl className="grid grid-cols-2 sm:grid-cols-3 gap-px bg-[rgb(var(--gilt-rgb))]/15">
                  {[
                    ["Execução", activeSpell.execution],
                    ["Alcance", activeSpell.range],
                    ["Duração", activeSpell.duration],
                    ["Resistência", activeSpell.resistance],
                    ["Alvo/Área", activeSpell.target],
                  ].map(([label, value]) => (
                    <div key={label} className={`bg-[rgb(var(--bg-card-rgb))] px-4 py-3 ${label === "Alvo/Área" ? "col-span-2" : ""}`}>
                      <dt className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/60 mb-0.5">{label}</dt>
                      <dd className="text-[1.0625rem] font-semibold text-amber-950 leading-snug">{value || "—"}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Descrição */}
            <RichText text={activeSpell.description} className={`text-amber-950/90 ${READING_TEXT}`} />

            {/* Aprimoramentos */}
            {activeSpell.enhancements && activeSpell.enhancements.length > 0 && (
              <section>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[rgb(var(--gilt-rgb))]" aria-hidden="true">◆</span>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide">Aprimoramentos</h3>
                  <div className="h-px flex-1 bg-gradient-to-r from-[rgb(var(--gilt-rgb))]/40 to-transparent" />
                </div>
                <ul className="space-y-3">
                  {activeSpell.enhancements.map((enh, i) => (
                    <li key={i} className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-3 rounded-sm border border-[rgb(var(--gilt-rgb))]/20 bg-[rgb(var(--bg-card-rgb))]/50 px-3 py-2.5">
                      <span className="self-start shrink-0 rounded-sm border border-[rgb(var(--uni-rgb))]/45 bg-[rgb(var(--uni-rgb))]/10 px-2 py-0.5 font-display text-sm font-bold text-[rgb(var(--uni-rgb))] whitespace-nowrap">
                        {enh.cost}
                      </span>
                      <div className="min-w-0 flex-1">
                        <RichText text={enh.effect} className="text-amber-950/90 text-[1.0625rem] leading-[1.65]" />
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Navegação entre magias da lista atual */}
            {(prevSpell || nextSpell) && (
              <div className="grid grid-cols-2 gap-3 pt-5 border-t border-[rgb(var(--gilt-rgb))]/25 font-display">
                <div>
                  {prevSpell && (
                    <button type="button" onClick={() => openSpell(prevSpell, true)} className={`group text-left rounded-sm p-2 -m-2 ${FOCUS}`}>
                      <span className="block text-xs text-amber-950/55 tracking-wide">‹ Anterior</span>
                      <span className="block text-sm sm:text-base font-bold text-amber-950/85 group-hover:text-heading transition-colors">{prevSpell.name}</span>
                    </button>
                  )}
                </div>
                <div className="text-right">
                  {nextSpell && (
                    <button type="button" onClick={() => openSpell(nextSpell, true)} className={`group text-right rounded-sm p-2 -m-2 ${FOCUS}`}>
                      <span className="block text-xs text-amber-950/55 tracking-wide">Próxima ›</span>
                      <span className="block text-sm sm:text-base font-bold text-amber-950/85 group-hover:text-heading transition-colors">{nextSpell.name}</span>
                    </button>
                  )}
                </div>
              </div>
            )}

            <EndFlourish />
          </div>
        </ModalShell>
      )}

      <SiteFooter />
    </div>
  );
}