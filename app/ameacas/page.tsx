"use client";

import Link from "next/link";
import { useState, useMemo, useEffect, useRef } from "react";
import { Threat } from "@/types/threat";
import { threats } from "@/data/threats";
import ThemeToggle from "@/components/ThemeToggle";
import {
  FOCUS,
  READING_TEXT,
  SectionTitle,
  Paragraphs,
  RichText,
  EndFlourish,
  PageTitle,
  ResultsHeading,
  EmptyResults,
  ModalShell,
  CloseButton,
  ShareButton,
  SectionTabs,
  RulesModal,
  useRulesModal,
  useScrollSpy,
  useCenterInStrip,
  SiteFooter,
  SearchGlyph,
  OpenBookGlyph,
  type RuleChapter,
} from "@/components/Grimorio";
import { NdSeal, Labeled, StatPanel, AttackList, AbilityEntry, groupAbilities } from "@/components/Bestiario";

/* ------------------------------------------------------------------ */
/* Link direto: mantém o formato antigo (/ameacas#acacia), que já é    */
/* usado pela mesa do mestre para importar inimigos.                   */
/* ------------------------------------------------------------------ */

const createUrlSafeId = (text: string) => {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/\s+/g, "-");
};

/* ------------------------------------------------------------------ */
/* ND, papéis, tipos e tamanhos                                        */
/* ------------------------------------------------------------------ */

// "1/4" < "1/2" < 1 ... 20 < S < S+; valores estranhos ("-", "?") vão para o fim
const ndValue = (nd: string): number => {
  const v = String(nd).trim();
  if (v === "1/4") return 0.25;
  if (v === "1/2") return 0.5;
  if (v === "S") return 21;
  if (v === "S+") return 22;
  const n = Number(v);
  return Number.isFinite(n) ? n : 99;
};

const normalize = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

const PAPEIS = ["Solo", "Lacaio", "Especial", "Bando", "Enxame"];
const TIPOS: { label: string; match: string[] }[] = [
  { label: "Animal", match: ["animal"] },
  { label: "Construto", match: ["construto"] },
  { label: "Espírito", match: ["espirito"] },
  { label: "Humanoide", match: ["humanoide"] },
  { label: "Monstro", match: ["monstro"] },
  { label: "Morto-vivo", match: ["morto-vivo", "morta-viva"] },
];
const TAMANHOS = ["Minúsculo", "Pequeno", "Médio", "Grande", "Enorme", "Colossal"];

const tamanhoOf = (t: Threat) => (t.tamanho === "Média" ? "Médio" : t.tamanho);

type SortId = "nome" | "nd-asc" | "nd-desc";

type Filters = { papel: string[]; tipo: string[]; tamanho: string[] };
const EMPTY_FILTERS: Filters = { papel: [], tipo: [], tamanho: [] };


