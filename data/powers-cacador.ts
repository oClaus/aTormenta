import { Power } from "@/types/power";
export const powersCacador: Power[] = [
  //#region A Lenda de Ghanor
  { id: "Mestre Armadilheiro",
    name: "Mestre Armadilheiro",
    description: "CD de suas armadilhas aumenta em +2. Você pode gastar uma ação completa e 5 PM para preparar duas armadilhas ao mesmo tempo.",
    prerequisite: "Armadilheiro, dois poderes de armadilha.",
    origin: "A Lenda de Ghanor"
  },
  //#endregion

  //#region Dragão Brasil
  // Dragão Brasil - 192
  { id: "ARMADILHA OPORTUNISTA",
    name: "Armadilha Oportunista",
    description: "Uma vez por rodada, quando acerta mais de um ataque corpo a corpo contra a mesma criatura, você pode gastar 3 PM e uma ação de movimento para preparar uma armadilha oportunista. Ela afeta o espaço ocupado pela criatura ou a área normal da armadilha, o que for menor. No início de seu próximo turno, a criatura ativa a armadilha (Reflexos CD Sab evita).",
    prerequisite: "Armadilheiro.",
    origin: "Dragão Brasil - 192"
  },
  { id: "CARNIFICINA",
    name: "Carnificina",
    description: "Quando você reduz uma criatura a 0 PV, todos os inimigos em alcance curto ficam abalados até o final da cena (Vontade CD Sab evita). Criaturas do tipo escolhido para sua habilidade Inimigo sofrem -5 no teste de Vontade.",
    prerequisite: "Inimigo.",
    origin: "Dragão Brasil - 192"
  },
  { id: "Corte Arterial",
    name: "Corte Arterial",
    description: "Quando você acerta um alvo com mais de um ataque corpo a corpo de corte no mesmo turno, no mesmo turno, pode gastar 1 PM para deixá-lo sangrando.",
    prerequisite: "Ambidestria.",
    origin: "Dragão Brasil - 192"
  },
  {
    id: "Defesa Hostil",
    name: "Defesa Hostil",
    description: "Enquanto empunha uma lança com as duas mãos, você soma sua Sabedoria na Defesa (limitada pelo seu nível) contra qualquer oponente que esteja a mais de 1,5m de você.",
    prerequisite: "Lanceiro.",
    origin: "Dragão Brasil - 192"
  },
  {
    id: "Disparo Retentor",
    name: "Disparo Retentor",
    description: "Quando faz um ataque à distância contra um inimigo em alcance curto (ou médio, se você tiver Olho do Falcão) que esteja adjacente a uma superfície vertical (como uma parede), você pode gastar 1 PM. Se acertar o ataque, em vez de causar dano, você deixa o alvo agarrado e imóvel. A criatura pode se soltar (o que encerra as condições) fazendo testes de manobra contra o resultado do seu teste de ataque.",
    prerequisite: "Arqueiro.",
    origin: "Dragão Brasil - 192"
  },
  {
    id: "Encurralar Presa",
    name: "Encurralar Presa",
    description: "Se você acertar mais de um ataque corpo a corpo no mesmo turno contra um inimigo flanqueado e marcado por sua Marca da Presa, ele fica imóvel por 1 turno (Vontade CD Sab evita).",
    origin: "Dragão Brasil - 192"
  },
  {
    id: "Explorador Marcial",
    name: "Explorador Marcial",
    description: "Você pode usar Sobrevivência no lugar de Guerra para analisar terreno. Se estiver em um terreno escolhido para seu poder Explorador, você pode lançar Primor Atlético (esta não é uma habilidade mágica, e provém de sua capacidade de encontrar vantagens em certos terrenos).",
    prerequisite: "treinado em Percepção, 3° nível de caçador.",
    origin: "Dragão Brasil - 192"
  },
  {
    id: "Improvisar Munição",
    name: "Improvisar Munição",
    description: "Quando está em terreno que permita criar armadilhas, você pode gastar 1 PM e uma ação de movimento para fabricar cinco virotes ou flechas com uma melhoria (exceto material especial). As munições duram até o final da cena e qualquer outra pessoa sofre uma penalidade de -5 em testes de ataque com elas.",
    prerequisite: "Flecheiro.",
    origin: "Dragão Brasil - 192"
  },
  {
    id: "Matador de Gigantes",
    name: "Matador de Gigantes",
    description: "Você recebe +1d10 nas rolagens de dano contra criaturas de tamanho Grande ou maior, e estas criaturas não recebem bônus por tamanho em manobras de combate contra você.",
    origin: "Dragão Brasil - 192"
  },
  {
    id: "Olhar Vigilante",
    name: "Olhar Vigilante",
    description: "Se estiver empunhando uma arma de ataque à distância, você pode gastar uma ação de movimento para entrar em estado vigilante. Até o começo do seu próximo turno, você pode gastar 2 PM e uma reação para fazer um ataque à distância com essa arma contra qualquer inimigo que se mova dentro do seu alcance curto (ou médio, caso você tenha o poder Olho do Falcão).",
    prerequisite: "treinado em Percepção, Arqueiro.",
    origin: "Dragão Brasil - 192"
  },
  {
    id: "Predador Solidário",
    name: "Predador Solidário",
    description: "Seu bônus para flanquear aumenta de +2 para +5 contra inimigos marcados por sua Marca da Presa.",
    origin: "Dragão Brasil - 192"
  },
  {
    id: "Mãos de Curandeiro",
    name: "Mãos de Curandeiro",
    description: "Você recebe +2 em Cura e pode usar Ervas Curativas como uma ação de movimento.",
    prerequisite: "treinado em Cura, Ervas Curativas.",
    origin: "Dragão Brasil - 192"
  },
  {
    id: "Sede de Sangue",
    name: "Sede de Sangue",
    description: "Você recebe +5 em testes de ataque e em testes para rastrear contra alvos que estejam sangrando.",
    prerequisite: "11° nível de caçador.",
    origin: "Dragão Brasil - 192"
  },
  {
    id: "Sempre Alerta",
    name: "Sempre Alerta",
    description: "Você soma sua Sabedoria em testes de Iniciativa e não sofre penalidade em Defesa e Reflexos por estar desprevenido.",
    prerequisite: "treinado em Iniciativa.",
    origin: "Dragão Brasil - 192"
  },
  // Dragão Brasil - 212
  { id: "Emboscada Oportuna",
    name: "Emboscada Oportuna",
    description: "Um gnoll que não sabe aproveitar uma brecha não é um gnoll de verdade. Quando ataca uma criatura analisada com Marca da Presa, o bônus em rolagens de dano concedido por sua habilidade Oportunista aumenta para +5.",
    prerequisite: "gnoll.",
    origin: "Dragão Brasil - 212"
  },
  { id: "Faro de Caçador",
    name: "Faro de Caçador",
    description: "Seu olfato é ainda mais aguçado, treinado para caça. Você recebe +5 em testes de Sobrevivência para rastrear e identificar criatura usando seu Faro. Se usar Marca da Presa contra o alvo dessas ações, seu custo diminui em –1 PM.",
    prerequisite: "qualquer raça (ou herança moreau) que conceda a habilidade Faro.",
    origin: "Dragão Brasil - 212"
  },
  // Dragão Brasil - 231
  { id: "Arsenal do Deserto",
    name: "Arsenal do Deserto",
    description: "Você recebe +2 nas rolagens de dano com azagaias, cimitarras e lanças e considera essas armas como leves.",
    origin: "Dragão Brasil - 231"
  },
  { id: "Escaramuça Distante",
    name: "Escaramuça Distante",
    description: "Você pode usar Escaramuça e Dança da Areia contra alvos em alcance médio.",
    origin: "Dragão Brasil - 231"
  },
  { id: "Passo Duplo",
    name: "Passo Duplo",
    description: "Uma vez por rodada, se estiver usando Escaramuça ou Dança da Areia e usar a ação agredir para fazer um ataque corpo a corpo com uma arma leve, você pode gastar 2 PM para fazer um ataque adicional.",
    prerequisite: "Dança da Areia ou Escaramuça, 5º nível de caçador.",
    origin: "Dragão Brasil - 231"
  },
  { id: "Passos Precisos",
    name: "Passos Precisos",
    description: "Enquanto estiver usando Escaramuça ou Dança da Areia, você recebe +2 na margem de ameaça de seus ataques.",
    origin: "Dragão Brasil - 231"
  },
  { id: "Tesouros da Natureza",
    name: "Tesouros da Natureza",
    description: "Sempre que for bem-sucedido em montar um acampamento em terreno natural, você encontra frutos, insetos ou outros recursos naturais que ajudam a recuperar as energias. Cada personagem acampado recupera 1 PM por patamar em que você está.",
    origin: "Dragão Brasil - 231"
  },
  //#endregion

  //#region Tormenta20 - Jogo do Ano
  { id: "Ambidestria",
    name: "Ambidestria",
    description: "Se estiver empunhando duas armas (e pelo menos uma delas for leve) e fizer a ação agredir, você pode fazer dois ataques, um com cada arma. Se fizer isso, sofre –2 em todos os testes de ataque até o seu próximo turno.",
    prerequisite: "Des 2",
    origin: "Tormenta20 - Jogo do Ano"
  },
  { id: "Armadilha: Arataca",
    name: "Armadilha: Arataca",
    description: "A vítima sofre 2d6 pontos de dano de perfuração e fica agarrada. Uma criatura agarrada pode escapar com uma ação padrão e um teste de Força ou Acrobacia (CD Sab).",
    origin: "Tormenta20 - Jogo do Ano"
  },
  { id: "Armadilha: Espinhos",
    name: "Armadilha: Espinhos",
    description: "A vítima sofre 6d6 pontos de dano de perfuração. Um teste de Reflexos (CD Sab) reduz o dano à metade.",
    origin: "Tormenta20 - Jogo do Ano"
  },
  { id: "Armadilha: Laço",
    name: "Armadilha: Laço",
    description: "A vítima deve fazer um teste de Reflexos (CD Sab). Se passar, fica caída. Se falhar, fica agarrada. Uma criatura agarrada pode se soltar com uma ação padrão e um teste de Força ou Acrobacia (CD Sab).",
    origin: "Tormenta20 - Jogo do Ano"
  },
  { id: "Armadilha: Rede",
    name: "Armadilha: Rede",
    description: "Todas as criaturas na área ficam enredadas e não podem sair da área. Uma vítima pode se libertar com uma ação padrão e um teste de Força ou Acrobacia (CD 25). Além disso, a área ocupada pela rede é considerada terreno difícil. Nesta armadilha você escolhe quantas criaturas precisam estar na área para ativá-la.",
    origin: "Tormenta20 - Jogo do Ano"
  },
  { id: "Armadilheiro",
    name: "Armadilheiro",
    description: "Você soma sua Sabedoria no dano e na CD de suas armadilhas (cumulativo).",
    prerequisite: "Um poder de armadilha, 5º nível de caçador.",
    origin: "Tormenta20 - Jogo do Ano"
  },
  { id: "Arqueiro",
    name: "Arqueiro",
    description: "Se estiver usando uma arma de ataque à distância, você soma sua Sabedoria nas rolagens de dano (limitado pelo seu nível).",
    prerequisite: "Sab 1.",
    origin: "Tormenta20 - Jogo do Ano"
  },
  { id: "Aumento de Atributo",
    name: "Aumento de Atributo",
    description: "Você recebe +1 em um atributo. Você pode escolher este poder várias vezes, mas apenas uma vez por patamar para um mesmo atributo.",
    origin: "Tormenta20 - Jogo do Ano"
  },
  { id: "Bote",
    name: "Bote",
    description: "Se estiver empunhando duas armas e fizer uma investida, você pode pagar 1 PM para fazer um ataque adicional com sua arma secundária.",
    prerequisite: "Ambidestria, 6º nível de caçador.",
    origin: "Tormenta20 - Jogo do Ano"
  },
  { id: "Camuflagem",
    name: "Camuflagem",
    description: "Você pode gastar 2 PM para se esconder mesmo sem camuflagem ou cobertura disponível.",
    prerequisite: "6º nível de caçador.",
    origin: "Tormenta20 - Jogo do Ano"
  },
  { id: "Chuva de Lâminas",
    name: "Chuva de Lâminas",
    description: "Uma vez por rodada, quando usa Ambidestria, você pode pagar 2 PM para fazer um ataque adicional com sua arma primária.",
    prerequisite: "Des 4, Ambidestria, 12º nível de caçador.",
    origin: "Tormenta20 - Jogo do Ano"
  },
  { id: "Companheiro Animal",
    name: "Companheiro Animal",
    description: "Você recebe um companheiro animal.",
    prerequisite: "Car 1, treinado em Adestramento.",
    origin: "Tormenta20 - Jogo do Ano"
  },
  { id: "Elo com a Natureza",
    name: "Elo com a Natureza",
    description: "Você soma sua Sabedoria em seu total de pontos de mana e aprende e pode lançar Caminhos da Natureza (atributo-chave Sabedoria).",
    prerequisite: "Sab 1, 3º nível de caçador.",
    origin: "Tormenta20 - Jogo do Ano"
  },
  { id: "Emboscar",
    name: "Emboscar",
    description: "Você pode gastar 2 PM para realizar uma ação padrão adicional em seu turno. Você só pode usar este poder na primeira rodada de um combate.",
    prerequisite: "treinado em Furtividade.",
    origin: "Tormenta20 - Jogo do Ano"
  },
  { id: "Empatia Selvagem",
    name: "Empatia Selvagem",
    description: "Você pode se comunicar com animais por meio de linguagem corporal e vocalizações. Você pode usar Adestramento com animais para mudar atitude e persuasão.",
    origin: "Tormenta20 - Jogo do Ano"
  },
  { id: "Escaramuça",
    name: "Escaramuça",
    description: "Quando se move 6m ou mais, você recebe +2 na Defesa e Reflexos e +1d8 nas rolagens de dano de ataques corpo a corpo e à distância em alcance curto até o início de seu próximo turno. Você não pode usar esta habilidade se estiver vestindo armadura pesada.",
    prerequisite: "Des 2, 6º nível de caçador.",
    origin: "Tormenta20 - Jogo do Ano"
  },
  { id: "Escaramuça Superior",
    name: "Escaramuça Superior",
    description: "Quando usa Escaramuça, seus bônus aumentam para +5 na Defesa e Reflexos e +1d12 em rolagens de dano.",
    prerequisite: "Escaramuça, 12º nível de caçador.",
    origin: "Tormenta20 - Jogo do Ano"
  },
  { id: "Espreitar",
    name: "Espreitar",
    description: "Quando usa a habilidade Marca da Presa, você recebe um bônus de +1 em testes de perícia contra a criatura marcada. Esse bônus aumenta em +1 para cada PM adicional gasto na habilidade e também dobra com a habilidade Inimigo.",
    origin: "Tormenta20 - Jogo do Ano"
  },
  { id: "Ervas Curativas",
    name: "Ervas Curativas",
    description: "Você pode gastar uma ação completa e uma quantidade de PM à sua escolha (limitado por sua Sabedoria) para aplicar ervas que curam ou desintoxicam em você ou num aliado adjacente. Para cada PM que gastar, cura 2d6 PV ou remove uma condição envenenado afetando o alvo.",
    origin: "Tormenta20 - Jogo do Ano"
  },
  { id: "Ímpeto",
    name: "Ímpeto",
    description: "Você pode gastar 1 PM para aumentar seu deslocamento em +6m por uma rodada.",
    origin: "Tormenta20 - Jogo do Ano"
  },
  { id: "Inimigo de (Criatura)",
    name: "Inimigo de (Criatura)",
    description: "Escolha um tipo de criatura entre animal, construto, espírito, monstro ou morto-vivo, ou duas raças humanoides (por exemplo, orcs e gnolls, ou elfos e qareen). Quando você usa a habilidade Marca da Presa contra uma criatura do tipo ou da raça escolhida, dobra os dados de bônus no dano. O nome desta habilidade varia de acordo com o tipo de criatura escolhida (Inimigo de Monstros, Inimigo de Mortos-Vivos etc.). Você pode escolher este poder outras vezes para inimigos diferentes.",
    origin: "Tormenta20 - Jogo do Ano"
  },
  { id: "Olho do Falcão",
    name: "Olho do Falcão",
    description: "Você pode usar a habilidade Marca da Presa em criaturas em alcance longo.",
    origin: "Tormenta20 - Jogo do Ano"
  },
  { id: "Ponto Fraco",
    name: "Ponto Fraco",
    description: "Quando usa a habilidade Marca da Presa, seus ataques contra a criatura marcada recebem +2 na margem de ameaça. Esse bônus dobra com a habilidade Inimigo.",
    origin: "Tormenta20 - Jogo do Ano"
  },
  //#endregion

  

  
  { id: "Armadilha Alquímica",
    name: "Armadilha Alquímica",
    description: "Quando prepara uma armadilha, você pode gastar uma dose de um preparado alquímico. Se fizer isso, as criaturas afetadas pela armadilha também sofrem os efeitos desse preparado automaticamente. ",
    prerequisite: "Armadilheiro",
    origin: "Herois de Arton"
  },
  { id: "Avanço do Predador",
    name: "Avanço do Predador",
    description: "Uma vez por rodada, quando uma criatura marcada por sua Marca da Presa se afasta voluntariamente de você, você pode gastar 1 PM para se mover na direção dela (até o limite do seu deslocamento). ",
    prerequisite: "Ímpeto, 11° nível de caçador",
    origin: "Herois de Arton"
  },
  { id: "Batedor Marcial",
    name: "Batedor Marcial",
    description: "Você pode usar testes de Sobrevivência no lugar de testes de Guerra. Além disso, se passar em um teste para analisar terreno, além de quaisquer benefícios encontrados, na próxima vez que usar Marca da Presa nessa cena você recupera 1 PM.",
    prerequisite: "",
    origin: "Herois de Arton"
  },
  { id: "Curandeiro dos Ermos",
    name: "Curandeiro dos Ermos",
    description: "Você pode usar Ervas Curativas como uma ação de movimento e os dados de cura dessa habilidade aumentam para d8. ",
    prerequisite: "Ervas Curativas",
    origin: "Herois de Arton"
  },
  { id: "Elo Com a Natureza Maior",
    name: "Elo Com a Natureza Maior",
    description: "Escolha duas magias entre Abençoar Alimentos, Acalmar Animal, Alarme, Aviso, Conjurar Armadilhas, Detectar Ameaças, Orientação ou Suporte Ambiental. Você aprende e pode lançar as magias escolhidas (atributo-chave Sabedoria) e pode usar seus aprimoramentos como se tivesse acesso aos mesmos círculos de magia que um druida do seu nível. Você pode escolher este poder mais vezes para magias diferentes. ",
    prerequisite: "Elo com a Natureza",
    origin: "Herois de Arton"
  },
  { id: "Explorador Viajado",
    name: "Explorador Viajado",
    description: "Você pode escolher dois tipos de terrenos extras para sua habilidade Explorador. Você pode escolher este poder mais vezes para tipos de terrenos adicionais. ",
    prerequisite: "5º nível de caçador",
    origin: "Herois de Arton"
  },
  { id: "Flecheiro",
    name: "Flecheiro",
    description: "Você pode usar Sobrevivência no lugar de Ofício para fabricar munições e pode fabricar munições com uma melhoria. ",
    prerequisite: "3° nível de caçador",
    origin: "Herois de Arton"
  },
  { id: "Golpe do Predador",
    name: "Golpe do Predador",
    description: "Se você causar dano em uma criatura analisada por sua Marca da Presa, ela fica sangrando. Se ela já estiver sangrando, a perda de vida por sangramento aumenta em um passo (cumulativo até um máximo de d12) e ela falha automaticamente em seu próximo teste de Constituição para remover essa condição.",
    prerequisite: "",
    origin: "Herois de Arton"
  },
  { id: "Herói do Povo",
    name: "Herói do Povo",
    description: "Você recebe +2 na Defesa e em testes de resistência. Além disso, sempre que acertar um ataque em um vilão que esteja ameaçando pessoas comuns (um bandido assolando camponeses, um nobre tirano, um monstro devorando viajantes...), você recebe 2 PM temporários. Você pode receber um número máximo de PM temporários por cena igual ao seu nível e eles desaparecem no fim da cena. ",
    prerequisite: "5º nível de caçador",
    origin: "Herois de Arton"
  },
  { id: "Identificar Presas",
    name: "Identificar Presas",
    description: "Você pode identificar criaturas como uma ação de movimento. Além disso, se passar nesse teste, para cada informação obtida você recebe +1 em rolagens de dano contra criaturas dessa espécie até o fim da cena.",
    prerequisite: "",
    origin: "Herois de Arton"
  },
  { id: "Lâminas Guardiãs",
    name: "Lâminas Guardiãs",
    description: "Enquanto você estiver empunhando duas armas corpo a corpo, recebe +2 na Defesa e em testes de resistência contra inimigos em seu alcance natural. ",
    prerequisite: "Ambidestria, 5° nível de caçador",
    origin: "Herois de Arton"
  },
  { id: "Lanceiro",
    name: "Lanceiro",
    description: "Você recebe +2 em testes de ataque e rolagens de dano com lanças (exceto lanças montadas e de justa). Além disso, se estiver empunhando uma dessas armas com as duas mãos, seu dano com ela aumenta em um passo e ela é considerada uma arma alongada.",
    prerequisite: "",
    origin: "Herois de Arton"
  },
  { id: "Pega!",
    name: "Pega!",
    description: "Você pode gastar uma ação de movimento e 1 PM para fazer a manobra agarrar contra uma criatura em alcance curto usando Adestramento em vez de Luta, usando seu companheiro animal para isso. Se o alvo estiver sob efeito de sua Marca da Presa, você soma os dados dessa habilidade como um bônus no teste. A criatura permanece agarrada até vencer um teste de manobra contra seu companheiro animal (como acima) ou até você mandar seu animal soltá-la (uma ação livre). ",
    prerequisite: "Companheiro Animal",
    origin: "Herois de Arton"
  },
  { id: "Primeiro Sangue",
    name: "Primeiro Sangue",
    description: "Na primeira rodada de cada combate, você recebe +2 em testes de ataque e todos os seus dados de dano aumentam em dois passos. ",
    prerequisite: "Emboscar",
    origin: "Herois de Arton"
  },
  { id: "Sequência Dilaceradora",
    name: "Sequência Dilaceradora",
    description: "Quando usa Ambidestria, se acertar ambos os ataques, você pode gastar 1 PM para causar +2d8 pontos de dano no segundo ataque. ",
    prerequisite: "Ambidestria, 11° nível de caçador",
    origin: "Herois de Arton"
  },
  { id: "Sequência do Predador",
    name: "Sequência do Predador",
    description: "Quando usa Ambidestria com armas que causam tipos de dano diferentes, se acertar ambos os ataques, você pode gastar 1 PM para fazer uma manobra entre desarmar, derrubar ou quebrar contra o mesmo alvo. ",
    prerequisite: "Ambidestria, 8° nível de caçador",
    origin: "Herois de Arton"
  },
  { id: "Sombra dos Ermos",
    name: "Sombra dos Ermos",
    description: "Você pode gastar uma ação de movimento e 1 PM para receber camuflagem leve com duração sustentada. ",
    prerequisite: "Camuflagem",
    origin: "Herois de Arton"
  },
  { id: "Tiro de Abate",
    name: "Tiro de Abate",
    description: "Quando usa a ação mirar, até o fim do turno você recebe +2 em testes de ataque e na margem de ameaça com ataques à distância, e os dados extras de sua habilidade Marca da Presa também são multiplicados em caso de acerto crítico. ",
    prerequisite: "Sab 1, Espreitar",
    origin: "Herois de Arton"
  },
  { id: "Tiro Trespassante",
    name: "Tiro Trespassante",
    description: "Quando você faz um ataque à distância com uma arma de disparo e reduz os pontos de vida do alvo a 0 ou menos, pode gastar 1 PM para fazer um ataque adicional contra outra criatura que esteja adiante na mesma linha, usando a mesma arma e munição do ataque original.",
    prerequisite: "Arqueiro",
    origin: "Herois de Arton"
  },
  { id: "Tempestade de Lâminas",
    name: "Tempestade de Lâminas",
    description: "Quando usa Chuva de Lâminas, você pode fazer um ataque adicional com sua arma secundária (para um total de quatro ataques na ação). ",
    prerequisite: "Chuva de Lâminas, 17º nível de caçador",
    origin: "Herois de Arton"
  },
  { id: "Tocaia Habilidosa",
    name: "Tocaia Habilidosa",
    description: "Sua Marca da Presa também fornece +1 na CD de suas habilidades contra a criatura marcada para cada PM gasto. Esse bônus dobra com a habilidade Inimigo.",
    prerequisite: "",
    origin: "Herois de Arton"
  },
  { id: "Último Sangue",
    name: "Último Sangue",
    description: "Seus ataques contra criaturas sangrando causam um dado extra de dano do mesmo tipo. ",
    prerequisite: "5º nível de caçador",
    origin: "Herois de Arton"
  },
  
];