"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Castle, Church, Crown, Dices, Eye, Sparkles, Swords, type LucideIcon } from "lucide-react";
import { dominioConstrucoes } from "@/data/dominio-construcoes";
import { DomainConstruction, PericiaConstrucao } from "@/types/dominio-construcoes";
import { dominioEventos } from "@/data/dominio-eventos";
import ThemeToggle from "@/components/ThemeToggle";
import {
  FOCUS,
  PageTitle,
  ResultsHeading,
  EmptyResults,
  SearchGlyph,
  OpenBookGlyph,
  RulesModal,
  useRulesModal,
  SiteFooter,
  type RuleChapter,
} from "@/components/Grimorio";

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/* ------------------------------------------------------------------ */
/* Tabela de referência no estilo "Tabela 8-X" do livro                */
/* ------------------------------------------------------------------ */

function RuleTable({
  tableNumber,
  title,
  headers,
  rows,
  footnote,
}: {
  tableNumber: string;
  title: string;
  headers: string[];
  rows: (string | number)[][];
  footnote?: string;
}) {
  return (
    <div className="not-prose my-2 overflow-hidden rounded-sm border border-[rgb(var(--gilt-rgb))]/35 bg-[rgb(var(--bg-card-rgb))]">
      <div className="border-b border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-inset-rgb))] px-4 py-2.5 text-center">
        <h4 className="font-display text-sm sm:text-base font-bold uppercase tracking-wider text-heading">
          {tableNumber}: {title}
        </h4>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-[0.95rem]">
          <thead>
            <tr className="border-b border-[rgb(var(--gilt-rgb))]/30">
              {headers.map((h, i) => (
                <th key={i} className="px-3 py-2 text-left font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/60 whitespace-nowrap">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className={i % 2 ? "bg-[rgb(var(--bg-inset-rgb))]/50" : ""}>
                {row.map((cell, j) => (
                  <td key={j} className={`px-3 py-2 whitespace-nowrap ${j === 0 ? "font-display font-bold text-amber-950" : "text-amber-950/85"}`}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {footnote && <p className="border-t border-[rgb(var(--gilt-rgb))]/20 px-4 py-2 text-xs italic text-amber-950/60">{footnote}</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Regras (texto preservado da página original)                        */
/* ------------------------------------------------------------------ */

const INTRO =
  "Em Ghanor, aventureiros podem ascender a posições de poder e autoridade. Um herói que defenda uma aldeia do ataque de bandidos pode assumir a responsabilidade de protegê-la contra ameaças futuras, tornando-se senhor dessa terra. De forma similar, um aventureiro que realize um serviço para um rei pode ser recompensado com um título de nobreza e a autoridade sobre um feudo. Seja qual for o caminho, mais cedo ou mais tarde muitos heróis trocam acampamentos nos ermos por quartos em palácios e explorações de masmorras por bailes da corte. Esses aventureiros descobrem que suas novas vidas como regentes são mais luxuosas... Mas não menos perigosas.";

const CHAPTERS: RuleChapter[] = [
  {
    id: "regente",
    chip: "Regente",
    title: "Tornando-se Regente",
    content: () => (
      <div className="space-y-5 text-[1.0625rem] leading-[1.7] text-amber-950/90">

          <p className="font-medium">
            Um regente é o senhor de um domínio, responsável pela proteção de uma terra e do povo que
            lá habita, com autoridade sobre ambos. Há duas formas de se tornar um regente: criar um
            domínio ou conquistar um já existente. Ambos os caminhos envolvem uma aventura — a ascensão
            de um personagem a regente pode mudar a dinâmica de uma campanha e não deve acontecer sem
            o envolvimento do mestre.
          </p>
          <div>
            <h3 className="font-display text-xl md:text-2xl font-bold text-heading mb-3 tracking-wide border-b border-[rgb(var(--gilt-rgb))]/25 pb-1">
              Criando um Domínio
            </h3>
            <p className="font-medium">
              Para criar um domínio, você precisa possuir terras virgens — que pode conquistar como
              parte de uma aventura. Então deve gastar uma ação de domínio, T$ 5.000 e fazer um teste
              de Nobreza (CD 20). Se passar, cria um domínio de nível 1, com corte inexistente,
              popularidade tolerável e sem tesouro ou construções. Se falhar, pode tentar novamente,
              gastando mais uma ação de domínio e T$ 5.000.
            </p>
          </div>
          <div>
            <h3 className="font-display text-xl md:text-2xl font-bold text-heading mb-3 tracking-wide border-b border-[rgb(var(--gilt-rgb))]/25 pb-1">
              Conquistando um Domínio
            </h3>
            <p className="font-medium">
              Você pode conquistar um domínio como recompensa por uma aventura. Por exemplo, se você
              derrotou um tirano que escravizava seu povo, pode tomar o lugar dele como senhor daquelas
              terras. As estatísticas de um domínio existente são definidas pelo mestre.
            </p>
          </div>
        
      </div>
    ),
  },
  {
    id: "caracteristicas",
    chip: "Características",
    title: "Características de um Domínio",
    content: () => (
      <div className="space-y-5 text-[1.0625rem] leading-[1.7] text-amber-950/90">

          <p className="font-medium">
            Um domínio é uma divisão política de terras, governada por um regente. Um domínio
            geralmente possui de 30 a 100 km de largura — o que significa que um viajante a pé leva de
            um a três dias para atravessá-lo — mas as dimensões exatas não são importantes. Domínios
            possuem as seguintes características.
          </p>
          <ul className="space-y-4">
            {[
              ["Nome do Domínio", "Pode ser um nome próprio (Cartalla, Marnesse, Orveil...) ou um que remeta a uma característica do lugar (Pico da Neblina, Ponte de Pedra, Dois Troncos...). No caso de um novo domínio, cabe ao personagem batizá-lo."],
              ["Regente", "O nome do regente do domínio."],
              ["Nível", "Uma medida geral da população, do desenvolvimento e da prosperidade do domínio."],
              ["Terreno", "O tipo de terreno do domínio."],
              ["Corte", "O tamanho e a qualidade do centro de poder do domínio."],
              ["Popularidade", "A popularidade do regente frente ao povo do domínio."],
              ["Fortificação", "A capacidade defensiva do domínio."],
              ["Tesouro", 'O tesouro do domínio, medido em lingotes de ouro (LO). Um LO vale T$ 1.000. Embora o tesouro seja medido em lingotes, pode existir na forma de moedas, joias, tapeçarias, sacas de grãos etc. Você não pode usar LO para comprar itens comuns, tampouco pode usar T$ para gastos de domínio. Para converter dinheiro em lingotes e vice-versa, veja a ação finanças.'],
              ["Construções", "Prédios e outras propriedades que fornecem benefícios para o regente ou para o domínio."],
              ["Unidades Militares", "Também chamadas de tropas, são usadas para proteger o domínio de ataques e para acompanhar o regente em aventuras."],
            ].map(([label, text]) => (
              <li key={label} className="flex items-start gap-3">
                <span className="text-[10px] text-[rgb(var(--gilt-rgb))] mt-2 shrink-0">◆</span>
                <span className="font-medium">
                  <strong className="font-display text-heading">{label}.</strong> {text}
                </span>
              </li>
            ))}
          </ul>
        
      </div>
    ),
  },
  {
    id: "niveis",
    chip: "Níveis e terrenos",
    title: "Níveis de Domínio",
    content: () => (
      <div className="space-y-5 text-[1.0625rem] leading-[1.7] text-amber-950/90">

          <p className="font-medium">
            O nível de um domínio define quanto você ganha com impostos e seu máximo de construções, e
            opera em uma escala de 1 a 7. Você pode subir o nível do domínio com a ação governar.
          </p>
          <ul className="space-y-4">
            {[
              ["Nível 0", "Terras ermas, desertas ou abandonadas, sem população residente. Não constitui um domínio."],
              ["Níveis 1 e 2", "Terras esparsamente povoadas, com fazendas e povoados. Os habitantes são camponeses, lenhadores, caçadores e curandeiros. As notícias chegam através de mercadores ambulantes — quando chegam. A aparição de um nobre ou de um grupo de aventureiros é um grande evento. Na verdade, até a feira da colheita é um grande evento! A população varia de 1.000 a 2.500 pessoas."],
              ["Níveis 3 a 5", "Terras povoadas, com mercados permanentes e pequenas indústrias. As notícias chegam mais rápido, através de bardos. Nobres visitam com frequência e provavelmente haverá pelo menos um grupo de aventureiros residente. A população varia de 5 a 25 mil pessoas."],
              ["Níveis 6 e 7", "Terras densamente povoadas, com guildas e indústrias prósperas. Todos os tipos de pessoas podem ser encontrados, incluindo alquimistas, escribas e outros tipos mais refinados. Nobres e heróis famosos moram aqui e as pessoas estão acostumadas a interagir com eles. As notícias chegam através de emissários reais ou mesmo através de magos com bolas de cristal — embora mascates e bardos ainda sejam a melhor fonte de fofocas e rumores. A população varia de 50 a 100 mil pessoas."],
            ].map(([label, text]) => (
              <li key={label} className="flex items-start gap-3">
                <span className="text-[10px] text-[rgb(var(--gilt-rgb))] mt-2 shrink-0">◆</span>
                <span className="font-medium">
                  <strong className="font-display text-heading">{label}.</strong> {text}
                </span>
              </li>
            ))}
          </ul>
          <p className="font-medium">
            O terreno do domínio limita o nível máximo e o potencial mágico do domínio, além de ser
            requisito para certas construções. A tabela a seguir traz os tipos de terrenos e os
            limites de cada um.
          </p>
        
<RuleTable
          tableNumber="Tabela 8-9"
          title="Terrenos"
          headers={["Terreno", "Nível Máximo", "Potencial Mágico"]}
          rows={[
            ["Colinas", "5", "5"],
            ["Deserto", "4", "6"],
            ["Floresta", "4 (6 para elfos)", "6"],
            ["Montanha", "3", "7"],
            ["Pântano", "3", "7"],
            ["Planície", "6", "4"],
            ["Subterrâneo", "2 (6 para anões)", "8"],
            ["Rio ou mar", "+1", "–"],
            ["Elemento místico*", "–", "+1"],
          ]}
          footnote="*Como um cemitério de dragões, um bosque de fadas..."
        />

      </div>
    ),
  },
  {
    id: "corte",
    chip: "Corte",
    title: "Corte e Conselheiros",
    content: () => (
      <div className="space-y-5 text-[1.0625rem] leading-[1.7] text-amber-950/90">

          <p className="font-medium">
            O lugar de onde você governa seu domínio. Existem quatro categorias de corte, que definem
            quão bem ela funciona (e quão bem você vive). Categorias baixas impõem penalidades em
            testes de ações de domínio; já categorias altas fornecem acesso a conselheiros e ações
            extras. Cortes possuem um custo de manutenção, definido pela categoria. O custo deve ser
            pago a cada turno de domínio.
          </p>
          <ul className="space-y-4">
            {[
              ["Inexistente", "Você governa o domínio onde e quando consegue — nos fundos de uma taverna, em cima de uma carroça... Possui a ajuda de amigos ou, no máximo, servos pagos de seu próprio bolso. Manutenção: 0 LO. –2 em ações de domínio."],
              ["Pobre", "Base de operações equivalente a um salão, com alguns servos (criado, cozinheiro, escriba). Manutenção: 1 LO. Sem modificadores."],
              ["Comum", "A corte possui uma estrutura completa, com salas de audiência, escritórios e diversos servos, incluindo músicos, tutores, caçadores etc. Pode sediar reuniões, cerimônias e eventuais bailes. Os agentes e servos do regente são conhecidos pelo povo e as pessoas comuns interagem mais com eles do que com o próprio regente em questões do dia a dia. Manutenção: 3 LO. Fornece um conselheiro."],
              ["Rica", "Mais do que uma única sede, a corte é uma rede de prédios espalhados pelo domínio, com um exército de servos e sua própria burocracia. O povo trata os membros da corte como figuras de autoridade e interage com o regente apenas em situações urgentes. Manutenção: 5 LO. Fornece três conselheiros e uma ação de domínio extra por turno."],
            ].map(([label, text]) => (
              <li key={label} className="flex items-start gap-3">
                <span className="text-[10px] text-[rgb(var(--gilt-rgb))] mt-2 shrink-0">◆</span>
                <span className="font-medium">
                  <strong className="font-display text-heading">{label}.</strong> {text}
                </span>
              </li>
            ))}
          </ul>
          <div>
            <h3 className="font-display text-xl md:text-2xl font-bold text-heading mb-3 tracking-wide border-b border-[rgb(var(--gilt-rgb))]/25 pb-1">
              Conselheiros
            </h3>
            <p className="font-medium mb-4">
              Se você possui uma corte comum ou rica, recebe um ou três conselheiros, respectivamente.
              Cada conselheiro permite que você faça testes de uma perícia como se fosse treinado nela
              (fornecendo o bônus de treinamento), mas apenas para ações de domínio. Quando sua corte
              chega ao nível necessário, você recebe o(s) conselheiro(s) automaticamente. A seguir está
              a lista de conselheiros e suas respectivas perícias:
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                ["Bispo", "Religião"],
                ["Capitão da Guarda", "Guerra"],
                ["Castelão", "Nobreza"],
                ["Embaixador", "Diplomacia"],
                ["Espião", "Enganação"],
                ["Falcoeiro", "Sobrevivência"],
                ["Mago da Corte", "Misticismo"],
                ["Magistrado", "Investigação"],
                ["Menestrel", "Atuação"],
              ].map(([role, skill]) => (
                <span
                  key={role}
                  className="font-display text-xs px-3 py-1.5 rounded-full bg-[rgb(var(--bg-card-rgb))] border border-[rgb(var(--gilt-rgb))]/30 text-amber-950/80 font-bold"
                >
                  {role} <span className="text-[rgb(var(--gilt-rgb))]">({skill})</span>
                </span>
              ))}
            </div>
          </div>
        
      </div>
    ),
  },
  {
    id: "popularidade",
    chip: "Popularidade",
    title: "Popularidade e Fortificação",
    content: () => (
      <div className="space-y-5 text-[1.0625rem] leading-[1.7] text-amber-950/90">

          <p className="font-medium">
            Existem cinco categorias de popularidade. De acordo com a categoria, você pode receber um
            modificador em testes de ações de domínio.
          </p>
          <ul className="space-y-4">
            {[
              ["Adorado", "Você é amado por seus súditos. Se caminhar pelas ruas, as pessoas irão gritar seu nome e lhe dar bolos de presente. +2 em ações de domínio."],
              ["Popular", "Você é estimado pelo povo. Se caminhar pelas ruas, as pessoas irão cumprimentá-lo com afeição e deferência. +1 em ações de domínio."],
              ["Tolerado", "Os habitantes do domínio o tratam com o respeito devido. Se caminhar pelas ruas, alguns irão agradecer pela última obra pública, enquanto outros irão reclamar dos impostos. Sem modificador."],
              ["Impopular", "As pessoas cumprem seus decretos de má vontade e fazem piadas com seu nome. Se caminhar pelas ruas, receberá reclamações e olhares feios. –2 em ações de domínio."],
              ["Odiado", "O povo considera-o um tolo, um tirano ou ambos. Caminhar pelas ruas não é uma boa ideia, mas se fizer isso, as pessoas irão xingá-lo e arremessar ovos podres em você. –5 em ações de domínio. Se a popularidade baixar para menos do que odiado, uma revolta ocorre."],
            ].map(([label, text]) => (
              <li key={label} className="flex items-start gap-3">
                <span className="text-[10px] text-[rgb(var(--gilt-rgb))] mt-2 shrink-0">◆</span>
                <span className="font-medium">
                  <strong className="font-display text-heading">{label}.</strong> {text}
                </span>
              </li>
            ))}
          </ul>
          <div>
            <h3 className="font-display text-xl md:text-2xl font-bold text-heading mb-3 tracking-wide border-b border-[rgb(var(--gilt-rgb))]/25 pb-1">
              Fortificação
            </h3>
            <p className="font-medium">
              Uma medida das defesas do domínio contra bandidos, exércitos inimigos e monstros. É
              definido pelas construções defensivas do domínio, como torres de vigia, muralhas, fossos
              e castelos. É igual à soma do valor de Fortificação de todas as construções e é aplicada
              como um bônus nos testes de Guerra do regente feitos para defender o domínio de ataques.
            </p>
          </div>
        
      </div>
    ),
  },
  {
    id: "construcoes",
    chip: "Construções",
    title: "Construções",
    content: () => (
      <div className="space-y-5 text-[1.0625rem] leading-[1.7] text-amber-950/90">
<p className="text-amber-950/85 text-lg font-medium leading-relaxed mb-8">
          Para adquirir uma construção, veja a seção &quot;Turnos de Domínio&quot;. Você só pode
          erguer construções cujos pré-requisitos cumpra, e pode ter um número máximo de construções
          igual a três vezes o nível de seu domínio. A perícia necessária para cada construção, assim
          como seu custo, estão indicados abaixo. Os efeitos da construção se aplicam imediatamente.
        </p>
      </div>
    ),
  },
  {
    id: "unidades",
    chip: "Unidades",
    title: "Unidades Militares",
    content: () => (
      <div className="space-y-5 text-[1.0625rem] leading-[1.7] text-amber-950/90">

          <p className="font-medium">
            Unidades militares são tropas sob comando de um regente. Cada unidade representa dez
            combatentes (por exemplo, 10 arqueiros, 10 cavaleiros etc.).
          </p>
          <div>
            <h3 className="font-display text-xl md:text-2xl font-bold text-heading mb-3 tracking-wide border-b border-[rgb(var(--gilt-rgb))]/25 pb-1">
              Adquirindo Unidades
            </h3>
            <p className="font-medium">
              Unidades são adquiridas através da ação de domínio recrutar tropas. Cada vez que faz
              essa ação, você pode recrutar um número máximo de tropas igual ao nível do domínio.
              Nenhum teste é necessário, mas você precisa possuir determinadas construções e gastar
              lingotes de ouro. As construções e o custo em LO variam de acordo com a unidade.
            </p>
          </div>
          <div>
            <h3 className="font-display text-xl md:text-2xl font-bold text-heading mb-3 tracking-wide border-b border-[rgb(var(--gilt-rgb))]/25 pb-1">
              Usando Unidades
            </h3>
            <p className="font-medium">
              Unidades podem ser usadas para defender um domínio e para lutar ao lado do regente em
              aventuras. Quando um domínio é atacado, pelo resultado de um evento aleatório ou como
              parte de uma aventura, as unidades entram em ação. Batalhas envolvendo domínios podem
              ser resolvidas como combates normais — nesse caso, as unidades funcionam como capangas —
              ou com regras simplificadas (veja &quot;Batalhas&quot;). Nessas regras, o Poder da unidade — uma
              medida geral da eficácia da tropa no campo de batalha — se torna uma estatística
              relevante.
            </p>
          </div>
          <div>
            <h3 className="font-display text-xl md:text-2xl font-bold text-heading mb-3 tracking-wide border-b border-[rgb(var(--gilt-rgb))]/25 pb-1">
              Unidades em Aventuras
            </h3>
            <p className="font-medium">
              Ao partir para uma aventura, um regente pode levar unidades consigo. Nesse caso, elas
              funcionam como capangas. Unidades militares não contam em seu limite de parceiros. Em vez
              disso, o máximo de unidades que você pode levar é igual ao nível do seu domínio. Você
              pode usar cada unidade em apenas uma cena. Após isso, elas retornam para o domínio, tendo
              cumprido seu dever para com o regente, e só poderão ser usadas novamente a partir da
              próxima aventura.
            </p>
          </div>
        
<RuleTable
          tableNumber="Tabela 8-11"
          title="Unidades Militares"
          headers={["Tropa", "Construção", "Custo", "Manutenção", "Poder", "Desl.", "Defesa", "Dano"]}
          rows={[
            ["Camponeses", "—", "¹", "—", "1/2", "9m", "10", "1d6"],
            ["Milícia", "Campo de treinamento", "1 LO", "0,25 LO", "1", "9m", "16", "1d8+1"],
            ["Bandidos", "Esconderijo", "2 LO", "0,5 LO", "1", "9m", "15", "2d6"],
            ["Guardas", "Torre de guarnição", "2 LO", "0,5 LO", "2", "6m", "19", "1d8+2"],
            ["Arqueiros", "Pista de arquearia", "2 LO", "0,5 LO", "2", "9m", "15", "1d8²"],
            ["Cães de guerra", "Canil", "2 LO", "0,25 LO", "2", "15m", "14", "1d6+3"],
            ["Cavaleiros", "Pista de justas", "6 LO", "1 LO", "5", "12m", "24", "1d8+3³"],
          ]}
          footnote="¹Veja a ação convocar camponeses. ²Pode causar dano a criaturas em alcance médio. ³Se causarem dano na mesma rodada em que ficarem adjacentes ao alvo, causam +1d8 pontos de dano."
        />

      </div>
    ),
  },
  {
    id: "turnos",
    chip: "Turnos",
    title: "Turnos de Domínio",
    content: () => (
      <div className="space-y-5 text-[1.0625rem] leading-[1.7] text-amber-950/90">

          <p className="font-medium">
            Domínios não são estáticos. Com o passar do tempo, reinos fazem alianças e entram em
            guerra, prosperam e decaem. Esses eventos grandiosos ocorrem nos turnos de domínio. Um
            turno de domínio acontece no fim de cada aventura, desde que haja pelo menos um regente no
            grupo. De acordo com o mestre, um turno de domínio pode ocorrer no meio de uma aventura,
            desde que tempo suficiente transcorra na história — geralmente, pelo menos uma estação
            (três meses). Sempre que um turno de domínio acontece, o regente deve resolver as
            seguintes etapas.
          </p>
          <div>
            <h3 className="font-display text-xl md:text-2xl font-bold text-heading mb-3 tracking-wide border-b border-[rgb(var(--gilt-rgb))]/25 pb-1">
              Etapa Um: Eventos
            </h3>
            <p className="font-medium">
              Se o seu domínio for de nível 3 ou maior, role 1d% e consulte a tabela de Eventos (mais
              abaixo nesta página) — domínios de nível 1 ou 2 ainda são muito pequenos e pacatos para
              serem afetados por eventos aleatórios. Caso role um evento, ele afetará o seu domínio
              neste turno.
            </p>
          </div>
          <div>
            <h3 className="font-display text-xl md:text-2xl font-bold text-heading mb-3 tracking-wide border-b border-[rgb(var(--gilt-rgb))]/25 pb-1">
              Etapa Dois: Impostos
            </h3>
            <p className="font-medium">
              Decida se vai cobrar impostos baixos, médios ou altos. Então role na Tabela 8-12 seus
              ganhos, de acordo com o nível do domínio e os impostos cobrados. Role também os ganhos de
              quaisquer construções que você possua que forneçam um rendimento. Após determinar seus
              ganhos, pague os custos de manutenção de sua corte e de suas unidades militares. Se não
              pagar a manutenção de sua corte, ela baixa uma categoria e o caos temporário no governo
              impõe –5 em todas as ações de domínio neste turno. Se não pagar a manutenção de uma
              unidade militar, você perde essa tropa. Por fim, se cobrou impostos baixos, aumente sua
              popularidade em uma categoria. Se cobrou impostos altos, diminua-a em uma categoria.
            </p>
          </div>
          <div>
            <h3 className="font-display text-xl md:text-2xl font-bold text-heading mb-3 tracking-wide border-b border-[rgb(var(--gilt-rgb))]/25 pb-1">
              Etapa Três: Ações
            </h3>
            <p className="font-medium mb-4">
              Você pode fazer duas ações de domínio. Isso conta como sua ação de interlúdio. Algumas
              ações exigem um teste de perícia e/ou o gasto de uma quantidade de lingotes de ouro. No
              caso de ações que exigem um teste e um gasto, este deve ser pago mesmo que a ação falhe.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  name: "Aumentar Corte",
                  pericia: "Nobreza (CD 20)",
                  custo: "1 LO (ou 0 LO)",
                  text: "Você contrata servos e cortesãos, aumentando sua corte em uma categoria. Esta ação também pode ser usada para trocar um conselheiro ou diminuir sua corte em uma categoria. Essas opções gastam uma ação e exigem o teste de perícia, mas não gastam LO.",
                },
                {
                  name: "Construir",
                  pericia: "Definida pela construção (CD 20 + nível do domínio)",
                  custo: "Definido pela construção",
                  text: "Você ergue uma construção — de novas fazendas para aumentar sua colheita a uma muralha para proteger suas terras.",
                },
                {
                  name: "Convocar Camponeses",
                  pericia: "Nenhum teste necessário",
                  custo: "1 LO",
                  text: "Você faz o povo pegar em armas para defender suas terras. Esta ação gera 1d6 unidades de camponeses, mas diminui sua popularidade em uma categoria. As tropas ficam disponíveis até o fim do turno.",
                },
                {
                  name: "Extorquir",
                  pericia: "Intimidação (CD 20 + nível do domínio)",
                  custo: "—",
                  text: "Você cobra impostos abusivos e ilegais. Isso fornece 1d6 LO + nível do domínio, mas diminui sua popularidade em uma categoria.",
                },
                {
                  name: "Festival",
                  pericia: "Atuação (CD 20 + nível do domínio)",
                  custo: "1 LO",
                  text: "Você organiza uma festa ou cerimônia para alegrar o povo. Sua popularidade aumenta em uma categoria.",
                },
                {
                  name: "Finanças",
                  pericia: "Nobreza (CD 20)",
                  custo: "—",
                  text: "Você converte seu dinheiro pessoal em lingotes de ouro para usar em seu domínio — ou o contrário. A conversão ocorre à taxa de T$ 1.000 para 1 LO.",
                },
                {
                  name: "Governar",
                  pericia: "Nobreza (CD 20 + duas vezes o próximo nível do domínio)",
                  custo: "5 LO x o próximo nível do domínio",
                  text: "Você atende a demandas de seus súditos, fazendo suas terras prosperarem. Seu domínio sobe um nível. Por exemplo, para subir um domínio de nível 2 para 3, você precisa fazer um teste de Nobreza contra CD 26 e gastar 15 LO. Você só pode fazer esta ação uma vez por turno de domínio.",
                },
                {
                  name: "Recrutar Tropas",
                  pericia: "Nenhum teste necessário",
                  custo: "Definido pela unidade militar",
                  text: "Você recruta uma ou mais unidades militares (até um máximo igual ao nível do domínio por ação), para as quais possua a construção correspondente.",
                },
              ].map((acao) => (
                <div
                  key={acao.name}
                  className="rounded-lg border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))] p-4"
                >
                  <h4 className="font-display text-base font-bold text-heading mb-2">{acao.name}</h4>
                  <p className="text-xs text-amber-950/60 mb-1">
                    <strong className="text-amber-950/80">Perícia:</strong> {acao.pericia}
                  </p>
                  <p className="text-xs text-amber-950/60 mb-3">
                    <strong className="text-amber-950/80">Custo:</strong> {acao.custo}
                  </p>
                  <p className="text-sm font-medium">{acao.text}</p>
                </div>
              ))}
            </div>
          </div>
        
<RuleTable
          tableNumber="Tabela 8-12"
          title="Impostos"
          headers={["Nível", "Descrição", "Baixos (LO)", "Médios (LO)", "Altos (LO)"]}
          rows={[
            ["0", "Ermos", "–", "–", "–"],
            ["1", "Aldeia", "1", "1d3", "1d3+1"],
            ["2", "Vilarejo", "1d3", "1d3+1", "2d4"],
            ["3", "Vila pequena ou feudo", "1d4", "2d4", "2d6"],
            ["4", "Vila grande ou baronato", "1d6", "2d4+1", "2d6+2"],
            ["5", "Cidade pequena ou condado", "1d8", "2d6", "2d8+2"],
            ["6", "Cidade grande ou ducado", "1d10", "2d6+1", "2d10+2"],
            ["7", "Metrópole ou reino pequeno", "1d12", "2d8+1", "2d12+2"],
          ]}
        />

      </div>
    ),
  },
  {
    id: "misticos",
    chip: "Domínios místicos",
    title: "Domínios Místicos",
    content: () => (
      <div className="space-y-5 text-[1.0625rem] leading-[1.7] text-amber-950/90">

          <p className="font-medium">
            Um domínio comum representa vilas, cidades e castelos, com suas fazendas, mercados e
            oficinas. Mas esse não é o único tipo de domínio existente nos reinos. Torres de magos,
            mosteiros de clérigos e lugares similares também podem ser domínios. Embora não possuam
            súditos residentes (pelo menos não em quantidade significativa), são centros de energias
            arcanas ou divinas, capazes de influenciar as terras ao redor. Tais lugares são chamados de
            domínios místicos e podem assumir diversas formas: uma torre de cristal, uma mansão de
            ossos, um palácio de folhas... Quando cria um domínio, se possuir níveis em uma classe
            conjuradora (bardo, clérigo, druida ou mago), você pode escolher que ele seja um domínio
            místico em vez de um normal. Domínios místicos não possuem população, mas fornecem enormes
            poderes a seus regentes. Em termos de regras, funcionam como domínios normais, com as
            seguintes exceções.
          </p>
          <ul className="space-y-4">
            {[
              ["Menos Dinheiro", "Domínios místicos não possuem colheitas, comércio ou indústria — consequentemente, não geram impostos. Eles ainda rendem dinheiro, proveniente de poções fabricadas pelo regente, gemas preciosas expelidas pela própria terra ou qualquer outra coisa que o jogador invente e o mestre aprove. Entretanto, o valor é menor que o de um domínio normal. Em termos de regras, domínios místicos rendem 1 LO por nível por turno."],
              ["Sem População", "Como domínios místicos não possuem população, também não possuem a característica popularidade. Não há pessoas lá para gostar ou desgostar do regente!"],
              ["Construções Restritas", "Domínios místicos só podem ter construções que exijam testes de Misticismo ou Religião para serem construídas."],
              ["Poderes Mágicos", "O regente de um domínio místico recebe um número de pontos de mana extras igual ao nível do domínio elevado ao quadrado. Assim, um domínio de nível 1 fornece 1 PM, um domínio de nível 2 fornece 4 PM, um domínio de nível 3 fornece 9 PM e assim por diante. Os pontos de mana são ganhos mesmo que o regente esteja fora do domínio."],
              ["Potencial Mágico", "O nível máximo de um domínio místico é determinado pelo terreno onde ele se encontra."],
            ].map(([label, text]) => (
              <li key={label} className="flex items-start gap-3">
                <span className="text-[10px] text-[rgb(var(--gilt-rgb))] mt-2 shrink-0">◆</span>
                <span className="font-medium">
                  <strong className="font-display text-heading">{label}.</strong> {text}
                </span>
              </li>
            ))}
          </ul>
          <div>
            <h3 className="font-display text-xl md:text-2xl font-bold text-heading mb-3 tracking-wide border-b border-[rgb(var(--gilt-rgb))]/25 pb-1">
              Misturando Domínios
            </h3>
            <p className="font-medium">
              É possível ter um domínio normal e um místico na mesma terra. Conduza cada domínio de
              forma separada — cada um possui seu próprio nível e outras características. Eles podem
              ser governados por regentes diferentes ou pelo mesmo. Se você for regente do domínio
              normal e do místico, recebe o dinheiro e os benefícios das construções de ambos.
              Entretanto, continua tendo apenas duas ações por turno de domínio, que precisará dividir
              entre ambos. Ser um rei mago não é fácil! Além disso, a presença da civilização afeta a
              força mágica da terra. Por conta disso, se uma torre coexiste com um domínio normal, o
              nível máximo da torre é igual ao potencial mágico do terreno menos o nível do domínio. Por
              exemplo, se uma colina (potencial mágico 5) tiver um domínio de nível 3, poderá ter uma
              torre de no máximo nível 2! Isso explica por que muitos magos e feiticeiros preferem se
              isolar da civilização e erguer suas torres nos ermos. Note que domínios élficos não
              diminuem o potencial mágico da terra.
            </p>
          </div>
        
      </div>
    ),
  },
  {
    id: "eventos",
    chip: "Eventos",
    title: "Eventos Aleatórios",
    content: () => (
      <div className="space-y-5 text-[1.0625rem] leading-[1.7] text-amber-950/90">
<p className="text-amber-950/85 text-lg font-medium leading-relaxed mb-8">
          Há duas maneiras de resolver eventos aleatórios. A mais simples, aconselhada para campanhas
          em que domínios são mais pano de fundo do que palco principal, é com um teste de perícia,
          quando isso é possível (indicado no próprio evento) — a CD do teste é 25 + o nível do
          domínio. Nem todos os eventos podem ser resolvidos com um teste; nesses casos, o efeito
          ocorre automaticamente. A outra maneira, mais detalhada, envolve transformar os eventos em
          cenas — ou mesmo aventuras completas — jogadas como parte da sessão.
        </p>
<RuleTable
          tableNumber="Tabela 8-13"
          title="Eventos"
          headers={["d%", "Evento"]}
          rows={dominioEventos.map((e) => [e.diceRange, e.name])}
        />

      </div>
    ),
  },
  {
    id: "batalhas",
    chip: "Batalhas",
    title: "Batalhas",
    content: () => (
      <div className="space-y-5 text-[1.0625rem] leading-[1.7] text-amber-950/90">

          <p className="font-medium">
            Batalhas envolvendo domínios são resolvidas com um teste oposto de Guerra entre o regente e
            o líder inimigo. O teste possui os modificadores a seguir.
          </p>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <span className="text-[10px] text-[rgb(var(--gilt-rgb))] mt-2 shrink-0">◆</span>
              <span className="font-medium">
                <strong className="font-display text-heading">Poder.</strong> Some o Poder das unidades
                de cada exército. Outros personagens (que não o comandante do exército) podem ajudar na
                batalha, fornecendo Poder de acordo com seu patamar: 1 para iniciante; 2 para veterano,
                5 para campeão e 10 para lenda. O comandante do exército com maior Poder recebe um
                bônus em seu teste de Guerra igual à diferença entre os valores de Poder.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-[10px] text-[rgb(var(--gilt-rgb))] mt-2 shrink-0">◆</span>
              <span className="font-medium">
                <strong className="font-display text-heading">Fortificação.</strong> O regente soma a
                Fortificação do domínio em seu teste de Guerra.
              </span>
            </li>
          </ul>
          <blockquote className="border-l-4 border-[rgb(var(--gilt-rgb))] pl-4 py-3 my-2 text-base italic text-amber-950/85 bg-[rgb(var(--bg-card-rgb))]/50 rounded-r-xl font-serif font-medium shadow-sm">
            Exemplo: um domínio com duas unidades de milícia (Poder total igual a 2) e uma paliçada
            (Fortificação 2) é atacado por saqueadores com Poder 5. Como o Poder dos atacantes é três
            pontos maior que o Poder do defensor, os atacantes recebem +3 no teste de Guerra. Porém, o
            defensor recebe +2 em seu teste pela Fortificação do domínio.
          </blockquote>
          <p className="font-medium">
            Após calcular os modificadores, faça o teste oposto e veja abaixo a consequência para o
            domínio.
          </p>
          <ul className="space-y-3">
            {[
              ["Regente vence por 10+", "Vitória total! Invasores são repelidos e você ganha espólios de 1d6 LO."],
              ["Regente vence por 5+", "Vitória! Invasores são repelidos."],
              ["Regente vence", "Invasores são repelidos, mas ao custo de vidas. O domínio perde 1d3 unidades."],
              ["Regente perde", "Invasores saqueiam a terra. O domínio perde 1d3+1 unidades e 2d6 LO."],
              ["Regente perde por 5+", "Invasores queimam propriedades. O domínio perde 1d4+1 unidades, 3d6 LO e uma construção aleatória."],
              ["Regente perde por 10+", "Invasores massacram o povo. O domínio perde 2d4+1 unidades, 4d6 LO, uma construção aleatória e um nível."],
            ].map(([label, text]) => (
              <li key={label} className="flex items-start gap-3">
                <span className="text-[10px] text-[rgb(var(--gilt-rgb))] mt-2 shrink-0">◆</span>
                <span className="font-medium">
                  <strong className="font-display text-heading">{label}.</strong> {text}
                </span>
              </li>
            ))}
          </ul>
        
      </div>
    ),
  },
  {
    id: "revoltas",
    chip: "Revoltas",
    title: "Revoltas",
    content: () => (
      <div className="space-y-5 text-[1.0625rem] leading-[1.7] text-amber-950/90">

          <p className="font-medium">
            Se a qualquer momento a popularidade do regente baixar para menos do que odiado, ela fica
            nessa categoria e uma revolta se inicia. Enquanto a revolta durar, os impostos do domínio
            são reduzidos a 0 LO e uma construção aleatória é destruída no final de cada turno. A
            revolta termina se a popularidade aumentar para impopular ou maior.
          </p>
        
      </div>
    ),
  },
  {
    id: "grupo",
    chip: "O grupo",
    title: "Domínios e o Grupo",
    content: () => (
      <div className="space-y-5 text-[1.0625rem] leading-[1.7] text-amber-950/90">
<p className="font-medium text-amber-950/85 leading-relaxed text-center md:text-justify">
            Por padrão, apenas o regente pode realizar ações de domínio e se beneficiar das
            construções. Porém, de acordo com o mestre, outros personagens podem auxiliar o regente,
            seja fazendo suas próprias ações de domínio, seja fazendo testes de ajuda para fornecer
            bônus às ações do regente. Em ambos os casos, isso gasta uma ação de interlúdio. De forma
            similar, o mestre pode permitir que outros aventureiros se beneficiem das construções —
            neste caso, cada construção fornece seu benefício apenas para um personagem. Com essa
            opção, é possível considerar que o domínio pertence a todos os personagens, em vez de
            apenas a um, e que o grupo o governa como um conselho.
          </p>
      </div>
    ),
  }
];
const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

/* ------------------------------------------------------------------ */
/* Construções                                                         */
/* ------------------------------------------------------------------ */

const PERICIAS: PericiaConstrucao[] = ["Nobreza", "Guerra", "Enganação", "Religião", "Misticismo"];
const PERICIA_ICON: Record<PericiaConstrucao, LucideIcon> = {
  Nobreza: Crown,
  Guerra: Swords,
  Enganação: Eye,
  Religião: Church,
  Misticismo: Sparkles,
};
const PERICIA_COUNT = Object.fromEntries(PERICIAS.map((p) => [p, dominioConstrucoes.filter((c) => c.pericia === p).length])) as Record<PericiaConstrucao, number>;

function ConstructionCard({ c, term }: { c: DomainConstruction; term: string }) {
  const Icon = PERICIA_ICON[c.pericia];
  const divergent = /\[DIVERG/i.test(c.benefit);
  return (
    <article className="card-grain relative flex h-full flex-col rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-card-rgb))] p-4">
      <header className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-lg font-bold leading-snug text-heading tracking-wide">
            <Mark text={c.name} term={term} />
          </h3>
          <p className="mt-1 flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-sm border border-[rgb(var(--gilt-rgb))]/35 bg-[rgb(var(--bg-inset-rgb))]/70 px-1.5 py-0.5 font-display text-[10px] font-bold uppercase tracking-widest text-amber-950/75">
              <Icon size={11} className="text-[rgb(var(--gilt-rgb))]" aria-hidden="true" /> {c.pericia}
            </span>
            {c.prerequisite && (
              <span className="rounded-sm border border-[rgb(var(--accent-rgb))]/35 bg-[rgb(var(--accent-rgb))]/[0.08] px-1.5 py-0.5 font-display text-[10px] font-bold uppercase tracking-widest text-amber-950/80">
                Requer: {c.prerequisite}
              </span>
            )}
          </p>
        </div>
        {/* selo de custo em lingotes */}
        <span className="grid place-items-center shrink-0 w-12 h-12 rounded-full border border-[rgb(var(--gilt-rgb))]/55 bg-[rgb(var(--bg-inset-rgb))] text-center leading-none shadow-[inset_0_0_0_3px_rgb(var(--bg-card-rgb))]">
          <span>
            <span className="block font-display text-base font-bold text-amber-950">{c.cost}</span>
            <span className="block font-display text-[9px] font-bold tracking-widest text-amber-950/55">LO</span>
          </span>
        </span>
      </header>
      <p className={`mt-3 rounded-sm px-2.5 py-1.5 text-[0.95rem] font-semibold leading-snug ${divergent ? "bg-amber-500/10 text-amber-950/90" : "bg-[rgb(var(--gilt-rgb))]/10 text-amber-950/90"}`}>
        <Mark text={c.benefit} term={term} />
      </p>
      <p className="mt-2.5 text-[1rem] leading-[1.6] text-amber-950/85">
        <Mark text={c.description} term={term} />
      </p>
    </article>
  );
}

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

/* ------------------------------------------------------------------ */
/* Eventos: lista na ordem do d% e um rolador                          */
/* ------------------------------------------------------------------ */

const rangeOf = (r: string) => {
  const [a, b] = r.split("-").map((n) => Number(n));
  return [a, b ?? a] as const;
};
const EVENTS = dominioEventos.slice().sort((x, y) => rangeOf(x.diceRange)[0] - rangeOf(y.diceRange)[0]);
const eventFor = (roll: number) => EVENTS.find((e) => {
  const [a, b] = rangeOf(e.diceRange);
  return roll >= a && roll <= b;
});

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export default function DominioPage() {
  const [tab, setTab] = useState<"construcoes" | "eventos">("construcoes");
  const [search, setSearch] = useState("");
  const [pericia, setPericia] = useState<PericiaConstrucao | "todas">("todas");
  const [order, setOrder] = useState<"nome" | "custo">("nome");
  const [roll, setRoll] = useState<number | null>(null);
  const rules = useRulesModal(CHAPTER_IDS);
  const term = norm(search.trim());

  const constructions = useMemo(
    () =>
      dominioConstrucoes
        .filter((c) => (pericia === "todas" || c.pericia === pericia) && (!term || norm(`${c.name} ${c.benefit} ${c.description} ${c.prerequisite ?? ""}`).includes(term)))
        .sort((a, b) => (order === "custo" ? a.cost - b.cost : 0) || a.name.localeCompare(b.name, "pt-BR")),
    [pericia, term, order]
  );
  const events = useMemo(() => EVENTS.filter((e) => !term || norm(`${e.name} ${e.description} ${e.diceRange}`).includes(term)), [term]);
  const rolled = roll !== null ? eventFor(roll) : undefined;

  const doRoll = () => {
    const n = Math.floor(Math.random() * 100) + 1;
    setRoll(n);
    setSearch("");
    const ev = eventFor(n);
    if (ev) setTimeout(() => document.getElementById(`evento-${ev.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" }), 60);
  };

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      {/* Cabeçalho: Início / Mundo de Arton / Domínio */}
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
              <span className="text-heading" aria-current="page">Domínio</span>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Domínio</PageTitle>

        {/* Abas: construções e eventos */}
        <div role="tablist" aria-label="Seções" className="mb-6 flex gap-1 overflow-x-auto border-b border-[rgb(var(--gilt-rgb))]/30">
          {(
            [
              { id: "construcoes", label: "Construções", count: dominioConstrucoes.length, icon: Castle },
              { id: "eventos", label: "Eventos", count: dominioEventos.length, icon: Dices },
            ] as const
          ).map((t) => {
            const on = tab === t.id;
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
                <span className="text-xs font-normal text-amber-950/50">{t.count}</span>
              </button>
            );
          })}
        </div>

        {/* Busca + ordem + regras */}
        <div className="mb-4 flex flex-col md:flex-row gap-3 w-full">
          <div className="relative flex-1">
            <label htmlFor="busca-dominio" className="sr-only">{tab === "construcoes" ? "Buscar construção" : "Buscar evento"}</label>
            <input
              id="busca-dominio"
              type="text"
              placeholder={tab === "construcoes" ? "Buscar construção por nome, efeito ou pré-requisito..." : "Buscar evento por nome ou efeito..."}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-5 pr-12 py-3 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/35 rounded text-base text-amber-950/90 placeholder-amber-900/45 focus:outline-none focus:border-[rgb(var(--gilt-rgb))] focus:ring-1 focus:ring-[rgb(var(--accent-rgb))]/50 transition-colors"
            />
            <SearchGlyph className="absolute right-4 top-1/2 -translate-y-1/2 text-[rgb(var(--gilt-rgb))]/70" />
          </div>
          <div className="flex gap-3">
            {tab === "construcoes" ? (
              <>
                <label htmlFor="ordem-dominio" className="sr-only">Ordenar</label>
                <select
                  id="ordem-dominio"
                  value={order}
                  onChange={(e) => setOrder(e.target.value as "nome" | "custo")}
                  className="flex-1 md:flex-none font-display text-sm font-semibold tracking-wide px-4 py-3 rounded border bg-[rgb(var(--bg-card-rgb))] border-[rgb(var(--gilt-rgb))]/35 text-amber-950/85 focus:outline-none focus:border-[rgb(var(--gilt-rgb))] cursor-pointer"
                >
                  <option value="nome">Ordem alfabética</option>
                  <option value="custo">Menor custo</option>
                </select>
              </>
            ) : (
              <button type="button" onClick={doRoll} className={`rpg-btn flex-1 md:flex-none shrink-0 px-4 py-3 text-sm ${FOCUS}`}>
                <Dices size={16} className="text-[rgb(var(--gilt-rgb))]" aria-hidden="true" />
                Rolar d%
              </button>
            )}
            <button type="button" onClick={rules.openRules} className={`rpg-btn shrink-0 px-4 py-3 text-sm ${FOCUS}`}>
              <OpenBookGlyph className="text-[rgb(var(--gilt-rgb))]" />
              Ler regras
            </button>
          </div>
        </div>

        {tab === "construcoes" ? (
          <>
            {/* Perícia */}
            <div className="mb-8 flex flex-wrap items-center gap-2" role="group" aria-label="Perícia">
              {(["todas", ...PERICIAS] as const).map((p) => {
                const on = pericia === p;
                const Icon = p === "todas" ? Castle : PERICIA_ICON[p];
                return (
                  <button
                    key={p}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setPericia(p)}
                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-display text-sm font-semibold transition-colors ${FOCUS} ${
                      on ? "border-[rgb(var(--accent-rgb))] bg-[rgb(var(--accent-rgb))]/15 text-amber-950" : "border-[rgb(var(--gilt-rgb))]/35 text-amber-950/75 hover:border-[rgb(var(--gilt-rgb))]/70"
                    }`}
                  >
                    <Icon size={15} className="text-[rgb(var(--gilt-rgb))]" aria-hidden="true" />
                    {p === "todas" ? "Todas" : p}
                    <span className="text-xs font-normal text-amber-950/50">{p === "todas" ? dominioConstrucoes.length : PERICIA_COUNT[p]}</span>
                  </button>
                );
              })}
            </div>

            <ResultsHeading>
              {constructions.length} {constructions.length === 1 ? "Construção Encontrada" : "Construções Encontradas"}
            </ResultsHeading>
            {constructions.length === 0 ? (
              <EmptyResults>Nenhuma construção encontrada.</EmptyResults>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {constructions.map((c) => (
                  <ConstructionCard key={c.id} c={c} term={term} />
                ))}
              </div>
            )}
          </>
        ) : (
          <>
            {/* resultado do rolador */}
            {roll !== null && (
              <div className="mb-6 flex flex-wrap items-center gap-4 rounded-sm border border-[rgb(var(--accent-rgb))]/45 bg-[rgb(var(--accent-rgb))]/[0.07] px-4 py-3" aria-live="polite">
                <span className="grid place-items-center w-14 h-14 rotate-45 rounded-sm border-2 border-[rgb(var(--accent-rgb))] bg-[rgb(var(--bg-card-rgb))]">
                  <span className="-rotate-45 font-display text-xl font-bold text-heading">{roll}</span>
                </span>
                <div className="min-w-0 flex-1">
                  <span className="block font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/55">Resultado do d%</span>
                  <span className="font-display text-xl font-bold text-heading">{rolled?.name ?? "—"}</span>
                </div>
                <button type="button" onClick={() => setRoll(null)} className={`font-display text-sm font-bold text-amber-950/70 underline decoration-dotted underline-offset-4 hover:text-amber-950 ${FOCUS}`}>
                  Limpar
                </button>
              </div>
            )}

            <ResultsHeading>
              {events.length} {events.length === 1 ? "Evento" : "Eventos"} · Tabela 8-13
            </ResultsHeading>
            {events.length === 0 ? (
              <EmptyResults>Nenhum evento encontrado.</EmptyResults>
            ) : (
              <ol className="grid gap-4 md:grid-cols-2">
                {events.map((e) => {
                  const hit = rolled?.id === e.id;
                  const [a, b] = rangeOf(e.diceRange);
                  return (
                    <li
                      key={e.id}
                      id={`evento-${e.id}`}
                      className={`card-grain relative flex gap-4 rounded-sm border bg-[rgb(var(--bg-card-rgb))] p-4 transition-shadow scroll-mt-24 ${
                        hit ? "border-[rgb(var(--accent-rgb))] shadow-[0_0_0_1px_rgb(var(--accent-rgb)),0_0_28px_-6px_rgba(var(--accent-rgb),0.7)]" : "border-[rgb(var(--gilt-rgb))]/30"
                      }`}
                    >
                      {/* faixa do d% e chance */}
                      <div className="flex shrink-0 flex-col items-center gap-1.5">
                        <span className="grid place-items-center min-w-14 h-11 rounded-sm border border-[rgb(var(--gilt-rgb))]/50 bg-[rgb(var(--bg-inset-rgb))] px-1.5 font-display text-sm font-bold text-amber-950">
                          {e.diceRange}
                        </span>
                        <span className="font-display text-[10px] font-bold uppercase tracking-widest text-amber-950/50">{b - a + 1}%</span>
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-lg font-bold text-heading tracking-wide">
                          <Mark text={e.name} term={term} />
                        </h3>
                        <p className="mt-1 text-[1rem] leading-[1.6] text-amber-950/85">
                          <Mark text={e.description} term={term} />
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            )}
          </>
        )}
      </main>

      {rules.open && (
        <RulesModal
          title="Regras de Domínio"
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