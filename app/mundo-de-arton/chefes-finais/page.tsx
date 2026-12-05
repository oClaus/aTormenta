"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Check, Flame, Puzzle, Skull, Zap } from "lucide-react";
import { fontesDePoder, emanacoes, partesModulares } from "@/data/chefes-finais";
import ThemeToggle from "@/components/ThemeToggle";
import { FOCUS, PageTitle, ResultsHeading, EmptyResults, SearchGlyph, OpenBookGlyph, RulesModal, useRulesModal, SiteFooter, type RuleChapter } from "@/components/Grimorio";

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/* ------------------------------------------------------------------ */
/* Peças de texto das regras (mesma estrutura da página original)      */
/* ------------------------------------------------------------------ */

const SubHeading = ({ children }: { children: ReactNode }) => (
  <h3 className="mb-3 border-b border-[rgb(var(--gilt-rgb))]/25 pb-1 font-display text-xl md:text-2xl font-bold tracking-wide text-heading">{children}</h3>
);

const BulletList = ({ items }: { items: [string, string][] }) => (
  <ul className="space-y-4">
    {items.map(([label, text]) => (
      <li key={label} className="flex items-start gap-3">
        <span className="mt-2 shrink-0 text-[10px] text-[rgb(var(--gilt-rgb))]">◆</span>
        <span>
          <strong className="font-display text-heading">{label}.</strong> {text}
        </span>
      </li>
    ))}
  </ul>
);

const PlainList = ({ items }: { items: string[] }) => (
  <ul className="space-y-3">
    {items.map((text) => (
      <li key={text} className="flex items-start gap-3">
        <span className="mt-2 shrink-0 text-[10px] text-[rgb(var(--gilt-rgb))]">◆</span>
        <span>{text}</span>
      </li>
    ))}
  </ul>
);

/* ------------------------------------------------------------------ */
/* Regras (texto preservado da página original)                        */
/* ------------------------------------------------------------------ */

const INTRO =
  "Este capítulo apresenta regras para transformar qualquer criatura de Tormenta20 em um chefe final, um adversário especialmente preparado para uma batalha decisiva em sua campanha. Não se trata apenas de tornar um monstro mais poderoso; nesse caso, o mestre poderia simplesmente escolher uma criatura de ND mais alto (e ainda pode fazê-lo, se preferir). O chefe final, no entanto, proporciona um confronto diferente e marcante, com ataques vastos e inesperados, capazes de desafiar o grupo inteiro. Mesmo em níveis baixos, você poderá oferecer aos jogadores um combate final épico, um encerramento digno para a jornada. Conforme o próprio nome sugere, reserve o chefe final para a última batalha da aventura. Evite utilizá-lo em encontros normais, a fim de preservar seu impacto no momento apropriado. Ainda assim, é possível empregar chefes em combates marcantes, embora não finais. Eles também podem ser adequados para campanhas baseadas em exploração e investigação, em que combates são escassos, mas extremamente importantes e dramáticos.";

