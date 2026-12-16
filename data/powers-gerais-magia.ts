import { Power } from "@/types/power";

export const powersGeraisMagia: Power[] = [
  //#region Dragão Brasil - 182
  { id: "Carga Elemental: Combustão de Mana",
    name: "Carga Elemental: Combustão de Mana",
    description: "Uma vez por rodada, quando lança uma magia que causa dano de fogo, seu mana começa a aquecer e você recebe uma carga elemental de combustão, até um limite máximo de cargas elementais igual ao maior círculo de magia que pode lançar. Para cada carga de combustão acumulada, suas magias que causam dano de fogo causam um dado adicional do mesmo tipo, até um máximo de dados adicionais igual à quantidade de dados de dano original da magia (incluindo aprimoramentos). Você perde todas as cargas de combustão acumuladas se passar uma rodada inteira sem ganhar uma carga de combustão.",
    prerequisite: "três magias que causam dano de fogo, 6º nível de personagem.",
    origin: "Dragão Brasil - 182"
  },
  { id: "Carga Elemental: Corrosão Concentrada",
    name: "Carga Elemental: Corrosão Concentrada",
    description: "Uma vez por rodada, quando lança uma magia que causa dano de ácido, seu mana se torna mais concentrado e você recebe uma carga elemental de corrosão, até um limite máximo de cargas elementais igual ao maior círculo de magia que você pode lançar. A CD para resistir às suas magias que causam dano de ácido aumenta em +1 para cada carga de corrosão acumulada. Você perde todas as cargas de corrosão acumuladas se passar uma rodada inteira sem ganhar uma carga de corrosão.",
    prerequisite: "três magias que causam dano de ácido, 6º nível de personagem.",
    origin: "Dragão Brasil - 182"
  },
  { id: "Carga Elemental: Dínamo Mágico",
    name: "Carga Elemental: Dínamo Mágico",
    description: "Uma vez por rodada, quando lança uma magia que causa dano elétrico, você recebe uma carga elemental de energia, até um limite máximo de cargas elementais igual ao maior círculo de magia que você pode lançar. Para cada carga de energia acumulada, o custo total dos aprimoramentos de suas magias que causam dano elétrico é reduzido em -1 PM. Você perde todas as cargas de energia acumuladas se passar uma rodada inteira sem ganhar uma carga de energia.",
    prerequisite: "três magias que causam dano elétrico, 6º nível de personagem.",
    origin: "Dragão Brasil - 182"
  },
  { id: "Carga Elemental: Véu do Inverno",
    name: "Carga Elemental: Véu do Inverno",
    description: "Uma vez por rodada, quando lança uma magia que causa dano de frio, seu mana começa a esfriar e você recebe uma carga elemental de geada, até um limite máximo de cargas elementais igual ao maior círculo de magia que você pode lançar. Quando você lança uma magia que causa dano de frio, pequenos cristais de gelo se formam sobre seu corpo, fornecendo 5 PV temporários por carga de geada. Você perde todas as cargas de geada acumuladas se passar uma rodada inteira sem ganhar uma carga de geada.",
    prerequisite: "três magias que causam dano de frio, 6º nível de personagem.",
    origin: "Dragão Brasil - 182"
  },
  { id: "Confluência Elemental",
    name: "Confluência Elemental",
    description: "Suas cargas elementais interagem entre si, criando um vínculo de poder elemental. Cargas diferentes passam a contar como cargas de um mesmo elemento para efeitos de bônus. Por exemplo, se tiver uma carga de combustão, uma carga de energia e uma carga de geada, sua próxima magia que cause dano elétrico, de fogo ou de frio causará três dados adicionais de dano, terá o custo total de seus aprimoramentos reduzido em -3 PM e concederá 15 PV temporários. Você ainda só pode ter um número total de cargas elementais ativas igual ao círculo máximo de magia que pode lançar.",
    prerequisite: "dois poderes de carga elemental, 9º nível de personagem.",
    origin: "Dragão Brasil - 182"
  },
  { id: "Explosão Fulgente",
    name: "Explosão Fulgente",
    description: "Suas magias que causam dano de fogo recebem um novo aprimoramento. +1 PM: além do normal, as chamas mágicas emitem um brilho intenso. Um alvo que falha no teste de resistência fica cego por uma rodada.",
    origin: "Dragão Brasil - 182"
  },
  { id: "Frio Penetrante",
    name: "Frio Penetrante",
    description: "Suas magias que causam dano de frio recebem um novo aprimoramento. +1 PM: além do normal, a magia cobre os alvos com cristais de gelo. Um alvo que falha no teste de resistência fica enredado por uma rodada.",
    origin: "Dragão Brasil - 182"
  },
  { id: "Gênese Elemental",
    name: "Gênese Elemental",
    description: "Escolha um tipo de dano entre entre ácido, eletricidade, frio e fogo. Suas magias que causam dano do tipo escolhido recebem um novo aprimoramento. +3 PM: além do efeito normal, a magia também cria um grupo de 1d4 (+1 por círculo) elementais Pequenos em espaços desocupados adjacentes ao alvo ou dentro da área de efeito da magia, que permanecem até o fim da cena ou até serem reduzidos a 0 PV. Você pode usar uma ação de movimento para fazer os elementais se moverem (deslocamento voo 9m) ou uma ação padrão para fazê-los causar 1d6 pontos de dano do tipo da magia a criaturas adjacentes. Os elementais têm 1 PV, não têm valor de Defesa ou testes de resistência, falham automaticamente em qualquer teste oposto e são imunes a atordoamento, dano do seu elemento, dano não letal, doença, encantamento, fadiga, ilusão, paralisia, sono e veneno. Usos criativos para elementais criados fora de combate ficam a critério do mestre.",
    origin: "Dragão Brasil - 182"
  },
  { id: "Raios e Trovões",
    name: "Raios e Trovões",
    description: "Suas magias que causam dano elétrico recebem um novo aprimoramento. +1 PM: além do normal, a magia irrompe em um trovão retumbante. Um alvo que falha no teste de resistência fica caído.",
    origin: "Dragão Brasil - 182"
  },
  { id: "Vapores Tóxicos",
    name: "Vapores Tóxicos",
    description: "Suas magias que causam dano de ácido recebem um novo aprimoramento. +1 PM: além do normal, a magia exala gases nocivos. Um alvo que falha no teste de resistência fica enjoado por uma rodada.",
    origin: "Dragão Brasil - 182"
  },
  //#endregion
  //#region Atlas de Arton
  { id: "Presente de Wynlla",
    name: "Presente de Wynlla",
    description: "Escolha uma magia arcana de 1º círculo que você saiba lançar. Quando lança esta magia, o custo total de seus aprimoramentos é reduzido em –1 PM. Quando está em Wynlla, em vez disso o custo em PM total dos aprimoramentos de suas magias arcanas é reduzido em um valor igual ao seu atributo-chave para magias arcanas. Estes efeitos são cumulativos com reduções no custo básico da magia.\n Para nativos de Wynlla, este poder é parte da lista de poderes das seguintes origens: Acólito, Aristocrata, Artesão, Artista, Assistente de Laboratório, Curandeiro, Estudioso, Guarda, Marujo, Membro de Guilda, Mercador, Minerador, Soldado, Trabalhador ",
    prerequisite: "lançar magia arcana.",
    origin: "Atlas de Arton"
  },
  //#endregion
  
  //#region Tormenta20 - Jogo do Ano
  { id: "Celebrar Ritual",
    name: "Celebrar Ritual",
    description: "Você pode lançar magias como rituais. Isso dobra seu limite de PM, mas muda a execução para 1 hora (ou o dobro, o que for maior) e exige um gasto de T$ 10 por PM gasto (em incensos, oferendas...). Assim, um arcanista de 8º nível pode lançar uma magia de 16 PM gastando T$ 160. Magias lançadas como rituais não podem ser armazenadas em itens. ",
    prerequisite: "treinado em Misticismo ou Religião, 8º nível de personagem.",
    origin: "Tormenta20 - Jogo do Ano"
  },
  { id: "Escrever Pergaminho",
    name: "Escrever Pergaminho",
    description: "Você pode usar a perícia Ofício (escriba) para fabricar pergaminhos com magias que conheça. Veja a página 121 para a regra de fabricar itens e as páginas 333 e 341 para as regras de pergaminhos. De acordo com o mestre, você pode usar objetos similares, como runas, tabuletas de argila etc. ",
    prerequisite: "habilidade de classe Magias, treinado em Ofício (escriba).",
    origin: "Tormenta20 - Jogo do Ano"
  },
  { id: "Foco em Magia",
    name: "Foco em Magia",
    description: "Escolha uma magia que possa lançar. Seu custo diminui em –1 PM (cumulativo com outras reduções de custo). Você pode escolher este poder outras vezes para magias diferentes.",
    origin: "Tormenta20 - Jogo do Ano"
  },
  { id: "Magia Acelerada - Aprimoramento",
    name: "Magia Acelerada - Aprimoramento",
    description: "Muda a execução da magia para ação livre. Você só pode aplicar este aprimoramento em magias com execução de movimento, padrão ou completa e só pode lançar uma magia como ação livre por rodada. Custo: +4 PM. ",
    prerequisite: "lançar magias de 2º círculo.",
    origin: "Tormenta20 - Jogo do Ano"
  },
  { id: "Magia Ampliada - Aprimoramento",
    name: "Magia Ampliada - Aprimoramento",
    description: "Aumenta o alcance da magia em um passo (de curto para médio, de médio para longo) ou dobra a área de efeito da magia. Por exemplo, uma Bola de Fogo ampliada tem seu alcance aumentado para longo ou sua área aumentada para 12m de raio. Custo: +2 PM.",
    origin: "Tormenta20 - Jogo do Ano"
  },
  { id: "Magia Discreta - Aprimoramento",
    name: "Magia Discreta - Aprimoramento",
    description: "Você lança a magia sem gesticular e falar, usando apenas concentração. Isso permite lançar magias com as mãos presas, amordaçado etc. Também permite lançar magias arcanas usando armadura sem teste de Misticismo. Outros personagens só percebem que você lançou uma magia se passarem num teste de Misticismo (CD 20). Custo: +2 PM.",
    origin: "Tormenta20 - Jogo do Ano"
  },
  { id: "Magia Ilimitada",
    name: "Magia Ilimitada",
    description: "Você soma seu atributo-chave no limite de PM que pode gastar numa magia. Por exemplo, um arcanista de 5º nível com Int 4 e este poder pode gastar até 9 PM em cada magia.",
    origin: "Tormenta20 - Jogo do Ano"
  },
  { id: "Preparar Poção",
    name: "Preparar Poção",
    description: "Você pode usar a perícia Ofício (alquimista) para fabricar poções com magias que conheça de 1º e 2º círculos. Veja a página 121 para a regra de fabricar itens e as páginas 333 e 341 para as regras de poções. Pré-requisitos: habilidade de classe Magias, treinado em Ofício (alquimista).",
    origin: "Tormenta20 - Jogo do Ano"
  },
  //#endregion

  
  { id: "Barreira Mística",
    name: "Barreira Mística",
    description: "Você usa a energia residual da conjuração de feitiços para materializar escudos capazes de protegê-lo de ataques físicos. Quando lança uma magia, você pode gastar 1 PM. Se fizer isso, você recebe +4 na Defesa até o início do seu próximo turno.",
    prerequisite: "",
    origin: "Herois de Arton"
  },
  { id: "Esoterismo",
    name: "Esoterismo",
    description: "Quando lança uma magia, você pode pagar 2 PM para canalizá-la através de dois itens esotéricos diferentes simultaneamente, recebendo os benefícios de ambos.",
    prerequisite: "Lançar magias de 2º círculo",
    origin: "Herois de Arton"
  },
  { id: "Estilo Esotérico",
    name: "Estilo Esotérico",
    description: "Uma vez por rodada, quando faz a ação agredir em corpo a corpo enquanto empunha um item esotérico, você pode gastar 2 PM para lançar uma magia como uma ação livre. A magia precisa ter execução original de movimento, padrão ou completa. ",
    prerequisite: "treinado em Luta e Misticismo, 5º nível de personagem",
    origin: "Herois de Arton"
  },
  { id: "Encantar Itens Menores",
    name: "Encantar Itens Menores",
    description: "Você pode encantar itens mágicos menores permanentes. Fazer isso segue as mesmas regras para fabricar esses itens, mas você usa Misticismo (se lança magias arcanas) ou Religião (se lança magias divinas) no lugar de Ofício e precisa já possuir o item base (você não fabrica o item, apenas adiciona os efeitos mágicos a ele). ",
    prerequisite: "lançar magias de 3º círculo, treinado em Misticismo ou Religião",
    origin: "Herois de Arton"
  },
  { id: "Encantar Itens Médios",
    name: "Encantar Itens Médios",
    description: "Como Encantar Itens Menores, mas você pode encantar itens médios. ",
    prerequisite: "lançar magias de 4º círculo, Encantar Itens Menores",
    origin: "Herois de Arton"
  },
  { id: "Encantar Itens Maiores",
    name: "Encantar Itens Maiores",
    description: "Como Encantar Itens Menores, mas você pode encantar itens maiores. ",
    prerequisite: "lançar magias de 5º círculo, Encantar Itens Médios",
    origin: "Herois de Arton"
  },
  { id: "Especialização em Magia",
    name: "Especialização em Magia",
    description: "Escolha uma magia que possa lançar. A CD para resistir a essa magia aumenta em +2. ",
    prerequisite: "Foco em Magia com a magia escolhida",
    origin: "Herois de Arton"
  },
  { id: "Explosão Fulgente - Aprimoramento",
    name: "Explosão Fulgente - Aprimoramento",
    description: "Suas chamas mágicas emitem um brilho intenso. Um alvo que falhe no teste de resistência fica cego por 1 rodada (ou ofuscado, se já ficou cego por este aprimoramento nessa cena). Este aprimoramento só pode ser aplicado em magias que causam dano de fogo e permitem testes de resistência. Custo: +1 PM.",
    prerequisite: "",
    origin: "Herois de Arton"
  },
  { id: "Gênese Elemental - Aprimoramento",
    name: "Gênese Elemental - Aprimoramento",
    description: "Além do normal, a magia cria 1d4 (+1 por círculo) capangas elementais Pequenos em espaços desocupados adjacentes ao alvo ou dentro da área de efeito da magia (deslocamento 9m, Defesa 15, dano 1d6+1 do tipo da magia, imunidade a atordoamento, cansaço, dano do seu elemento, dano não letal, efeitos de metabolismo e paralisia). Eles desaparecem quando são reduzidos a 0 PV ou no fim da cena. Custo: +3 PM. ",
    prerequisite: "lançar magias de 2° círculo",
    origin: "Herois de Arton"
  },
  { id: "Magia Dividida - Aprimoramento",
    name: "Magia Dividida - Aprimoramento",
    description: "A área da magia é dividida em duas, cada uma com metade do tamanho da original, que não podem se sobrepor. Por exemplo, uma Bola de Fogo (raio de 6m) pode ser dividida em duas áreas com 3m de raio. Custo: +2 PM. ",
    prerequisite: "lançar magias de 2° círculo",
    origin: "Herois de Arton"
  },
  { id: "Magia Suspensa",
    name: "Magia Suspensa",
    description: "Quando lança uma magia com execução de ação de movimento ou padrão, você pode aumentar sua execução para uma ação completa ou para 2 ou 3 rodadas. Se fizer isso, a CD para resistir à magia aumenta respectivamente em +1, +2 ou +5.",
    prerequisite: "",
    origin: "Herois de Arton"
  },
  { id: "Miasma Tóxico - Aprimoramento",
    name: "Miasma Tóxico - Aprimoramento",
    description: "A magia exala vapores nocivos. Um alvo que falhe no teste de resistência fica enjoado por 1 rodada. Este aprimoramento só pode ser aplicado em magias que causam dano de ácido e permitem testes de resistência. Custo: +1 PM.",
    prerequisite: "",
    origin: "Herois de Arton"
  },
  { id: "Prisão Gélida - Aprimoramento",
    name: "Prisão Gélida - Aprimoramento",
    description: "A magia cobre os alvos com cristais de gelo. Um alvo que falhe no teste de resistência fica enredado por 1 rodada. Este aprimoramento só pode ser aplicado em magias que causam dano de frio e permitem testes de resistência. Custo: +1 PM.",
    prerequisite: "",
    origin: "Herois de Arton"
  },
  { id: "Trovão Retumbante - Aprimoramento",
    name: "Trovão Retumbante - Aprimoramento",
    description: "A magia emite um estrondo poderoso. Um alvo que falhe no teste de resistência fica caído (apenas uma vez por cena) e surdo. Este aprimoramento só pode ser aplicado em magias que causam dano de eletricidade e permitem testes de resistência. Custo: +1 PM.",
    prerequisite: "",
    origin: "Herois de Arton"
  },
];