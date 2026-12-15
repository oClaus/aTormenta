import { Improvement, ItemCategory, PriceImprovement, MaterialPriceRow, MaterialItemCategory, MaterialType } from "@/types/superior_item";

export const priceImprovements: PriceImprovement[] = [
  { level: 1, priceIncrease: "+ T$ 300", cdIncrease: "+5" },
  { level: 2, priceIncrease: "+ T$ 3.000", cdIncrease: "+10" },
  { level: 3, priceIncrease: "+ T$ 9.000", cdIncrease: "+15" },
  { level: 4, priceIncrease: "+ T$ 18.000", cdIncrease: "+20" },
];

export const materialPrices: MaterialPriceRow[] = [
  //#region Bestiário de Arton
  { material: "Cera de Abelha-Grifo",
    Arma: "",
    "Armadura Leve": "+T$ 1.500",
    "Armadura Pesada": "",
    Escudo: "+T$ 1.500",
    Esotéricos: "",
    description: "Usada para construir paredes e corredores no interior das colmeias, esta cera pode ser trabalhada em um material leve, resistente e silencioso.",
    description_armadura: "Pode ser empregada apenas em armaduras leves. Itens feitos desta cera não aplicam sua penalidade de armadura em Furtividade.",
    description_escudo: "Itens feitos desta cera não aplicam sua penalidade de armadura em Furtividade.",
    origin: "Bestiário de Arton"
  },
  { material: "Carapaça de Ankthyr",
    Arma: "",
    "Armadura Leve": "+T$ 2.000",
    "Armadura Pesada": "+T$ 6.000",
    Escudo: "+T$ 2.000",
    Esotéricos: "",
    description: "Carapaças de ankhtyr podem ser usadas para fabricar armaduras resistentes e com pouco peso. Apenas armaduras de placas (como couraça, meia armadura, armadura de placas ou armadura de quitina) e escudos podem ser fabricados com esse material. Uma peça vale T$ 2.000.",
    description_armadura: "Armadura leve exige uma peça e concede RD 1. Armadura pesada exige três peças e concede RD 2. (Restrito a armaduras de placas).",
    description_escudo: "Exige uma peça e concede RD 1.",
    origin: "Bestiário de Arton"
  },
  { material: "Osso Entalhado",
    Arma: "+T$ 300",
    "Armadura Leve": "+T$ 300",
    "Armadura Pesada": "+T$ 300",
    Escudo: "+T$ 300",
    Esotéricos: "+T$ 300",
    description: "Ossos especialmente tratados pelos driggs. (Somente pode ser fábricado por Driggs com poder Artesão de Ossos e raramente são vendidos fora de sua aldeia.)",
    description_arma: "Um veneno aplicado na arma não desaparece ao fim da cena (ele ainda acaba ao acertar um ataque).",
    description_armadura: "Você pode aplicar uma dose de veneno de contato no item como se fosse uma arma. Quando uma criatura faz um ataque corpo a corpo contra você, você pode gastar esse veneno para aplicá-lo nesse atacante.",
    description_esoterico: "Você pode aplicar uma dose de veneno de contato no item como se fosse uma arma. Quando usa uma magia de necromancia em uma única criatura, você pode gastar esse veneno para aplicá-lo nesse alvo.",
    origin: "Bestiário de Arton"
  },
  //#endregion

  //#region Tormenta20 - Jogo do Ano
  { material: "Aço-Rubi",
    Arma: "+ T$ 6.000",
    "Armadura Leve": "+ T$ 6.000",
    "Armadura Pesada": "+ T$ 6.000",
    Escudo: "+ T$ 3.000",
    Esotéricos: "+ T$ 6.000",
    description: "Este metal tem a aparência de vidro avermelhado, mas é duro como aço. Aço-rubi é caríssimo e comercializado apenas por uma guilda de ferreiros de Doherimm. Os anões mantém a origem deste material em segredo, mas suspeita-se de que ele seja minerado das profundezas de uma área de Tormenta.",
    description_arma: "A arma ignora 10 pontos de redução de dano, além de ignorar a imunidade a crítico de lefeu.",
    description_armadura: "Fornece uma chance de ignorar o dano extra de acertos críticos e ataques furtivos: armaduras leves e escudos, 25% (1 em 1d4); armaduras pesadas, 50% (qualquer valor par em qualquer dado), cumulativas entre si.",
    description_esoterico: "Quando lança uma magia que causa dano, ela ignora 10 pontos de redução de dano, além de ignorar as imunidades a dano de lefeu.",
    origin: "Tormenta20 - Jogo do Ano"
  },
  { material: "Adamante",
    Arma: "+ T$ 3.000",
    "Armadura Leve": "+ T$ 3.000",
    "Armadura Pesada": "+ T$ 18.000",
    Escudo: "+ T$ 3.000",
    Esotéricos: "+ T$ 3.000",
    description: "Encontrado apenas em meteoritos (e por isso também chamado de “ferro-meteórico”), o adamante é um metal escuro, fosco e mais denso que o aço.",
    description_arma: "Aumenta o dano em um passo",
    description_armadura: " Fornece redução de dano: armaduras leves e escudos, RD 2; armaduras pesadas, RD 5.",
    description_esoterico: "Quando lança uma magia que causa dano, você pode pagar +1 PM para rolar novamente qualquer resultado 1 na rolagem de dano dela.",
    origin: "Tormenta20 - Jogo do Ano",
  },
  { material: "Gelo Eterno",
    Arma: "+ T$ 600",
    "Armadura Leve": "+ T$ 1.500",
    "Armadura Pesada": "+ T$ 3.000",
    Escudo: "+ T$ 1.500",
    Esotéricos: "+ T$ 3.000",
    description: "As gélidas Montanhas Uivantes produzem gelo que nunca derrete. Expedições de aventureiros exploram essa região glacial perigosa à caça deste material fantástico.",
    description_arma: "Causa +2 pontos de dano por frio.",
    description_armadura: "Fornece redução de fogo: armaduras leves e escudos, redução 5; armaduras pesadas, redução 10.",
    description_esoterico: "Quando lança uma magia de frio que causa dano, você pode rolar novamente qualquer resultado 1 na rolagem de dano dela.",
    origin: "Tormenta20 - Jogo do Ano",
  },
  { material: "Madeira Tollon",
    Arma: "+ T$ 1.500",
    "Armadura Leve": "-",
    "Armadura Pesada": "-",
    Escudo: "+ T$ 1.500",
    Esotéricos: "+ T$ 3.000",
    description: "A Floresta de Tollon produz um tipo de madeira negra, dura como aço e dotada de propriedades mágicas. Apenas armas de madeira — arcos, bordões, clavas, lanças, piques e tacapes —, escudos leves e esotéricos podem ser feitos com madeira Tollon.",
    description_arma: "Conta como mágica para vencer redução de dano. Além disso, habilidades ativadas ao se fazer um ataque ou usar a ação agredir têm seu custo em PM reduzido em –1.",
    description_esoterico: "Fornece resistência a magia +2",
    description_escudo: "Fornece resistência a magia +2",
    origin: "Tormenta20 - Jogo do Ano",
  },
  { material: "Matéria Vermelha",
    Arma: "+ T$ 1.500",
    "Armadura Leve": "+ T$ 1.500",
    "Armadura Pesada": "+ T$ 3.000",
    Escudo: "+ T$ 1.500",
    Esotéricos: "+ T$ 3.000",
    description: "Qualquer material de origem lefeu — desde suas garras e carapaças, até minérios e partes de estruturas encontradas em áreas de Tormenta — apresenta propriedades parecidas, sendo conhecido como “matéria vermelha”. Estes itens assustadores impõem ao usuário penalidade de –2 em perícias baseadas em Carisma (exceto Intimidação).",
    description_arma: "Causa +1d6 de dano extra. Porém, sempre que você acerta um ataque com a arma, perde 1 ponto de vida. Lefou e lefeu são imunes tanto ao dano extra de matéria vermelha quanto à perda de vida por usar armas desse material.",
    description_armadura: "Por sua aparência “borrada”, fornecem chance de falha para cada ataque: 10% para escudos e armaduras leves, 25% para armaduras pesadas (cumulativas entre si). Lefeu ignoram este efeito.",
    description_esoterico: "Você e todos os seus inimigos em alcance curto sofrem –2 em testes de resistência contra efeitos mágicos.",
    origin: "Tormenta20 - Jogo do Ano",
  },
  { material: "Mitral",
    Arma: "+ T$ 1.500",
    "Armadura Leve": "+ T$ 1.500",
    "Armadura Pesada": "+ T$ 12.000",
    Escudo: "+ T$ 1.500",
    Esotéricos: "+ T$ 3.000",
    description: "Metal raro e valioso, o mitral é prateado, brilhante e mais leve que aço. Itens de mitral ocupam –1 espaço (mínimo 1).",
    description_arma: "Aumenta sua margem de ameaça em 1. Por exemplo, uma espada longa de mitral tem margem de ameaça 18-20.",
    description_armadura: "Tem sua penalidade de armadura diminuída em 2. Armaduras pesadas de mitral permitem que você aplique até dois pontos de sua Destreza na Defesa.",
    description_esoterico: "Permite que você pague +2 PM ao lançar uma magia para aumentar a CD dela em +2.",
    origin: "Tormenta20 - Jogo do Ano",
  },
  { material: "Couro de Dragão",
    Arma: "-",
    "Armadura Leve": "-",
    "Armadura Pesada": "-",
    Escudo: "-",
    Esotéricos: "-",
    description: "Cobiçado por artesãos em toda Arton, o couro escamado de um dragão verdadeiro é um material especial que pode ser empregado para fabricar certos itens superiores. Tanto o couro bruto quanto itens de couro de dragão não existem à venda; a única maneira de obter esse material é derrotar um dragão.",
    description_armadura: "Armaduras leves e escudos (exigem uma peça): Defesa +1, RD 10 contra o tipo de dano do sopro do dragão e resistência a magia +2. Armaduras pesadas (exigem três peças): Defesa +2, redução de dano 20 contra o tipo de dano do sopro do dragão e resistência a magia +5.",
    description_escudo: "Armaduras leves e escudos (exigem uma peça): Defesa +1, RD 10 contra o tipo de dano do sopro do dragão e resistência a magia +2. Armaduras pesadas (exigem três peças): Defesa +2, redução de dano 20 contra o tipo de dano do sopro do dragão e resistência a magia +5.",
    description_esoterico: "Quando lança uma magia que cause dano do mesmo tipo do sopro do dragão, você pode gastar 1 PM para aumentar o dano da magia em +1 por dado.",
    origin: "Tormenta20 - Jogo do Ano",
  },
  //#endregion

  //#region Ameaças de Arton
  { material: "Casco de Monstro",
    Arma: "+ T$ 750",
    "Armadura Leve": "+ T$ 750",
    "Armadura Pesada": "+ T$ 6.000",
    Escudo: "+ T$ 750",
    Esotéricos: "+ T$ 6.000",
    description: "Os cascos protetores de certos monstros podem substituir aço e outros materiais rígidos, embora sejam mais frágeis; ao sofrer dano de impacto, um item mundano feito de casco de monstro sofre 1 ponto a mais por dado de dano.",
    description_arma: "Conta como uma arma primitiva para a magia Armamento da Natureza e efeitos semelhantes.",
    description_armadura: "Têm sua penalidade de armadura diminuída em 1. Armaduras pesadas de casco permitem aplicar 1 ponto de Destreza na Defesa.",
    description_escudo: "Têm sua penalidade de armadura diminuída em 1.",
    description_esoterico: "Quando lança uma magia, você recebe redução de dano 5 contra o próximo dano que sofrer até sua próxima rodada.",
    origin: "Ameaças de Arton"
  },
  { material: "Couraça de Kaiju",
    Arma: "-",
    "Armadura Leve": "-",
    "Armadura Pesada": "-",
    Escudo: "-",
    Esotéricos: "-",
    description: "Ainda mais raro que couro dracônico, este material pode ser empregado para fabricar itens superiores de grande poder. Jamais encontrado à venda, sendo obtido apenas a partir de um kaiju abatido.",
    description_arma: "Arma (exige uma peça). O dano aumenta um passo. Além disso, quando faz um ataque, se o alvo usar um effect que reduz o dano desse ataque (como Durão ou Escamas Supremas), você pode gastar 2 PM para ignorar o effect. Isso não se aplica a RD.",
    description_armadura: "Armadura leve e escudo (exigem uma peça): RD 10/mágico. Armadura pesada (exige três peças): RD 20/mágico.",
    description_escudo: "Armadura leve e escudo (exigem uma peça): RD 10/mágico.",
    description_esoterico: "Esotérico (exige uma peça). Quando lança uma magia que causa dano, você pode gastar 2 PM para ignorar effects dos alvos que reduzem o dano dessa magia, como Durão ou Evasão (exceto redução de dano e o effect de passar no teste de resistência contra a magia).",
    origin: "Ameaças de Arton"
  },
  { material: "Couro de Bulette",
    Arma: "-",
    "Armadura Leve": "-",
    "Armadura Pesada": "-",
    Escudo: "-",
    Esotéricos: "-",
    description: "Este couro raramente é encontrado à venda; quando não é curtido e tratado logo após a extração, perde suas qualidades especiais.",
    description_armadura: "Armadura leve (exige uma peça): fornece deslocamento de escavação igual à metade de seu deslocamento normal e redução de ácido 5. Armadura pesada (exige três peças): como acima, mas a redução de ácido é 10.",
    description_esoterico: "Esotérico (exige uma peça). Quando lança uma magia de ácido que causa dano, você pode rolar novamente qualquer resultado 1 nas rolagens de dano (mesmo em rodadas subsequentes).",
    origin: "Ameaças de Arton"
  },
  { material: "Cristal de Sol",
    Arma: "-",
    "Armadura Leve": "-",
    "Armadura Pesada": "-",
    Escudo: "-",
    Esotéricos: "-",
    description: "Utilizados pelos ursos das neves para armazenar calor, estes cristais perdem suas propriedades em algumas semanas quando não utilizados, tornando difícil encontrá-los à venda.",
    description_arma: "Arma (exige uma peça). Só pode ser aplicado a armas de corte ou perfuração. A arma causa +2 pontos de dano por fogo.",
    description_armadura: "Armadura e Escudo (exige uma peça). Quando faz um teste de resistência contra um effect de frio, você pode rolar dois dados e usar o melhor resultado.",
    description_escudo: "Armadura e Escudo (exige uma peça). Quando faz um teste de resistência contra um effect de frio, você pode rolar dois dados e usar o melhor resultado.",
    description_esoterico: "Esotérico (exige uma peça). Quando lança uma magia de fogo, você pode gastar 1 PM. Se fizer isso, criaturas que falhem em seu teste de resistência contra a magia ficam em chamas (se a magia já deixa a vítima em chamas, em vez disso o dano das chamas aumenta em +1d6 cumulativo).",
    origin: "Ameaças de Arton"
  },
  { material: "Lanajuste",
    Arma: "+ T$ 600",
    "Armadura Leve": "+ T$ 1.500",
    "Armadura Pesada": "+ T$ 3.000",
    Escudo: "+ T$ 1.500",
    Esotéricos: "+ T$ 3.000",
    description: "Também chamado de coral-de-ferro, é encontrado em paredões afiados banhados pelo mar em Khubar. Mais conhecido por seu uso em lâminas afiadas, o lanajuste também é empregado em outros itens.",
    description_arma: "Ataques com a arma ignoram penalidades por combate submerso. Além disso, pode ser utilizada por devotos do Oceano sem violar suas obrigações e restrições.",
    description_armadura: "Fornece redução de corte: armaduras leves e escudos, redução 5; armaduras pesadas, redução 10.",
    description_escudo: "Fornece redução de corte: armaduras leves e escudos, redução 5; armaduras pesadas, redução 10.",
    description_esoterico: "Quando lança uma magia que causa dano de corte, você pode rolar novamente qualquer resultado 1 na rolagem de dano.",
    origin: "Ameaças de Arton"
  },
  { material: "Pena de Kraken",
    Arma: "-",
    "Armadura Leve": "-",
    "Armadura Pesada": "-",
    Escudo: "-",
    Esotéricos: "-",
    description: "Esse material vítreo extraído da concha interna de um kraken é extremamente afiado. Em seu estado bruto, é quebradiço e difícil de transportar sem equipamento adequado, sendo assim raramente encontrado à venda.",
    description_arma: "Arma (exige uma peça). Quando faz um acerto crítico, o dano aumenta dois passos (antes de ser multiplicado).",
    description_armadura: "Armadura leve e escudo (exigem uma peça): quando uma criatura erra um ataque corpo a corpo contra você, perde 5 pontos de vida. Armadura pesada (exige três peças): quando uma criatura erra um ataque corpo a corpo contra você, perde 10 pontos de vida.",
    description_escudo: "Armadura leve e escudo (exigem uma peça): quando uma criatura erra um ataque corpo a corpo contra você, perde 5 pontos de vida. Armadura pesada (exige três peças): quando uma criatura erra um ataque corpo a corpo contra você, perde 10 pontos de vida.",
    description_esoterico: "Esotérico (exige uma peça). Se o item fornece algum bônus numérico, ele aumenta em +1.",
    origin: "Ameaças de Arton"
  },
  { material: "Prata",
    Arma: "+ T$ 600",
    "Armadura Leve": "+ T$ 1.500",
    "Armadura Pesada": "+ T$ 3.000",
    Escudo: "+ T$ 1.500",
    Esotéricos: "+ T$ 400",
    description: "Embora seja muito maleável, a prata pode ser usada para revestir objetos e conceder propriedades quase mágicas. Por ser usada como revestimento, prata pode ser combinada com um segundo material especial (cada um contando como uma melhoria separada).",
    description_arma: "Causa +2 pontos de dano em espíritos e mortos-vivos e é considerada mágica para atacar essas criaturas.",
    description_armadura: "Fornece redução de dano causado por espíritos e mortos-vivos: armaduras leves e escudos, RD 5; armaduras pesadas, RD 10.",
    description_escudo: "Fornece redução de dano causado por espíritos e mortos-vivos: armaduras leves e escudos, RD 5; armaduras pesadas, RD 10.",
    description_esoterico: "Suas magias causam +2 pontos de dano em espíritos e mortos-vivos.",
    origin: "Ameaças de Arton"
  },
  { material: "Quitina Razza",
    Arma: "-",
    "Armadura Leve": "-",
    "Armadura Pesada": "-",
    Escudo: "-",
    Esotéricos: "-",
    description: "Cobiçada por caçadores de monstros, que a consideram um grande troféu, esta quitina raramente é encontrada à venda; a única forma de obter este material é abater um razza’kham.",
    description_arma: "Arma (exige uma peça). Sempre que rolar o resultado máximo em um dado do dano básico da arma, role um dado extra, repetindo o processo a cada resultado máximo.",
    description_armadura: "Armadura leve e escudo (exigem uma peça): concede +2 em Percepção e seu bônus na Defesa aumenta em 1. Armadura pesada (exigem três peças): concede +5 em Percepção e seu bônus na Defesa aumenta em 2.",
    description_escudo: "Armadura leve e escudo (exigem uma peça): concede +2 em Percepção e seu bônus na Defesa aumenta em 1. Armadura pesada (exigem três peças): concede +5 em Percepção e seu bônus na Defesa aumenta em 2.",
    description_esoterico: "Esotérico (exige uma peça). Sempre que rolar o resultado máximo em um dado do dano básico da magia (sem contar aprimoramentos e outros effects), role um dado extra, repetindo o processo a cada resultado máximo.",
    origin: "Ameaças de Arton"
  },
  //#endregion

  //#region Dragão Brasil
  // Dragão Brasil - 183
  { material: "Chifre de Monstro",
    Arma: "+T$ 9.000",
    "Armadura Leve": "-",
    "Armadura Pesada": "-",
    Escudo: "-",
    Esotéricos: "-",
    description: "Quando polido e tratado de forma adequada, o chifre de certos monstros pode ser utilizado para confeccionar armas capazes de cortes ainda mais letais. Extrair o chifre intacto de qualquer criatura do tipo monstro requer um teste de Sobrevivência (CD 15 + ND do monstro). Chifres de monstros Pequenos ou menores fazem espadas leves; Médios e Grandes, espadas de uma mão; e Enormes ou maiores, espadas de duas mãos.",
    description_arma: "Apenas espadas podem ser feitas deste material. Uma espada de chifre de monstro tem seu multiplicador de crítico aumentado em 1.",
    origin: "Dragão Brasil - 183"
  },
  { material: "Hajalbar",
    Arma: "+T$ 3.000",
    "Armadura Leve": "-",
    "Armadura Pesada": "-",
    Escudo: "-",
    Esotéricos: "-",
    description: "Um material especial místico utilizado na forja de armamentos. Suas propriedades energéticas impregnam a lâmina com poder puro.",
    description_arma: "Apenas espadas que causem dano de corte podem ser fabricadas com este material. Uma espada de hajalbar é considerada mágica para propósitos de redução de dano e imunidades, e causa +2 pontos de dano de essência.",
    origin: "Dragão Brasil - 183"
  },
  // Dragão Brasil - 184
  { material: "Gorádio",
    Arma: "+T$ 250",
    "Armadura Leve": "",
    "Armadura Pesada": "",
    Escudo: "—",
    Esotéricos: "—",
    description: "Os kliren são um povo curioso, com ideias às vezes pouco práticas. Uma delas, conhecida como uma curiosidade entre inventores mais sérios, é o gorádio. Esse material, criado a partir de reações químicas do gorad tradicional, é duro como aço mas tão delicioso quanto uma xícara de gorad quente. Assassinos podem apreciar a possibilidade de comer uma arma para se livrar de provas!",
    description_arma: "Uma arma feita de gorádio pode ser comida como uma ação de movimento, concedendo os benefícios de uma porção de gorad quente. Uma arma de gorádio tem metade dos pontos de vida normais e é vulnerável a fogo. Somente armas leves podem receber essa modificação.",
    origin: "Dragão Brasil - 184" // Ajuste a origem conforme a DB/suplemento
  },
  { material: "Fio-de-aço",
    Arma: "+T$ 300",
    "Armadura Leve": "",
    "Armadura Pesada": "",
    Escudo: "",
    Esotéricos: "",
    description: "A família Roth, de Svalas, tem uma longa tradição de aliança com as aranhas gigantes da Floresta dos Olhos. Alguns de seus membros com inclinação mais marcial criaram o fio-de-aço, um material resistente e afiado criado a partir do tecido de teia de aranha.",
    description_arma: "Uma arma feita de fio-de-aço concede um bônus de +2 para realizar manobras e em testes de Atletismo para escalar. Fio-de-aço é feito e consertado com Ofícios (artesão) em vez de Ofícios (armeiro). Somente armas leves podem ser feitas com esse material.",
    origin: "Dragão Brasil - 184" // Ajuste a origem conforme a DB/suplemento
  },
  // Dragão Brasil - 198
  { material: "Necrotaurite",
  Arma: "—",
  "Armadura Leve": "",
  "Armadura Pesada": "",
  Escudo: "",
  Esotéricos: "—",
  description: "O material desenvolvido por Kamen Roth a partir de estilhaços do chifre de Tauron é tão perigoso quanto raro. Se parece com carvão esculpido, com aspecto poroso apesar da grande resistência. Com os esforços da Academia Arcana, muito foi desvendado sobre a composição e os efeitos da necrotaurite. O material absorve energia divina, podendo inclusive bloquear o contato entre deuses menores e seus servos, se utilizado em quantidades suficientes e em lugares estratégicos. Além disso, pode gerar armas e esotéricos mortais, alinhados à necromancia.\nO maior perigo da necrotaurite, porém, vem quando uma criatura morre com o material dentro do corpo. Isso pode ser feito quando um atacante deixa uma adaga de necrotaurite no corpo de uma vítima ou de forma mais controlada, com implantes deliberados da substância em criaturas vivas em um processo longo e doloroso. Uma criatura morta dessa forma retorna como um morto-vivo; o ND da criatura é igual ao da vítima mais 1d4 (ou 1d8 no caso do implante deliberado). Todos os mortos-vivos conhecidos surgidos dessa forma estavam sob controle de Karmen, talvez por conta de detalhes na criação da própria necrotaurite.\nSua capacidade de absorver energia divina também permite que seja usada como fonte de energia. Todas as peças roubadas dos devotos de Benthos pelo plano de Karmen em Khubar foram convertidas na fonte de energia do colosso purista usado durante sua campanha militar em Svalas.\nDevido à raridade da necrotaurite, quaisquer itens feitos com o material são considerados artefatos.",
  description_arma: "Causa um dado extra de dano de trevas do mesmo tipo da arma.",
  description_esoterico: "+2 na CD de magias de necromancia.",
  origin: "Dragão Brasil - 198"
  },
  //#endregion

  //#region A Lenda de Ghanor
  { material: "Arcanium",
    Arma: "+T$ 30.000 a +T$ 90.000",
    "Armadura Leve": "+T$ 30.000 a +T$ 90.000",
    "Armadura Pesada": "+T$ 30.000 a +T$ 90.000",
    Escudo: "+T$ 30.000 a +T$ 90.000",
    Esotéricos: "+T$ 30.000 a +T$ 90.000",
    description: "O metal mais raro e precioso de Ghanor é lendário por suas propriedades mágicas naturais. Cada item de Arcanium contém uma magia específica. O aumento no preço depende do círculo da magia: +T$ 30.000 para magias de 1º ou 2º círculo, +T$ 60.000 para 3º ou 4º círculo e +T$ 90.000 para 5º círculo. Fabricar o item exige Ofício com CD +10. Pode ser somado a itens superiores.",
    description_arma: "Fornece +2 em testes de ataque e rolagens de dano. Pode lançar a magia contida no item pagando o custo em PM (Int, Sab ou Car).",
    description_armadura: "Fornece +2 na Defesa. Pode lançar a magia contida no item pagando o custo em PM (Int, Sab ou Car). Magias arcanas lançadas por meio do item não sofrem limitação pelo uso de armaduras.",
    description_escudo: "Fornece +2 na Defesa. Pode lançar a magia contida no item pagando o custo em PM (Int, Sab ou Car).",
    description_esoterico: "Aumenta a CD para resistir a suas magias em +1. Pode lançar a magia contida no item pagando o custo em PM (Int, Sab ou Car).",
    origin: "A Lenda de Ghanor"
  },
  //#endregion
];