const CHAPTERS: RuleChapter[] = [
  {
    id: "criando",
    chip: "Criando",
    title: "Criando um Chefe Final",
    content: () => (
      <div className="space-y-5 text-[1.0625rem] leading-[1.7] text-amber-950/90">

          <p className="font-medium">
            Mais do que uma criatura poderosa, um chefe final é um desafio especial, que exige dos
            jogadores pensamento estratégico, uso inteligente de recursos e boas ideias. Cada chefe final
            é formado por uma criatura (o chefe) e um arquétipo, que define suas características
            especiais. Este livro apresenta dois arquétipos, mestre da fonte e vilão modular; outros
            suplementos de Tormenta20, como o Ameaças de Arton, descrevem arquétipos adicionais.
          </p>
          <p className="font-medium">
            Para criar um chefe final, primeiramente escolha uma criatura. Você pode usar qualquer tipo
            de criatura, mas as mais apropriadas são solos e especiais (lacaios, por definição, não são
            bons chefes finais). Ao escolher o chefe final, leve em conta não apenas suas estatísticas de
            combate, mas também seu papel dentro da aventura. Pense se ele faria sentido como o inimigo
            final dos aventureiros, tanto em termos narrativos quanto em relação aos outros inimigos que o
            grupo enfrentou.
          </p>
          <div>
            <p className="font-medium mb-4">
              Uma vez que tenha escolhido a criatura, faça os seguintes ajustes em suas estatísticas.
            </p>
            <PlainList
              items={[
                "Dobre seus pontos de vida.",
                "Aumente seus pontos de mana (se houver) em +2 por ND.",
                "Acrescente a habilidade Maior que a Morte (p. 11) e, se a criatura for de patamar veterano ou superior, Redução de Dano, conforme seu patamar: 5 para veterano, 10 para campeão e 20 para lenda.",
                "Aumente seu ND em 2 (apenas para efeitos de XP e tesouro). Se a criatura tiver ND menor que 1, ele se torna 2.",
              ]}
            />
          </div>
        
      </div>
    ),
  },
  {
    id: "mestre-da-fonte",
    chip: "Mestre da Fonte",
    title: "Mestre da Fonte",
    content: () => (
      <div className="space-y-5 text-[1.0625rem] leading-[1.7] text-amber-950/90">

          <p className="font-medium">
            Um celestial conectado magicamente a Odisseia, emanando um vórtice descontrolado de energia
            positiva. Um ente enlouquecido por uma maldição, que propaga ondas de trevas pela floresta. O
            mestre da fonte é um chefe final no centro de um poderoso fenômeno sobrenatural que assola a
            região ao seu redor. Um chefe final do tipo mestre da fonte é definido por uma emanação, um
            efeito poderoso gerado a partir do local onde ele se encontra, e que atua como um perigo
            adicional a ser superado. Enquanto o rei da arena (descrito em Ameaças de Arton) controla um
            espaço repleto de armadilhas e defesas, o mestre da fonte domina a origem de um efeito único e
            poderoso, que gera um desafio a ser superado em estágios. Para um exemplo de mestre da fonte,
            veja Ankhenaten, a Rainha de Antylia, na página 103.
          </p>

          <div>
            <SubHeading>Preparação</SubHeading>
            <p className="font-medium mb-4">
              Para criar um mestre da fonte, você precisa de um chefe final, uma fonte de poder e uma
              emanação.
            </p>
            <BulletList
              items={[
                [
                  "Fonte de Poder",
                  "É aquilo que alimenta o poder do chefe e permite que ele gere sua emanação. Os personagens só podem interagir com a fonte de poder quando se aproximam do chefe — ou seja, durante o confronto final (veja a seguir). Desabilitar uma fonte de poder cancela a emanação e quaisquer benefícios que ela esteja fornecendo.",
                ],
                [
                  "Emanação",
                  "Este é o efeito gerado pelo chefe e ocupa uma grande área ao seu redor. Seu tamanho depende do cenário — um chefe no topo de uma montanha pode gerar ventos em um raio de três quilômetros, enquanto outro pode emitir ondas de pesadelos que preenchem todo o interior de um pequeno castelo. A emanação determina o benefício recebido pelo chefe e os testes necessários para superá-la (veja Estágios, a seguir).",
                ],
              ]}
            />
            <p className="font-medium mt-4">
              A CD dos testes contra a fonte de poder e a emanação depende do patamar do chefe: 15 para
              iniciante, 25 para veterano, 30 para campeão e 35 para lenda. Criaturas geradas por esses
              efeitos não contam para recompensas do encontro. Alguns efeitos de fontes de poder e de
              emanações possuem quatro valores separados por uma barra. Nesse caso, use o valor
              correspondente ao patamar do chefe final (o primeiro para um chefe iniciante, o segundo para
              um veterano e assim por diante). Se uma fonte de poder ou emanação causar dano, escolha um
              tipo de dano para cada efeito, conforme apropriado para o conceito de seu chefe final. A
              menos que indicado em contrário em sua descrição, condições e penalidades geradas por uma
              emanação duram até o fim do confronto final ou até que a fonte de poder seja desabilitada.
              Fontes de poder e emanações podem ser mágicas ou não. Escolha conforme o mais apropriado para
              a natureza de seus efeitos e do próprio chefe final. Você pode inclusive combinar efeitos
              mundanos e mágicos (como uma fonte de poder mágica que gera uma emanação mundana).
            </p>
          </div>

          <div>
            <SubHeading>Conduzindo o Encontro</SubHeading>
            <p className="font-medium mb-4">
              Um combate contra um mestre da fonte é conduzido em três estágios e um confronto final.
            </p>
            <BulletList
              items={[
                [
                  "Estágios",
                  "Cada estágio representa uma região da área sob efeito da fonte de poder do chefe final. O tamanho dessa área e o tempo necessário para percorrê-la dependem da natureza do desafio, mas, em termos de regras, não têm impacto na resolução do estágio. A menos que indicado em contrário, os personagens podem usar habilidades a qualquer momento durante cada estágio. Entretanto, cada estágio conta como uma cena. Uma vez que superem os três estágios, os personagens encontram o chefe e o confronto final tem início.",
                ],
                [
                  "Confronto Final",
                  "O confronto final é conduzido como um combate normal, em que os personagens começam em alcance médio do chefe. Durante esse confronto, os personagens podem interagir com a fonte de poder — desabilitá-la elimina a emanação e os benefícios que ela fornece.",
                ],
              ]}
            />
          </div>

          <div>
            <SubHeading>Desvendando uma Fonte de Poder</SubHeading>
            <p className="font-medium">
              Antes de desabilitar uma fonte de poder, os personagens precisam descobrir como fazer isso.
              Os heróis podem desvendar quais perícias ou ações são necessárias através de tentativa e
              erro, ou podem deduzir a partir da descrição da fonte ou de pistas obtidas anteriormente na
              aventura. Por fim, um personagem pode gastar uma ação completa e fazer um teste de uma
              perícia apropriada (a critério do mestre) contra a CD da fonte para analisá-la. Um sucesso
              revela uma das perícias ou ações que podem desabilitar a fonte.
            </p>
          </div>

          <div>
            <SubHeading>Descrevendo as Emanações</SubHeading>
            <p className="font-medium">
              Cada emanação apresentada aqui é propositalmente mecânica e vaga, para que possa ser
              utilizada em várias situações e cenários. Ao apresentar uma emanação e descrever a forma
              como os personagens avançam por cada estágio, descreva os efeitos da emanação conforme se
              aplicam ao cenário onde os personagens estão. Um campo repulsor em um templo de Tenebra, por
              exemplo, pode se manifestar como ondas de espíritos que atravessam os heróis, retardando seu
              avanço e causando dano de trevas. Esses mesmos espíritos podem circular o chefe,
              interpondo-se contra ataques e disparos para representar os benefícios fornecidos pela
              emanação.
            </p>
          </div>

          <p className="font-medium italic text-amber-950/70">
            As fontes de poder e as emanações estão na seção Componentes, mais abaixo.
          </p>
        
      </div>
    ),
  },
  {
    id: "vilao-modular",
    chip: "Vilão Modular",
    title: "Vilão Modular",
    content: () => (
      <div className="space-y-5 text-[1.0625rem] leading-[1.7] text-amber-950/90">

          <p className="font-medium">
            Um inventor kliren trajando uma armadura avançada, repleta de mecanismos e acessórios
            automatizados acoplados. Um vampiro cercado por espíritos vinculados ao seu corpo, cada um
            fornecendo uma perigosa e poderosa habilidade. Uma dragoa dos mares cujo corpo abriga corais
            capazes de lutar ao seu lado. O vilão modular é um indivíduo cujas habilidades são
            complementadas por equipamentos ou aliados vinculados ao seu próprio corpo, que potencializam
            seu poder e o protegem em combate. Enquanto outros vilões reinam supremos em seus covis, o
            chefe final modular carrega consigo suas mais poderosas e mortíferas armas especiais. Um vilão
            modular é definido por uma seleção de partes adicionais, que fornecem a ele habilidades e
            ações extras. Seu poder não depende de um local específico, mas sim de acesso às suas próprias
            capacidades. Isso faz dele um antagonista ideal para campanhas onde o vilão deve ser
            encontrado em diferentes locais, ou quando é ele quem vai ao encontro dos aventureiros. Para
            um exemplo de vilão modular, veja Judara, a Soberana do Pesadelo, na página 146.
          </p>

          <div>
            <SubHeading>Preparação</SubHeading>
            <p className="font-medium mb-4">
              Para criar um vilão modular, você precisa de um chefe final e de três a cinco partes. Um
              vilão modular normalmente tem três partes, mas é possível aumentar esse número até cinco.
              Cada parte adicional além da terceira aumenta o ND do vilão em +1 (apenas para efeitos de XP
              e tesouro). Ao contrário de outros chefes finais, não duplique o total de pontos de vida do
              vilão modular (veja Características das Partes, a seguir).
            </p>
            <BulletList
              items={[
                [
                  "Partes",
                  "Uma parte representa um elemento adicional incorporado ao corpo do chefe. A natureza exata disso fica a seu critério; partes em um golem podem representar melhorias em sua estrutura, enquanto partes em um bando podem ser equipamentos ou indivíduos adicionais. Da mesma forma, fique à vontade para decidir a origem dessas partes: elas podem ser fruto de um ritual executado pelo chefe, uma evolução natural ou mágica, ou uma invenção especial. Exceto quando indicado o contrário, uma mesma parte não pode ser aplicada mais de uma vez no mesmo chefe. Os efeitos de uma parte podem ser mágicos ou não. Escolha o mais apropriado para cada parte conforme o conceito do chefe.",
                ],
                [
                  "Características",
                  "Cada parte possui um total de pontos de vida igual a 40% dos PV do chefe. Além disso, a parte tem valores de Defesa e de testes de resistência, redução de dano, imunidades e vulnerabilidades iguais aos do chefe. Por fim, qualquer habilidade do chefe que afete o dano que ele sofre (como Evasão) pode ser aplicada ao dano sofrido por uma parte.",
                ],
                [
                  "Habilidades",
                  "Cada parte tem uma ou mais habilidades. Habilidades passivas e reações estão sempre à disposição do chefe (a menos que a parte seja desabilitada). Habilidades que exigem outros tipos de ações só podem ser usadas no turno da parte (veja Conduzindo o Encontro). Para habilidades com quatro valores separados por uma barra, use o valor correspondente ao patamar do chefe final (o primeiro para um chefe iniciante, o segundo para um veterano e assim por diante). Da mesma forma, a CD dos testes contra a parte depende do patamar do chefe: 15 para iniciante, 25 para veterano, 30 para campeão e 35 para lenda. Se a parte causar dano, escolha um tipo para esse dano, conforme apropriado para o conceito do chefe.",
                ],
                [
                  "Partes em Combate",
                  "Cada parte é considerada uma criatura separada para fins de ser atacada ou ser alvo de habilidades, efeitos e condições. Para efeitos em área, se o efeito atingir todo o espaço ocupado pelo chefe, cada parte é afetada como se fosse uma criatura separada (e tem direito a testes de resistência como normal). Se a área não for grande o suficiente para afetar todo o chefe, considere que apenas uma de suas partes é afetada (à escolha do controlador do efeito). Uma parte reduzida a 0 PV é desabilitada (partes não têm pontos de vida negativos); ela não pode mais ser usada e não fornece mais nenhum benefício.",
                ],
              ]}
            />
          </div>

          <div>
            <SubHeading>Conduzindo o Encontro</SubHeading>
            <p className="font-medium mb-4">
              Um combate contra um vilão modular é conduzido como um combate normal, mas com duas
              alterações importantes. Primeiramente, os personagens não podem afetar o chefe de nenhuma
              forma até que desabilitem todas as suas partes. Nem mesmo efeitos em área conseguem afetá-lo
              (mas podem afetar todas as partes, como descrito anteriormente). A forma exata como as partes
              protegem o chefe fica a seu critério, conforme a natureza da criatura. Elas podem se mover de
              forma a proteger o chefe, ou ser a origem de um campo de força impenetrável, por exemplo.
            </p>
            <p className="font-medium mb-4">
              Além de proteger o chefe, suas partes concedem a ele ações extras. A cada rodada, o chefe
              tem um turno como normal (em que só pode usar suas próprias habilidades) e um turno
              adicional para cada uma de suas partes que não está desabilitada. Esses turnos ocorrem
              respectivamente em sua contagem de iniciativa –5, depois –10 e assim por diante, até que
              todas as partes tenham agido. Em cada um desses turnos adicionais, o chefe pode usar uma
              parte que ainda não tenha usado na rodada.
            </p>
            <blockquote className="border-l-4 border-[rgb(var(--gilt-rgb))] pl-4 py-3 text-base italic text-amber-950/85 bg-[rgb(var(--bg-card-rgb))]/50 rounded-r-xl font-serif font-medium shadow-sm">
              Uma mantícora modular com três partes está enfrentando os personagens. A iniciativa dela é
              27. Em seu turno, ela age normalmente, mas pode usar apenas suas próprias habilidades. Na
              contagem de iniciativa 22, ela tem um turno adicional, em que pode usar as habilidades de
              uma de suas partes. Na contagem de iniciativa 17, ela recebe um segundo turno adicional, em
              que pode usar outra de suas partes (que não tenha sido usada na contagem 22). Por fim, na
              contagem de iniciativa 12 ela recebe um terceiro turno adicional, em que pode usar sua parte
              restante.
            </blockquote>
          </div>

          <p className="font-medium italic text-amber-950/70">
            As partes do vilão modular estão na seção Componentes, mais abaixo.
          </p>
        
      </div>
    ),
  }
];
const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