function FilterChips({
  title,
  options,
  selected,
  onToggle,
}: {
  title: string;
  options: string[];
  selected: string[];
  onToggle: (value: string) => void;
}) {
  return (
    <fieldset className="md:grid md:grid-cols-[7.5rem_1fr] md:items-baseline gap-3">
      <legend className="sr-only">{title}</legend>
      <p className="font-display text-sm font-bold text-[rgb(var(--gilt-rgb))] tracking-wide mb-2 md:mb-0" aria-hidden="true">
        {title}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {options.map((option) => {
          const active = selected.includes(option);
          return (
            <button
              key={option}
              type="button"
              aria-pressed={active}
              onClick={() => onToggle(option)}
              className={`rounded-sm border px-2.5 py-1 text-[0.95rem] transition-colors ${FOCUS} ${
                active
                  ? "border-[rgb(var(--gilt-rgb))] bg-[rgb(var(--gilt-rgb))]/20 text-amber-950 font-semibold"
                  : "border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-inset-rgb))]/60 text-amber-950/80 hover:border-[rgb(var(--gilt-rgb))]/60 hover:text-amber-950"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

const selectClass =
  "w-full font-display text-sm font-semibold tracking-wide px-3 py-3 rounded border bg-[rgb(var(--bg-card-rgb))] border-[rgb(var(--gilt-rgb))]/35 text-amber-950/85 hover:border-[rgb(var(--gilt-rgb))]/70 focus:outline-none focus:border-[rgb(var(--gilt-rgb))] transition-colors cursor-pointer";

/* ------------------------------------------------------------------ */
/* Regras de Ameaças (texto preservado)                                */
/* ------------------------------------------------------------------ */

const CHAPTERS: RuleChapter[] = [
  {
    id: "fichas-de-criaturas",
    chip: "Fichas",
    title: "Fichas de Criaturas",
    content: () => (
      <>
<div className="rules-entries space-y-6">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Nome & ND</h3>
                    <p>O nome e o nível de desafio (ND) da criatura. O ND funciona como o nível da criatura (mínimo 1). Criaturas de ND “S” e “S+” são casos especiais. Contam como ND 20, mas são ainda mais perigosas — os seres mais poderosos da Criação.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Tipo</h3>
                    <p>O tipo (e subtipo, quando houver) representa a natureza da criatura dentro do mundo e determina que efeitos podem afetá-la. Além disso, alguns tipos fornecem habilidades específicas.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Tamanho</h3>
                    <p>O tamanho determina o espaço que a criatura ocupa, seu alcance natural e seu modificador em Furtividade e manobras de combate. A Tabela 1-1 traz os modificadores por tamanho.</p>
                  </div>
                  <div className="rpg-frame rounded-sm overflow-x-auto not-italic text-base">
                    <table className="w-full min-w-max border-collapse">
                      <thead className="bg-[rgb(var(--bg-card-rgb))] text-amber-950/80 border-b-2 border-[rgb(var(--gilt-rgb))]/40">
                        <tr>
                          <th scope="col" className="font-display px-4 py-3 text-left text-xs sm:text-sm font-bold tracking-wide border-r border-[rgb(var(--gilt-rgb))]/25">
                            Categoria de Tamanho
                          </th>
                          <th scope="col" className="font-display px-4 py-3 text-left text-xs sm:text-sm font-bold tracking-wide border-r border-[rgb(var(--gilt-rgb))]/25">
                            Exemplos
                          </th>
                          <th scope="col" className="font-display px-4 py-3 text-center text-xs sm:text-sm font-bold tracking-wide border-r border-[rgb(var(--gilt-rgb))]/25">
                            Espaço Ocupado¹/<br/>Alcance Natural
                          </th>
                          <th scope="col" className="font-display px-4 py-3 text-center text-xs sm:text-sm font-bold tracking-wide">
                            Modificador de<br/>Furtividade/Manobras
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[rgb(var(--gilt-rgb))]/10 bg-[rgb(var(--bg-inset-rgb))] text-amber-950/85">
                        <tr className="bg-[rgb(var(--bg-inset-rgb))]">
                          <td className="px-4 py-3 font-bold border-r border-[rgb(var(--gilt-rgb))]/15 text-amber-950 text-left">Minúsculo</td>
                          <td className="px-4 py-3 border-r border-[rgb(var(--gilt-rgb))]/15 text-left">Falcão, rato, sílfide</td>
                          <td className="px-4 py-3 border-r border-[rgb(var(--gilt-rgb))]/15 text-center">1,5m</td>
                          <td className="px-4 py-3 text-center">+5/–5</td>
                        </tr>
                        <tr className="bg-[rgb(var(--bg-card-rgb))]/30">
                          <td className="px-4 py-3 font-bold border-r border-[rgb(var(--gilt-rgb))]/15 text-amber-950 text-left">Pequeno</td>
                          <td className="px-4 py-3 border-r border-[rgb(var(--gilt-rgb))]/15 text-left">Cão, goblin, hynne</td>
                          <td className="px-4 py-3 border-r border-[rgb(var(--gilt-rgb))]/15 text-center">1,5m</td>
                          <td className="px-4 py-3 text-center">+2/–2</td>
                        </tr>
                        <tr className="bg-[rgb(var(--bg-inset-rgb))]">
                          <td className="px-4 py-3 font-bold border-r border-[rgb(var(--gilt-rgb))]/15 text-amber-950 text-left">Médio</td>
                          <td className="px-4 py-3 border-r border-[rgb(var(--gilt-rgb))]/15 text-left">Humano, anão, elfo</td>
                          <td className="px-4 py-3 border-r border-[rgb(var(--gilt-rgb))]/15 text-center">1,5m</td>
                          <td className="px-4 py-3 text-center">0</td>
                        </tr>
                        <tr className="bg-[rgb(var(--bg-card-rgb))]/30">
                          <td className="px-4 py-3 font-bold border-r border-[rgb(var(--gilt-rgb))]/15 text-amber-950 text-left">Grande</td>
                          <td className="px-4 py-3 border-r border-[rgb(var(--gilt-rgb))]/15 text-left">Cavalo, ogro, serpe</td>
                          <td className="px-4 py-3 border-r border-[rgb(var(--gilt-rgb))]/15 text-center">3m</td>
                          <td className="px-4 py-3 text-center">–2/+2</td>
                        </tr>
                        <tr className="bg-[rgb(var(--bg-inset-rgb))]">
                          <td className="px-4 py-3 font-bold border-r border-[rgb(var(--gilt-rgb))]/15 text-amber-950 text-left">Enorme</td>
                          <td className="px-4 py-3 border-r border-[rgb(var(--gilt-rgb))]/15 text-left">Ente, gigante, hidra</td>
                          <td className="px-4 py-3 border-r border-[rgb(var(--gilt-rgb))]/15 text-center">4,5m</td>
                          <td className="px-4 py-3 text-center">–5/+5</td>
                        </tr>
                        <tr className="bg-[rgb(var(--bg-card-rgb))]/30">
                          <td className="px-4 py-3 font-bold border-r border-[rgb(var(--gilt-rgb))]/15 text-amber-950 text-left">Colossal</td>
                          <td className="px-4 py-3 border-r border-[rgb(var(--gilt-rgb))]/15 text-left">Colosso, dragão, kraken</td>
                          <td className="px-4 py-3 border-r border-[rgb(var(--gilt-rgb))]/15 text-center">9m</td>
                          <td className="px-4 py-3 text-center">–10/+10</td>
                        </tr>
                      </tbody>
                    </table>
                    <div className="bg-[rgb(var(--bg-card-rgb))] px-4 py-3 text-sm text-left text-amber-950/80 border-t border-[rgb(var(--gilt-rgb))]/25">
                      ¹Espaço ocupado pela criatura. “3m”, por exemplo, significa que a criatura ocupa um espaço de 3m x 3m, ou seja, 2x2 quadrados num mapa.
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Papel de Combate</h3>
                    <p className="mb-3">O papel de combate da criatura indica como ela deve ser usada pelo mestre. Existem três papéis: solo, lacaio e especial, cada um indicado por um ícone.</p>
                    <ul className="space-y-3 pl-4 border-l-2 border-[rgb(var(--gilt-rgb))]/40">
                      <li>
                        <strong className="text-amber-950">Solo.</strong> A criatura foi construída para enfrentar os personagens sozinha. Ela possui estatísticas equilibradas; em especial possui muitos pontos de vida, para garantir que o combate dure um tempo bom (por volta de 3 a 5 rodadas). Este papel é ocupado principalmente por grandes monstros e vilões.
                      </li>
                      <li>
                        <strong className="text-amber-950">Lacaio.</strong> A criatura foi construída para enfrentar os personagens em grandes quantidades. Assim, ao usar lacaios, normalmente você usará várias criaturas de ND menor que o nível do grupo, em vez de uma única criatura de ND igual ao nível do grupo. Por exemplo, um grupo de 5º nível pode enfrentar quatro lacaios de ND 1 (o que gera um encontro de ND 5). Lacaios possuem valores de ataque e dano mais altos, para garantir que continuem sendo um risco real para os personagens, mesmo considerando que seu ND será menor que o nível deles, mas menos pontos de vida, para serem derrotados rapidamente, mantendo o combate acelerado. Este papel é ocupado primariamente por humanoides e monstros pequenos.
                      </li>
                      <li>
                        <strong className="text-amber-950">Especial.</strong> A criatura possui diversas habilidades especiais e/ou foi feita para ser usada em situações fora de combate direto (por exemplo, para enganar ou roubar os personagens). Este papel é ocupado também por conjuradores ou líderes — criaturas cujas habilidades fortalecem outras, e consequentemente devem ser usadas em conjunto com lacaios.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Iniciativa & Percepção</h3>
                    <p>Os valores de Iniciativa e Percepção da criatura e quaisquer habilidades relacionadas a seus sentidos.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Defesa & Resistências</h3>
                    <p>A Defesa e os valores de Fortitude, Reflexos e Vontade da criatura, além de quaisquer habilidades especiais defensivas, como redução de dano.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Pontos de Vida</h3>
                    <p>O total de pontos de vida da criatura.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Deslocamento</h3>
                    <p>A quantidade de metros que a criatura consegue percorrer com uma ação de movimento (e, entre parênteses, a quantidade de quadrados de 1,5m). O número padrão é o deslocamento terrestre da criatura. Uma criatura pode possuir outras formas de deslocamento, como voo e natação.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Pontos de Mana</h3>
                    <p>A quantidade de PM que a criatura possui. A maior parte das criaturas não possui pontos de mana, pois gerenciar esse recurso para diversas fichas ao mesmo tempo seria bastante trabalhoso para o mestre. Via de regra, apenas conjuradores possuem PM. Caso a criatura não possua pontos de mana, esta linha não aparecerá.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Ações</h3>
                    <p>Todos os ataques e habilidades que a criatura pode fazer (e, entre parênteses, a ação necessária e seu custo em PM, se houver). Habilidades sem ação exigida são passivas (estão sempre ativas). Algumas habilidades terminam com o termo “recarga”. Nesse caso, sempre que usar a habilidade, a criatura precisará gastar a ação determinada, ou cumprir a condição descrita, antes de poder usá-la novamente.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Atributos</h3>
                    <p>Os valores de atributos da criatura. Algumas criaturas possuem um valor de atributo nulo (–). Nesse caso, a criatura não possui o atributo em questão e não pode usá-lo. Uma criatura com “For –” não pode exercer força física sobre o mundo; uma criatura com “Des –” não pode se mover e uma criatura com “Int –” não é capaz de pensar, agindo apenas conforme uma programação prévia.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Perícias</h3>
                    <p>Os valores totais das demais perícias da criatura (além de Iniciativa, Percepção, Fortitude, Reflexos e Vontade). Caso a criatura não possua outras perícias, esta linha não aparecerá. Assim como personagens, criaturas podem usar perícias que não exijam treinamento. Nesse caso, seu valor na perícia será igual à metade de seu ND + o atributo-chave da perícia.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Equipamento e Tesouro</h3>
                    <p>Itens utilizados pela criatura, se houver. Após os itens, a categoria de tesouro da criatura. Algumas criaturas possuem recursos que podem ser extraídos de seu corpo. Extrair um recurso exige uma hora de trabalho e um teste de Sobrevivência ou de um Ofício relacionado ao recurso (CD 15 + ND da criatura). Em caso de falha, os recursos são estragados.</p>
                  </div>
                </div>
      </>
    ),
  },
  {
    id: "tipos-de-criaturas",
    chip: "Tipos",
    title: "Tipos de Criaturas",
    content: () => (
      <>
<p className="">Todas as criaturas pertencem a um dos seguintes tipos, que também determinam habilidades inerentes.</p>
                
                <div className="rules-entries space-y-8">
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-heading tracking-wide mb-2">Animais</h3>
                    <p className="mb-3">A maior parte dos animais reais (cães, gatos, cavalos…) também existe em Arton. No entanto, a influência de forças mágicas e deuses caprichosos também provocou o surgimento de bestas espantosas. De lagartos-trovão a insetos gigantes, Arton é habitada por um sem número de feras fantásticas — que, no entanto, ainda são consideradas animais normais. Mesmo que tenham sido criadas por forças mágicas no passado, hoje elas se reproduzem e fazem parte do mundo natural.</p>
                    <p>De modo geral, animais são seres vivos sem inteligência suficiente para desenvolver um idioma (Int –5 ou –4) e sem habilidades sobrenaturais. Um animal inteligente ou com poderes mágicos é considerado um monstro, mas muitos animais têm habilidades “naturais” como venenos e toxinas, apêndices adaptados (tentáculos, ferrões, chifres) ou órgãos especializados, como estômagos enormes capazes de engolir e digerir criaturas de seu tamanho.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-heading tracking-wide mb-2">Construtos</h3>
                    <p className="mb-3">Objetos animados ou criaturas fabricadas artificialmente, seja por magia, seja por ciência. Normalmente, construtos não possuem inteligência real; em vez disso, são programados para realizar apenas certas tarefas (como proteger um lugar).</p>
                    <p>Construtos possuem as seguintes habilidades: visão no escuro; imunidade a cansaço, efeitos de metabolismo e veneno; não recuperam PV por descanso, e efeitos de cura e a perícia Cura não funcionam com eles — mas a perícia Ofício (artesão) pode ser usada no lugar dela com os mesmos efeitos.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-heading tracking-wide mb-2">Espíritos</h3>
                    <p>Seres nativos de outros Planos — dimensões muito além de Arton. Têm uma profunda conexão com as energias primais da Criação, desde os próprios elementos até as forças primordiais do Bem, do Mal, da Ordem e do Caos, passando por aspectos dos próprios deuses. Espíritos geralmente possuem visão no escuro, mas isso não é uma característica inerente do tipo.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-heading tracking-wide mb-2">Humanoides</h3>
                    <p>Este grupo inclui membros de raças que lembram os humanos, com a mesma anatomia básica. Têm cabeça, tronco, dois braços e duas pernas. Ou quase isso. Todos os humanoides são inteligentes, com sua próprias culturas e sociedades. Todo humanoide possui uma raça (como humano, anão etc.) ou subtipo (como gigante etc.).</p>
                  </div>

                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-heading tracking-wide mb-2">Monstros</h3>
                    <p>Dos majestosos dragões aos aberrantes lefeu, monstros são criaturas de anatomia estranha ou com habilidades mágicas. Muitos têm origem ligada à Tormenta, mesmo que não tenham características lefeu — a própria existência da Tempestade Rubra causa o surgimento de seres aberrantes. Outros, como dragões e entes, são criações dos deuses.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-heading tracking-wide mb-2">Mortos-Vivos</h3>
                    <p className="mb-3">Duvidosa “dádiva” oferecida por Tenebra e outros deuses, mortos-vivos são cadáveres animados por meio de energia negativa. A maior parte dos mortos-vivos perde toda e qualquer capacidade de pensar. Outros ficam insanos, presos a recordações passadas. Alguns poucos, porém, conservam — ou mesmo superam — a inteligência que tinham em vida.</p>
                    <p className="mb-3">Debates sobre a “moralidade” dos mortos-vivos são constantes. Muitas destas criaturas não são capazes de pensamento racional — portanto, não fazem escolhas boas ou más, só agem de acordo com as ordens de seus criadores. No entanto, quando não estão sob controle de alguém, sua tendência é atacar e devorar os vivos. Este é o caso de mortos-vivos encontrados em masmorras e lugares assombrados. Devotos de Tenebra e certos arcanistas, porém, argumentam que mortos-vivos deveriam ser empregados como soldados e força de trabalho, deixando os vivos livres para as artes e ciências.</p>
                    <p>Mortos-vivos possuem as seguintes habilidades: visão no escuro; imunidade a cansaço, efeitos de metabolismo, trevas e veneno; sofrem dano por efeitos mágicos de cura de luz (Von CD do efeito reduz à metade), e recuperam PV com dano de trevas.</p>
                  </div>
                </div>
      </>
    ),
  },
  {
    id: "habilidades-gerais",
    chip: "Habilidades Gerais",
    title: "Habilidades Gerais",
    content: () => (
      <>
<p className="">Estas são habilidades comuns a várias ameaças.</p>
                
                <div className="rules-entries space-y-6">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Agarrar Aprimorado</h3>
                    <p>Se a criatura acertar um ataque com uma arma natural (especificada na habilidade), poderá fazer a manobra agarrar com esta arma como uma ação livre. Enquanto está usando a arma natural para agarrar, a criatura não pode usá-la para desferir outros ataques. A descrição da habilidade pode limitar o tipo ou tamanho de criatura que pode ser agarrada desta forma e também descrever efeitos adicionais.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Ataque Furtivo</h3>
                    <p>A criatura é capaz de desferir ataques furtivos, como um ladino. Uma vez por rodada, ela causa a quantidade de dano adicional indicada com ataques corpo a corpo, ou à distância em alcance curto, contra alvos desprevenidos ou que ela esteja flanqueando. Se o ataque furtivo da ameaça tiver qualquer efeito adicional, ele também será descrito aqui.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Bando</h3>
                    <p>A criatura é formada por um grupo de indivíduos, geralmente seres do mesmo tipo, embora possam existir bandos mistos. Se um ataque do bando exceder a Defesa do inimigo por 10 ou mais, ele causa o dobro do dano. Se um ataque do bando errar, ele ainda assim causa metade do dano. Um bando é imune a manobras de combate e efeitos que afetam apenas uma criatura e não causam dano, mas tem vulnerabilidade a dano de área. Um personagem com o poder Trespassar que acerte a criatura pode usá-lo para fazer um ataque adicional contra ela (mas apenas uma vez por turno). Criaturas com esta habilidade possuem o ícone em sua linha de tipo.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Cura Acelerada</h3>
                    <p>No início de seu turno, a criatura recupera pontos de vida iguais ao seu valor de cura acelerada (por exemplo, 5 PV com cura acelerada 5). Se houver algum tipo de dano listado após uma barra, esta habilidade não recupera dano do tipo listado. Por exemplo, uma criatura com cura acelerada 10/ácido recupera 10 PV no início de seu turno, a menos que o dano tenha sido causado por ácido. Cura acelerada não cura perda de PV, apenas dano.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Derrubar</h3>
                    <p>Se a criatura acertar um ataque com uma arma (especificada na habilidade), poderá fazer a manobra derrubar com esta arma como uma ação livre. A descrição da habilidade pode limitar o tipo ou tamanho de criatura que pode ser derrubada desta forma e também descrever efeitos adicionais.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Deslocamento Especial</h3>
                    <p className="mb-3">A criatura possui um ou mais modos de deslocamento especiais, listados após seu deslocamento básico. Se não houver um deslocamento básico, a criatura só pode usar os modos especiais listados.</p>
                    <ul className="space-y-4 pl-4 border-l-2 border-[rgb(var(--gilt-rgb))]/40">
                      <li>
                        <strong className="text-amber-950">Escalada.</strong> Pode caminhar por superfícies verticais ou mesmo de cabeça para baixo. Isso segue as demais regras de movimento e é afetado pelas características da superfície (uma parede acidentada pode ser considerada terreno difícil, por exemplo). Uma criatura que esteja escalando e perca seu deslocamento de escalada ou a capacidade de realizar ações (como por ficar inconsciente ou paralisada) cai.
                      </li>
                      <li>
                        <strong className="text-amber-950">Escavação.</strong> Pode se mover sob terreno granular, como terra e areia (mas não rocha sólida). Após a passagem da criatura, o terreno atrás dela se fecha devido aos restos de material deixados para trás. Deslocamento de escavação pode ser afetado pelas características do solo: por exemplo, solo pedregoso pode ser considerado terreno difícil.
                      </li>
                      <li>
                        <strong className="text-amber-950">Natação.</strong> Pode se deslocar na água sem precisar fazer testes de Atletismo. Porém, assim como criaturas terrestres precisam de testes de Acrobacia e Atletismo em certas circunstâncias (como um terremoto), uma criatura com deslocamento de natação pode precisar desses testes em circunstâncias como correnteza forte ou redemoinho. A criatura pode respirar debaixo d'água, mas não fora dela, a menos que tenha outra forma de deslocamento. Ela pode falar e lançar magias debaixo d'água e não sofre as penalidades de –2 em testes de ataque e –5 em Percepção por estar submersa, nem a redução no dano de suas armas naturais. Para mais informações, veja "Personagens Submersos" em Tormenta20, p. 269.
                      </li>
                      <li>
                        <strong className="text-amber-950">Voo.</strong> Pode voar. Uma criatura com deslocamento de voo pode encerrar seu deslocamento em pleno ar. Uma criatura que esteja voando e perca seu deslocamento de voo ou a capacidade de realizar ações cai 150m por rodada. Uma criatura que esteja voando e sofra uma manobra derrubar bem-sucedida cai 1d6 x 1,5m antes de recuperar o voo.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Doença</h3>
                    <p>Um dos ataques da criatura transmite uma doença. Um personagem que sofra dano desse ataque deve passar num teste de Fortitude ou é contaminado. Uma vez que contraia a doença, o personagem não sofre efeitos adicionais por ser atingido novamente.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Engolir</h3>
                    <p>Se a ameaça começar seu turno agarrando uma criatura uma ou mais categorias de tamanho menor, poderá fazer um teste de agarrar contra ela. Se vencer, engole a criatura. Uma criatura engolida continua agarrada, fica cega, tem cobertura total contra efeitos vindos do lado de fora da ameaça (e vice-versa) e sofre o dano indicado no início de cada turno da ameaça. Ela pode escapar vencendo um teste de agarrar ou de Acrobacia contra o valor de agarrar da ameaça ou causando dano à ameaça até atingir o valor indicado (exceto quando descrito o contrário, o interior da ameaça tem todas as suas habilidades). Isso faz com que a ameaça regurgite todas as criaturas engolidas, que ficam caídas em espaços adjacentes desocupados na frente dela, e reinicia a contagem de dano. A menos que indicado o contrário, a ameaça só pode manter uma criatura engolida por vez.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Enxame</h3>
                    <p>A criatura é um aglomerado de seres menores que agem em conjunto. Pode entrar no espaço ocupado por um personagem e, no fim de seu turno, causa um efeito (geralmente dano) indicado em sua descrição a qualquer personagem em seu espaço, automaticamente. Um enxame é imune a manobras de combate e efeitos que afetam apenas uma criatura e não causam dano, mas tem vulnerabilidade a dano de área. Além disso, sofre apenas metade do dano de ataques com armas. Estar dentro de um enxame conta como condição ruim para lançar magias. Enxames possuem o ícone em sua linha de tipo.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Evasão</h3>
                    <p>Quando sofre um efeito que permite um teste de Reflexos para reduzir o dano à metade, a criatura não sofre dano algum se passar. Ela ainda sofre dano normal se falhar no teste de Reflexos. Esta habilidade exige liberdade de movimentos; a criatura não pode usá-la se estiver de armadura pesada ou imóvel.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Evasão Aprimorada</h3>
                    <p>Como Evasão, mas, se a criatura falhar no teste de Reflexos, sofre apenas metade do dano.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Familiar</h3>
                    <p>A criatura pode ser invocada como um familiar. Veja o poder Familiar.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Faro</h3>
                    <p>A criatura tem olfato apurado. Contra inimigos que não possa ver, ela não fica desprevenida e camuflagem total lhe causa apenas 20% de chance de falha em alcance curto.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Fortificação</h3>
                    <p>A criatura tem uma chance (indicada por uma porcentagem) de ignorar o dano adicional de acertos críticos e ataques furtivos. Jogue 1d100 sempre que a criatura sofrer um acerto crítico ou ataque furtivo. Se o resultado for igual ou menor que seu valor de fortificação, a criatura ignora o dano adicional do ataque, exatamente como se tivesse Imunidade a esse efeito.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Imunidade</h3>
                    <p>A criatura é imune a um tipo de efeito ou outro elemento (como um tipo de dano, uma condição ou uma habilidade). Ela não sofre nenhuma consequência direta daquilo contra a qual é imune. Ela ainda pode ser afetada indiretamente — por exemplo, uma criatura imune a efeitos mágicos ainda é afetada por terreno difícil criado por magias. Imunidade a acertos críticos e/ou ataques furtivos os transforma em acertos normais.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Incorpóreo</h3>
                    <p>A criatura não tem corpo físico. Só pode ser afetada por armas e efeitos mágicos ou outras criaturas incorpóreas. Ela pode atravessar objetos sólidos, mas não manipulá-los, e tem Força nula.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Magias</h3>
                    <p className="mb-3">A criatura lança magias. A descrição da habilidade indica o nível e classe de conjurador da criatura, a CD para resistir às suas magias e seu limite de PM (se nenhum limite for indicado, use o ND da criatura). A criatura segue todas as regras de magias, bem como as regras e limitações específicas de sua classe (por exemplo, se lança magias como um bruxo, ela possui um foco arcano e deve empunhá-lo). Considere que a criatura tem todos os componentes materiais para suas magias. Além disso, a habilidade também apresenta regras específicas das magias da criatura. Algumas criaturas possuem um tipo de conjurador (arcano ou divino) em vez de uma classe. Neste caso, suas magias são do tipo indicado, mas ela não sofre nenhuma limitação específica de classe.</p>
                    <p>Criaturas com a habilidade Magias possuem uma lista de magias. Esta lista é apresentada para conveniência do mestre e descreve as magias mais comumente conhecidas pela criatura, descritas na forma como ela costuma lançá-las. Ela pode lançar essas magias em outras versões (dentro de seu nível de conjurador) e, a critério do mestre, pode conhecer magias diferentes.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Maior que a morte</h3>
                    <p>Enquanto tiver pelo menos metade de seus PV, a criatura é imune a habilidades de "morte instantânea". Isso inclui efeitos que reduzem seus PV a 0 ou menos instantaneamente (como Assassino Fantasmagórico), que aprisionam ou destroem sua alma ou corpo (como Roubar a Alma e Buraco Negro) e similares. O mestre tem a palavra final se um efeito é ou não de morte instantânea. A criatura ainda pode ser reduzida a 0 PV ou menos por dano ou perda de vida.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Natureza Vegetal</h3>
                    <p>A criatura é um vegetal senciente, ou possui traços vegetais em sua fisiologia. Ela é imune a atordoamento e metamorfose, mas é afetada especificamente por efeitos que afetem plantas monstruosas. No caso de magias sem teste de resistência, ela tem direito a um teste de Fortitude (CD da magia) para evitar o efeito.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Parceiro</h3>
                    <p>A criatura pode ser empregada como um parceiro.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Percepção às Cegas</h3>
                    <p>A criatura usa sentidos diferentes da visão (como radar, sonar, sensibilidade a vibrações etc.). Efeitos relacionados à visão, como escuridão e invisibilidade, não a afetam. Ela pode fazer testes de Percepção para observar usando estes sentidos, em vez da visão. Esta habilidade tem alcance curto (a menos que especificado em contrário).</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Redução de Dano (RD)</h3>
                    <p>A criatura ignora parte do dano que sofre. Por exemplo, se uma criatura com RD 5 sofre um ataque que causa 8 pontos de dano, perde apenas 3 PV. A redução pode ser contra um ou mais tipos de dano específicos. Assim, uma criatura com redução de fogo 10 ignora 10 pontos de dano de fogo, mas sofre dano de outros tipos normalmente. Caso haja um ou mais tipos de dano listados após uma barra, a RD não se aplica àqueles tipos. Por exemplo, uma criatura com RD 10/mágico ignora 10 pontos de dano de todos os ataques que sofrer — exceto dano causado por habilidades e armas mágicas.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Resistência a &lt;Efeito&gt;</h3>
                    <p>A criatura recebe um bônus em testes de resistência contra efeitos do tipo especificado. Por exemplo, resistência a magia +2 fornece +2 em testes de Fortitude, Reflexos e Vontade contra efeitos mágicos.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Sensibilidade a Luz</h3>
                    <p>A criatura é suscetível a luz. Quando exposta à luz do sol ou similar, ela fica ofuscada.</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Visão na Penumbra</h3>
                    <p>A criatura enxerga em escuridão leve em alcance curto (exceto mágica). Ela ignora camuflagem leve por esse tipo de escuridão (veja Tormenta20, p. 238).</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Visão no Escuro</h3>
                    <p>A criatura enxerga em escuridão total em alcance curto (exceto mágica). Ela ignora camuflagem total por esse tipo de escuridão (veja Tormenta20, p. 238).</p>
                  </div>

                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-1.5">Vulnerabilidade a &lt;Efeito&gt;</h3>
                    <p>A criatura sofre +50% de dano ou de perda de vida (conforme apropriado) de um tipo ou característica específicos. Por exemplo, se uma criatura com vulnerabilidade a frio sofre um ataque que causa 15 pontos de dano de frio, ela sofre 22 pontos de dano (15 x 1,5 = 22).</p>
                  </div>

                </div>
      </>
    ),
  },
  {
    id: "aspectos-e-avatares",
    chip: "Aspectos",
    title: "Aspectos e Avatares",
    content: () => (
      <>
<div className="space-y-4">
          <p>Dispondo de tantos devotos em todos os pontos de Arton, pode parecer estranho que os deuses necessitem de ainda mais agentes para cuidar de seus assuntos. A verdade é que nem todas as tarefas divinas cabem a servos mortais — algumas, por demandar muito, e outras, pouco.</p>
          <p>As mais poderosas criaturas a serviço dos deuses são seus avatares. Um avatar é a versão encarnada de uma divindade, uma parte de sua essência. Equiparamse, em poder, aos maiores heróis de Arton. Mas a manifestação de um avatar é evento raro, reservado apenas a situações extremas — porque um deus investe neles parte significativa de sua força vital, e sua eventual perda pode enfraquecer a própria divindade. A queda de Glórienn e a derrota de seu avatar nas mãos de Thwor Ironfist não foram eventos sem ligação.</p>
          <p>Quando um servo mortal não basta e a convocação de um avatar seria imprudente, entram em cena os aspectos dos deuses. Assim como um avatar, um aspecto é a encarnação de sua divindade, mas usando uma quantidade de poder muito menor. Em geral são invocados por curtos períodos para realizar tarefas simples, porém importantes — tipicamente lutar. Um aspecto pode surgir, por exemplo, atendendo à súplica de um clérigo durante um combate atroz.</p>
          <p>Embora alguns estudiosos os descrevam como "avatares menores", isso não é totalmente correto. Um aspecto dos deuses é, em quase todos os sentidos, uma criatura mortal de existência temporária. Tem a mesma aparência da divindade original (ou uma de suas aparências), mas pode apresentar pequenas diferenças; ou estar totalmente disfarçado, conforme o propósito da missão. Ao contrário de avatares, um deus pode manifestar quantos aspectos quiser (mas é raro designar mais de um para cada tarefa).</p>
          <p>Aspectos normalmente têm tamanho humano, embora alguns sejam maiores. Usam vestes e equipamentos mundanos (mas frequentemente de qualidade superior) que desaparecem quando afastados do aspecto por mais de um dia.</p>
          <p>Aspectos podem se manifestar naturalmente durante eventos grandiosos — por exemplo, uma batalha entre exércitos de devotos —, ou então ser invocados a partir de rituais complexos. Diferente de outras criaturas conjuradas, um aspecto não obedece necessariamente a seu invocador; ele o faz apenas se assim quiser, agindo conforme seus próprios objetivos.</p>
          <p>A personalidade dos aspectos é um tópico muito intrigante. Eles pensam e agem como seus deuses originais, mas são mais limitados em pensamento, e muito exagerados em comportamento — chegam a ser quase caricaturas. Um aspecto de Arsenal pode se portar como um guerreiro feroz e descuidado, sem a inteligência estratégica do Deus da Guerra. Um aspecto de Khalmyr pode ser um anão paladino de mente estreita, atacando qualquer monstro à primeira vista, e assim por diante. Talvez por sua existência tão breve, aspectos são muito afoitos, impetuosos, ansiosos para agir. E podem, sim, cometer erros.</p>
          <p><strong className="text-heading font-semibold">Outros Aspectos. </strong>Os aspectos apresentados aqui, e também em outros grupos, são apenas aqueles mais comumente manifestados em situações de batalha. Uma mesma divindade pode ter aspectos muito diferentes. O mestre é livre para construir quaisquer NPCs ou criaturas que julgar interessantes, conforme a personalidade e os objetivos de cada deus.</p>
      </div>
      </>
    ),
  },
  {
    id: "invocando-aspectos",
    chip: "Invocando Aspectos",
    title: "Invocando Aspectos",
    content: () => (
      <>
<div className="space-y-4">
          <p>Sob certas condições, é possível que um devoto consiga invocar um aspecto na esperança de que ele possa auxiliá-lo. Essa é uma tarefa complexa, que exige habilidade e recursos, e nem sempre tem o resultado esperado.</p>
          <p>Invocar um aspecto é um ritual especial, que só pode ser realizado por um devoto da divindade em questão que seja treinado em Religião e tenha o poder Celebrar Ritual. Para realizar o ritual, o celebrante deve gastar 1 hora, 10 PM e T$ 3.000 em materiais litúrgicos apropriados à divindade. Então deve passar em um teste de Religião (CD 25 + ND do aspecto invocado). Ao executar o ritual, o celebrante pode empregar até três auxiliares, que não precisam ser devotos. Cada auxiliar faz um teste de Religião para ajudar (Tormenta20, p. 221) o teste do celebrante e, se for devoto da divindade em questão, reduz o custo do ritual em –1 PM.</p>
          <p>Em um ritual bem-sucedido, o aspecto é invocado. Sua atitude inicial depende da divindade que ele representa e fica a critério do mestre. Da mesma forma, o tempo de permanência do aspecto depende da capacidade do celebrante em persuadilo a ajudar.</p>
          <p>Um ritual falho não causa maiores problemas, além do gasto dos PM e dos materiais. Entretanto, em um resultado 1 natural no teste de Religião, o ritual foi um desastre: o celebrante pode inadvertidamente ter ofendido o seu deus ou invocado outro aspecto (que será hostil ao celebrante e a seus aliados).</p>
          <p>A critério do mestre, um deus pode exigir custos específicos para o ritual (que serão de conhecimento do celebrante). Deuses malignos, em especial, podem exigir sacrifícios em troca de sua atenção.</p>
      </div>
      </>
    ),
  },
  {
    id: "avatares-e-aspectos",
    chip: "Avatares",
    title: "Aspectos e Avatares",
    content: () => (
      <>
<div className="space-y-4">
          <p>Cada deus do Panteão tem apenas um avatar — uma forma poderosa, que a divindade utiliza para descer ao mundo material e lidar com grandes problemas e crises. Glórienn veio em forma de avatar para enfrentar Thwor Khoshkothruk, Megalokk enviou um avatar (o dragão Morte Branca) para devastar o Reino das Torres em Moreania. O avatar pode surgir com diferentes formas físicas, mas suas capacidades e poder são constantes. O avatar é uma materialização de todas as facetas do deus. Essencialmente, uma versão muito menos poderosa (mas ainda magnífica) da própria divindade.</p>
          <p>Já aspectos são partes de deuses. Alguns podem ser versões da representação típica do deus — Khalmyr enviou um aspecto para guiar a Paladina em Nova Malpetrim. Outros podem ter formas totalmente diversas: Khalmyr pode surgir na forma de um cubo flutuando no ar, de um juiz com um púlpito, de pura luz radiante... Outros ainda podem ou não lembrar fisicamente as representações da divindade, mas são a encarnação de apenas uma de suas facetas. Por exemplo, quando Khalmyr se manifesta na forma de um cubo, ele é apenas ordem e simetria, não justiça ou bondade.</p>
          <p>Aspectos podem ter autonomia e consciência plenas (às vezes até parecendo diferir do deus), ou podem ser conceitos materializados, incapazes de tomar decisões ou mesmo agir fora de seu escopo. Diz-se que Keenn, o antigo Deus da Guerra, surgiu na forma de um aspecto para uma clériga na estrada. O aspecto era um pistoleiro que estava lá apenas para cobrar de sua devota um preço alto — a perda de um olho — pelas façanhas que ela pretendia realizar. O aspecto tinha seu próprio nome e comportamento, mas não podia fazer nada exceto encontrá-la na estrada e arrancar seu olho.</p>
          <p>Por isso, embora avatares sejam sempre poderosos, aspectos variam muito em poder. Um mero mascate pode ser um aspecto de Nimb; um pássaro flamejante capaz de imensa destruição pode ser um aspecto de Thyatis. Tudo depende do propósito do aspecto e da(s) faceta(s) do deus que ele personifica.</p>
          <p>A única constante é: quando o aspecto de um deus está presente, coisas extraordinárias tendem a acontecer...</p>
      </div>
      </>
    ),
  },
];

const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

type SectionId = "ficha" | "acoes" | "pericias" | "tesouro" | "descricao";

const PAGE_SIZE = 60;

export default function AmeacasPage() {
  const [selectedThreat, setSelectedThreat] = useState<Threat | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTema, setSelectedTema] = useState("");
  const [ndMin, setNdMin] = useState("");
  const [ndMax, setNdMax] = useState("");
  const [sortBy, setSortBy] = useState<SortId>("nome");
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const rules = useRulesModal(CHAPTER_IDS);

  const bodyRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);

  /* ----- Link direto (/ameacas#id), inclusive voltar/avançar ----- */
  useEffect(() => {
    const fromHash = () => {
      const hash = decodeURIComponent(window.location.hash.replace("#", ""));
      if (!hash || CHAPTER_IDS.includes(hash)) {
        setSelectedThreat(null);
        return;
      }
      setSelectedThreat(threats.find((t) => createUrlSafeId(t.id) === hash) ?? null);
    };
    fromHash();
    window.addEventListener("popstate", fromHash);
    return () => window.removeEventListener("popstate", fromHash);
  }, []);

  const openThreat = (threat: Threat) => {
    setSelectedThreat(threat);
    window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}#${createUrlSafeId(threat.id)}`);
    bodyRef.current?.scrollTo({ top: 0 });
  };

  const closeThreat = () => {
    setSelectedThreat(null);
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
  };

  /* ----- Opções dos filtros ----- */
  const ndOptions = useMemo(
    () => Array.from(new Set(threats.map((t) => String(t.nd)))).filter((nd) => ndValue(nd) < 99).sort((a, b) => ndValue(a) - ndValue(b)),
    []
  );
  const temas = useMemo(
    () => Array.from(new Set(threats.map((t) => t.tema || "Desconhecido"))).sort((a, b) => a.localeCompare(b, "pt-BR")),
    []
  );

  const toggleFilter = (key: keyof Filters, value: string) =>
    setFilters((prev) => ({
      ...prev,
      [key]: prev[key].includes(value) ? prev[key].filter((v) => v !== value) : [...prev[key], value],
    }));

  const activeFilterCount =
    filters.papel.length + filters.tipo.length + filters.tamanho.length + (ndMin ? 1 : 0) + (ndMax ? 1 : 0);

  const clearFilters = () => {
    setFilters(EMPTY_FILTERS);
    setNdMin("");
    setNdMax("");
  };

  /* ----- Busca: nome, tipo, tamanho, ND e origem (sem a descrição) ----- */
  const filteredThreats = useMemo(() => {
    const term = normalize(searchTerm.trim());
    const min = ndMin ? ndValue(ndMin) : -Infinity;
    const max = ndMax ? ndValue(ndMax) : Infinity;
    const list = threats.filter((t) => {
      if (term) {
        const hay = normalize([t.name, t.tipo, t.tamanho, String(t.nd), t.origin || "", t.tema || ""].join(" "));
        if (!hay.includes(term)) return false;
      }
      if (selectedTema && (t.tema || "Desconhecido") !== selectedTema) return false;
      const v = ndValue(String(t.nd));
      if ((ndMin || ndMax) && (v < min || v > max)) return false;
      if (filters.papel.length > 0) {
        const papel = normalize(t.papel || "");
        if (!filters.papel.some((p) => papel.includes(normalize(p)))) return false;
      }
      if (filters.tipo.length > 0) {
        const tipo = normalize(t.tipo || "");
        const wanted = TIPOS.filter((x) => filters.tipo.includes(x.label)).flatMap((x) => x.match);
        if (!wanted.some((w) => tipo.startsWith(w))) return false;
      }
      if (filters.tamanho.length > 0 && !filters.tamanho.includes(tamanhoOf(t))) return false;
      return true;
    });
    const byName = (a: Threat, b: Threat) => a.name.localeCompare(b.name, "pt-BR");
    if (sortBy === "nd-asc") return list.sort((a, b) => ndValue(String(a.nd)) - ndValue(String(b.nd)) || byName(a, b));
    if (sortBy === "nd-desc") return list.sort((a, b) => ndValue(String(b.nd)) - ndValue(String(a.nd)) || byName(a, b));
    return list.sort(byName);
  }, [searchTerm, selectedTema, ndMin, ndMax, filters, sortBy]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [searchTerm, selectedTema, ndMin, ndMax, filters, sortBy]);

  const visibleThreats = filteredThreats.slice(0, visibleCount);
  const hasMore = visibleCount < filteredThreats.length;

  // Carrega o próximo lote sozinho quando o fim da lista aparece na tela
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || !hasMore) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setVisibleCount((c) => c + PAGE_SIZE);
      },
      { rootMargin: "600px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, visibleCount]);

  /* ----- Navegação dentro do modal ----- */
  const index = selectedThreat ? filteredThreats.findIndex((t) => t.id === selectedThreat.id) : -1;
  const prevThreat = index > 0 ? filteredThreats[index - 1] : null;
  const nextThreat = index >= 0 && index < filteredThreats.length - 1 ? filteredThreats[index + 1] : null;

  useEffect(() => {
    if (!selectedThreat) return;
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "SELECT", "TEXTAREA"].includes(target.tagName)) return;
      if (e.key === "ArrowLeft" && prevThreat) openThreat(prevThreat);
      if (e.key === "ArrowRight" && nextThreat) openThreat(nextThreat);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const sections: { id: SectionId; label: string; short?: string }[] = selectedThreat
    ? [
        { id: "ficha", label: "Ficha" },
        { id: "acoes", label: "Ações" },
        ...(selectedThreat.pericias.length > 0 || selectedThreat.equipamentos.length > 0
          ? [{ id: "pericias" as SectionId, label: "Perícias e equipamento", short: "Perícias" }]
          : []),
        { id: "tesouro", label: "Tesouro" },
        ...(selectedThreat.description ? [{ id: "descricao" as SectionId, label: "Descrição" }] : []),
      ]
    : [];

  const spy = useScrollSpy(bodyRef, sections.map((s) => s.id), "sec-", !!selectedThreat);
  useCenterInStrip(stripRef, `tab-${spy.current}`);

  const t = selectedThreat;

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">

      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      {/* Cabeçalho */}
      <header className="relative z-10 w-full px-4 py-4 sm:p-6 border-b-4 border-double border-[rgb(var(--gilt-rgb))]/40 bg-[rgb(var(--bg-card-rgb))]/90 backdrop-blur-md shadow-sm font-serif">
        <div className="w-full sm:px-4 flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4">
          <Link href="/" className="inline-block group">
            <span
              className="block font-display text-3xl sm:text-4xl font-bold tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-b from-red-700 via-red-800 to-red-950 drop-shadow-sm transition-all group-hover:brightness-125"
              style={{ textShadow: "0 1px 2px rgba(var(--bg-rgb),0.1)" }}
            >
              a-Tormenta
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <nav aria-label="Navegação" className="font-display flex items-center gap-3 text-sm font-bold tracking-widest uppercase">
              <Link href="/" className="text-amber-950/70 hover:text-amber-950 transition-colors">Início</Link>
              <span className="text-[rgb(var(--gilt-rgb))]/60" aria-hidden="true">/</span>
              <span className="text-heading" aria-current="page">Ameaças</span>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="relative z-10 w-full px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Ameaças</PageTitle>
        <p className={`-mt-4 mb-8 max-w-[68ch] italic text-amber-950/80 ${READING_TEXT}`}>
          As seções a seguir trazem criaturas para o mestre usar como inimigos. As seções são divididas por temas, para ajudar o mestre na seleção dos adversários. Porém, o mestre é livre para misturar os grupos!
        </p>

        {/* Barra: busca, tema e regras */}
        <div className="mb-3 flex flex-col md:flex-row gap-3 w-full">
          <div className="relative flex-1">
            <label htmlFor="busca-ameacas" className="sr-only">Buscar ameaça</label>
            <input
              id="busca-ameacas"
              type="text"
              placeholder="Buscar por nome, tipo, tamanho, ND ou origem..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-5 pr-12 py-3 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/35 rounded text-base text-amber-950/90 placeholder-amber-900/45 focus:outline-none focus:border-[rgb(var(--gilt-rgb))] focus:ring-1 focus:ring-[rgb(var(--accent-rgb))]/50 transition-colors"
            />
            {searchTerm ? (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                aria-label="Limpar busca"
                className={`absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full text-amber-950/60 hover:text-amber-950 ${FOCUS}`}
              >
                ×
              </button>
            ) : (
              <SearchGlyph className="absolute right-4 top-1/2 -translate-y-1/2 text-[rgb(var(--gilt-rgb))]/70" />
            )}
          </div>
          <div className="flex gap-3">
            <label htmlFor="filtro-tema" className="sr-only">Tema</label>
            <select
              id="filtro-tema"
              value={selectedTema}
              onChange={(e) => setSelectedTema(e.target.value)}
              className={`${selectClass} flex-1 md:flex-none md:w-60 !px-4`}
            >
              <option value="">Todos os temas</option>
              {temas.map((tema) => (
                <option key={tema} value={tema}>{tema}</option>
              ))}
            </select>
            <button type="button" onClick={rules.openRules} className={`rpg-btn shrink-0 px-4 py-3 text-sm ${FOCUS}`}>
              <OpenBookGlyph className="text-[rgb(var(--gilt-rgb))]" />
              Ler regras
            </button>
          </div>
        </div>

        {/* Filtros do mestre */}
        <div className="mb-8 rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/50">
          <button
            type="button"
            aria-expanded={filtersOpen}
            aria-controls="filtros-ameacas"
            onClick={() => setFiltersOpen((o) => !o)}
            className={`md:hidden w-full flex items-center justify-between gap-3 px-4 py-3 font-display text-sm font-bold tracking-wide ${FOCUS}`}
          >
            <span className="flex items-center gap-2">
              Filtros e ordem
              {activeFilterCount > 0 && <span className="rpg-seal !w-6 !h-6 text-xs">{activeFilterCount}</span>}
            </span>
            <span className={`text-xs transition-transform ${filtersOpen ? "rotate-180" : ""}`} aria-hidden="true">▼</span>
          </button>

          <div id="filtros-ameacas" className={`${filtersOpen ? "block" : "hidden"} md:block px-4 pb-4 pt-4 md:p-5 space-y-3 border-t md:border-t-0 border-[rgb(var(--gilt-rgb))]/20`}>
            <div className="md:grid md:grid-cols-[7.5rem_1fr] md:items-center gap-3">
              <p className="font-display text-sm font-bold text-[rgb(var(--gilt-rgb))] tracking-wide mb-2 md:mb-0">Nível de Desafio</p>
              <div className="flex flex-wrap items-center gap-2">
                <label htmlFor="nd-min" className="sr-only">ND mínimo</label>
                <select id="nd-min" value={ndMin} onChange={(e) => setNdMin(e.target.value)} className={`${selectClass} !w-auto !py-1.5`}>
                  <option value="">De qualquer</option>
                  {ndOptions.map((nd) => (
                    <option key={nd} value={nd}>ND {nd}</option>
                  ))}
                </select>
                <span className="text-amber-950/60">até</span>
                <label htmlFor="nd-max" className="sr-only">ND máximo</label>
                <select id="nd-max" value={ndMax} onChange={(e) => setNdMax(e.target.value)} className={`${selectClass} !w-auto !py-1.5`}>
                  <option value="">Qualquer</option>
                  {ndOptions.map((nd) => (
                    <option key={nd} value={nd}>ND {nd}</option>
                  ))}
                </select>
                <span className="hidden sm:inline-block w-px h-6 bg-[rgb(var(--gilt-rgb))]/25 mx-2" aria-hidden="true" />
                <label htmlFor="ordem" className="font-display text-sm font-bold text-[rgb(var(--gilt-rgb))] tracking-wide">Ordem</label>
                <select id="ordem" value={sortBy} onChange={(e) => setSortBy(e.target.value as SortId)} className={`${selectClass} !w-auto !py-1.5`}>
                  <option value="nome">Nome</option>
                  <option value="nd-asc">ND, do menor</option>
                  <option value="nd-desc">ND, do maior</option>
                </select>
              </div>
            </div>
            <FilterChips title="Papel" options={PAPEIS} selected={filters.papel} onToggle={(v) => toggleFilter("papel", v)} />
            <FilterChips title="Tipo" options={TIPOS.map((x) => x.label)} selected={filters.tipo} onToggle={(v) => toggleFilter("tipo", v)} />
            <FilterChips title="Tamanho" options={TAMANHOS} selected={filters.tamanho} onToggle={(v) => toggleFilter("tamanho", v)} />
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={clearFilters}
                className={`font-display text-sm font-bold text-amber-950/70 hover:text-amber-950 underline decoration-dotted underline-offset-4 ${FOCUS}`}
              >
                Limpar filtros
              </button>
            )}
          </div>
        </div>

        <ResultsHeading>{filteredThreats.length} {filteredThreats.length === 1 ? "Ameaça Encontrada" : "Ameaças Encontradas"}</ResultsHeading>

        {filteredThreats.length === 0 ? (
          <EmptyResults>Nenhuma Ameaça encontrada nos registros.</EmptyResults>
        ) : (
          <>
            <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-3 sm:gap-4">
              {visibleThreats.map((threat) => (
                <li key={threat.id}>
                  <button
                    type="button"
                    id={createUrlSafeId(threat.id)}
                    onClick={() => openThreat(threat)}
                    className={`group card-grain relative w-full h-full text-left rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-card-rgb))] p-2.5 flex gap-3 transition-all hover:border-[rgb(var(--gilt-rgb))]/70 hover:shadow-[0_8px_26px_rgba(var(--accent-rgb),0.22)] ${FOCUS}`}
                  >
                    {/* Retrato */}
                    <span className="rpg-arch relative shrink-0 w-[5.5rem] h-[7rem] bg-[rgb(var(--portrait-rgb))] overflow-hidden flex items-end justify-center">
                      {threat.image ? (
                        <img
                          src={threat.image}
                          alt=""
                          loading="lazy"
                          className="w-full h-full object-cover object-top mix-blend-multiply transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <span className="self-center font-display text-4xl font-bold text-[rgb(60,55,50)]/25">{threat.name.charAt(0)}</span>
                      )}
                    </span>

                    {/* Identidade e números */}
                    <span className="relative z-[2] min-w-0 flex-1 flex flex-col">
                      <span className="flex items-start gap-2">
                        <span className="min-w-0 flex-1">
                          <span className="block font-display text-base font-bold leading-snug text-amber-950 group-hover:text-heading transition-colors line-clamp-2">
                            {threat.name}
                          </span>
                          <span className="block text-sm text-amber-950/65 leading-snug truncate">{threat.tipo}</span>
                          <span className="block text-sm text-amber-950/65 leading-snug truncate">
                            {[tamanhoOf(threat), threat.papel].filter(Boolean).join(", ")}
                          </span>
                        </span>
                        <NdSeal nd={String(threat.nd)} />
                      </span>

                      <span className="mt-auto pt-2 flex items-end gap-3">
                        <Labeled label="Defesa">
                          <span className="rpg-shield"><span>{threat.defesa}</span></span>
                        </Labeled>
                        <Labeled label="PV">
                          <span className="rpg-gem !w-auto min-w-[2.25rem] px-1.5 !rounded-full">{threat.pv}</span>
                        </Labeled>
                        {threat.pm != null && (
                          <Labeled label="PM">
                            <span className="rpg-gem gem-mana !w-auto min-w-[2.25rem] px-1.5">{threat.pm}</span>
                          </Labeled>
                        )}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            {hasMore && (
              <div ref={sentinelRef} className="flex flex-col items-center gap-3 mt-10">
                <p className="text-sm text-amber-950/60">
                  Mostrando {visibleThreats.length} de {filteredThreats.length}
                </p>
                <button
                  type="button"
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  className={`rpg-btn px-6 py-2.5 text-sm ${FOCUS}`}
                >
                  Carregar mais ameaças
                </button>
              </div>
            )}
          </>
        )}
      </main>

      {/* ================= Modal: Regras de Ameaças ================= */}
      {rules.open && (
        <RulesModal
          title="Regras de Ameaças"
          chapters={CHAPTERS}
          initialChapter={rules.initialChapter}
          onChapter={rules.onChapter}
          onClose={rules.closeRules}
        />
      )}

      {/* ================= Modal: Ficha da ameaça ================= */}
      {t && (
        <ModalShell
          labelledBy="ameaca-titulo"
          onClose={closeThreat}
          wide
          bodyRef={bodyRef}
          header={
            <>
              <div className="flex items-start gap-3 sm:gap-4 px-4 pt-4 pb-2 md:px-8 md:pt-6">
                <NdSeal nd={String(t.nd)} size="lg" />
                <div className="min-w-0 flex-1">
                  <h2
                    id="ameaca-titulo"
                    className="font-display text-xl sm:text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-amber-700 via-red-800 to-amber-950 tracking-wider uppercase leading-tight"
                  >
                    {t.name}
                  </h2>
                  <p className="mt-1 font-serif text-sm sm:text-base text-amber-950/80">
                    {[t.tipo, tamanhoOf(t), t.papel].filter(Boolean).join(", ")}
                  </p>
                  <p className="font-display mt-0.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[rgb(var(--gilt-rgb))]">
                    {t.origin || "Desconhecida"}
                    {t.tema && t.tema !== t.origin ? ` / ${t.tema}` : ""}
                  </p>
                </div>
                <ShareButton title={t.name} />
                <CloseButton onClick={closeThreat} />
              </div>
              <SectionTabs
                items={sections}
                current={spy.current}
                onSelect={(id) => spy.goTo(id)}
                idPrefix="tab-"
                stripRef={stripRef}
                label="Seções da ficha"
              />
            </>
          }
        >
          <div className="px-4 py-6 sm:px-6 md:px-8 md:py-8 lg:grid lg:grid-cols-[21rem_minmax(0,1fr)] lg:gap-8 lg:items-start">
            {/* ---------- Ficha (fixa ao lado no computador) ---------- */}
            <section id="sec-ficha" className="lg:sticky lg:top-0 mb-10 lg:mb-0">
              <StatPanel
                defesa={t.defesa}
                pv={t.pv}
                pm={t.pm}
                iniciativa={t.iniciativa}
                percepcao={t.percepcao}
                fort={t.fort}
                refl={t.ref}
                von={t.von}
                atributos={[t.for, t.des, t.con, t.int, t.sab, t.car]}
                deslocamento={t.deslocamento}
                resistencias={t.resistenciaDano}
              />

              {t.image && (
                <figure className="hidden lg:block mt-5 mx-auto w-full max-w-[16rem] rpg-arch bg-[rgb(var(--portrait-rgb))] overflow-hidden">
                  <img src={t.image} alt={t.name} className="w-full h-auto px-3 pt-6 pb-3 mix-blend-multiply" />
                </figure>
              )}
            </section>

            {/* ---------- Texto da ficha ---------- */}
            <div className="min-w-0 space-y-12">
              <section id="sec-acoes">
                <SectionTitle className="text-xl md:text-2xl mb-4">Ataques</SectionTitle>
                <AttackList melee={t.ataqueCorpoACorpo} ranged={t.ataqueDistancia} />

                {t.habilidades.length > 0 && (
                  <>
                    <SectionTitle className="text-xl md:text-2xl mt-10 mb-4">Habilidades</SectionTitle>
                    <div>
                      {groupAbilities(t.habilidades).map((hab, i) => (
                        <AbilityEntry key={i} text={hab} />
                      ))}
                    </div>
                  </>
                )}
              </section>

              {(t.pericias.length > 0 || t.equipamentos.length > 0) && (
                <section id="sec-pericias">
                  <SectionTitle className="text-xl md:text-2xl mb-4">Perícias e Equipamento</SectionTitle>
                  {t.pericias.length > 0 && (
                    <ul className="flex flex-wrap gap-1.5 mb-4">
                      {t.pericias.map((pericia, i) => (
                        <li key={i} className="rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-inset-rgb))]/60 px-2.5 py-1 text-[0.98rem] text-amber-950/90">
                          {pericia}
                        </li>
                      ))}
                    </ul>
                  )}
                  {t.equipamentos.length > 0 && (
                    <ul className="space-y-1.5">
                      {t.equipamentos.map((equip, i) => (
                        <li key={i} className={`flex items-start gap-2.5 text-amber-950/85 ${READING_TEXT}`}>
                          <span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span>
                          <span>{equip}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              )}

              <section id="sec-tesouro">
                <SectionTitle className="text-xl md:text-2xl mb-4">Tesouro</SectionTitle>
                <RichText text={t.tesouro} className={`text-amber-950/90 ${READING_TEXT}`} />
              </section>

              {t.description && (
                <section id="sec-descricao" className="flow-root">
                  <SectionTitle className="text-xl md:text-2xl mb-4">Descrição</SectionTitle>
                  {t.image && (
                    <figure className="lg:hidden mx-auto mb-5 w-48 sm:w-56 sm:float-right sm:ml-6 rpg-arch bg-[rgb(var(--portrait-rgb))] overflow-hidden">
                      <img src={t.image} alt={t.name} className="w-full h-auto px-3 pt-6 pb-3 mix-blend-multiply" />
                    </figure>
                  )}
                  <Paragraphs text={t.description} className={`text-amber-950/85 ${READING_TEXT}`} />
                </section>
              )}

              {/* Navegação entre ameaças da lista atual */}
              {(prevThreat || nextThreat) && (
                <div className="grid grid-cols-2 gap-3 pt-5 border-t border-[rgb(var(--gilt-rgb))]/25 font-display">
                  <div>
                    {prevThreat && (
                      <button type="button" onClick={() => openThreat(prevThreat)} className={`group text-left rounded-sm p-2 -m-2 ${FOCUS}`}>
                        <span className="block text-xs text-amber-950/55 tracking-wide">‹ Anterior</span>
                        <span className="block text-sm sm:text-base font-bold text-amber-950/85 group-hover:text-heading transition-colors">{prevThreat.name}</span>
                      </button>
                    )}
                  </div>
                  <div className="text-right">
                    {nextThreat && (
                      <button type="button" onClick={() => openThreat(nextThreat)} className={`group text-right rounded-sm p-2 -m-2 ${FOCUS}`}>
                        <span className="block text-xs text-amber-950/55 tracking-wide">Próxima ›</span>
                        <span className="block text-sm sm:text-base font-bold text-amber-950/85 group-hover:text-heading transition-colors">{nextThreat.name}</span>
                      </button>
                    )}
                  </div>
                </div>
              )}

              <EndFlourish />
            </div>
          </div>
        </ModalShell>
      )}

      <SiteFooter />
    </div>
  );
}