export const improvements: Improvement[] = [
  //#region A Lenda de Ghanor
  { id: "ampliador",
    name: "Ampliador",
    effect: "Aumenta a área da magia",
    category: ["Esotérico"],
    description: "Quando lança uma magia com área em metros, você pode gastar +1 PM para aumentar a área dessa magia em +3m.",
    origin: "A Lenda de Ghanor"
  },
  { id: "armazenador",
    name: "Armazenador",
    effect: "Armazena até 5 PM",
    category: ["Esotérico"],
    description: "Um esotérico armazenador pode ser carregado com energia mágica. Você pode gastar até 5 PM para armazenar a mesma quantidade de pontos de mana no item. Esses PM podem ser usados para pagar o custo de magias lançadas com o item, e permanecem nele até serem gastos.",
    origin: "A Lenda de Ghanor"
  },
  { id: "runica",
    name: "Rúnica",
    effect: "Resistência a magia +2",
    category: ["Armadura", "Escudo"],
    description: "O item foi gravado com runas especiais que repelem magias nocivas, fornecendo resistência à magia +2. Pré-requisito: outra melhoria qualquer.",
    origin: "A Lenda de Ghanor"
  },
  { id: "sentinela",
    name: "Sentinela",
    effect: "+5 em Defesa, -2 PM",
    category: ["Esotérico"],
    description: "O item usa parte de sua mana pessoal para gerar um campo que desvia ataques. Você recebe +5 em Defesa, mas sofre penalidade de –2 PM. Você pode cancelar ou ativar esse efeito com um ritual que dura 10 minutos, mas os PM gastos não são recuperados automaticamente.",
    origin: "A Lenda de Ghanor"
  },
  // --- CEIFADORA (ARMAS) ---
  {
    id: "ceifadora_animal",
    name: "Ceifadora (Animal)",
    effect: "+1 na margem de ameaça, +1 no multiplicador de crítico", //[cite: 2]
    category: ["Arma"],
    description: "Custo: + T$ 9.000. Feita dos dentes, garras e ossos de um animal. A margem de ameaça e o multiplicador de crítico da arma aumentam em 1 ponto.",
    origin: "A Lenda de Ghanor"
  },
  {
    id: "ceifadora_humanoide",
    name: "Ceifadora (Humanoide)",
    effect: "Sangramento", //[cite: 2]
    category: ["Arma"],
    description: "Custo: + T$ 9.000. Feita dos dentes, garras e ossos de um humanoide. Uma criatura viva atingida fica sangrando. A condição de sangramento é cumulativa (atingida duas vezes perde 2d6 PV por rodada).",
    origin: "A Lenda de Ghanor"
  },
  {
    id: "ceifadora_monstro",
    name: "Ceifadora (Monstro)",
    effect: "+1d8 pontos de dano", //[cite: 2]
    category: ["Arma"],
    description: "Custo: + T$ 9.000. Feita dos dentes, garras e ossos de um monstro. A arma causa +1d8 pontos de dano.",
    origin: "A Lenda de Ghanor"
  },
  {
    id: "ceifadora_morto_vivo",
    name: "Ceifadora (Morto-vivo)",
    effect: "Crítico drena 1d10 PV", //[cite: 2]
    category: ["Arma"],
    description: "Custo: + T$ 9.000. Feita dos dentes, garras e ossos de um morto-vivo. Quando faz um acerto crítico em uma criatura viva, role 1d10. A criatura perde PV iguais à rolagem e você ganha PV temporários iguais ao resultado.",
    origin: "A Lenda de Ghanor"
  },

  // --- MORTALHA (ARMADURAS) ---
  {
    id: "mortalha_animal",
    name: "Mortalha (Animal)",
    effect: "Redução de eletricidade, frio e perfuração 10", //[cite: 2]
    category: ["Armadura", "Escudo"],
    description: "Custo: + T$ 9.000. Feita do esqueleto e da pele de um animal. Concede Redução de eletricidade, frio e perfuração 10.",
    origin: "A Lenda de Ghanor"
  },
  {
    id: "mortalha_humanoide",
    name: "Mortalha (Humanoide)",
    effect: "RD 5", //[cite: 2]
    category: ["Armadura", "Escudo"],
    description: "Custo: + T$ 9.000. Feita do esqueleto e da pele de um humanoide. Concede Redução de dano 5.",
    origin: "A Lenda de Ghanor"
  },
  {
    id: "mortalha_monstro",
    name: "Mortalha (Monstro)",
    effect: "Redução de ácido, corte e fogo 10", //[cite: 2]
    category: ["Armadura", "Escudo"],
    description: "Custo: + T$ 9.000. Feita do esqueleto e da pele de um monstro. Concede Redução de ácido, corte e fogo 10.",
    origin: "A Lenda de Ghanor"
  },
  {
    id: "mortalha_morto_vivo",
    name: "Mortalha (Morto-vivo)",
    effect: "Resistência a magia +1", //[cite: 2]
    category: ["Armadura", "Escudo"],
    description: "Custo: + T$9.000. Feita do esqueleto e da pele de um morto-vivo. Concede Resistência a magia +1 ",
    origin: "A Lenda de Ghanor"
  },

  // --- NECROMÁGICO (ESOTÉRICOS) ---
  {
    id: "necromagico_animal",
    name: "Necromágico (Animal)",
    effect: "+1 ponto de dano por dado", //[cite: 2]
    category: ["Esotérico"],
    description: "Custo: + T$ 9.000. Feito a partir dos olhos, orelhas, língua e órgãos internos de um animal. A magia causa +1 ponto de dano por dado de dano.",
    origin: "A Lenda de Ghanor"
  },
  {
    id: "necromagico_humanoide",
    name: "Necromágico (Humanoide)",
    effect: "–1 PM no custo de magias", //[cite: 2]
    category: ["Esotérico"],
    description: "Custo: + T$ 9.000. Feito a partir dos olhos, orelhas, língua e órgãos internos de um humanoide. O custo da magia diminui em –1 PM.",
    origin: "A Lenda de Ghanor"
  },
  {
    id: "necromagico_monstro",
    name: "Necromágico (Monstro)",
    effect: "Gasta +2 PM por +2 na CD", //[cite: 2]
    category: ["Esotérico"],
    description: "Custo: + T$ 9.000. Feito a partir dos olhos, orelhas, língua e órgãos internos de um monstro. Quando lança uma magia, pode gastar +2 PM para aumentar a CD dela em +2.",
    origin: "A Lenda de Ghanor"
  },
  {
    id: "necromagico_morto_vivo",
    name: "Necromágico (Morto-vivo)",
    effect: "Gasta +2 PM para ignorar RD, resistências e imunidades", //[cite: 2]
    category: ["Esotérico"],
    description: "Custo: + T$ 9.000. Feito a partir dos olhos, orelhas, língua e órgãos internos de um morto-vivo. Quando lança uma magia, pode gastar +2 PM para que ela ignore reduções de dano, resistências e imunidades do alvo.",
    origin: "A Lenda de Ghanor"
  },
  //#endregion

  //#region Uma visita a Vectora
  { id: "Bolsos Internos", 
    name: "Bolsos Internos", 
    effect: "+2 espaços de carga", 
    category: ["Vestuário"], 
    description: "O item aumenta sua capacidade de carga em 2 espaços (ele continua ocupando seu espaço).", 
    origin: "Uma visita a Vectora" 
  },
  { id: "Tarimbado", 
    name: "Tarimbado", 
    effect: "+1 em uma perícia", 
    category: ["Ferramenta", "Vestuário", "Aventura"], 
    description: "O item já foi usado, “amaciado” e aprovado. Ele fornece +1 em uma perícia (determinada quando o item é comprado). Esse bônus só é aplicado se o item estiver sendo empunhado ou vestido, mas é cumulativo com quaisquer bônus fornecidos pelo item. Por exemplo, é possível comprar uma mochila de aventureiro tarimbada que forneça +1 em Iniciativa, ou uma capa pesada aprimorada e tarimbada que forneça +3 em Fortitude.", 
    origin: "Uma visita a Vectora" 
  },
  { id: "Reforjado.", 
    name: "Reforjado", 
    effect: "Força inimigo a rolar um ataque", 
    category: ["Armadura", "Escudo"], 
    description: "O item já viu inúmeros embates e provou ser capaz de resistir a todo tipo de golpe. Uma vez por cena, você pode forçar um inimigo a rolar novamente um teste de ataque recém-feito contra você. Pré-requisito: uma melhoria qualquer.", 
    origin: "Uma visita a Vectora" 
  },
  { id: "Bênção da Guerra.", 
    name: "Bênção da Guerra", 
    effect: "+2 em teste de ataque e dano, -2 vontade", 
    category: ["Arma"], 
    description: "A arma fornece +2 em testes de ataque e rolagens de dano, mas impõe uma penalidade de –2 em Vontade. Pré-requisito: cruel.", 
    origin: "Uma visita a Vectora" 
  },
  { id: "Eletrificada", 
    name: "Eletrificada", 
    effect: "+1d6 de dano de eletricidade", 
    category: ["Arma"], 
    description: "A arma causa +1d6 de dano de eletricidade, mas o torna vulnerável a esse mesmo elemento. Pré-requisitos: certeira e precisa.", 
    origin: "Uma visita a Vectora" 
  },
  //#endregion

  //#region Duelo de Dragões
  { id: "Tesoura", 
    name: "Tesoura", 
    effect: "Acertos críticos causam sangramento", 
    category: ["Arma"], 
    description: "A lâmina da arma se abre e aumenta o ferimento. Uma criatura atingida por um acerto crítico desta arma fica sangrando. Pré-requisito: arma perfurante.",
    origin: "Duelo de Dragões"
   },
  //#endregion

  //#region Tormenta20 - Jogo do Ano
  { id: "certeira", 
    name: "Certeira", 
    effect: "+1 nos testes de ataque", 
    category: ["Arma"], 
    description: "Fabricada para ser mais precisa e balanceada, a arma fornece +1 nos testes de ataque.", 
    origin: "Tormenta20 - Jogo do Ano" 
  },
  { id: "pungente", 
    name: "Pungente", 
    effect: "+2 nos testes de ataque", 
    category: ["Arma"], 
    description: "Temperada diversas vezes para adquirir o fio ou o equilíbrio perfeito, a arma fornece +2 nos testes de ataque. Pré-requisito: Certeira.",
    origin: "Tormenta20 - Jogo do Ano"
  },
  { id: "cruel", 
    name: "Cruel", 
    effect: "+1 nas rolagens de dano", 
    category: ["Arma"], 
    description: "Rebarbas, espinhos e até mesmo lâminas adicionais compõem uma arma cruel. Ela fornece +1 nas rolagens de dano.",
    origin: "Tormenta20 - Jogo do Ano"
  },
  { id: "atroz", 
    name: "Atroz", 
    effect: "+2 nas rolagens de dano", 
    category: ["Arma"], 
    description: "Uma arma é amontoada de pontas, ganchos e protuberâncias. É difícil empunhá-la sem se machucar, mas ela fornece +2 nas rolagens de dano. Pré-requisito: Cruel.",
    origin: "Tormenta20 - Jogo do Ano"
  },
  { id: "equilibrada", 
    name: "Equilibrada", 
    effect: "+2 em testes de manobras", 
    category: ["Arma"], 
    description: "Uma arma equilibrada é forjada com o balanço perfeito, o que facilita movimentos complexos. Ela fornece +2 em testes de manobras (desarmar, quebrar etc.).",
    origin: "Tormenta20 - Jogo do Ano" 
  },
  { id: "harmonizada-arma", 
    name: "Harmonizada", 
    effect: "Custo de habilidades de ataque diminui em –1 PM", 
    category: ["Arma"], 
    description: "A arma foi banhada em óleos alquímicos que a deixaram sintonizada com a aura de seu usuário. Escolha uma habilidade ativada ao se fazer um ataque ou usar a ação agredir e que custe pontos de mana. Esta habilidade tem seu custo em PM reduzido em –1 se utilizada com esta arma. Pré-requisito: outra melhoria qualquer.", 
    origin: "Tormenta20 - Jogo do Ano" 
  },
  { id: "injecao-alquimica", 
    name: "Injeção Alquímica", 
    effect: "Gera efeito de preparado", 
    category: ["Arma"], 
    description: "Um minúsculo frasco de cerâmica ou vidro é inserido ao longo da arma, junto com um mecanismo injetor ativado por impacto. Um ataque que acerte causa seu dano normal e libera uma carga de um preparado (como ácido ou fogo alquímico) ou de água benta, que atinge o alvo automaticamente. A melhoria tem espaço para 2 doses. Carregá-la exige uma ação completa e o gasto dos itens com os quais você quiser carregá-la.", 
    origin: "Tormenta20 - Jogo do Ano"
  },
  { id: "macica", 
    name: "Maciça", 
    effect: "+1 no multiplicador de crítico", 
    category: ["Arma"], 
    description: "A arma é feita com material denso, fazendo com que seus golpes tenham um impacto terrível. O multiplicador de crítico da arma aumenta em 1 ponto. Uma arma não pode ser maciça e precisa.", 
    origin: "Tormenta20 - Jogo do Ano" 
  },
  { id: "material-especial-arma", 
    name: "Material especial", 
    effect: "Conforme o material", 
    category: ["Arma", "Armadura", "Escudo", "Esotérico"], 
    description: "A arma, armadura, escudo ou item esotérico é feito de, ou banhado em óleos alquímicos que a deixaram sintonizada com a aura de seu usuário. Escolha uma habilidade ativada ao se fazer um ataque ou usar a ação agredir e que custe pontos de mana. Esta habilidade tem seu custo em PM reduzido em –1 se utilizada com esta arma. Pré-requisito: outra melhoria qualquer.", 
    origin: "Tormenta20 - Jogo do Ano" 
  },
  { id: "mira-telescopica", 
    name: "Mira telescópica",
     effect: "Aumenta alcance da arma", 
     category: ["Arma"], 
     description: "Aumenta o alcance da arma em uma categoria (de curto para médio, de médio para longo) e o alcance da habilidade Ataque Furtivo para médio. Esta melhoria só pode ser aplicada em armas de disparo (exceto fundas).", 
     origin: "Tormenta20 - Jogo do Ano" 
  },
  { id: "precisa", 
    name: "Precisa", 
    effect: "+1 na margem de ameaça", 
    category: ["Arma"], 
    description: "Cuidado especial foi tomado ao temperar o aço desta arma, para que seu fio se mantenha sempre como uma navalha. A margem de ameaça aumenta em 1 ponto. Uma arma não pode ser precisa e maciça.", 
    origin: "Tormenta20 - Jogo do Ano" 
  },
  { id: "ajustada", 
    name: "Ajustada", 
    effect: "–1 na penalidade de armadura", 
    category: ["Armadura", "Escudo"], 
    description: "Feito com peças medidas com precisão, o item tem a sua penalidade de armadura diminuída em 1.", 
    origin: "Tormenta20 - Jogo do Ano" 
  },
  { id: "sob-medida", 
    name: "Sob medida", 
    effect: "–2 na penalidade de armadura", 
    category: ["Armadura", "Escudo"], 
    description: "Embora muitas armaduras sejam feitas especificamente para um usuário, esta passou por um período extenso de ajustes e refinamento, adequando-se com perfeição ao seu corpo. Reduz a penalidade por armadura em 2, mas apenas para o usuário específico (para outros, comporta-se como um item ajustado). Pré-requisito: Ajustada.", 
    origin: "Tormenta20 - Jogo do Ano"
  },
  { id: "delicada", 
    name: "Delicada", 
    effect: "Aplica 1 ponto de Des na Defesa", 
    category: ["Armadura", "Escudo"], 
    description: "Apenas os materiais mais leves foram usados nesta armadura. As placas têm a espessura mínima necessária para oferecer a proteção que devem. Esta melhoria só pode ser aplicada a armaduras pesadas e permite que o personagem aplique 1 ponto de sua Destreza na Defesa (ou de outro atributo, caso o utilize em vez de Des). Uma armadura não pode ser delicada e reforçada.", 
    origin: "Tormenta20 - Jogo do Ano" 
  },
  { id: "espinhosa-armadura", 
    name: "Espinhosa (armadura)", 
    effect: "Causa dano ao agarrar", 
    category: ["Armadura"], 
    description: "Uma armadura coberta de espinhos é uma visão impressionante — principalmente se os espinhos estiverem banhados com o sangue dos inimigos! Se o usuário agarrar ou for agarrado por uma criatura, causa dano de perfuração nesta criatura igual a sua Força. O dano é causado quando a manobra é feita e no início de cada turno do personagem, enquanto ela for mantida.", 
    origin: "Tormenta20 - Jogo do Ano" 
  },
  { id: "espinhosa-escudo", 
    name: "Espinhosa (escudo)", 
    effect: "Aumenta dano do escudo", 
    category: ["Escudo"], 
    description: "Aumenta o dano de um ataque com escudo em um passo.", 
    origin: "Tormenta20 - Jogo do Ano" 
  },
  { id: "polida", 
    name: "Polida", 
    effect: "+5 na Defesa na primeira rodada", 
    category: ["Armadura", "Escudo"], 
    description: "A armadura ou escudo foi feito com metais reluzentes. Além de bonita, a luz refletida ofusca inimigos. Em ambientes iluminados, o bônus de Defesa do item aumenta em +5, mas apenas na primeira rodada de combate — após isso, os inimigos se acostumam ao reflexo.", 
    origin: "Tormenta20 - Jogo do Ano"
  },
  { id: "reforcada", 
    name: "Reforçada", 
    effect: "+1 na Defesa, +1 na penalidade de armadura", 
    category: ["Armadura", "Escudo"], 
    description: "Se for uma armadura, o item possui uma camada adicional de tecido, malha mais densa ou placas mais grossas. Se for um escudo, possui uma chapa mais espessa. O bônus na Defesa e a penalidade de armadura do item aumentam em 1. Um item não pode ser reforçado e delicado.", 
    origin: "Tormenta20 - Jogo do Ano" 
  },
  { id: "selada", 
    name: "Selada", 
    effect: "+1 nos testes de resistência", 
    category: ["Armadura", "Escudo"], 
    description: "A armadura foi forjada de forma a proteger todo o corpo do usuário, sem deixar espaço para nem mesmo um alfinete! Esta melhoria fornece um bônus de +1 em testes de resistência, mas só pode ser aplicado em armaduras pesadas.", 
    origin: "Tormenta20 - Jogo do Ano" 
  },
  { id: "canalizador", 
    name: "Canalizador", 
    effect: "+1 no limite de PM", 
    category: ["Esotérico"], 
    description: "O esotérico possui uma gema mística que permite que você canalize mais mana do que normalmente seria capaz. O máximo de PM que você pode gastar em magias aumenta em +1.", 
    origin: "Tormenta20 - Jogo do Ano" 
  },
  { id: "energetico", 
    name: "Energético", 
    effect: "+1d6 no dano de magias", 
    category: ["Esotérico"], 
    description: "Catalisadores alquímicos inseridos no item fazem com que ele potencialize energias mágicas. Suas magias que causam dano causam +1d6 pontos de dano do mesmo tipo de magia.", 
    origin: "Tormenta20 - Jogo do Ano" 
  },
  { id: "harmonizado-esoterico", 
    name: "Harmonizado", 
    effect: "Custo de uma magia diminui em –1 PM", 
    category: ["Esotérico"], 
    description: "Escolha uma magia. Seu custo diminui em –1 PM. Você pode mudar a magia afetada pelo item com um ritual que exige um dia e T$ 100 em ingredientes.", 
    origin: "Tormenta20 - Jogo do Ano" 
  },
  { id: "poderoso", 
    name: "Poderoso", 
    effect: "+1 na CD de suas magias", 
    category: ["Esotérico"], 
    description: "A CD para resistir a suas magias aumenta em +1.", 
    origin: "Tormenta20 - Jogo do Ano" 
  },
  { id: "vigilante", 
    name: "Vigilante", 
    effect: "+2 na Defesa", 
    category: ["Esotérico"], 
    description: "O item usa parte de sua mana pessoal para gerar um campo que desvia ataques. Você recebe +2 na Defesa.", 
    origin: "Tormenta20 - Jogo do Ano" 
  },
  { id: "aprimorado", 
    name: "Aprimorado", 
    effect: "+1 em testes de perícia", 
    category: ["Ferramenta", "Vestuário"], 
    description: "O item é construído de forma cuidadosa e com os melhores materiais. Esta melhoria só pode ser aplicada a uma ferramenta ou vestuário que modifique uma perícia (reduza uma penalidade ou forneça um bônus) e fornece um bônus de +1 nessa perícia (ou aumenta o bônus fornecido em +1). Por exemplo, uma maleta de medicamentos aprimorada fornece +1 em Cura e uma luva de pelica aprimorada fornece +2 em Ladinagem.", 
    origin: "Tormenta20 - Jogo do Ano" 
  },
  { id: "banhado-a-ouro", 
    name: "Banhado a ouro", 
    effect: "+2 em Diplomacia", 
    category: ["Qualquer"], 
    description: "Uma melhoria favorita de nobres pomposos ou de aventureiros que acabaram de enriquecer. Fornece +2 em Diplomacia. O mestre pode mudar o bônus para uma penalidade de –2 contra pessoas que desprezam ostentação. Além disso, pode atrair a cobiça de ladrões.", 
    origin: "Tormenta20 - Jogo do Ano" 
  },
  { id: "cravejado-de-gemas", 
    name: "Cravejado de gemas", 
    effect: "+2 em Enganação", 
    category: ["Qualquer"], 
    description: "É fácil ser persuadido por alguém opulento o bastante para ostentar um item cravejado de gemas. Fornece +2 em Enganação. Assim como um item banhado a ouro, um item cravejado de gemas pode atrair a cobiça de ladrões.", 
    origin: "Tormenta20 - Jogo do Ano" 
  },
  { id: "discreto", 
    name: "Discreto", 
    effect: "–1 Espaço, +5 para ocultar", 
    category: ["Qualquer"], 
    description: "O item é disfarçado como outro item inócuo (como um florete escondido em uma bengala) ou modificado para ser telescópico (podendo se dobrar em si mesmo para ocupar menos espaço). O item ocupa –1 espaço (mínimo 1) e fornece +5 em testes de Ladinagem para ser ocultado.", 
    origin: "Tormenta20 - Jogo do Ano" 
  },
  { id: "macabro", 
    name: "Macabro", 
    effect: "+2 em Intimidação, –2 em Diplomacia", 
    category: ["Qualquer"], 
    description: "O macabro é pintado com sangue seco, esculpido na forma de uma caveira ou decorado com pedaços de orelhas, dedos e olhos. Essa aparência assustadora fornece +2 em Intimidação, mas impõe uma penalidade de –2 em Diplomacia.", 
    origin: "Tormenta20 - Jogo do Ano" 
  },
//#endregion

  //#region Ameaças de Arton
  { id: "multifuncional", 
      name: "Multifuncional", 
      effect: "Item funciona para uma segunda perícia com o mesmo atributo", 
      category: ["Ferramenta", "Vestuário"], 
      description: "Esta melhoria só pode ser aplicada em um item que modifica uma perícia (fornecendo bônus ou reduzindo penalidade). Escolha outra perícia que usa o mesmo atributo-chave; o item passa a funcionar também para a segunda perícia escolhida (mas não se aplica a testes de ataque).", 
      origin: "Ameaças de Arton" 
  },
  { id: "penetrante", 
      name: "Penetrante", 
      effect: "Ignora 5 pontos de redução de dano", 
      category: ["Arma"], 
      description: "A arma ignora 5 pontos da redução de dano. Pré-requisito: cruel.", 
      origin: "Ameaças de Arton" 
  },
  //#endregion

  //#region Dragão Brasil
  // Dragão Brasil - 183
  { id: "quelicera", 
    name: "Quelícera", 
    effect: "+2 na CD de qualquer veneno aplicado na arma", 
    category: ["Arma"], 
    description: "Esta modificação só pode ser aplicada em espadas curtas. A lâmina é mergulhada por dias em uma mistura secreta de venenos, tornando-se escura e porosa, sem perder seu fio ou tenacidade. Qualquer veneno aplicado na arma tem sua CD aumentada em +2.",
    origin: "Dragão Brasil - 183"
  },
  { id: "lamina_runica", 
    name: "Lâmina Rúnica", 
    effect: "Arma é considerada item esotérico (cetro ou varinha)", 
    category: ["Arma"], 
    description: "Geralmente aplicada em espadas curtas por conta do preço e aproveitamento de material, esta modificação pode ser aplicada em qualquer espada. As runas na lâmina fazem a arma ser considerada um item esotérico com as mesmas propriedades de um cetro elemental ou de uma varinha arcana (escolhido na criação). Além disso, a arma é considerada tanto uma arma quanto um item esotérico.",
    origin: "Dragão Brasil - 183"
  },
  { id: "luminosa", 
    name: "Luminosa", 
    effect: "1 PM para emitir luz; ofusca inimigos adjacentes ao ativar", 
    category: ["Arma"], 
    description: "Uma arma com esta modificação possui uma reserva de neon que pode ser ativada para gerar uma luz forte e intensa. Você pode gastar 1 PM para fazer a arma emitir luz azulada como uma tocha até o fim da cena. Se fizer isso em combate, criaturas adjacentes quando você ativa o neon ficam ofuscadas por uma rodada.",
    origin: "Dragão Brasil - 183"
  },
  // Dragão Brasil - 184
  { id: "estampada",
    name: "Estampada",
    effect: "+2 em Enganação para fintar; +2 em Carisma com aventureiros em Moreania",
    category: ["Arma", "Escudo"],
    description: "Somente armas de duas mãos e escudos podem receber essa melhoria, devido à superfície necessária. Uma arma estampada concede um bônus de +2 em testes de Enganação para fintar. Em Moreania, uma arma estampada concede +2 em testes baseados em Carisma com outros aventureiros.",
    origin: "Dragão Brasil - 184"
  },
  { id: "vela",
    name: "Vela",
    effect: "Funciona como uma tocha até o final da cena",
    category: ["Arma"],
    description: "Truque: troca o alvo para 1 espada empunhada. Em vez do normal, a arma funciona como uma tocha até o final da cena.",
    origin: "Dragão Brasil - 184"
  },
  // Dragão Brasil - 189
  { id: "cano_duplo",
    name: "Cano Duplo",
    effect: "Armazena duas balas carregadas por vez",
    category: ["Arma"],
    description: "Você pode ter duas balas carregadas por vez. Cada cano requer uma ação de recarga separada. Só pode ser aplicado a armas que disparem balas.",
    origin: "Dragão Brasil - 189"
  },
  { id: "cartucho_de_papel",
    name: "Cartucho de Papel",
    effect: "Recarga diminui em um passo, +1 chance de falha, –2 contra fogo",
    category: ["Munição"],
    description: "Essa melhoria pode ser aplicada apenas a balas como pacotes de munição. Trata-se de um pequeno tubo de papel tratado alquimicamente que contém tanto a pólvora quanto a bala. A recarga é muito mais rápida com cartuchos de papel, diminuindo em um passo. Porém, a chance de falha aumenta em um (além do normal pela melhoria) e carregar qualquer quantidade de cartuchos de papel impõe um redutor de –2 em testes de resistência contra qualquer efeito de fogo. Caso obtenha um resultado 1 em um teste de resistência contra efeitos de fogo, o portador fica em chamas e todos os seus cartuchos de papel são destruídos. Só pode ser aplicado a balas.",
    origin: "Dragão Brasil - 189"
  },
  { id: "engraxado",
    name: "Engraxado",
    effect: "+2 em Iniciativa, –2 para resistir a desarmar",
    category: ["Arma"],
    description: "Uma solução alquímica permite que a arma seja sacada rapidamente, concedendo +2 em iniciativa. O usuário sofre –2 em testes para resistir contra a manobra desarmar.",
    origin: "Dragão Brasil - 189"
  },
  { id: "municao_expansiva",
    name: "Munição Expansiva",
    effect: "–5 em Medicina e cura pela metade no alvo",
    category: ["Munição"],
    description: "Essa melhoria cruel faz com que a munição se expanda e torne um ferimento ainda pior depois de acertar. Até que o alvo recupere todos os seus pontos de vida, qualquer teste de Medicina para ajudá-lo sofre penalidade de –5 e qualquer magia de cura tem efeito pela metade (o conjurador pode gastar +1 PM para causar efeito total). Só pode ser aplicado em balas.",
    origin: "Dragão Brasil - 189"
  },
  { id: "tambor",
    name: "Tambor",
    effect: "Armazena até três tiros",
    category: ["Arma"],
    description: "Essa evolução do cano duplo permite que até três tiros sejam armazenados em um tambor, que é girado conforme a arma dispara. Só pode ser aplicado a armas que disparem balas. Pré-requisito: cano duplo.",
    origin: "Dragão Brasil - 189"
  },
  // Dragão Brasil - 192
  { id: "Agulha", 
    name: "Agulha", 
    effect: "Ignora 5 pontos de redução de dano", 
    category: ["Munição"], 
    description: "Uma munição de ponta muito afiada, pensada para penetrar entre as frestas de placas ou através de malhas resistentes. Ignora 5 pontos de redução de dano.",
    origin: "Dragão Brasil - 192"
   },
   { id: "Assobiadora", 
    name: "Assobiadora", 
    effect: "Simulam o pio de um pássaro específico quando disparadas", 
    category: ["Munição"], 
    description: "Estas munições simulam o pio de um pássaro específico quando disparadas. Alguns povos, como os elfos, usam esses pios para trocar mensagens simples a longas distâncias. Um teste de Sobrevivência (CD 20) permite distinguir o som da munição do pio do animal.",
    origin: "Dragão Brasil - 192"
   },
   { id: "Cauda-de-Andorinha", 
    name: "Cauda-de-Andorinha", 
    effect: "Causa sangramento", 
    category: ["Munição"], 
    description: "Essas munições possuem de duas a quatro rebarbas a partir da ponta, extremamente afiadas; sua função é causar um grande ferimento, que deixa o alvo sangrando até a morte. Se causar dano em uma criatura em alcance curto (ou médio, se tiver o poder Olho do Falcão), você deixa a vítima sangrando.",
    origin: "Dragão Brasil - 192"
   },
   { id: "Crescente de Lena", 
    name: "Crescente de Lena", 
    effect: "Derruba criaturas pequenas ou voadoras", 
    category: ["Munição"], 
    description: "Essa ponta em formato de lua crescente não tem uma boa aerodinâmica, mas é ideal para derrubar criaturas diminutas ou que estejam voando. Permite executar a manobra derrubar contra alvos Pequenos ou menores, ou que estejam voando, mas reduz o alcance para curto.",
    origin: "Dragão Brasil - 192"
   },
   { id: "Punhal", 
    name: "Punhal", 
    effect: "+2 de ataque em alvos com armadura", 
    category: ["Munição"], 
    description: "Essa munição possui uma ponta curta e resistente, projetada para perfurar armaduras. Concede +2 em testes de ataque contra alvos vestindo armaduras.",
    origin: "Dragão Brasil - 192"
   },
   { id: "Rombuda", 
    name: "Rombuda", 
    effect: "Causa dano não letal", 
    category: ["Munição"], 
    description: "Essa flecha tem uma ponta rombuda e acolchoada. Pode ser feita na própria haste, com a ponta grossa, com uma pedra arredondada amarrada por tiras de couro, ou apenas bolotas de argila secas ao sol. Você pode causar dano não letal com essa munição sem penalidades no ataque, mas seu alcance é reduzido para curto.",
    origin: "Dragão Brasil - 192"
   },
  //#endregion
  

  

  
   {
    id: "farpada",
    name: "Farpada",
    effect: "Acertos críticos provocam sangramento",
    category: ["Arma"],
    description: "A arma possui farpas ou espinhos que aumentam a gravidade de seus golpes. Uma criatura atingida por um acerto crítico da arma fica sangrando e sofre –5 em testes de Constituição para remover essa condição até o fim da cena. Só pode ser aplicada em armas de corte ou perfuração. Pré-requisito: cruel.",
    origin: "Herois de Arton"
  },
  {
    id: "fosforo",
    name: "Fósforo",
    effect: "Munição ofusca o alvo",
    category: ["Munição"],
    description: "Esta melhoria só pode ser aplicada em munições. A munição possui uma pequena carga de pó incandescente que a deixa mais leve (seu dano diminui em um passo). Entretanto, quando atinge o alvo, ela irrompe em um lampejo luminoso momentâneo que o deixa ofuscado por 1 rodada.",
    origin: "Herois de Arton"
  },
  {
    id: "guarda",
    name: "Guarda",
    effect: "+1 na Defesa e em testes contra manobras",
    category: ["Arma"],
    description: "A arma possui uma proteção elaborada próxima a sua empunhadura, que fornece +1 na Defesa e em testes contra manobras. Só pode ser aplicada em armas corpo a corpo.",
    origin: "Herois de Arton"
  },
  {
    id: "incendiaria",
    name: "Incendiária",
    effect: "Munição causa dano por fogo e pode deixar em chamas",
    category: ["Munição"],
    description: "Esta melhoria só pode ser aplicada em munições. A munição causa +1 ponto de dano de fogo e, se acertar por 5 ou mais, deixa o alvo em chamas.",
    origin: "Herois de Arton"
  },
  {
    id: "pressurizada",
    name: "Pressurizada",
    effect: "+2 em ataque e dano ao acionar mecanismo",
    category: ["Arma"],
    description: "A arma possui um mecanismo articulado em seu interior, formado por um pistão e uma câmara de ar. Você pode gastar uma ação completa para puxar o pistão e pressurizar a câmara. Quando faz um ataque com a arma, se ela estiver pressurizada, você pode descarregar a pressão para aumentar o impacto do golpe. Se fizer isso, você recebe +2 no teste de ataque e na rolagem de dano. Esta melhoria só pode ser aplicada a armas corpo a corpo de impacto e armas de fogo.",
    origin: "Herois de Arton"
  },
  {
    id: "balistico",
    name: "Balístico",
    effect: "Ataques com escudo podem causar dano adicional",
    category: ["Escudo"],
    description: "O escudo possui um mecanismo que usa a energia de balas de armas de fogo para aumentar o impacto de seus golpes. Quando faz um ataque com o escudo, você pode ativar o mecanismo e gastar uma bala para aumentar o dano do escudo em +2d6. Esta melhoria só pode ser aplicada em escudos. Ela tem espaço para 2 balas e recarregá-la exige uma ação completa e o gasto das balas. Pré-requisito: reforçado.",
    origin: "Herois de Arton"
  },
  {
    id: "injetora",
    name: "Injetora",
    effect: "Usa um efeito de preparado ou poção",
    category: ["Armadura"],
    description: "Um minúsculo frasco de cerâmica ou vidro é inserido dentro da armadura, junto a um mecanismo injetor ativado com um gesto específico. Você pode gastar uma ação de movimento para acionar o mecanismo e ingerir uma dose de um preparado ou poção. A melhoria tem espaço para 1 dose. Carregá-la exige uma ação completa e o gasto da dose.",
    origin: "Herois de Arton"
  },
  {
    id: "prudente",
    name: "Prudente",
    effect: "Atenua uma falha crítica",
    category: ["Armadura"],
    description: "Alguns aventureiros temem mais seus próprios erros do que os golpes dos adversários. Para eles existe esta melhoria, que pode ser aplicada a qualquer armadura. Representa dezenas de pequenos e grandes ajustes feitos para minimizar a chance de que um descuido do usuário cause sua ruína: grevas são equipadas com suportes para dificultar escorregões, elmos são abertos em pontos estratégicos para melhorar a audição e a visão, manoplas recebem cobertura aderente para impedir que armas sejam derrubadas... Se estiver usando a regra opcional Falhas Críticas (p. 300), uma vez por dia você pode rolar duas vezes na Tabela 4-6 e escolher o resultado que preferir.",
    origin: "Herois de Arton"
  },
  {
    id: "potencializador",
    name: "Potencializador",
    effect: "+2 no limite de PM",
    category: ["Esotérico"],
    description: "O esotérico possui duas gemas místicas que, combinadas, permitem que você canalize mais mana do que normalmente seria capaz. O máximo de PM que você pode gastar em magias aumenta em +2. Pré-requisito: canalizador.",
    origin: "Herois de Arton"
  },
  {
    id: "brasonado",
    name: "Brasonado",
    effect: "Usa a perícia do item para mudar atitude",
    category: ["Ferramenta", "Vestuário"],
    description: "Esta melhoria também é conhecida como “de grife”. O item é estampado com o brasão da guilda, loja ou casa comercial famosa que o fabricou ou vendeu, de forma muito proeminente, quase como um anúncio. Por exemplo, traz o brasão da alfaiataria Legrasse & Legrasse, de Valkaria, ou da Guilda Comercial Joia do Poente, de Halak-Tûr. Quando faz seu primeiro teste de de Diplomacia para mudar atitude em uma cena, você pode substituí-lo por um teste de outra perícia na qual o item forneça bônus (mas apenas com pessoas que admiram ostentação, a critério do mestre). Um item não pode ser brasonado e discreto.",
    origin: "Herois de Arton"
  },
  {
    id: "usado",
    name: "Usado",
    effect: "Pode rolar novamente 1 natural",
    category: ["Ferramenta", "Vestuário"],
    description: "O item não foi comprado assim que foi fabricado — já está gasto e mostra marcas de uso, tendo passado pelas mãos de vários aventureiros, plebeus, nobres, bandidos... Em compensação, está “amaciado”, ajustando-se melhor do que qualquer peça recém-feita e ainda não testada. Uma vez por dia, você pode rolar novamente um resultado 1 natural em um teste de perícia com o item. Esta melhoria não pode ser aplicada por um artesão, apenas adquirida quando o item é comprado de segunda mão.",
    origin: "Herois de Arton"
  },
  {
    id: "deslumbrante",
    name: "Deslumbrante",
    effect: "+1 na CD de habilidades baseadas em Carisma",
    category: ["Armadura", "Vestuário"],
    description: "O item não é apenas decorado com metais ou pedras preciosas, ele é um ícone de ostentação dourada e brilhante, uma verdadeira pilha de luxo e exagero. A CD para resistir às suas habilidades baseadas em Carisma aumenta em +1. Só pode ser aplicada em armaduras e vestuários. Pré-requisito: banhado a ouro ou cravejado de gemas.",
    origin: "Herois de Arton"
  },
  {
    id: "canonico",
    name: "Canônico",
    effect: "+1 na CD para resistir a habilidades mágicas divinas",
    category: ["Arma", "Armadura", "Escudo", "Ferramenta", "Vestuário"],
    description: "Canônico. O item possui inscrições sagradas referentes a uma divindade específica. Se você for devoto dessa divindade, a CD de suas habilidades mágicas aumenta em +1.",
    origin: "Deuses de Arton",
  },
  {
    id: "conduite",
    name: "Conduíte",
    effect: "Reduz em –1 PM o custo de Abençoar Arma",
    category: ["Arma"],
    description: "Conduíte. A empunhadura da arma é ornamentada com uma medalha ou outro objeto minúsculo de significado religioso que a torna mais propícia para receber bênçãos. O custo para usar o poder Abençoar Arma nela é reduzido em –1 PM.",
    origin: "Deuses de Arton",
  },
  {
    id: "devotado",
    name: "Devotado",
    effect: "Reduz em –1 PM o custo de um poder concedido",
    category: ["Arma", "Armadura", "Escudo", "Ferramenta", "Vestuário"],
    description: "Devotado. O item foi banhado em água abençoada e sintonizado com o espírito de seu usuário. Escolha um poder concedido com custo em PM. Esse custo é reduzido em –1. Pré-requisito: Inscrito.",
    origin: "Deuses de Arton",
  },
  {
    id: "diligente",
    name: "Diligente",
    effect: "Reduz em –1 PM o custo de Prece de Combate",
    category: ["Armadura", "Escudo", "Ferramenta", "Vestuário"],
    description: "Diligente. O item é decorado com símbolos que evocam aspectos divinos de combate ou proteção. Reduz o custo do poder Prece de Combate em –1 PM.",
    origin: "Deuses de Arton",
  },
  {
    id: "inscrito",
    name: "Inscrito",
    effect: "Conta como símbolo sagrado",
    category: ["Armadura", "Escudo", "Ferramenta", "Vestuário"],
    description: "Inscrito. O item possui inscrições religiosas de uma divindade específica e conta como um símbolo sagrado desse deus (inclusive fornecendo o bônus de +1 em testes de resistência).",
    origin: "Deuses de Arton",
  },
];