/* ------------------------------------------------------------------ */
/* Patamares e valores com barra (a/b/c/d)                             */
/* ------------------------------------------------------------------ */

const PATAMARES = ["Iniciante", "Veterano", "Campeão", "Lenda"] as const;
const CDS = [15, 25, 30, 35];
const RDS = [0, 5, 10, 20];
const ND_OPTIONS = ["1/4", "1/2", ...Array.from({ length: 20 }, (_, i) => String(i + 1))];
const ndValue = (nd: string) => (nd.includes("/") ? 1 / Number(nd.split("/")[1]) : Number(nd));
const patamarOf = (nd: number) => (nd <= 4 ? 0 : nd <= 10 ? 1 : nd <= 16 ? 2 : 3);
const fmt = (n: number) => (Number.isInteger(n) ? String(n) : n === 0.5 ? "1/2" : n === 0.25 ? "1/4" : n.toFixed(1));

function Mark({ text, term }: { text: string; term: string }) {
  if (!term) return <>{text}</>;
  const i = norm(text).indexOf(term);
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <mark className="rounded-sm bg-[rgb(var(--accent-rgb))]/25 px-0.5 text-inherit">{text.slice(i, i + term.length)}</mark>
      {text.slice(i + term.length)}
    </>
  );
}

/** Mostra o texto como está, destacando o valor do patamar escolhido em cada grupo "a/b/c/d". */
const SLASH4 = /\d+(?:d\d+)?%?(?:\/\d+(?:d\d+)?%?){3}/g;
function TierText({ text, tier, term }: { text: string; tier: number; term: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(SLASH4)) {
    const at = m.index ?? 0;
    if (at > last) out.push(<Mark key={`t${at}`} text={text.slice(last, at)} term={term} />);
    const vals = m[0].split("/");
    out.push(
      <span key={`s${at}`} className="whitespace-nowrap" title={`${PATAMARES[tier]}: ${vals[tier]}`}>
        {vals.map((v, i) => (
          <span key={i}>
            {i > 0 && <span className="text-amber-950/35">/</span>}
            <span
              className={
                i === tier
                  ? "rounded-sm bg-[rgb(var(--accent-rgb))]/18 px-1 font-bold text-heading ring-1 ring-[rgb(var(--accent-rgb))]/45"
                  : "text-amber-950/45"
              }
            >
              {v}
            </span>
          </span>
        ))}
      </span>
    );
    last = at + m[0].length;
  }
  if (last < text.length) out.push(<Mark key="end" text={text.slice(last)} term={term} />);
  return <>{out}</>;
}

