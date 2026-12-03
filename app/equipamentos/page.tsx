"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { initialMoneyTable, equipmentCategories } from "@/data/equipamentos";
import { InitialMoneyEntry, EquipmentCategory } from "@/types/equipment";
import ThemeToggle from "@/components/ThemeToggle";
import {
  FOCUS,
  Corners,
  OpenBookGlyph,
  SearchGlyph,
  PageTitle,
  EmptyResults,
  RulesModal,
  useRulesModal,
  SiteHeader,
  SiteFooter,
  type RuleChapter,
} from "@/components/Grimorio";

/* Tabela 3-1: Dinheiro inicial, em duas colunas */
const InitialMoneyTable = ({ data }: { data: InitialMoneyEntry[] }) => {
  const half = Math.ceil(data.length / 2);
  const cols = [data.slice(0, half), data.slice(half)];
  return (
    <div className="not-prose my-4 grid sm:grid-cols-2 gap-3">
      {cols.map((col, c) => (
        <table key={c} className="w-full overflow-hidden rounded-sm border border-[rgb(var(--gilt-rgb))]/30 text-[1rem]">
          <thead className="bg-[rgb(var(--bg-card-rgb))]">
            <tr className="font-display text-xs uppercase tracking-[0.14em] text-[rgb(var(--gilt-rgb))]">
              <th scope="col" className="px-4 py-2.5 text-center w-24 border-r border-[rgb(var(--gilt-rgb))]/20">Nível</th>
              <th scope="col" className="px-4 py-2.5 text-right">Dinheiro inicial (T$)</th>
            </tr>
          </thead>
          <tbody>
            {col.map((row, i) => (
              <tr key={row.level} className={i % 2 ? "bg-[rgb(var(--bg-card-rgb))]/40" : ""}>
                <td className="px-4 py-2 text-center font-display font-bold text-heading border-r border-[rgb(var(--gilt-rgb))]/15">{row.level}º</td>
                <td className="px-4 py-2 text-right tabular-nums text-amber-950">{row.money}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ))}
    </div>
  );
};

/* ---------- Capítulos das regras (texto preservado) ---------- */

const CHAPTERS: RuleChapter[] = [
  {
    id: "equipamento-inicial",
    chip: "Equipamento inicial",
    title: "Equipamento Inicial",
    content: () => (
      <div className="equip-regras space-y-4">
                <p className="font-medium">
                  Espadas afiadas e armaduras resplandecentes. Símbolos sagrados e tomos ancestrais. Ou simplesmente um bom prato de comida!
                  Aventureiros precisam de diversos equipamentos em suas missões. Este capítulo descreve os itens e serviços mundanos encontrados em Arton.
                </p>
                <p className="mb-4">
                  Personagens de 1º nível começam com os itens fornecidos pela sua origem e os itens a seguir:
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-[10px] text-red-800/60 mt-2">◆</span>
                    <span>Uma mochila, um saco de dormir e um traje de viajante.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[10px] text-red-800/60 mt-2">◆</span>
                    <span>Uma arma simples à sua escolha. Se você tiver proficiência com armas marciais, também começa com uma arma marcial à sua escolha.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[10px] text-red-800/60 mt-2">◆</span>
                    <span>Uma armadura de couro, couro batido ou gibão de peles, à sua escolha. Se você tiver proficiência com armaduras pesadas, em vez disso pode começar com uma brunea. Se tiver proficiência com escudos, começa também com um escudo leve. <strong className="font-bold text-red-800">Exceção:</strong> arcanistas começam sem armadura.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[10px] text-red-800/60 mt-2">◆</span>
                    <span>T$ 4d6, que você pode usar para comprar itens ou guardar para usar na aventura.</span>
                  </li>
                </ul>
                <h3 className="font-display text-xl md:text-2xl font-bold text-heading mt-8 mb-3 tracking-wide">Personagens de Alto Nível</h3>
                <p className="mb-6">
                  Personagens acima do 1º nível começam com mais dinheiro, conforme a tabela abaixo.
                </p>
                <div className="mb-4 max-w-4xl mx-auto">
                  <InitialMoneyTable data={initialMoneyTable} />
                </div>
      </div>
    ),
  },
  {
    id: "riqueza",
    chip: "Riqueza e moedas",
    title: "Riqueza & Moedas",
    content: () => (
      <div className="equip-regras space-y-4">
                <p className="mb-4">
                  O <strong className="text-red-800">Tibar (T$)</strong> é a moeda padrão do Reinado. Trata-se de uma peça redonda de prata com 1,5 cm de diâmetro. A cunhagem traz em um lado o rosto de <strong className="text-red-800">Tibar, o Deus do Comércio</strong> — um rei com cabelos encaracolados e uma joia em forma de olho na coroa; e no outro lado o mesmo rosto, mas sem a coroa. Em Arton, ao jogar “cara ou coroa”, o costume é escolher “coroa ou não coroa”.
                </p>
                <p className="mb-4">
                  A moeda foi criada por <strong className="font-bold text-amber-950">Quindogar Tolliannor</strong>, primeiro conselheiro real de Deheon e adepto ardoroso das artes da barganha e negociação. Ficou tão popular que Tollianor passou a ser conhecido pelo nome de sua criação e ascendeu como <strong className="text-red-800">Deus Menor do Comércio</strong>. Acredita-se que manter um <strong className="font-bold text-amber-950">Tibar</strong> no bolso ou no pescoço (como um amuleto) garante boa fortuna.
                </p>
                <p className="mb-6">
                  Nem todos os reinos seguem o padrão do Tibar. Em alguns lugares, devido à escassez de prata, o <strong className="font-bold text-amber-950">Tibar de cobre (TC)</strong> é usado como moeda padrão. Em outros, o valor do Tibar pode apresentar flutuações. Por padrão, todos os preços de itens e serviços são exibidos em T$. Entretanto, existem duas variações da moeda: o <strong className="font-bold text-amber-950">Tibar de cobre (TC)</strong>, que vale <strong className="font-bold text-amber-950">um décimo do T$</strong>, utilizado por camponeses e plebeus, e o <strong className="font-bold text-amber-950">Tibar de Ouro (TO)</strong>, que vale <strong className="font-bold text-red-800">T$ 10</strong>, utilizado por aristocratas, grandes mercadores e aventureiros poderosos.
                </p>

                <h3 className="font-display text-xl md:text-2xl font-bold text-red-800 uppercase tracking-wide mb-3">Troca & Comércio</h3>
                <p className="mb-4">No Reinado, o comércio é organizado por guildas mercantes. As guildas decidem quem pode vender o quê e o valor dos produtos e serviços que controlam, o que garante um padrão nos preços. Em lugares afastados, ermos ou sob o domínio de tiranos, porém, os preços podem variar muito.</p>
                <p>No geral, personagens podem comprar itens pelos preços listados nas tabelas e vendê-los pela metade desses preços. Em certos lugares, o mestre pode determinar que os itens são mais caros, estão disponíveis em quantidades limitadas ou não estão disponíveis. Comprando ou vendendo, os valores podem ser melhorados através de barganha (veja a perícia Diplomacia).</p>
      </div>
    ),
  },
  {
    id: "carga",
    chip: "Usando e carregando",
    title: "Usando & Carregando",
    content: () => (
      <div className="equip-regras space-y-4">
                <p className="mb-6">Equipamento é extremamente útil, mas há um limite de quantos itens você pode usar ou carregar ao mesmo tempo.</p>

                <h3 className="font-display text-xl md:text-2xl font-bold text-red-800 uppercase tracking-wide mb-3">Limites de Uso</h3>
                <p className="mb-4">Alguns itens precisam ser empunhados para serem usados. Você pode empunhar apenas um item em cada mão, ou seja, pode empunhar no máximo dois itens ao mesmo tempo. Você pode guardar um item empunhado com uma ação de movimento ou largá-lo no chão com uma ação livre.</p>
                <p className="mb-6">Itens que não são empunhados precisam ser vestidos. Você pode receber os benefícios de no máximo quatro itens vestidos simultaneamente. Vestir ou despir um item é uma ação de movimento (e você ainda precisa gastar outra ação de movimento para guardá-lo ou uma ação livre para largá-lo no chão). Note que esse limite se aplica apenas a itens com benefícios mecânicos.</p>

                <h3 className="font-display text-xl md:text-2xl font-bold text-red-800 uppercase tracking-wide mb-3">Limites de Carga</h3>
                <p className="mb-4">A quantidade de equipamento que você pode carregar é medida em espaços de itens. Por padrão, um item ocupa 1 espaço, porém, há exceções:</p>

                {/* Bloco formatado para os limites de carga */}
                <div className="p-5 md:p-6 bg-[rgb(var(--bg-inset-rgb))] rounded-xl border-2 border-amber-900/20 shadow-sm border-l-4 border-l-red-800 mb-6">
                  <ul className="space-y-3 font-medium text-base md:text-lg">
                    <li className="flex items-start gap-3">
                      <span className="text-[10px] text-red-800/60 mt-2">◆</span>
                      <span>Itens muito leves ou pequenos (alquímicos, poções, pergaminhos) ocupam <strong className="text-red-800">meio espaço</strong>.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[10px] text-red-800/60 mt-2">◆</span>
                      <span>Armas de duas mãos, armaduras leves, escudos pesados e criaturas Minúsculas ocupam <strong className="text-red-800">2 espaços</strong>.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[10px] text-red-800/60 mt-2">◆</span>
                      <span>Armaduras pesadas, criaturas Pequenas e outros itens muito pesados ou volumosos (barril ou baú) ocupam <strong className="text-red-800">5 espaços</strong>.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[10px] text-red-800/60 mt-2">◆</span>
                      <span>Itens extremamente pesados ou volumosos (criatura Média) ocupam <strong className="text-red-800">10 espaços</strong>.</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-[10px] text-red-800/60 mt-2">◆</span>
                      <span>Cada mil moedas, independentemente do tipo, ocupam <strong className="text-red-800">1 espaço</strong>.</span>
                    </li>
                  </ul>
                </div>

                <p className="mb-4">Você pode carregar <strong className="font-bold">10 espaços +2 por ponto de Força</strong> (ou –1 por ponto de Força negativo). Se ultrapassar esse limite, fica sobrecarregado — sofre penalidade de armadura –5 e seu deslocamento é reduzido em –3m. Você não pode carregar mais do que o dobro do seu limite.</p>
                <p>A regra considera que você possui uma mochila onde carregar seu equipamento. A própria mochila não ocupa espaço. De forma similar, recipientes cuja única função seja carregar outros itens não ocupam espaço. Por fim, pequenos itens que não possuem efeito em jogo (cosméticos) não precisam ser considerados.</p>
      </div>
    ),
  },
  {
    id: "itens-magicos",
    chip: "Itens mágicos",
    title: "Itens Mágicos",
    content: () => (
      <div className="equip-regras space-y-4">
                <p className="font-medium mb-4">A magia é uma força poderosa e muito presente em Arton. No entanto, itens mágicos são raros. Os heróis artonianos confiam mais nas próprias capacidades do que em objetos para garantir sua vitória.</p>
                <p className="font-medium mb-6">Por outro lado, itens mágicos são especiais. Uma espada mágica não será apenas uma ferramenta, usada e descartada assim que surgir algo melhor. Um guerreiro precisará lutar muito por sua arma encantada — e, quando encontrá-la, descobrirá que é única, especial e poderosa.</p>

                <blockquote className="border-l-4 border-red-800 pl-4 py-4 my-6 italic text-amber-950/85 bg-[rgb(var(--bg-card-rgb))]/50 rounded-r-xl font-serif font-medium shadow-sm">
                    Itens mágicos são uma forma marcante de recompensa. Tente pensar em pelo menos um item para cada personagem no grupo, um objeto único ligado a sua personalidade, estilo e táticas, e conceda-os apenas em momentos singulares, após bastante esforço.
                </blockquote>

                <p className="font-medium">Itens mágicos são divididos em uso único (poções e pergaminhos) e permanentes (armas, armaduras/ escudos e acessórios). Itens mágicos permanentes ainda são divididos em itens menores, médios e maiores.</p>
                <h3 className="font-display text-xl md:text-2xl font-bold text-heading mt-8 mb-3 tracking-wide">Usando Itens mágicos</h3>
                <p className="font-medium mb-6">Itens mundanos e mágicos seguem as mesmas regras para acúmulo de bônus e limites de uso e carga. Assim, se um item mundano e um item mágico fornecem um bônus na mesma característica, eles não se acumulam — use apenas o melhor. Da mesma forma, um personagem vestindo dois itens mundanos e dois itens mágicos não receberá os benefícios de um quinto item vestido.</p>

                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                     <span className="text-[10px] text-red-800/60 mt-2">◆</span>
                     <span className="font-medium">
                        <strong className="text-red-800 uppercase tracking-widest text-sm">Limites de Carga.</strong> Itens mágicos ocupam espaço como itens mundanos. Uma espada longa flamejante, por exemplo, ocupa 1 espaço — o mesmo que uma espada longa mundana. Acessórios ocupam 1 espaço, a menos que sua descrição indique o contrário. Poções e pergaminhos ocupam meio espaço.
                     </span>
                  </li>
                  <li className="flex items-start gap-3">
                     <span className="text-[10px] text-red-800/60 mt-2">◆</span>
                     <span className="font-medium">
                        <strong className="text-red-800 uppercase tracking-widest text-sm">Ativação e Testes.</strong> Para itens mágicos com habilidades ativadas, você precisa primeiro identificá-los (veja a seguir). A menos que sua descrição diga o contrário, ativar um item mágico é uma ação padrão. Para itens com efeitos que exigem teste de resistência, o atributo usado para definir a CD é indicado na descrição do item (para poções e pergaminhos, é Inteligência, Sabedoria ou Carisma, a escolha do usuário).
                     </span>
                  </li>
                  <li className="flex items-start gap-3">
                     <span className="text-[10px] text-red-800/60 mt-2">◆</span>
                     <span className="font-medium">
                        <strong className="text-red-800 uppercase tracking-widest text-sm">Itens que lançam magias.</strong> Lançar magias a partir de itens não exige pronunciar palavras mágicas, gesticular ou se concentrar, e magias arcanas lançadas por meio de itens não sofrem limitação pelo uso de armadura. Você pode usar aprimoramentos, mas precisa pagar por eles.
                     </span>
                  </li>
                  <li className="flex items-start gap-3">
                     <span className="text-[10px] text-red-800/60 mt-2">◆</span>
                     <span className="font-medium">
                        <strong className="text-red-800 uppercase tracking-widest text-sm">Identificando Itens mágicos.</strong> Alguns itens mágicos parecem comuns, sem nada de especial. Outros são visivelmente encantados: brilham, zunem ou são cobertos de runas ou gemas faiscantes. Alguns itens trazem inscrições indicando o que podem fazer; essas podem ser mágicas, mudando para um idioma que você saiba ler, ou exigir fluência em línguas exóticas (veja a perícia Conhecimento). Outros podem não trazer qualquer pista sobre seu funcionamento. Nesse caso, os poderes só ficam claros se você identificar o item. Para isso, use a perícia Misticismo — ou a velha tentativa e erro. Você pode subir naquela vassoura velha e saltar da janela. Se for uma vassoura voadora, você sairá voando. Se não for...
                     </span>
                  </li>
                </ul>
      </div>
    ),
  },
  {
    id: "fabricando",
    chip: "Fabricando itens mágicos",
    title: "Fabricando itens mágicos",
    content: () => (
      <div className="equip-regras space-y-4">
                <p className="font-medium">Itens mágicos podem ser fabricados por conjuradores e inventores com os poderes apropriados.</p>
                <h3 className="font-display text-xl md:text-2xl font-bold text-heading mt-8 mb-3 tracking-wide">Itens de uso único</h3>
                <p className="font-medium mb-6">Para fabricar uma poção ou pergaminho, escolha uma magia ou fórmula que você conheça. Essa será a magia que o item irá conter (poções podem conter apenas magias que tenham como alvo uma criatura ou objeto, ou que tenham efeito em área). O preço do item é T$ 30 x o custo em PM da magia ao quadrado (mínimo 1), e a CD para fabricá-lo é 20 + o custo em PM da magia. A seguir, alguns exemplos.</p>

                {/* Box de Exemplo Estilizado */}
                <div className="p-5 md:p-6 bg-[rgb(var(--bg-inset-rgb))] rounded-xl border border-amber-900/20 shadow-sm border-l-4 border-l-red-800 mb-6 font-medium text-base">
                    <p className="mb-2"><strong className="text-red-800 uppercase tracking-widest text-sm">Magia de 1º círculo (1 PM): </strong>preço = T$ 30 x (1^2) = T$ 30; CD para fabricar = 20 + 1 = CD 21.</p>
                    <p><strong className="text-red-800 uppercase tracking-widest text-sm">Magia de 3º círculo (6 PM): </strong>preço = T$ 30 x (6^2) = T$ 1.080; CD para fabricar = 20 + 6 = CD 26.</p>
                </div>

                <p className="font-medium">Quando fabrica uma poção, você pode aplicar aprimoramentos nela, até seu limite de gasto de PM, como se estivesse lançando a magia. O custo e a CD do teste de Ofício são ajustados de acordo. Quando fabrica um pergaminho, você não pode aplicar aprimoramentos. Porém, pode fazer isso ao ativá-lo.</p>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-red-800 mb-4 tracking-wide border-b-2 border-amber-900/10 pb-2">Itens Permanentes</h3>
                <p className="font-medium mb-6">Armas e armaduras mágicas podem ser encantadas ou específicas. Acessórios são sempre específicos.</p>

                <ul className="space-y-6">
                  <li className="flex flex-col gap-2">
                    <div className="flex gap-3">
                        <span className="text-[10px] text-red-800/60 mt-2">◆</span>
                        <span className="font-medium">
                            <strong className="text-red-800 uppercase tracking-widest text-sm">Itens Encantados.</strong> Funcionam como itens superiores — mas, em vez de melhorias, possuem encantos. Um item mágico menor possui um encanto, um médio possui dois e um item mágico maior possui três encantos. O preço e a CD do teste de Ofício aumentam de acordo com o número de encantos (veja a tabela abaixo). Bônus por encantos não se acumulam. Um mesmo item pode ser superior e encantado. Some os modificadores de preço e CD no teste de Ofício, e os bônus fornecidos por melhorias e encantos para determinar o bônus do item. Assim, uma espada longa com um encanto tem preço de T$ 18.015. Fabricá-la exige um gasto de T$ 6.005 e um teste de Ofício contra CD 30. Já uma espada longa com quatro melhorias e três encantos (o máximo possível) tem preço de T$ 90.015 (T$ 15 da espada + T$ 18.000 das quatro melhorias, mais T$ 72.000 dos três encantos). Fabricá-la exige um gasto de T$ 30.005 e um teste de Ofício contra CD 60. Apenas os maiores armeiros são capazes de forjar uma arma dessas!
                        </span>
                    </div>

                    {/* --- TABELA DE PREÇO DE ENCANTOS --- */}
                    <div className="my-8 max-w-lg mx-auto bg-[rgb(var(--bg-card-rgb))] rounded-xl border-2 border-amber-900/20 overflow-hidden shadow-sm">
                      <div className="bg-[rgb(var(--bg-edge-rgb))] py-3 border-b-2 border-amber-900/20">
                          <h4 className="font-display text-lg font-bold text-center text-amber-950/80 tracking-widest uppercase">Preço de Encantos</h4>
                      </div>
                      <table className="w-full text-center">
                        <thead>
                          <tr className="bg-[rgb(var(--bg-card-rgb))] text-amber-950/70 text-xs sm:text-sm uppercase tracking-widest font-serif font-bold border-b-2 border-amber-900/10">
                            <th className="py-3 px-2 border-r-2 border-amber-900/10">Número<br/>de Encantos</th>
                            <th className="py-3 px-2 border-r-2 border-amber-900/10">Aumento<br/>no Preço</th>
                            <th className="py-3 px-2">Aumento<br/>na CD</th>
                          </tr>
                        </thead>
                        <tbody className="text-amber-950/85 font-serif font-medium bg-[rgb(var(--bg-inset-rgb))]">
                          <tr className="border-b-2 border-amber-900/10 hover:bg-[rgb(var(--bg-card-rgb))]/50 transition-colors">
                            <td className="py-3 font-bold text-red-800 border-r-2 border-amber-900/10 text-lg">1</td>
                            <td className="py-3 font-bold border-r-2 border-amber-900/10">+ T$ 18.000</td>
                            <td className="py-3">+10</td>
                          </tr>
                          <tr className="border-b-2 border-amber-900/10 hover:bg-[rgb(var(--bg-card-rgb))]/50 transition-colors bg-[rgb(var(--bg-card-rgb))]/30">
                            <td className="py-3 font-bold text-red-800 border-r-2 border-amber-900/10 text-lg">2</td>
                            <td className="py-3 font-bold border-r-2 border-amber-900/10">+ T$ 36.000</td>
                            <td className="py-3">+15</td>
                          </tr>
                          <tr className="hover:bg-[rgb(var(--bg-card-rgb))]/50 transition-colors">
                            <td className="py-3 font-bold text-red-800 border-r-2 border-amber-900/10 text-lg">3</td>
                            <td className="py-3 font-bold border-r-2 border-amber-900/10">+ T$ 72.000</td>
                            <td className="py-3">+20</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </li>

                  <li className="flex gap-3">
                     <span className="text-[10px] text-red-800/60 mt-2">◆</span>
                     <span className="font-medium">
                        <strong className="text-red-800 uppercase tracking-widest text-sm">Itens Específicos.</strong> Usam as regras de fabricação de itens de Ofício. O preço de cada item aparece nas tabelas a seguir. A CD do teste de Ofício é dada pela categoria do item: CD 30 para itens menores, CD 40 para médios e CD 50 para itens maiores. Por fim, a perícia usada é determinada pelo tipo de item: Ofício (armeiro) para armas e armaduras e Ofício (artesão) para acessórios. De acordo com o mestre, outros Ofícios podem ser usados para itens específicos — como Ofício (joalheiro) para um anel. Itens específicos não podem receber encantos. Todas as armas e armaduras específicas deste livro são itens maiores.
                     </span>
                  </li>
                  <li className="flex gap-3">
                     <span className="text-[10px] text-red-800/60 mt-2">◆</span>
                     <span className="font-medium">
                        <strong className="text-red-800 uppercase tracking-widest text-sm">Custo em Pontos de Mana.</strong> Para fabricar um item mágico permanente, o personagem deve sacrificar certa quantidade de pontos de mana: 1 PM para itens menores, 2 PM para médios e 3 PM para itens maiores. É essa essência que irá energizar o item. Os pontos de mana são perdidos para sempre. Contudo, caso o personagem destrua um item mágico permanente que criou, recupera os PM sacrificados naquele item. De acordo com o mestre, outras coisas podem ser sacrificadas no lugar de pontos de mana, como ingredientes raros. Porém, encontrar um ingrediente desses é sempre uma tarefa difícil — talvez o objetivo de uma aventura!
                     </span>
                  </li>
                </ul>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-red-800 mb-4 tracking-wide border-b-2 border-amber-900/10 pb-2">Destruindo Itens mágicos</h3>
                <p className="font-medium mb-4">Para determinar as características de um item mágico, veja a seção “Quebrando Objetos”, do Capítulo 5, para as características de um item normal do mesmo tipo. Itens mágicos permanentes recebem um bônus em PV e RD conforme sua categoria: +10 para itens menores, +20 para médios e +40 para maiores. Por exemplo, uma espada longa (normalmente PV 5 e RD 10) de categoria maior tem PV 45 e RD 50.</p>
                <p className="font-medium">Um item mágico que não esteja sendo usado faz seus próprios testes de resistência. O valor depende da categoria: +5 para itens menores, +10 para médios e +20 para maiores. Se estiver sendo usado, pode escolher entre seu valor ou o do portador.</p>
      </div>
    ),
  },
];
const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

/* ---------- Carta de categoria ---------- */

function CategoryCard({ category }: { category: EquipmentCategory }) {
  const Icon = category.icon;
  return (
    <Link href={category.href} className={`group relative mt-7 block rounded-sm ${FOCUS}`}>
      <div className="rpg-frame card-grain relative h-full flex flex-col items-center rounded-sm bg-[rgb(var(--bg-card-rgb))] px-4 pt-10 pb-4 text-center transition-all duration-300 sm:group-hover:-translate-y-1.5 group-hover:shadow-[0_10px_34px_rgba(var(--accent-rgb),0.25)]">
        <Corners className="opacity-60 group-hover:opacity-100 transition-opacity" />

        {/* Medalhão com o ícone, no lugar do losango com a inicial */}
        <span className="absolute -top-7 left-1/2 -translate-x-1/2 grid place-items-center w-14 h-14 rounded-full border border-[rgb(var(--gilt-rgb))]/60 bg-[rgb(var(--bg-inset-rgb))] shadow-[0_2px_10px_rgba(0,0,0,0.4),inset_0_0_0_3px_rgb(var(--bg-card-rgb)),inset_0_0_0_4px_rgba(var(--gilt-rgb),0.3)] transition-shadow group-hover:shadow-[0_0_18px_rgba(var(--accent-rgb),0.5),inset_0_0_0_3px_rgb(var(--bg-card-rgb)),inset_0_0_0_4px_rgba(var(--gilt-rgb),0.5)]">
          <Icon className="w-6 h-6 text-[rgb(var(--gilt-rgb))] transition-transform duration-300 group-hover:scale-110" strokeWidth={1.6} aria-hidden="true" />
        </span>

        <h3 className="font-display text-base sm:text-lg font-bold text-heading tracking-wide leading-snug">{category.title}</h3>
        <span className="my-2.5 flex items-center gap-2" aria-hidden="true">
          <span className="h-px w-6 bg-[rgb(var(--gilt-rgb))]/40" />
          <span className="w-1.5 h-1.5 rotate-45 bg-[rgb(var(--gilt-rgb))]/70" />
          <span className="h-px w-6 bg-[rgb(var(--gilt-rgb))]/40" />
        </span>
        <p className="flex-1 text-amber-950/75 text-[0.98rem] leading-snug">{category.description}</p>
        <span className="mt-3 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-[rgb(var(--gilt-rgb))]/80 group-hover:text-[rgb(var(--gilt-rgb))] transition-colors">
          Abrir ›
        </span>
      </div>
    </Link>
  );
}

/* ---------- Página ---------- */

export default function EquipamentosPage() {
  const [search, setSearch] = useState("");
  const rules = useRulesModal(CHAPTER_IDS);
  const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const term = norm(search.trim());
  const sorted = useMemo(() => [...equipmentCategories].sort((a, b) => a.title.localeCompare(b.title, "pt-BR")), []);
  const list = term ? sorted.filter((c) => norm(`${c.title} ${c.description}`).includes(term)) : sorted;

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      <SiteHeader current="Equipamentos" themeToggle={<ThemeToggle />} />

      <main className="relative z-10 w-full px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Equipamentos</PageTitle>
        <p className="-mt-4 mb-8 text-amber-950/80 text-lg leading-relaxed max-w-[75ch]">
          Espadas afiadas e armaduras resplandecentes. Símbolos sagrados e tomos ancestrais. Ou simplesmente um bom prato de comida!
        </p>

        {/* Busca e regras */}
        <div className="mb-2 flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <label htmlFor="busca-equipamentos" className="sr-only">Buscar categoria</label>
            <input
              id="busca-equipamentos"
              type="search"
              placeholder="Buscar categoria: armas, poções, animais..."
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
        <p className="mb-4 text-sm text-amber-950/55" aria-live="polite">
          {term ? `${list.length} de ${sorted.length} categorias` : `${sorted.length} categorias · dinheiro inicial, carga e itens mágicos estão nas regras`}
        </p>

        {list.length === 0 ? (
          <div className="mt-6">
            <EmptyResults>Nenhuma categoria encontrada com “{search}”.</EmptyResults>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-x-3 gap-y-5 sm:gap-x-5 sm:gap-y-7 items-stretch">
            {list.map((c) => (
              <CategoryCard key={c.id} category={c} />
            ))}
          </div>
        )}
      </main>

      {rules.open && (
        <RulesModal title="Regras de Equipamentos" chapters={CHAPTERS} initialChapter={rules.initialChapter} onChapter={rules.onChapter} onClose={rules.closeRules} />
      )}

      <SiteFooter />
    </div>
  );
}