/* ------------------------------------------------------------------ */
/* Motivos visuais                                                     */
/* ------------------------------------------------------------------ */

/** Vórtice: a fonte de poder irradiando a emanação. */
function VortexMotif({ className = "" }: { className?: string }) {
  const rays = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    return { x1: (50 + Math.cos(a) * 16).toFixed(2), y1: (50 + Math.sin(a) * 16).toFixed(2), x2: (50 + Math.cos(a) * 46).toFixed(2), y2: (50 + Math.sin(a) * 46).toFixed(2) };
  });
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      {[44, 32, 21].map((r, i) => (
        <circle key={r} cx="50" cy="50" r={r} fill="none" stroke="currentColor" strokeWidth={i === 2 ? 1.6 : 0.8} strokeDasharray={i === 0 ? "2 5" : i === 1 ? "6 4" : undefined} opacity={0.45 + i * 0.2} />
      ))}
      {rays.map((r, i) => (
        <line key={i} {...r} stroke="currentColor" strokeWidth="0.6" opacity="0.35" />
      ))}
      <circle cx="50" cy="50" r="9" fill="currentColor" opacity="0.85" />
    </svg>
  );
}

/** Anel segmentado: o chefe protegido por suas partes. */
function ModularMotif({ className = "" }: { className?: string }) {
  const segs = Array.from({ length: 5 }, (_, i) => {
    const a0 = (i / 5) * Math.PI * 2 + 0.12;
    const a1 = ((i + 1) / 5) * Math.PI * 2 - 0.12;
    const p = (a: number, r: number) => `${(50 + Math.cos(a) * r).toFixed(2)} ${(50 + Math.sin(a) * r).toFixed(2)}`;
    return `M ${p(a0, 44)} A 44 44 0 0 1 ${p(a1, 44)} L ${p(a1, 30)} A 30 30 0 0 0 ${p(a0, 30)} Z`;
  });
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      {segs.map((d, i) => (
        <path key={i} d={d} fill="currentColor" opacity={i < 3 ? 0.55 : 0.2} />
      ))}
      <circle cx="50" cy="50" r="18" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="50" cy="50" r="8" fill="currentColor" opacity="0.85" />
    </svg>
  );
}

const ACTION_TONE: Record<string, string> = {
  Padrão: "border-red-700/45 text-red-800 dark:text-red-300 bg-red-700/[0.07]",
  Movimento: "border-sky-700/45 text-sky-800 dark:text-sky-300 bg-sky-700/[0.07]",
  Completa: "border-violet-700/45 text-violet-800 dark:text-violet-300 bg-violet-700/[0.07]",
  Reação: "border-amber-600/55 text-amber-800 dark:text-amber-300 bg-amber-600/[0.08]",
};

function ChooseButton({ on, onClick, label, disabled }: { on: boolean; onClick: () => void; label: string; disabled?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 font-display text-xs font-bold uppercase tracking-widest transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${FOCUS} ${
        on ? "border-[rgb(var(--accent-rgb))] bg-[rgb(var(--accent-rgb))] text-white" : "border-[rgb(var(--gilt-rgb))]/45 text-amber-950/70 hover:border-[rgb(var(--gilt-rgb))]"
      }`}
    >
      {on && <Check size={13} aria-hidden="true" />}
      {on ? "Escolhida" : label}
    </button>
  );
}

const cardCls = (on: boolean) =>
  `card-grain relative rounded-sm border bg-[rgb(var(--bg-card-rgb))] p-4 sm:p-5 scroll-mt-28 transition-shadow ${
    on ? "border-[rgb(var(--accent-rgb))] shadow-[0_0_0_1px_rgb(var(--accent-rgb)),0_0_26px_-8px_rgba(var(--accent-rgb),0.7)]" : "border-[rgb(var(--gilt-rgb))]/30"
  }`;

function SectionBanner({ motif, title, count, children }: { motif: ReactNode; title: string; count: number; children?: ReactNode }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className="grid place-items-center w-11 h-11 shrink-0 text-[rgb(var(--accent-rgb))]">{motif}</span>
      <div className="min-w-0 flex-1">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-heading tracking-wide">
          {title} <span className="text-sm font-normal text-amber-950/50">{count}</span>
        </h2>
        <div className="mt-1 h-px w-full bg-gradient-to-r from-[rgb(var(--gilt-rgb))]/50 via-[rgb(var(--gilt-rgb))]/15 to-transparent" />
      </div>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

type Tab = "fonte" | "modular" | "forja";
const ALL_IDS: Record<string, Tab> = Object.fromEntries([
  ...fontesDePoder.map((f) => [f.id, "fonte" as Tab]),
  ...emanacoes.map((e) => [e.id, "fonte" as Tab]),
  ...partesModulares.map((p) => [p.id, "modular" as Tab]),
]);

export default function ChefesFinaisPage() {
  const [tab, setTab] = useState<Tab>("fonte");
  const [search, setSearch] = useState("");
  const [tier, setTier] = useState(0);
  const [fonte, setFonte] = useState<string | null>(null);
  const [emanacao, setEmanacao] = useState<string | null>(null);
  const [parts, setParts] = useState<string[]>([]);
  const [arch, setArch] = useState<"fonte" | "modular">("fonte");
  const [nd, setNd] = useState("5");
  const [pv, setPv] = useState("");
  const [pm, setPm] = useState("");
  const [init, setInit] = useState("");
  const rules = useRulesModal(CHAPTER_IDS);
  const term = norm(search.trim());

  // link direto para um componente (#id)
  useEffect(() => {
    const go = () => {
      const id = window.location.hash.replace("#", "");
      const t = ALL_IDS[id];
      if (!t) return;
      setTab(t);
      setSearch("");
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
    };
    go();
    window.addEventListener("hashchange", go);
    return () => window.removeEventListener("hashchange", go);
  }, []);

  const fontes = useMemo(() => fontesDePoder.filter((f) => !term || norm(`${f.name} ${f.text}`).includes(term)), [term]);
  const emans = useMemo(
    () => emanacoes.filter((e) => !term || norm([e.name, e.description, e.note ?? "", e.benefits, ...e.stages].join(" ")).includes(term)),
    [term]
  );
  const partes = useMemo(
    () => partesModulares.filter((p) => !term || norm([p.name, p.description, ...p.abilities.flatMap((a) => [a.name, a.action ?? "", a.text])].join(" ")).includes(term)),
    [term]
  );

  const toggleParte = (id: string) => setParts((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : cur.length >= 5 ? cur : [...cur, id]));
  const changeNd = (v: string) => {
    setNd(v);
    setTier(patamarOf(ndValue(v)));
  };

  const tabs = [
    { id: "fonte" as const, label: "Mestre da Fonte", count: fontesDePoder.length + emanacoes.length, icon: Flame },
    { id: "modular" as const, label: "Vilão Modular", count: partesModulares.length, icon: Puzzle },
    { id: "forja" as const, label: "Forja do Chefe", count: null, icon: Skull },
  ];

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      {/* Cabeçalho: Início / Mundo de Arton / Chefes Finais */}
      <header className="relative z-10 w-full px-4 py-4 sm:p-6 border-b-4 border-double border-[rgb(var(--gilt-rgb))]/40 bg-[rgb(var(--bg-card-rgb))]/90 backdrop-blur-md shadow-sm font-serif">
        <div className="w-full sm:px-4 flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4">
          <Link href="/" className="inline-block group">
            <span className="block font-display text-3xl sm:text-4xl font-bold tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-b from-red-700 via-red-800 to-red-950 drop-shadow-sm transition-all group-hover:brightness-125">
              a-Tormenta
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <nav aria-label="Navegação" className="font-display flex items-center flex-wrap justify-center gap-x-3 gap-y-1 text-sm font-bold tracking-widest uppercase">
              <Link href="/" className="text-amber-950/70 hover:text-amber-950 transition-colors">Início</Link>
              <span className="text-[rgb(var(--gilt-rgb))]/60" aria-hidden="true">/</span>
              <Link href="/mundo-de-arton" className="text-amber-950/70 hover:text-amber-950 transition-colors">Mundo de Arton</Link>
              <span className="text-[rgb(var(--gilt-rgb))]/60" aria-hidden="true">/</span>
              <span className="text-heading" aria-current="page">Chefes Finais</span>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Chefes Finais</PageTitle>

        {/* Abas */}
        <div role="tablist" aria-label="Seções" className="mb-6 flex gap-1 overflow-x-auto border-b border-[rgb(var(--gilt-rgb))]/30">
          {tabs.map((t) => {
            const on = tab === t.id;
            const picked = t.id === "fonte" ? Number(!!fonte) + Number(!!emanacao) : t.id === "modular" ? parts.length : 0;
            return (
              <button
                key={t.id}
                role="tab"
                aria-selected={on}
                onClick={() => {
                  setTab(t.id);
                  setSearch("");
                }}
                className={`-mb-px flex shrink-0 items-center gap-2 whitespace-nowrap border-b-2 px-4 py-2.5 font-display text-base font-bold tracking-wide transition-colors ${FOCUS} ${
                  on ? "border-[rgb(var(--gilt-rgb))] text-heading bg-gradient-to-t from-[rgb(var(--gilt-rgb))]/12 to-transparent" : "border-transparent text-amber-950/60 hover:text-amber-950"
                }`}
              >
                <t.icon size={16} className="text-[rgb(var(--gilt-rgb))]" aria-hidden="true" />
                {t.label}
                {t.count !== null && <span className="text-xs font-normal text-amber-950/50">{t.count}</span>}
                {picked > 0 && (
                  <span className="grid place-items-center min-w-5 h-5 rounded-full bg-[rgb(var(--accent-rgb))] px-1 text-[11px] font-bold text-white">{picked}</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Busca + regras */}
        {tab !== "forja" && (
          <div className="mb-4 flex flex-col md:flex-row gap-3 w-full">
            <div className="relative flex-1">
              <label htmlFor="busca-chefes" className="sr-only">Buscar componente</label>
              <input
                id="busca-chefes"
                type="text"
                placeholder="Busque por nome, habilidade ou efeito..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-5 pr-12 py-3 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/35 rounded text-base text-amber-950/90 placeholder-amber-900/45 focus:outline-none focus:border-[rgb(var(--gilt-rgb))] focus:ring-1 focus:ring-[rgb(var(--accent-rgb))]/50 transition-colors"
              />
              <SearchGlyph className="absolute right-4 top-1/2 -translate-y-1/2 text-[rgb(var(--gilt-rgb))]/70" />
            </div>
            <button type="button" onClick={rules.openRules} className={`rpg-btn shrink-0 px-4 py-3 text-sm ${FOCUS}`}>
              <OpenBookGlyph className="text-[rgb(var(--gilt-rgb))]" />
              Ler regras
            </button>
          </div>
        )}

        {/* Patamar: escolhe qual valor de "a/b/c/d" fica em destaque */}
        <div className="mb-8 flex flex-wrap items-center gap-2" role="group" aria-label="Patamar do chefe">
          <span className="mr-1 font-display text-xs font-bold uppercase tracking-widest text-amber-950/55">Patamar</span>
          {PATAMARES.map((p, i) => {
            const on = tier === i;
            return (
              <button
                key={p}
                type="button"
                aria-pressed={on}
                onClick={() => setTier(i)}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-display text-sm font-semibold transition-colors ${FOCUS} ${
                  on ? "border-[rgb(var(--accent-rgb))] bg-[rgb(var(--accent-rgb))]/15 text-amber-950" : "border-[rgb(var(--gilt-rgb))]/35 text-amber-950/75 hover:border-[rgb(var(--gilt-rgb))]/70"
                }`}
              >
                {p}
                <span className="text-xs font-normal text-amber-950/55">CD {CDS[i]}</span>
              </button>
            );
          })}
        </div>

        {tab === "fonte" && (
          <>
            <SectionBanner motif={<VortexMotif className="w-11 h-11" />} title="Fontes de Poder" count={fontes.length} />
            {fontes.length === 0 ? (
              <EmptyResults>Nenhuma fonte de poder encontrada.</EmptyResults>
            ) : (
              <div className="mb-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {fontes.map((f) => {
                  const on = fonte === f.id;
                  return (
                    <article key={f.id} id={f.id} className={cardCls(on)}>
                      <header className="mb-2 flex items-start justify-between gap-3">
                        <h3 className="font-display text-lg font-bold text-heading tracking-wide">
                          <Mark text={f.name} term={term} />
                        </h3>
                        <ChooseButton on={on} onClick={() => setFonte(on ? null : f.id)} label="Escolher" />
                      </header>
                      <p className="text-[1rem] leading-[1.65] text-amber-950/85">
                        <TierText text={f.text} tier={tier} term={term} />
                      </p>
                    </article>
                  );
                })}
              </div>
            )}

            <SectionBanner motif={<Zap size={30} strokeWidth={1.6} />} title="Emanações" count={emans.length} />
            {emans.length === 0 ? (
              <EmptyResults>Nenhuma emanação encontrada.</EmptyResults>
            ) : (
              <div className="grid gap-5 lg:grid-cols-2">
                {emans.map((e) => {
                  const on = emanacao === e.id;
                  return (
                    <article key={e.id} id={e.id} className={cardCls(on)}>
                      <header className="mb-2 flex items-start justify-between gap-3">
                        <h3 className="font-display text-xl font-bold text-heading tracking-wide">
                          <Mark text={e.name} term={term} />
                        </h3>
                        <ChooseButton on={on} onClick={() => setEmanacao(on ? null : e.id)} label="Escolher" />
                      </header>
                      <p className="text-[1rem] leading-[1.65] text-amber-950/85 italic">
                        <TierText text={e.description} tier={tier} term={term} />
                      </p>
                      {e.note && (
                        <p className="mt-2 text-[0.95rem] leading-[1.6] text-amber-950/70">
                          <TierText text={e.note} tier={tier} term={term} />
                        </p>
                      )}

                      {/* trilha: três estágios até o chefe */}
                      <ol className="relative mt-5 space-y-4 border-l-2 border-dashed border-[rgb(var(--gilt-rgb))]/45 pl-6 ml-3">
                        {e.stages.map((s, i) => (
                          <li key={i} className="relative">
                            <span className="absolute -left-[2.15rem] top-0 grid place-items-center w-7 h-7 rotate-45 rounded-sm border border-[rgb(var(--gilt-rgb))]/70 bg-[rgb(var(--bg-inset-rgb))]">
                              <span className="-rotate-45 font-display text-sm font-bold text-heading">{i + 1}</span>
                            </span>
                            <span className="block font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/55">Estágio {i + 1}</span>
                            <p className="text-[1rem] leading-[1.65] text-amber-950/85">
                              <TierText text={s} tier={tier} term={term} />
                            </p>
                          </li>
                        ))}
                        <li className="relative">
                          <span className="absolute -left-[2.3rem] -top-0.5 grid place-items-center w-8 h-8 rounded-full border-2 border-[rgb(var(--accent-rgb))] bg-[rgb(var(--bg-card-rgb))] text-[rgb(var(--accent-rgb))]">
                            <Skull size={15} aria-hidden="true" />
                          </span>
                          <span className="block font-display text-[11px] font-bold uppercase tracking-widest text-[rgb(var(--accent-rgb))]">Confronto Final · Benefícios</span>
                          <p className="text-[1rem] leading-[1.65] text-amber-950/90">
                            <TierText text={e.benefits} tier={tier} term={term} />
                          </p>
                        </li>
                      </ol>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}

        {tab === "modular" && (
          <>
            <SectionBanner motif={<ModularMotif className="w-11 h-11" />} title="Partes" count={partes.length}>
              <span className={`shrink-0 font-display text-sm font-bold ${parts.length >= 3 ? "text-heading" : "text-amber-950/55"}`} aria-live="polite">
                {parts.length}/5 escolhidas
              </span>
            </SectionBanner>
            {partes.length === 0 ? (
              <EmptyResults>Nenhuma parte encontrada.</EmptyResults>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {partes.map((p) => {
                  const on = parts.includes(p.id);
                  return (
                    <article key={p.id} id={p.id} className={cardCls(on)}>
                      <header className="mb-2 flex items-start justify-between gap-3">
                        <h3 className="font-display text-lg font-bold text-heading tracking-wide">
                          <Mark text={p.name} term={term} />
                        </h3>
                        <ChooseButton on={on} onClick={() => toggleParte(p.id)} label="Acoplar" disabled={!on && parts.length >= 5} />
                      </header>
                      <p className="text-[0.95rem] leading-[1.6] text-amber-950/75 italic">
                        <TierText text={p.description} tier={tier} term={term} />
                      </p>
                      <ul className="mt-3 space-y-3 border-t border-[rgb(var(--gilt-rgb))]/20 pt-3">
                        {p.abilities.map((a) => (
                          <li key={a.name}>
                            <div className="mb-0.5 flex flex-wrap items-center gap-2">
                              <span className="font-display font-bold text-heading">
                                <Mark text={a.name} term={term} />
                              </span>
                              <span
                                className={`rounded-sm border px-1.5 py-px font-display text-[10px] font-bold uppercase tracking-widest ${
                                  a.action ? ACTION_TONE[a.action] ?? "border-[rgb(var(--gilt-rgb))]/45 text-amber-950/70" : "border-amber-900/20 text-amber-950/55"
                                }`}
                              >
                                {a.action ?? "Passiva"}
                              </span>
                            </div>
                            <p className="text-[1rem] leading-[1.6] text-amber-950/85">
                              <TierText text={a.text} tier={tier} term={term} />
                            </p>
                          </li>
                        ))}
                      </ul>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}

        {tab === "forja" && (
          <Forja
            arch={arch}
            setArch={setArch}
            nd={nd}
            changeNd={changeNd}
            pv={pv}
            setPv={setPv}
            pm={pm}
            setPm={setPm}
            init={init}
            setInit={setInit}
            tier={tier}
            fonte={fonte}
            emanacao={emanacao}
            parts={parts}
            goTo={(t) => setTab(t)}
            openRules={rules.openRules}
          />
        )}
      </main>

      {rules.open && (
        <RulesModal
          title="Regras de Chefes Finais"
          intro={<p>{INTRO}</p>}
          chapters={CHAPTERS}
          initialChapter={rules.initialChapter}
          onChapter={rules.onChapter}
          onClose={rules.closeRules}
        />
      )}

      <SiteFooter />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Forja: aplica os ajustes de chefe final a uma criatura              */
/* ------------------------------------------------------------------ */

function Stat({ label, value, sub, strong }: { label: string; value: ReactNode; sub?: ReactNode; strong?: boolean }) {
  return (
    <div className={`rounded-sm border px-4 py-3 ${strong ? "border-[rgb(var(--accent-rgb))]/55 bg-[rgb(var(--accent-rgb))]/[0.07]" : "border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-inset-rgb))]/60"}`}>
      <span className="block font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/55">{label}</span>
      <span className="block font-display text-2xl font-bold text-heading">{value}</span>
      {sub && <span className="block text-sm leading-snug text-amber-950/65">{sub}</span>}
    </div>
  );
}

function NumField({ id, label, value, set, placeholder }: { id: string; label: string; value: string; set: (v: string) => void; placeholder?: string }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block font-display text-xs font-bold uppercase tracking-widest text-amber-950/60">{label}</label>
      <input
        id={id}
        type="number"
        inputMode="numeric"
        min={0}
        value={value}
        placeholder={placeholder}
        onChange={(e) => set(e.target.value)}
        className="w-full px-3 py-2.5 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/35 rounded text-base text-amber-950/90 placeholder-amber-900/40 focus:outline-none focus:border-[rgb(var(--gilt-rgb))] focus:ring-1 focus:ring-[rgb(var(--accent-rgb))]/50"
      />
    </div>
  );
}

function Forja(p: {
  arch: "fonte" | "modular";
  setArch: (a: "fonte" | "modular") => void;
  nd: string;
  changeNd: (v: string) => void;
  pv: string;
  setPv: (v: string) => void;
  pm: string;
  setPm: (v: string) => void;
  init: string;
  setInit: (v: string) => void;
  tier: number;
  fonte: string | null;
  emanacao: string | null;
  parts: string[];
  goTo: (t: Tab) => void;
  openRules: () => void;
}) {
  const ndN = ndValue(p.nd);
  const pvN = Number(p.pv) || 0;
  const pmN = Number(p.pm) || 0;
  const initN = p.init === "" ? null : Number(p.init);
  const modular = p.arch === "modular";
  const nParts = p.parts.length;
  const extraNd = modular ? Math.max(0, nParts - 3) : 0;
  const xpNd = (ndN < 1 ? 2 : ndN + 2) + extraNd;
  const rd = RDS[p.tier];
  const fonteObj = fontesDePoder.find((f) => f.id === p.fonte);
  const emanObj = emanacoes.find((e) => e.id === p.emanacao);
  const partObjs = p.parts.map((id) => partesModulares.find((x) => x.id === id)!).filter(Boolean);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
      {/* criatura base */}
      <section className="card-grain rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-card-rgb))] p-5 h-fit">
        <h2 className="mb-4 font-display text-xl font-bold text-heading tracking-wide">Criatura base</h2>

        <div className="mb-4 grid grid-cols-2 gap-1 rounded border border-[rgb(var(--gilt-rgb))]/35 p-1" role="group" aria-label="Arquétipo">
          {(
            [
              ["fonte", "Mestre da Fonte", Flame],
              ["modular", "Vilão Modular", Puzzle],
            ] as const
          ).map(([id, label, Icon]) => (
            <button
              key={id}
              type="button"
              aria-pressed={p.arch === id}
              onClick={() => p.setArch(id)}
              className={`flex items-center justify-center gap-1.5 rounded-sm px-2 py-2 font-display text-sm font-bold transition-colors ${FOCUS} ${
                p.arch === id ? "bg-[rgb(var(--accent-rgb))]/15 text-heading" : "text-amber-950/60 hover:text-amber-950"
              }`}
            >
              <Icon size={15} className="text-[rgb(var(--gilt-rgb))]" aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="forja-nd" className="mb-1 block font-display text-xs font-bold uppercase tracking-widest text-amber-950/60">ND</label>
            <select
              id="forja-nd"
              value={p.nd}
              onChange={(e) => p.changeNd(e.target.value)}
              className="w-full px-3 py-2.5 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/35 rounded text-base text-amber-950/90 focus:outline-none focus:border-[rgb(var(--gilt-rgb))] cursor-pointer"
            >
              {ND_OPTIONS.map((o) => (
                <option key={o} value={o}>{o}</option>
              ))}
            </select>
          </div>
          <NumField id="forja-pv" label="PV" value={p.pv} set={p.setPv} placeholder="ex.: 180" />
          <NumField id="forja-pm" label="PM" value={p.pm} set={p.setPm} placeholder="0 se não tiver" />
          {modular && <NumField id="forja-init" label="Iniciativa" value={p.init} set={p.setInit} placeholder="ex.: 27" />}
        </div>
        <p className="mt-4 text-sm leading-snug text-amber-950/60">
          O patamar acompanha o ND ({PATAMARES[p.tier]}); você pode trocá-lo nos botões acima. Os ajustes seguem o capítulo{" "}
          <button type="button" onClick={p.openRules} className={`font-bold text-heading underline decoration-dotted underline-offset-4 ${FOCUS}`}>Criando um Chefe Final</button>.
        </p>
      </section>

      {/* resultado */}
      <section className="min-w-0">
        <ResultsHeading>Ficha de chefe final</ResultsHeading>
        <div className="grid gap-3 grid-cols-2 xl:grid-cols-3">
          <Stat
            strong
            label="Pontos de vida"
            value={pvN ? (modular ? pvN : pvN * 2) : "—"}
            sub={modular ? "Vilão modular: não dobra" : pvN ? `${pvN} × 2` : "Informe os PV"}
          />
          <Stat label="Pontos de mana" value={pmN ? fmt(pmN + 2 * ndN) : "—"} sub={pmN ? `${pmN} + 2 × ND ${p.nd}` : "Só se a criatura tiver PM"} />
          <Stat label="Redução de dano" value={rd ? rd : "—"} sub={rd ? PATAMARES[p.tier] : "Só a partir de veterano"} />
          <Stat strong label="ND (XP e tesouro)" value={fmt(xpNd)} sub={ndN < 1 ? "ND menor que 1 vira 2" : extraNd ? `ND ${p.nd} + 2 + ${extraNd} (partes extras)` : `ND ${p.nd} + 2`} />
          <Stat label="CD dos testes" value={CDS[p.tier]} sub={modular ? "Contra as partes" : "Fonte de poder e emanação"} />
          <Stat label="Habilidade" value={<span className="text-lg">Maior que a Morte</span>} sub="p. 11" />
        </div>

        {/* arquétipo */}
        <div className="mt-6 card-grain rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-card-rgb))] p-5">
          {!modular ? (
            <>
              <h3 className="mb-3 flex items-center gap-2 font-display text-lg font-bold text-heading">
                <VortexMotif className="w-7 h-7 text-[rgb(var(--accent-rgb))]" /> Mestre da Fonte
              </h3>
              <dl className="grid gap-3 sm:grid-cols-2">
                {(
                  [
                    ["Fonte de Poder", fonteObj?.name, fonteObj?.id],
                    ["Emanação", emanObj?.name, emanObj?.id],
                  ] as const
                ).map(([label, name, id]) => (
                  <div key={label} className="rounded-sm border border-dashed border-[rgb(var(--gilt-rgb))]/40 px-4 py-3">
                    <dt className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/55">{label}</dt>
                    <dd className="font-display text-lg font-bold">
                      {name ? (
                        <a href={`#${id}`} className={`text-heading hover:underline ${FOCUS}`}>{name}</a>
                      ) : (
                        <button type="button" onClick={() => p.goTo("fonte")} className={`text-amber-950/55 underline decoration-dotted underline-offset-4 hover:text-amber-950 ${FOCUS}`}>
                          Escolher
                        </button>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
              <ol className="mt-4 flex flex-wrap items-center gap-2 font-display text-sm font-bold">
                {["Estágio 1", "Estágio 2", "Estágio 3", "Confronto Final"].map((s, i) => (
                  <li key={s} className="flex items-center gap-2">
                    {i > 0 && <span className="text-[rgb(var(--gilt-rgb))]" aria-hidden="true">→</span>}
                    <span className={`rounded-full border px-3 py-1 ${i === 3 ? "border-[rgb(var(--accent-rgb))] text-heading" : "border-[rgb(var(--gilt-rgb))]/40 text-amber-950/75"}`}>{s}</span>
                  </li>
                ))}
              </ol>
            </>
          ) : (
            <>
              <h3 className="mb-3 flex items-center gap-2 font-display text-lg font-bold text-heading">
                <ModularMotif className="w-7 h-7 text-[rgb(var(--accent-rgb))]" /> Vilão Modular
                <span className={`ml-auto text-sm ${nParts >= 3 ? "text-heading" : "text-amber-950/55"}`}>{nParts}/5 partes</span>
              </h3>
              {nParts < 3 && (
                <p className="mb-3 text-sm text-amber-950/70">
                  Um vilão modular tem de três a cinco partes.{" "}
                  <button type="button" onClick={() => p.goTo("modular")} className={`font-bold text-heading underline decoration-dotted underline-offset-4 ${FOCUS}`}>
                    Acoplar partes
                  </button>
                </p>
              )}
              {nParts > 0 && (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[22rem] text-left">
                    <thead>
                      <tr className="border-b border-[rgb(var(--gilt-rgb))]/35 font-display text-[11px] uppercase tracking-widest text-amber-950/55">
                        <th className="py-2 pr-3">Turno</th>
                        <th className="py-2 pr-3">Iniciativa</th>
                        <th className="py-2 pr-3">Parte</th>
                        <th className="py-2">PV</th>
                      </tr>
                    </thead>
                    <tbody className="font-display">
                      <tr className="border-b border-[rgb(var(--gilt-rgb))]/15">
                        <td className="py-2 pr-3 font-bold text-heading">Chefe</td>
                        <td className="py-2 pr-3">{initN ?? "—"}</td>
                        <td className="py-2 pr-3 text-amber-950/70">Habilidades próprias</td>
                        <td className="py-2">{pvN || "—"}</td>
                      </tr>
                      {partObjs.map((part, i) => (
                        <tr key={part.id} className="border-b border-[rgb(var(--gilt-rgb))]/15">
                          <td className="py-2 pr-3 font-bold text-heading">Extra {i + 1}</td>
                          <td className="py-2 pr-3">{initN !== null ? initN - 5 * (i + 1) : `–${5 * (i + 1)}`}</td>
                          <td className="py-2 pr-3">
                            <a href={`#${part.id}`} className={`hover:underline ${FOCUS}`}>{part.name}</a>
                          </td>
                          <td className="py-2">{pvN ? Math.floor(pvN * 0.4) : "40%"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="mt-3 text-sm text-amber-950/60">
                    A ordem das partes nos turnos extras é livre; cada uma age uma vez por rodada enquanto não for desabilitada.
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}