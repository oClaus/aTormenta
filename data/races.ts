import { Race } from "@/types/race";

export const races: Race[] = [

  //#region Bestiário de Arton
  { id: "Elfo-do-Gelo",
    name: "Elfo-do-Gelo",
    origin: "Bestiário de Arton",
    image: "/racas/elfo_do_gelo.png",
    description: "Meu povo descende daqueles que deixaram as asas de Glórienn e encontraram refúgio onde quase ninguém ousava ir: as gélidas Montanhas Uivantes. Lá, aprendemos a sobreviver num mundo de neve eterna, ventos cortantes e caça difícil. Com o tempo, o frio deixou de ser um obstáculo e passou a moldar as pessoas: pele pálida como a geada, cabelos em tons claros ou frios, olhos adaptados à escuridão e corpos marcados por cicatrizes de um ambiente que não perdoa erros. Passamos a viver em pequenos grupos, geralmente em cavernas, sem reis ou chefes: cada aldeia decide seu caminho em conjunto, guiada pela necessidade e pela experiência.\nElfos-do-gelo são descendentes de elfos que migraram para as Montanhas Uivantes após a queda de Glórienn, em busca de uma terra, e de uma divindade, que pudesse lhes oferecer proteção. Nas Uivantes, estes elfos encontraram a proteção de Beluhga; mesmo morta, a Dragoa-Rainha do Gelo zelava pelas montanhas e por seus habitantes. Com o tempo, esses elfos passaram por transformações que os adaptaram à vida em um dos ambientes mais inóspitos de Arton. Teriam sido essas mudanças influência das forças mágicas das Uivantes ou uma bênção secreta da própria Beluhga?\nAinda existem poucos elfos-do-gelo em Arton e a maioria vive em pequenas aldeias independentes nas Uivantes. Possuem uma relação cultural muito forte com a neve e com a própria Beluhga, embora por vezes cultuem outros deuses. Elfos-do-gelo encontrados fora das Uivantes geralmente são exploradores com uma missão específica ou, mais comumente, aventureiros em busca de explorar o restante de Arton.",
    abilities: [
      {
      name: "Graça de Beluhga",
      description: "Seu deslocamento é 12m (em vez de 9m) e não é reduzido por terreno difícil natural.",
    },
    {
      name: "Herança Gélida",
      description: "Você recebe redução de frio 10 e, quando causa dano, causa +1d4 pontos de dano de frio.",
    },
    {
      name: "Sentidos Glaciais",
      description: "Você recebe visão na penumbra e +2 em Percepção e Sobrevivência.",
    },
    ],
    attributeModifiers: [
      { attribute: "sab", modifier: 2 },
      { attribute: "des", modifier: 1 },
      { attribute: "con", modifier: -1 }
    ],
    longevidade: "x5.",
    devotos: "Allihanna, Beluhga, Kallyadranoch, Marah, Megalokk.",
  },
  { id: "Lamia",
    name: "Lâmia",
    origin: "Bestiário de Arton",
    image: "/racas/lamia.png",
    description: "Quando aceitam o convite e adentram a tenda, vocês são confrontados com a verdade. A bela mulher, semioculta em véus, revela-se como um monstro — um torso humano no corpo poderoso de um leão, as garras afiadas armadas em bote. \n Seres táuricos de corpo leonino, lâmias são mais comuns em áreas desérticas como Ubani e Halak-Tûr, mas podem ser encontradas em outras regiões — especialmente lugares áridos, onde usam ilusões para atrair viajantes com promessas de comida, abrigo, romance ou informação. Seus covis são grandes tendas coloridas e luxuosas, quase pequenos palácios; contém tesouros e objetos de arte como tapetes, vasos, jarras, cálices, narguilés, pinturas e candelabros. \n Estas criaturas costumam vagar nas proximidades do seu covil em busca de presas. Quando encontram viajantes, usam suas ilusões para se disfarçar como odaliscas humanas ou qareen, convidando forasteiros para suas tendas. Também podem tentar abordagens mais elaboradas, como encenar uma situação de ameaça, fingindo ser uma “donzela em perigo”. \n Lâmias agem sozinhas ou em pequenos bandos que compartilham o mesmo covil. Uma lâmia também pode liderar um bando de leões, que permanecem de tocaia por perto ou atuam em encenações, fingindo atacá-la. \n Entre os povos do deserto, lâmias são consideradas demônios que devoram a carne e bebem o sangue de suas vítimas. De fato, as criaturas acasalam com humanoides antes de devorá-los, também recolhendo os pertences da vítima. Acredita-se que existam apenas lâmias fêmeas — na verdade, o nascimento de machos é extremamente raro, e muitos são devorados pelas próprias mães, pois seus corações carregam um grande poder mágico. \n Lâmias que abandonam seus modos predatórios para integrar grupos de aventureiros são raras, mas não impossíveis. As que o fazem muitas vezes abandonam sua terra natal, em busca de um lugar onde a fama de sua espécie não seja conhecida.",
    abilities: [
      {
        name: "Corpo Felino",
        description: "Seu tamanho é Grande e seu deslocamento é 12m. Entretanto, devido ao porte de sua metade humanoide, você conta como Média para fins das armas que usa."
      },
      {
        name: "Magia das Lâmias",
        description: "Você pode lançar duas das magias a seguir (atributo-chave Carisma): Criar Ilusão, Comprensão, Disfarce Ilusório ou Visão Mística. Caso aprenda novamente essa magia, seu custo diminui em –1 PM."
      },
      {
        name: "Natureza Predadora",
        description: "Você é uma criatura do tipo monstro e recebe visão no escuro e +2 em Enganação e Furtividade."
      },
      {
        name: "Toque Psíquico",
        description: "Você possui uma arma natural de toque psíquico (dano 1d6, crítico x2, psíquico). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com o toque psíquico, desde que tenha uma mão livre e ela não tenha sido usada para atacar neste turno."
      }
    ],
    attributeModifiers: [
      { attribute: "car", modifier: 2 },
      { attribute: "sab", modifier: 1 },
      { attribute: "con", modifier: -1 }
    ],
    longevidade: "x2",
    devotos: "Canastra, Hyninn, Irione, Kallyadranoch, Sszzaas"
  },
  { id: "Licantropo",
      name: "Licantropo",
      origin: "Bestiário de Arton",
      image: "/racas/lobisomem2.jpg",
      description: "Atenção!!! Essa não é bem uma raça, será necessário escolher outra raça humanóide, e converse com seu mestre a possibilidade de iniciar como Licantropo.\n \n \n Diante da grave acusação, o conde sorri calmamente enquanto desata o laço que mantém presa sua elegante capa de seda. Então, antes que vocês consigam fazer qualquer coisa, seu corpo torna-se enorme e coberto de uma grossa pelagem cinzenta. Agora, com a face de um lobo enraivecido, ele arreganha a boca cheia de presas enquanto exibe as garras afiadas que brilham ameaçadoras ao luar. \n Lobisomens são humanoides capazes de se transformar em feras animalescas. O que à primeira vista poderia ser considerado uma dádiva, entretanto, é na verdade um castigo de natureza divina. Décadas atrás, Megalokk decidiu criar uma maldição capaz de despertar a selvageria dos monstros nos seres civilizados. Para isso, ele pediu ajuda a Tenebra, acreditando que ela tinha o conhecimento necessário para auxiliá-lo nessa tarefa. A Deusa das Trevas, entretanto, alterou a maldição em segredo, fazendo com que ela se manifestasse apenas sob o manto da noite. Assim, Tenebra poderia vigiar, e até mesmo controlar, os monstros criados dessa maneira. \n A primeira vítima da maldição criada por Megalokk e Tenebra se transformava em um monstruoso híbrido de lobo e humano — o primeiro lobisomem de Arton. Depois dele, entretanto, vieram muitos outros, amaldiçoados a se transformar em híbridos de diversas outras feras. Com o tempo, essa maldição viria a ser chamada de licantropia, e seus portadores, de licantropos. \n A licantropia afeta apenas humanoides e é transmitida por outros licantropos, geralmente pela mordida. Uma vez contraída, ela se manifesta sempre que a vítima presencia situações de grande violência; isso desperta lentamente a fera em seu interior até que, ao cair da noite, ela se transforma em um híbrido animalesco e parte em uma caçada selvagem, matando tantas vítimas quanto puder, com preferência por seres inteligentes. Ela então volta à forma normal ao amanhecer, sem lembranças do que fez. De todos os licantropos, os mais comuns são os lobisomens — híbridos de humanoide e lobo. \n Cada licantropo encara sua própria maldição de uma maneira diferente. Há aqueles que não se importam com seus surtos assassinos, enquanto alguns, mais nobres, tomam medidas para impedir que os efeitos mais trágicos da maldição aconteçam, chegando a trancar ou acorrentar a si mesmos durante a noite. Os mais experientes em geral buscam formas de controlar essa maldição, aprendendo a dominar sua fera interior para seu próprio benefício, ou de outros. Licantropos que decidem se isolar da civilização não são tão raros quanto se imagina, mas o perigo maior está naqueles que decidem procurar outros seres acometidos pela maldição, formando bandos de homens-fera.",
      abilities: [
        {
        name: "Aversão a Mitral",
        description: "Você sofre 1 ponto de dano adicional por dado de dano de ataques com armas de mitral e perde 1d6 pontos de vida por rodada se estiver empunhando ou vestindo um item de mitral."
        },
        {
          name: "Empatia com [Feras]",
          description: "O licantropo recebe +5 em testes de Adestramento com certas criaturas, conforme seu tipo de licantropia, e pode usar esta perícia para mudar atitude e persuasão com essas criaturas. Esta habilidade se aplica a criaturas da mesma espécie de animal em que o licantropo se transforma, incluindo versões primitivas, reais ou gigantes. Um lobisomem, por exemplo, aplica sua Empatia com lobos e lobos-das-cavernas."
        },
        {
          name: "Maldição da Licantropia",
          description: "Um humanoide que sofra dano da sua mordida contrai licantropia (Fort CD Con evita)."
        },
        {
          name: "Sentidos Aguçados",
          description: "Você recebe faro e visão na penumbra."
        },
        {
          name: "Transformação Incontrolável",
          description: "Você sofre os efeitos de licantropia (veja Licantropia no Conteúdo Extra). Durante uma transformação involuntária, você se torna um personagem sob controle do mestre."
        },
        {
          name: "Formas de Licantropo",
          description: "Um licantropo transformado involuntariamente por sua maldição assume sempre a forma híbrida. Se puder controlar a transformação (como pelo poder Controlar Licantropia), ele pode escolher entre a forma híbrida ou da fera a cada transformação. Em todos os casos, um licantropo morto ou inconsciente reverte à forma humanoide."
        },
        {
        name: "Forma Híbrida",
        description: "O licantropo se transforma em uma fera humanoide com a cabeça e características físicas (como pelos e/ou cauda do animal) relacionados à sua licantropia. Nessa forma, seu equipamento vestido desaparece, mas ele mantém seus efeitos. Além disso, ele recebe uma arma natural de mordida (dano 1d6, crítico x2, perfuração) e duas armas naturais de garra (dano 1d6 cada, crítico x2, corte). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, ele pode gastar 1 PM para fazer um ataque corpo a corpo extra com a mordida e, além disso, também pode gastar 1 PM para fazer um ataque corpo a corpo extra com uma das garras, desde que esta garra esteja livre e não tenha sido usada para atacar neste turno. Como alternativa, se tiver habilidades que exijam uma arma secundária (como Estilo de Duas Armas), pode usá-las com suas garras. Por fim, recebe benefícios adicionais conforme seu tipo de animal.",
        subAbilities: [
          {
            name: "Lobo",
            description: "Recebe +2 em Força."
          },
          {
            name: "Onça",
            description: "Pode usar o poder Emboscar, se já tiver esse poder, em vez disso seu custo diminui em −1 PM)."
          },
          {
            name: "Rato",
            description: "Recebe deslocamento de escalada igual à metade de seu deslocamento. Quando faz um acerto crítico com sua mordida, deixa a armadura da vítima avariada ou, se ela estiver sem armadura, aumenta em +1 o multiplicador desse crítico."
          },
          {
            name: "Selako",
            description: "Recebe deslocamento de natação igual ao seu deslocamento. Quando faz um acerto crítico contra uma criatura com sua mordida, a vítima fica sangrando."
          },
          {
            name: "Texugo",
            description: "Pode usar a habilidade Durão (se já tiver essa habilidade, em vez disso seu custo diminui em −1 PM)."
          },
        ]
        },
        {
        name: "Forma de Fera",
        description: "O licantropo assume a forma da fera comum, conforme seu tipo de licantropia. Nessa forma, ele não pode falar, empunhar itens ou lançar magias. Seu equipamento desaparece, mas ele mantém os efeitos de quaisquer itens vestidos. Outras criaturas podem fazer um teste de Percepção oposto pelo seu teste de Enganação para perceber que ele não é um animal comum (ele recebe +10 nesse teste). Por fim, recebe benefícios adicionais conforme seu tipo de animal.",
        subAbilities: [
          {
            name: "Lobo",
            description: "Seu tamanho se torna Médio, seu deslocamento se torna 15m, ele recebe +2 na Força e uma arma natural de mordida (dano 1d6). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, ele pode gastar 1 PM para fazer um ataque corpo a corpo extra com a mordida. Além disso, quando acerta um ataque com sua mordida, ele pode gastar 1 PM para fazer a manobra derrubar contra o alvo desse ataque. "
          },
          {
            name: "Onça",
            description: "Seu tamanho se torna Médio, seu deslocamento se torna 15m (natação 6m), ele recebe uma arma natural de mordida e duas armas naturais de garra (veja Forma Híbrida, anteriormente) e pode usar o poder Emboscar, se já tiver esse poder, em vez disso seu custo diminui em −1 PM)."
          },
          {
            name: "Rato",
            description: "Seu tamanho se torna Minúsculo, seu deslocamento se torna 12m e ele recebe deslocamento de escalada igual à metade do deslocamento e uma arma natural de mordida (veja Forma Híbrida, anteriormente). Por fim, quando faz um acerto crítico com sua mordida, deixa a armadura da vítima avariada ou, se ela estiver sem armadura, aumenta em +1 o multiplicador desse crítico."
          },
          {
            name: "Selako",
            description: "Recebe deslocamento de natação igual ao seu deslocamento e uma arma natural de mordida (veja Forma Híbrida, anteriormente). Quando faz um acerto crítico contra uma criatura com sua mordida, a vítima fica sangrando."
          },
          {
            name: "Texugo",
            description: "Seu tamanho se torna Pequeno, seu deslocamento se torna 12m (escavar 3m), ele pode usar a habilidade Durão (se já tiver essa habilidade, em vez disso seu custo diminui em −1 PM) e recebe uma arma natural de mordida (dano 1d6, crítico x2, perfuração). Uma vez por rodada, quando usa a ação agredir para atacar com uma arma, ele pode gastar 1 PM para fazer um ataque corpo a corpo extra com a mordida."
          },
        ]
        },
      ],
      attributeModifiers: [
        { description: "Mantém os atributos da raça base" }
      ],
      longevidade: "Como a raça base.",
      devotos: "Como a raça base (Megalokk e Tenebra são tematicamente ligados à maldição)",
      extra: "A licantropia é uma maldição mágica que afeta apenas humanoides. Uma criatura que a contrai não apresenta nenhum sintoma inicial. Entretanto, sempre que presencia alguma forma de violência física (qualquer situação em que uma criatura cause dano letal em outra), ela é acometida pelos efeitos de sua condição. Na próxima noite, ela se transformará em sua forma híbrida, partindo em um surto de violência que vai durar até o amanhecer. Ao amanhecer, ela voltará à sua forma normal, sem nenhuma lembrança da selvageria que promoveu.\n\nUma vítima de licantropia que esteja ciente de sua condição pode fazer um teste de Vontade (CD 25, +5 por teste anterior). Se passar, evitará a transformação naquela noite. Caso falhe, se transforma e a CD dos testes de Vontade volta para 25. Se ela participou ativamente do ato de violência (por exemplo, ao atacar ou ser atacada por alguém), sofre −5 no teste de Vontade daquela noite.\n\nLicantropia pode ser curada com a magia Purificação, com o aprimoramento que também dissipa magias e efeitos prejudiciais de encantamento, necromancia e transmutação, ou por qualquer outro efeito capaz de remover uma maldição."
  },
  { id: "Manotauro",
    name: "Manotauro",
    origin: "Bestiário de Arton",
    image: "/racas/manotauro.png",
    description: "A criatura, que poderia lembrar um centauro comum à distância, revela-se como algo diferente e bizarro. Tem torso humanoide e corpo quadrúpede, mas a cabeça pertence a um touro. Os olhos vermelhos parecem cheios de ódio por todos os seres. \n O manotauro é um monstro que combina as características de um centauro clássico e um minotauro; tem cabeça de touro, torso humano e corpo de cavalo. São maiores, mais fortes e musculosos que centauros comuns — e também muito mais agressivos. \n A lenda de sua origem fala de um conflito entre uma tribo de centauros violentos e um bando de minotauros fugitivos dos gigantes das Lannestull. Ambos os grupos teriam rogado a Megalokk por poder para esmagar seus oponentes. Irritado com as lamúrias daqueles fracos, o Deus dos Monstros amaldiçoou todos a viver para sempre com seus inimigos, fundindo centauros e minotauros em criaturas únicas, cheias de rancor. \n Assim, manotauros formam bandos errantes que atacam e destroem povoados de outras raças. São truculentos, fanfarrões e pouco espertos. Apesar de sua grande força e hostilidade, alguém que conheça sua história ou psicologia pode usar o ódio antigo para enganá-los; com as palavras certas, levar um manotauro a voltar-se contra seus semelhantes não é muito difícil. Pelos mesmos motivos, algumas vezes um xamã de Megalokk será capaz de comandar o grupo, provendo curas mágicas enquanto os utiliza como soldados. \n Dizem existir manotauros que desafiam a maldição de Megalokk, escolhendo lutar com honra ou mesmo viver pacificamente entre aqueles que os aceitam. Uns poucos teriam até mesmo conquistado posições de valor no Império de Tauron, antes de sua queda. Contudo, são exceções raríssimas.",
    abilities: [
      {
        name: "Cascos",
        description: "Você possui uma arma natural de cascos (dano 1d8, crítico x2, impacto). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com os cascos."
      },
      {
        name: "Chifres",
        description: "Você possui uma arma natural de chifres (dano 1d8, crítico x2, perfuração). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com os chifres."
      },
      {
        name: "Corpulento",
        description: "Seu tamanho é Grande e seu deslocamento é 12m. Entretanto, você não pode se beneficiar de uma montaria e, se estiver carregando um cavaleiro, sofre −2 em testes (além das penalidades de sobrecarga, se houver) e é considerado em condição ruim para lançar magias."
      },
      {
        name: "Medo de Altura",
        description: "Se estiver adjacente a uma queda de 3m ou mais (como um buraco ou penhasco), você fica abalado."
      }
    ],
    attributeModifiers: [
      { attribute: "for", modifier: 2 },
      { attribute: "con", modifier: 1 },
      { attribute: "int", modifier: -1 },
      { attribute: "sab", modifier: -1 }
    ],
    longevidade: "Normal",
    devotos: "Allihanna, Deus do Medo, Hippion, Keenn, Lamashtu, Megalokk, Sszzaas, Tauron",
  },
  { id: "Salamandra",
    name: "Salamandra",
    origin: "Bestiário de Arton",
    image: "/racas/salamandra.png",
    description: "Os guardas à beira do poço de magma são seres reptilianos, semelhantes às nagahs, com tronco, braço e cabeça humanoides, mas com corpo de serpente no lugar do quadril e das pernas. Sua metade serpente é coberta por escamas em um belo padrão amarelo, dourado, negro e vermelho. Seus rostos são angulosos e pontiagudos, mais reptilianos e menos “humanos”. No lugar de cabelos, possuem escamas sobressaltadas que lembram as placas dorsais de certos dinossauros. Escamas semelhantes se projetam de seus ombros e cotovelos. \n Nativas de Solaris e Pyra, respectivamente os mundos divinos de Azgher e Thyatis, salamandras são espíritos ligados ao fogo e às chamas — seus corpos exalam um calor intenso que se transforma em perigosas labaredas quando necessário. Mesmo quando suas chamas não estão ativas, salamandras emanam um suave brilho flamejante. \n Por sua ligação e afinidade com o fogo, salamandras desenvolveram diversas formas de trabalhar com metais. Capazes de adentrar as mais intensas das fornalhas, salamandras ferreiras conseguem moldar metais em brasa com as próprias mãos, criando assim armas e armaduras de qualidade poucas vezes vista em Arton. Dizem que sua habilidade é capaz de rivalizar até mesmo com a dos anões, ainda que seu artesanato não tenha a mesma sofisticação artística. \n As cidadelas das salamandras são grandes zigurates de metal, forjados e moldados usando as mesmas técnicas que empregam em suas armas. Em seu interior, corredores e galerias conectam aposentos, depósitos, áreas funcionais e espaços de lazer, complementados por terraços decorados com esculturas metálicas representando a nobreza local. Por todos os lugares, é possível encontrar grandes fornalhas e caldeirões de lava incandescente, que mantêm o interior da cidadela em um calor insuportável para outros seres. Em Arton, essas cidadelas são localizadas em regiões particularmente quentes, como Ubani e Halak-Tûr, ou próximas a fontes de calor intenso, como vulcões ativos. \n A sociedade das salamandras é profundamente estratificada, dividida em uma casta de plebeus trabalhadores, uma segunda casta acima, de soldados, e, acima de ambas, uma nobreza movida por uma insaciável fome por poder e riqueza. Oficialmente, estas castas são imutáveis, mas na prática golpes e traições são comuns, com plebeus se tornando guerreiros através da força e guerreiros depondo nobres e assumindo seus tronos. Por mais traiçoeiras que sejam essas manobras, são consideradas naturais e esperadas entre as salamandras, devido ao caráter sádico e mesquinho de sua natureza. \n Independentemente de sua casta, todas as salamandras são movidas por um sadismo natural, que se sacia apenas com o sofrimento de outros seres. Elas não escravizam, mas mantêm cativos de outras raças para uso em seus jogos e experimentos doentios. \n Salamandras de fogo se reproduzem de forma assexuada, gerando uma única larva em intervalos de mais ou menos dez anos. Os filhotes são incubados em poços de chamas até atingirem a maturidade.",
    abilities: [
      {
        name: "Calor Natural",
        description: "Você recebe +2 em Ofício (ferreiro) e pode gastar 2 PM para causar +1d6 pontos de dano de fogo com seus ataques até o fim da cena."
      },
      {
        name: "Cauda",
        description: "Você possui uma arma natural de cauda (dano 1d6, crítico x2, perfuração). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com a cauda."
      },
      {
        name: "Cria das Chamas",
        description: "Você é uma criatura do tipo espírito e recebe redução de fogo 10 e visão no escuro."
      },
      {
        name: "Fraqueza Glacial",
        description: "Você sofre -5 em testes contra efeitos de frio e sofre 1 ponto de dano adicional por dado de dano de frio."
      }
    ],
    attributeModifiers: [
      { attribute: "con", modifier: 2 },
      { attribute: "des", modifier: 1 },
      { attribute: "car", modifier: -1 }
    ],
    longevidade: "x2",
    devotos: "Azgher, Kallyadranoch, Klangor, Kurur Lianth, Rhond, Sckhar, Thyatis",
  },
  { id: "Vampiro",
    name: "Vampiro",
    origin: "Bestiário de Arton",
    image: "/racas/vampiro.png",
    description: "Vampiros são considerados monstros terríveis, predadores que espreitam à noite em busca do sangue de outras pessoas. E, embora essa descrição possa se aplicar à maioria dessas criaturas, a verdade é que nem todos que sofrem a maldição do vampirismo sucumbem a seus instintos ferais. Alguns, de fato, lutam contra sua nova natureza, apegando-se à sua humanidade e buscando uma existência o mais próximo possível de sua vida anterior. \n Personagens vampiros são indivíduos que foram transformados no início de suas carreiras ou que, por alguma razão, perderam suas memórias como parte da transformação. Alguns buscam uma vida de aventuras como forma de compensar os pecados causados por sua fome, ou como um caminho para dominar sua fera interior ou mesmo encontrar uma cura para sua condição. \n\n Tornando-se um Vampiro \n As regras para personagens vampiros presumem a criação de um vampiro jovem, em início de carreira. Mas mesmo aventureiros veteranos podem ser transformados — geralmente como resultado de um embate malsucedido contra um vampiro mais poderoso.\nPara transformar um personagem já existente em um vampiro, substitua todas as características raciais do personagem (incluindo modificadores de atributos) pelas características de vampiro. Se o personagem não for humano, escolha uma das habilidades da raça original (aprovada pelo mestre) para sua habilidade Resquícios da Outra Vida. Por fim, para cada patamar do personagem, você pode substituir um de seus poderes de classe por um poder de Bênção Vampírica. Ao substituir esses poderes, tenha em mente poderes que são pré-requisitos de outros poderes do personagem. Você deve continuar cumprindo quaisquer pré-requisitos dos poderes restantes.",
    abilities: [
      {
      name: "Bênçãos Vampíricas",
      description: "Escolha um dos poderes na página da Classe. Você pode escolher outros desses poderes no lugar de poderes de classe.",
    },
    {
      name: "Resquícios da Outra Vida",
      description: "Você se torna treinado em uma perícia (não precisa ser da sua classe) ou recebe um poder geral a sua escolha. Como alternativa, você pode ser um vampiro de outra raça humanoide ou monstro que não humano. Neste caso, você ganha uma habilidade dessa raça a sua escolha (e aprovada pelo mestre). Se a raça era de tamanho diferente de Médio, você também possui sua categoria de tamanho.",
    },
    {
      name: "Natureza Não Viva",
      description: "Você é uma criatura do tipo morto-vivo. Recebe visão no escuro e imunidade a efeitos de cansaço, metabólicos, de trevas e de veneno. Além disso, não precisa respirar, alimenta-se apenas de sangue (veja Sede de Sangue, a seguir) e prefere dormir de dia — você não sofre penalidades por dormir à noite, mas fazer isso não recupera PV e PM. Por fim, efeitos mágicos de cura de luz causam dano a você e você não se beneficia de itens da categoria alimentação, mas dano de trevas recupera seus PV.",
    },
    {
      name: "Perda da Humanidade",
      description: "Conforme seus poderes vampíricos crescem, sua humanidade vai sucumbindo à monstruosidade em seu interior. Você possui as fraquezas vampíricas descritas a seguir, que se tornam mais severas conforme você recebe novas bênçãos vampíricas.",
    },
    {
      name: "Chamado das Trevas",
      description: "Você precisa repousar por oito horas dentro da terra (no subterrâneo, em uma cova ou totalmente coberto de terra). Se fizer isso, fica inconsciente e recupera PV e PM por descanso em condições normais (vampiros não são afetados por condições boas ou ruins de descanso). Caso contrário, sofre uma penalidade em perícias de –1 por bênção vampírica que possuir. Essa penalidade desaparece após repousar na terra.",
    },
    {
      name: "Sede de Sangue",
      description: "Você precisa consumir pelo menos uma dose de sangue por semana (veja Dieta de Sangue na página de Poderes). Se não fizer isso, sofre os efeitos de fome mesmo sendo imune a efeitos metabólicos. Para cada bênção vampírica que possuir além da primeira, o intervalo entre suas refeições de sangue diminui em um dia (até um mínimo de uma dose por dia).",
    },
    {
      name: "Sensibilidade ao Sol",
      description: "Quando exposto à luz solar direta, você fica ofuscado e, a cada rodada, perde 1d6 PV por bênção vampírica que possuir.",
    }
    ],
    attributeModifiers: [
      { attribute: "car", modifier: 1 },
      { attribute: "con", modifier: -1 },
      { description: "Escolha +1 em dois atributos diferentes (exceto Constituição)" },
    ],
  },
  { id: "Drigg",
    name: "Drigg",
    origin: "Bestiário de Arton",
    image: "/ameacas/drigg.png",
    description: "Os pequenos seres que se esgueiram entre os juncos têm o porte de crianças humanas de corpo esguio e castanho, quase da cor da argila. Suas cabeças são grandes, com cabelo volumoso e espetado, bocas largas com dentes brancos e pontiagudos e sobrancelhas grossas. Vestem roupas simples, em uma combinação de materiais vegetais e trapos que parecem ter pertencido a outras pessoas.\nDriggs são seres ribeirinhos, descendentes distantes de fadas. Vivem em pequenas aldeias formadas por habitações de junco e palha, camufladas em meio à vegetação ou por vezes dentro da própria água, de forma semelhante a castores. Agressivos e territorialistas, alimentam-se de carne e tutano, demonstrando uma cruel preferência por presas inteligentes. São capazes de dialogar e negociar, mas costumam fazê-lo apenas quando estão em clara desvantagem.\nDriggs possuem uma predileção por ossos e usam esse material para fabricar utensílios, armas e outros apetrechos. Apesar de serem criaturas primitivas, o artesanato drigg é bastante valorizado por conjuradores, sobretudo necromantes.",
    abilities: [
      {
        name: "Arsenal Primitivo",
        description: "A CD para resistir aos venenos usados por você aumenta em +2 e você trata todas as armas primitivas (sem custo em T$, como bordão) ou de osso entalhado como ágeis."
      },
      {
        name: "Faro",
        description: "Você tem olfato apurado. Contra inimigos em alcance curto que não possa perceber, você não fica desprevenido e camuflagem total lhe causa apenas 20% de chance de falha."
      },
      {
        name: "Ribeirinho Diminuto",
        description: "Seu tamanho é Pequeno e seu deslocamento é 6m. Você recebe deslocamento de natação igual ao seu deslocamento terrestre e não sofre redução em deslocamento por terreno difícil natural."
      }
    ],
    attributeModifiers: [
      { attribute: "des", modifier: 2 },
      { attribute: "sab", modifier: 1 },
      { attribute: "for", modifier: -1 }
    ],
    longevidade: "Normal",
    devotos: "Allihanna, Canastra, Hyninn, Megalokk, Nerelim, Oceano",
  },
  { id: "Khelkkar",
    name: "Khelk'kar",
    origin: "Bestiário de Arton",
    image: "/ameacas/khelkkar.png",
    description: "O monstro macabro tem um torso humano ligado ao corpo de um escorpião gigante. Em vez de mãos, ostenta duas pinças enormes. A pele quitinosa lembra uma armadura de partes amarelas e negras. A imensa cauda balouça ameaçadora com seu ferrão venenoso. Os olhos brilham fúria vermelha.\nA fronteira entre humanoide e monstro nem sempre é clara. Talvez os seres inteligentes mais próximos da selvageria completa de Megalokk sejam os apavorantes khelk’kar, mais conhecidos como homens-escorpiões. Não sem motivo, este é também o povo mais devotado a cultuá-lo; não muito tempo atrás, o próximo sumo-sacerdote do Deus dos Monstros era um membro desta raça horrenda.\nNações khelk’kar dominam vastos territórios nas Sanguinárias; no passado havia uma interdição divina imposta por Khalmyr, restringindo-os às montanhas, mas a destituição do Deus da Justiça como líder parece ter enfraquecido essa barreira. Hoje, grupos nômades podem ser encontrados por toda Arton.\nKhelk’kar não praticam qualquer forma de agricultura ou pecuária, vivendo apenas da caça — mas, diferentemente de outros povos caçadores, matam tudo aquilo que encontram na região, mesmo sem necessidade, por puro prazer violento. Quando todas as criaturas da área fogem ou se esgotam, eles apenas mudam-se para outro lugar. Esse modo de vida coloca os homens-escorpiões em constante conflito com outros povos, desde escaramuças localizadas a grandes batalhas campais.\nExistem casos raros de khelk’kar que rejeitam os modos violentos de Megalokk e abandonam (ou são banidos de) suas tribos, buscando caminhos menos inclementes. Entre estes, quase todos acabam se tornando aventureiros.",
    abilities: [
      {
        name: "Fera das Sanguinárias",
        description: "Você é uma criatura do tipo monstro e recebe imunidade a veneno e visão no escuro."
      },
      {
        name: "Ferrão",
        description: "Você possui uma arma natural de ferrão (dano 1d6, crítico x2, perfuração, mais veneno). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com esse ferrão. O veneno do ferrão causa perda de 1d6 PV."
      },
      {
        name: "Pinças",
        description: "Você possui duas pinças no lugar das mãos. Elas não permitem empunhar itens, mas você ainda pode manipulá-los de outras formas. Se a ação requerer um teste, porém, você sofre –2 nele. Além disso, se ambas as pinças estiverem livres, você pode usá-las como uma única arma natural (dano 1d10, crítico x2, corte). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com as pinças."
      },
      {
        name: "Anatomia Incomum",
        description: "Seu tamanho é Grande, seu deslocamento é 12m e você recebe deslocamento de escalada igual ao deslocamento terrestre. Entretanto, não pode vestir itens, a menos que sejam mágicos ou adaptados para você (o que demora um dia e custa 50% do preço do item, sem contar melhorias)."
      }
    ],
    attributeModifiers: [
      { attribute: "for", modifier: 2 },
      { attribute: "con", modifier: 1 },
      { attribute: "car", modifier: -2 }
    ],
    longevidade: "x2",
    devotos: "Altair, Kallyadranoch, Lamashtu, Megalokk, O Deus do Medo",
  },

  //#endregion

  //#region A Lenda de Ghanor
  { id: "Aberrante",
    name: "Aberrante (A Lenda de Ghanor) Ω",
    origin: "A Lenda de Ghanor",
    image: "/racas/aberrante.png",
    description: "“O DEVORADOR DE MUNDOS. O MONSTRO TINHA UMA COURAÇA IMPENETRÁVEL, FEITA DE ROCHA VITRIFICADA. SEU SANGUE ERA UM ÓLEO NEGRO COM PROPRIEDADES MÁGICAS IMPREVISÍVEIS. NADA QUE AS CIVILIZAÇÕES DOS HOMENS POSSUÍAM ERA CAPAZ DE DETER A FERA. INCONTESTADO, O MONSTRO AVANÇOU LIVRE POR PRADARIAS, MONTANHAS E FLORESTAS. TRANSFORMAVA O VIVO E VERDE EM ARIDEZ ESTÉRIL.”\n O Devorador de Mundos foi destruído, mas seu corpo colossal até hoje verte um óleo negro capaz de alterar o corpo de quem o toca. Aberrantes são pessoas que tocaram esse óleo. Os efeitos do sangue mágico sobre cada criatura variam. Algumas sofrem pequenas alterações, enquanto outras são modificadas de forma tão profunda que se tornam irreconhecíveis. \n Aberrantes não são uma raça no sentido tradicional — não possuem cultura nem comunidades próprias. Cada aberrante é um indivíduo singular. Aqueles com alterações discretas geralmente tentam retomar suas vidas ou viver disfarçados em meio a seu antigo povo. Aqueles que sofrem mudanças profundas se escondem nos ermos ou em ruínas, ou passam sua vida na estrada, à margem da civilização. Não é raro que um aberrante se torne um aventureiro, pois este é um caminho que tende a aceitar com mais facilidade indivíduos exóticos como eles.",
    abilities: [
      {
        name: "Mutações",
        description: "Escolha quatro mutações da lista a seguir. Quando recebe um novo poder de classe, pode trocar este poder por uma mutação. Cada mutação só pode ser escolhida uma vez.",
        subAbilities: [
          {
            name: "Ascético",
            description: "Você recebe +1 em Sabedoria e +3 PM."
          },
          {
            name: "Couro Rochoso",
            description: "Você recebe +2 em Defesa."
          },
          {
            name: "Magia Bizarra",
            description: "Você pode lançar uma magia arcana de 1º círculo a sua escolha (atributo-chave Inteligência ou Carisma). Se aprender novamente esta magia, seu custo diminui em –1 PM."
          },
          {
            name: "Metamorfose",
            description: "Você pode lançar Disfarce Ilusório (atributo-chave Carisma)."
          },
          {
            name: "Mordida",
            description: "Você possui uma arma natural de mordida (dano 1d6, crítico x2, perfuração). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma corpo a corpo, pode gastar 1 PM para fazer um ataque extra com a mordida."
          },
          {
            name: "Musculoso",
            description: "Você recebe +1 em Força e +5 de capacidade de carga."
          },
          {
            name: "Resistente",
            description: "Você recebe +1 em Constituição e resistência a magia +2."
          },
          {
            name: "Sentidos Aguçados",
            description: "Você recebe visão no escuro e +2 em Percepção."
          },
          {
            name: "Veloz",
            description: "Você recebe +1 em Destreza e deslocamento +3m."
          },
          {
            name: "Venenoso",
            description: "Você recebe resistência a veneno +5 e pode gastar uma ação de movimento e 1 PM para envenenar uma arma que esteja empunhando. A arma causa perda de 1d12 pontos de vida. O veneno dura até você acertar um ataque ou até o fim da cena (o que acontecer primeiro)."
          }
        ]
      }
    ],
    attributeModifiers: [
      { attribute: "car", modifier: -2 },
      { description: "Mutações podem fornecer bônus adicionais de atributo (+1 em Sabedoria, Força, Constituição ou Destreza, dependendo das escolhas)" }
    ],
    longevidade: "Normal",
    devotos: "Qualquer"
  },
  { id: "Anaoghanor",
    name: "Anão (A Lenda de Ghanor) Ω",
    origin: "A Lenda de Ghanor",
    image: "/racas/anaoghanor.png",
    description: "“O CLÉRIGO NÃO EVITOU UM SORRISO. LERA SOBRE AS DIVERSAS RAÇAS QUE HABITAVAM O MUNDO, COMO OS ANÕES. ANÕES ERAM EXÍMIOS MINERADORES, FERREIROS E CERVEJEIROS. DIZIAM AS HISTÓRIAS QUE ELES VIVIAM NOS SUBTERRÂNEOS, SEMPRE À PROCURA DE RIQUEZAS PARA SACIAR SUA GANÂNCIA INFINITA. MAS OS RELATOS SOBRE CIDADES DE ANÕES ERAM POUCOS E DUVIDOSOS. HÁ MUITO NINGUÉM OUVIA FALAR DE UMA VERDADEIRA COMUNIDADE ANÃ.”\n Habitantes das profundezas, anões são um povo antigo, de tradições tão rígidas quanto o aço que forjam. Exímios ferreiros, mineradores e guerreiros, são reconhecidos pela dedicação com que usam suas ferramentas e pela coragem com que brandem suas armas. \n A marca de um anão é a determinação — ou teimosia, segundo alguns. Este é um povo obstinado e taciturno, que tem o trabalho como pilar de sua cultura. Isso faz com que cada anão leve seu ofício muito a sério. Ao longo das gerações, esta seriedade se expandiu para outros aspectos de suas vidas. A relação dos anões com o trabalho é tão intensa que muitas vezes eles não percebem as consequências de suas ações. A compulsão dos anões por trabalhar, modificar e construir é tamanha que às vezes beira a destruição. Um ditado anão diz que “nenhum túnel é fundo o bastante” e, de fato, regiões inteiras já colapsaram porque, sob a terra, os anões escavavam descontroladamente. No passado, houve povos humanos que consideraram os anões uma praga. Por outro lado, eles são determinados, competentes e corajosos e, uma vez que sua amizade seja conquistada, mostram-se amigos fiéis. \n Anões são baixos e atarracados, mas seus corpos robustos são até mais pesados que os humanos. Anões concentram sua vaidade nos longos cabelos e barbas, que adornam com tranças, anéis e correntes finamente trabalhadas. Anões têm tanta variedade quanto os humanos em termos de tom da pele, cabelos e olhos. \n As cidadelas anãs são construídas nos subterrâneos, distantes de outras raças. Apesar dessa natureza reclusa, existem anões que partem de suas terras. Alguns o fazem por um desejo de aprimorar seu ofício de escolha. Outros, por não se ajustarem aos rígidos costumes de seu povo. Anões aventureiros muitas vezes trilham caminhos marciais, tornando-se soldados ou campeões.",
    abilities: [
      {
        name: "Busca pela Perfeição",
        description: "Você recebe +2 em Ofício e, se for treinado nesta perícia, pode fabricar itens superiores com uma melhoria (cumulativo com outras habilidades que permitam fabricar itens superiores)."
      },
      {
        name: "Devagar e Sempre",
        description: "Seu deslocamento é 6m (em vez de 9m). Porém, seu deslocamento não é reduzido por uso de armadura ou excesso de carga."
      },
      {
        name: "Moldado nas Rochas",
        description: "Você recebe visão no escuro e +1 ponto de vida por nível."
      }
    ],
    attributeModifiers: [
      { attribute: "con", modifier: 2 },
      { attribute: "int", modifier: 1 },
      { attribute: "car", modifier: -1 }
    ]
  },
  { id: "Elfoghanor",
    name: "Elfo (A Lenda de Ghanor) Ω",
    origin: "A Lenda de Ghanor",
    image: "/racas/elfoghanor.png",
    description: "“O ELFO DESCEU COM UM SALTO ÁGIL. TINHA LONGOS CABELOS CASTANHOS E SOBRANCELHAS ARQUEADAS. CARREGAVA UM ARCO QUASE TÃO ALTO QUANTO ELE MESMO E DUAS ALJAVAS CHEIAS DE FLECHAS.”\n Seres mágicos e ancestrais, elfos possuem uma história rica e antiga, marcada por grandes triunfos... E também por grandes tragédias, que deixaram feridas permanentes em sua sociedade. \n Elfos são esguios e ligeiramente mais baixos e leves que humanos. Seus traços são belos e delicados, e seus rostos possuem ângulos suaves e elegantes, complementados por orelhas longas e pontudas. Elfos possuem uma grande variedade de cores de pele, cabelos e olhos, em tons que lembram as cores da natureza, como as tonalidades das madeiras e das folhas da floresta. \n Tão marcante quanto a aparência de um elfo é o seu espírito. Estes são seres místicos, que possuem uma ligação inata com a natureza. Essa conexão exerceu uma profunda influência na história deste povo, sendo ao mesmo tempo fonte de sua força e de suas fraquezas. Graças à Pedra da Utopia, um poderoso artefato, por muitas gerações os elfos puderam descartar seus sentimentos negativos, usufruindo de uma vida de paz, tranquilidade e harmonia. Agora, com a pedra destruída, os elfos estão reaprendendo, com muita dificuldade, a conviver com o lado mais sombrio de suas almas. \n As cidades élficas se erguem em meio a grandes florestas e são protegidas por uma combinação de natureza e magia. Os elfos possuem uma forma própria de ver o mundo e organizar sua sociedade, o que faz com que outras raças tenham dificuldade em compreendê-los. Esta visão, agora, é confrontada com a necessidade de conviver com emoções outrora ocultas pela Pedra da Utopia. Na busca por se reconectar com seus sentimentos, alguns elfos partem de seus domínios, procurando em outras raças as respostas para seus próprios dilemas espirituais.",
    abilities: [
      {
        name: "Armas da Floresta",
        description: "Para você, todos os arcos são armas simples, e você recebe +2 em rolagens de dano com estas armas."
      },
      {
        name: "Magia Antiga",
        description: "Você recebe +1 ponto de mana por nível e usa Sabedoria como atributo-chave de Misticismo e de magias arcanas (em vez de Inteligência)."
      },
      {
        name: "Passo Leve",
        description: "Você recebe +2 em Furtividade e seu deslocamento é 12m (em vez de 9m)."
      },
      {
        name: "Sentidos Élficos",
        description: "Você recebe visão na penumbra e +2 em Percepção."
      },
      {
        name: "Sentimentos Conflitantes",
        description: "Você sofre –5 em Diplomacia e Vontade. Consumir uma dose de turlin anula esta penalidade por uma cena."
      }
    ],
    attributeModifiers: [
      { attribute: "sab", modifier: 2 },
      { attribute: "des", modifier: 1 },
      { attribute: "con", modifier: -1 }
    ]
  },
  { id: "Giganteghanor",
    name: "Gigante (A Lenda de Ghanor) Ω",
    origin: "A Lenda de Ghanor",
    image: "/racas/giganteghanor.png",
    description: "“SEU VULTO TAPOU A VISÃO DO CLÉRIGO. ERA UM HUMANOIDE, MAS MUITO MAIOR QUE UM HUMANO OU MESMO UM HOBGOBLIN. ENTRE TRÊS E QUATRO METROS DE ALTURA. SEUS OMBROS ERAM LARGOS, MUSCULOSOS, QUASE DESPROPORCIONAIS À CINTURA. O PEITO INCHADO FAZIA A CABEÇORRA PARECER PEQUENA. OS OLHOS DO GIGANTE ERAM PONTINHOS NEGROS NO MEIO DE UMA CONFUSÃO DE CABELOS E BARBA. OS DENTES ARREGANHADOS ERAM SURPREENDENTEMENTE BRANCOS, NUM ESGAR FEROZ. ELE VESTIA TRAPOS — PELES DE VÁRIAS CRIATURAS COSTURADAS DE FORMA TOSCA.”\n Ferozes, incansáveis e fisicamente poderosos, gigantes são limitados apenas por suas próprias mentes simplórias e animalescas. \n Gigantes adultos possuem três metros de altura. Porém, nunca param de crescer ao longo de suas vidas — lendas falam de gigantes anciões tão altos quanto torres. Seus corpos possuem proporções diferentes dos humanos; seus ombros e peito são largos, seus braços são grossos e suas cabeças são proporcionalmente pequenas, marcadas por olhos minúsculos que exprimem uma expressão ingênua diante das complexidades do mundo civilizado, mas se acendem em brilho selvagem frente a um combate. Gigantes normalmente se vestem apenas com peles e brandem galhos e pedras como armas. \n Em contraste com seus corpos impressionantes, a mente de um gigante é extremamente rudimentar. São seres primitivos, que vivem de caça e coleta. Sua sociedade é praticamente inexistente; seres desta raça têm mais em comum com ursos selvagens do que com outros povos humanoides. Gigantes têm muita dificuldade em entender tudo que existe além de seu mundo, desde a tecnologia até a forma como os povos civilizados se organizam. Apesar de todas essas limitações, podem se tornar aliados fiéis para aqueles que tiverem a paciência (e a coragem) de transformá-los em amigos.",
    abilities: [
      {
        name: "Grandão",
        description: "Seu tamanho é Grande (veja a página 71) e você soma sua Força em seu total de pontos de vida. Você pode usar armas normais ou aumentadas, mas só pode vestir armaduras especialmente feitas para seu tamanho."
      },
      {
        name: "Primitivo",
        description: "Você sofre –5 em Diplomacia, Intuição e Ofício e em testes de ataque com armas marciais ou exóticas."
      }
    ],
    attributeModifiers: [
      { attribute: "for", modifier: 3 },
      { attribute: "con", modifier: 2 },
      { attribute: "int", modifier: -2 },
      { attribute: "sab", modifier: -1 },
      { attribute: "car", modifier: -1 }
    ]
  },
  { id: "Hobgoblinghanor",
    name: "Hobgoblin (A Lenda de Ghanor) Ω",
    origin: "A Lenda de Ghanor",
    image: "/racas/hobgoblinghanor.png",
    description: "“CRIATURAS HUMANOIDES, MAIS ALTAS QUE QUALQUER ADULTO DA VILA. PELE AMARELADA E COBERTA DE PELOS. ORELHAS ANIMALESCAS E FOCINHOS. PRESAS PROJETANDO-SE DA MANDÍBULA. MAS NÃO ERAM BESTIAIS: MARCHAVAM COM O RIGOR DE VERDADEIROS SOLDADOS, TRAJAVAM ARMADURAS E EMPUNHAVAM LANÇAS. NAS COSTAS, LEVAVAM ESCUDOS, E TINHAM ESPADAS LONGAS E CURVAS NA CINTURA.”\n Humanoides monstruosos e agressivos, hobgoblins viveram por muitas gerações como mercenários, sempre a serviço de algum tipo de senhor ou senhora. Temidos e odiados por seus anos a serviço de Zamir, estes seres agora travam um outro tipo de batalha, para serem aceitos como parte dos povos de Ghanor e dos reinos. \n Hobgoblins são mais altos e robustos que humanos. Sua pele é amarelada, completamente coberta por uma pelagem castanha curta. O rosto, liso e sem pelos, é marcado por um focinho animalesco, orelhas bestiais e presas inferiores à mostra. Suas mãos possuem dedos grossos que terminam em unhas resistentes e afiadas, quase como as garras de um predador. Hobgoblins não têm nenhum senso de moda, trajando roupas simples e funcionais, geralmente de couro ou tecidos grossos. Quando usam algum tipo de adorno, é o símbolo de seu líder ou um troféu conquistado em batalha. \n Por muito tempo, hobgoblins foram vistos como criaturas puramente sádicas e opressoras. Porém, conforme mais hobgoblins convivem com outros povos, percebe-se que há mais neles do que se pode ver à superfície. Embora aqueles que serviam a Zamir e outros tiranos realmente fossem violentos e cruéis, recentemente muitos hobgoblins têm demonstrado que este povo também pode gerar indivíduos corajosos, leais e até heroicos.",
    abilities: [
      {
        name: "Couro Duro",
        description: "Você recebe redução de dano igual a sua Constituição, limitada por seu nível."
      },
      {
        name: "Dependência de Liderança",
        description: "Você possui uma necessidade instintiva de seguir uma figura de liderança. Escolha outro personagem (geralmente aquele de maior Carisma) como o líder. Embora não seja forçado a obedecê-lo, você tem a tendência de ouvir os conselhos e opiniões do líder de maneira mais favorável. Você nunca age antes do líder, e sofre –1 em testes de perícia se estiver distante dele (além de alcance médio)."
      },
      {
        name: "Militarista",
        description: "Você recebe um poder de combate à sua escolha."
      },
      {
        name: "Natureza Bestial",
        description: "Você recebe visão no escuro e usa Constituição em Intimidação (em vez de Carisma)."
      }
    ],
    attributeModifiers: [
      { attribute: "for", modifier: 1 },
      { attribute: "des", modifier: 1 },
      { attribute: "con", modifier: 1 },
      { attribute: "car", modifier: -1 }
    ]
  },
  { id: "Meio-Elfoghanor",
    name: "Meio-Elfo (A Lenda de Ghanor) Ω",
    origin: "A Lenda de Ghanor",
    image: "/racas/meio-elfoghanor.png",
    description: "“SEU ROSTO ESTAVA MAQUIADO COM ARTE, RESSALTANDO O VERDE DE SEUS OLHOS. SEUS CABELOS LOIROS TAMBÉM ERAM QUASE BRANCOS E CONFUNDIAM-SE COM A PELE ALVA. RUFF ACHOU QUE HAVIA ALGO DE INUMANAMENTE BELO NA DUQUESA E LEMBROU-SE DE BELLITZ, O ANJO. MAS A ASCENDÊNCIA DE LUDMILLA REVELOU-SE EM SUAS ORELHAS: ERAM PONTUDAS E COMPRIDAS. HAVIA SANGUE ÉLFICO NAS VEIAS DA DUQUESA”.\n No passado, antes dos elfos tentarem esconder seus sentimentos na Pedra da Utopia, a relação entre este povo e a humanidade era diferente, mais amigável e mais próxima. Desta amizade surgiram os primeiros filhos de humanos e elfos, seres que viriam a ser conhecidos como meio-elfos. \n Mais do que mestiços entre elfos e humanos, meio-elfos são herdeiros de uma linhagem élfica que remonta ao distante passado dessa raça. Vivendo em meio aos seus parentes humanos ou élficos, estes seres não formam um povo à parte. Mesmo hoje, passado tanto tempo desde a época em que estas duas raças conviveram em harmonia, a herança de sangue dos meio-elfos surge de tempos em tempos em famílias compostas apenas por humanos ou elfos. \n Um meio-elfo reúne algumas das características mais marcantes dos humanos e elfos que serviram como seus antepassados. A combinação das raças gerou indivíduos de beleza marcante, dotados de presença e altivez quase divina. Meio-elfos possuem a estatura de humanos, mas a beleza diáfana dos elfos, com suas orelhas pontudas e traços suaves. Como as duas raças de que descendem, meio-elfos exibem uma grande variedade de características físicas, mas tendem às tonalidades e texturas mais comuns aos humanos. \n Meio-elfos possuem personalidade marcante, como se tivessem nascido para o protagonismo. Dos elfos, herdaram os sentidos aguçados e a capacidade de perceber os aspectos místicos do mundo. Como humanos, possuem uma curiosidade sobre o mundo e um ímpeto para a exploração e a conquista, um traço que para muitos pode ser confundido com uma ambição desmedida. Existem poucos meio-elfos nos reinos, mas mesmo aqueles nascidos nas famílias mais humildes e isoladas deixam sua marca no mundo.",
    abilities: [
      {
        name: "Longa Infância",
        description: "Você escolhe uma origem adicional, recebendo o benefício mas não os itens desta segunda origem."
      },
      {
        name: "Sentidos Ancestrais",
        description: "Você recebe visão na penumbra e +2 em Intuição e Percepção."
      }
    ],
    attributeModifiers: [
      { attribute: "car", modifier: 2 },
      { description: "Escolha +1 em outro atributo" }
    ]
  },
  //#endregion

   //#region Tormenta20 - Jogo do Ano
  { id: "Humano",
    name: "Humano",
    origin: "Tormenta20 - jogo do ano",
    image: "/racas/humano.png",
    description: "Humanos são como uma praga: espalham-se por todo o mundo de Arton. \n Não interessa onde você olhe ou por onde passe. Nas Montanhas Sanguinárias, nas ilhas do Mar do Dragão-Rei, em alguma masmorra debaixo da terra, sempre haverá algum humano se metendo onde não deve, procurando alguma coisa. Não é à toa que são maioria. \n Aos quinze anos já se consideram adultos, andando por aí, sacudindo espadas e lançando feitiços malucos. \n Dizem que a culpa é de Valkaria. A deusa, que passou gerações presa em forma de estátua, hoje lidera todas as divindades e alimenta a ambição daqueles que chama de filhos. Faz com que queiram cada vez mais, não importa o que já tenham conseguido. Com exemplos como o arquimago Vectorius, que arrancou um pedaço enorme do chão para transformar em ilha voadora só por causa de uma aposta, ou Mestre Arsenal, que enfrentou o próprio Deus da Guerra para tomar seu lugar, é difícil convencê-los de que isso pode ser errado. Talvez nem seja. \n Humanos podem ter qualquer porte físico, cor de pele ou tipo de cabelo. São tão variados quanto suas ambições, tão diversos quanto as ideias que têm a cada instante. Suas tradições e modas vêm e vão rápido demais e eles fazem o que bem entendem. E embora a deusa criadora seja sua principal padroeira, humanos podem ser devotos de quais e quantos deuses desejarem. \n Ser humano é ter a liberdade e a conveniência de se tornar o que quiser, mesmo sem nem sempre compreender as responsabilidades que isso carrega. É ter o instinto aventureiro correndo no sangue. \n — Broktar Hellpipes, anão bardo \n\n O povo mais numeroso em Arton, humanos são considerados os escolhidos dos deuses, aqueles que governam o mundo. Em sua variedade e adaptabilidade, são encontrados em quase todos os pontos do continente — dos vales férteis do Reinado às vastidões áridas do Deserto da Perdição. São exploradores e desbravadores ambiciosos, sempre buscando algo além.",
    abilities: [
      {
      name: "Versátil",
      description: "Você se torna treinado em duas perícias à sua escolha (não precisam ser da sua classe). Você pode trocar uma dessas perícias por um poder geral à sua escolha.",
    },
    ],
    attributeModifiers: [
      { description: "Escolha +1 em três atributos diferentes" }
    ]
  },
  { id: "Anão",
    name: "Anão",
    origin: "Tormenta20 - jogo do ano",
    image: "/racas/anao.png",
    description: "Não existe nada mais confiável em Arton que um anão. Cachorros também são confiáveis, mas eu não compararia os dois em frente a um anão se fosse você. \n São troncudos, maciços, resistentes como os pedaços de minério pelos quais são apaixonados. Seus dedos curtos e grossos parecem pouco habilidosos, mas das mãos dos anões saem as armas e armaduras mais fabulosas de Arton. \n Quando uma criança anã nasce, cada choro é acompanhado de uma martelada do melhor ferreiro da família em uma bigorna cerimonial. Eles acreditam que cada golpe fortalece o corpo e o espírito do recém-nascido pelo resto da vida. Não há nada que indique que a crença não é verdadeira. \n Um ditado humano diz que há apenas uma diferença entre anões e metal: o metal é duro, mas você pode martelar e depois derreter, e martelar de novo até que ele vire uma espada ou qualquer outra coisa. Já um anão não muda nem arreda pé, não importa o quanto você bata.\n A justiça é muito importante para os anões — tão importante quanto suas longas e vastas barbas. Por isso o patrono deles é Heredrimm, o deus que os humanos chamam de Khalmyr. Dizem que Tenebra tem um dedo ou dois na criação deles também, mas dependendo de quem estiver por perto, também não é bom falar isso em voz alta.\n A pátria dos anões, Doherimm — um complexo de cavernas em escala continental — é guardada a sete chaves. Só eles sabem o caminho para o reino e mesmo nobres importantes e amigos da raça só são levados até lá vendados, desacordados ou qualquer coisa do tipo. \n O subterrâneo é ameaçado pelos *finntroll*, inimigos jurados dos anões. Mesmo assim, muitos deles abandonam Doherimm e partem para a aventura na superfície. Não viajam só em busca de riquezas, mas também para dar uma amostra de sua honra e tradição ao resto do mundo.\n — Dynx, goblin paladino de Allihanna. \n\n Anões são o mais resiliente dos povos. Em suas cidadelas subterrâneas, trabalham duro escavando minas e forjando metal em belas armas, armaduras e joias. São honestos e determinados, honrando a família e a tradição. Apesar de sua profunda paixão por forja e cerveja, pouca coisa é mais preciosa para um anão que cultivar uma barba longa e orgulhosa.",
    abilities: [
      {
      name: "Conhecimento das Rochas",
      description: "Você recebe visão no escuro e +2 em testes de Percepção e Sobrevivência realizados no subterrâneo.",
      },
      {
      name: "Devagar e Sempre",
      description: "Seu deslocamento é 6m (em vez de 9m). Porém, seu deslocamento não é reduzido por uso de armadura ou excesso de carga.",
      },
      {
      name: "Duro como Pedra",
      description: "Você recebe +3 pontos de vida no 1º nível e +1 por nível seguinte.",
      },
      {
      name: "Tradição de Heredrimm",
      description: "Você é perito nas armas tradicionais anãs, seja por ter treinado com elas, seja por usá-las como ferramentas de ofício. Para você, todos os machados, martelos, marretas e picaretas são armas simples. Você recebe +2 em ataques com essas armas.",
      },
    ],
    // Modificadores FIXOS para Anão
    attributeModifiers: [
      { attribute: "con", modifier: 2 },
      { attribute: "sab", modifier: 1 },
      { attribute: "des", modifier: -1 }
    ]
  },
  { id: "Dahllan",
    name: "Dahllan",
    origin: "Tormenta20 - jogo do ano",
    image: "/racas/dahllan.png",
    description: "Houve época em que meias-dríades eram muito, muito raras. Nascidas da união improvável entre uma dríade — uma fada das florestas — e um humano, eram consideradas meras lendas. Mesmo assim, bastou uma delas para tornar a raça conhecida em todos os reinos: Lisandra de Galrasia. Após uma campanha dramática para tentar ressuscitar o Paladino de Arton, não apenas se tornaria a maior druida guerreira no mundo, mas também a sumo-sacerdotisa de Allihanna, e uma das mortais mais poderosas a existir. \n Por algum motivo, algo mudou. \n Recentemente, jovens meias-dríades começaram a surgir no Reinado. A maior parte emergiu de matas profundas, tendo sido criadas por animais ou fadas. Outras, misteriosamente, nasceram de famílias humanas. Todas femininas; há rumores sobre meios-dríades masculinos, nunca confirmados. De qualquer forma, por não serem necessariamente filhas de dríades, receberam outro nome. Dahllan. \n Até hoje ninguém tem resposta para o mistério de sua origem. A própria Allihanna deve ser responsável, mas com que propósito? Uma tentativa de ajudar meu povo a proteger as florestas, dizem alguns. Uma resposta da Mãe Natureza contra a Tormenta, teorizam outros — um contra-ataque das forças primordiais de Arton contra a tempestade rubra. Embora tenham forte ligação com a Deusa da Natureza, nem todas as dahllan se tornam druidas. Têm sido vistas abraçando as mais variadas carreiras, desde arcanistas e bucaneiras até inventoras e cavaleiras. \n Dahllan são ágeis e sábias, mas também um tanto rústicas. Assim como as árvores antigas onde as almas das dríades habitam, as dahllan têm tipos físicos variados. Algumas são musculosas, outras esguias, outras ainda têm curvas acentuadas. O cabelo, como as folhas, pode ser verde, vermelho ou dourado — em algumas, a cor muda conforme as estações — mas os olhos são invariavelmente verdes e brilhantes. Não raro, trazem a cabeça ornamentada com caules ou filamentos delicados, como antenas feéricas. Também é normal ver flores brotando em seu cabelo, além de uma ocasional borboleta ou joaninha vinda sabe-se lá de onde. \n Por serem recém-chegadas a Arton, o tempo de vida dahllan é desconhecido. Talvez sejam tão longevas quanto os mais antigos carvalhos, ou mais. Talvez nunca envelheçam de fato, enquanto houver vida natural no mundo. \n — Arasthoriel, elfo mago. \n\n Parte humanas, parte fadas, as dahllan são uma raça de mulheres com a seiva de árvores correndo nas veias. Falam com os animais, controlam as plantas — mas também são ferozes em batalha, retorcendo madeira para formar armaduras.",
    abilities: [
      {
      name: "Amiga das Plantas",
      description: "Você pode lançar a magia Controlar Plantas (atributo-chave Sabedoria). Caso aprenda novamente essa magia, seu custo diminui em –1 PM.",
      },
      {
      name: "Armadura de Allihanna",
      description: "Você pode gastar uma ação de movimento e 1 PM para transformar sua pele em casca de árvore, recebendo +2 na Defesa até o fim da cena.",
      },
      {
      name: "Empatia Selvagem",
      description: "Você pode se comunicar com animais por meio de linguagem corporal e vocalizações. Você pode usar Adestramento para mudar atitude e persuasão com animais (veja Diplomacia). Caso receba esta habilidade novamente, recebe +2 em Adestramento.",
      },
    ],
    attributeModifiers: [
      { attribute: "sab", modifier: 2 },
      { attribute: "des", modifier: 1 },
      { attribute: "int", modifier: -1 }
    ]
  },
  { id: "Elfo",
    name: "Elfo",
    origin: "Tormenta20 - jogo do ano",
    image: "/racas/elfo.png",
    description: "Os elfos vieram de longe há muito tempo, em embarcações trazidas — dizem — por ventos divinos. São belos e esguios, de cabelos e olhos de cores tão variadas quanto o arco-íris. Suas vestes costumam ser intrincadas e fluidas como seus movimentos. Nada neles parece comum, rasteiro. É difícil não se sentir impressionado ou inspirado ao lado de uma presença élfica. Há sempre algo de mágico nos elfos. \n Um dia eles tiveram sua própria pátria, Lenórienn, no continente sul. Uma cidade majestosa, de torres espiraladas surgidas em meio à floresta, onde a magia e as artes eram ensinadas desde cedo. Onde tomos ancestrais ocupavam longas estantes e a poesia tomava os ares com suas rimas e melodias. \n Mas o conhecimento trouxe a arrogância, e a arrogância, a derrota. Lenórienn caiu, vítima da Aliança Negra dos goblinoides, um exército implacável. Depois, por conta de um estratagema de Glórienn, antiga Deusa dos Elfos, os membros da raça que não ficaram espalhados pelo Reinado foram escravizados pelos minotauros. O que sobrou foi um povo mergulhado em amargor, apoiado nas glórias de um passado destruído. \n Agora, porém, eles encaram uma chance de redenção. Com a morte de Tauron e livres dos desígnios de uma divindade mesquinha, os elfos do Reinado têm pela primeira vez um futuro em branco à frente. E ainda estão tentando descobrir o que fazer com ele. Enquanto uns buscam recuperar os conhecimentos perdidos de seu antigo reino, outros se misturam a ordens de cavalaria ou guildas de ladrões, usando seus talentos naturais para traçar seu próprio caminho, abraçando os deuses que melhor lhes convêm. \n “Das maiores tragédias nascem os maiores aventureiros”, diz um ditado que circula nas tavernas de Malpetrim. Parece algo feito sob medida para os elfos de Arton. \n — Garibaldo Cachimbo Caído, *hynne* bardo \n\n Elfos são seres feitos para a beleza e para a guerra, tão habilidosos com magia quanto com espadas e arcos. Elegantes, astutos, de vidas quase eternas, parecem superiores aos humanos em tudo. Poderiam ter governado toda Arton, não fosse a arrogância herdada de sua deusa. Com a queda de Glórienn, os elfos se tornaram um povo sem uma deusa. Um povo independente. Enquanto alguns veem a falta de uma divindade como uma tragédia, outros acreditam que, pela primeira vez na história, são livres.",
    abilities: [
      {
      name: "Graça de Glórienn",
      description: "Seu deslocamento é 12m (em vez de 9m).",
    },
    {
      name: "Sangue Mágico",
      description: "Você recebe +1 ponto de mana por nível.",
    },
    {
      name: "Sentidos Élficos",
      description: "Você recebe visão na penumbra e +2 em Misticismo e Percepção.",
    },
    ],
    attributeModifiers: [
      { attribute: "int", modifier: 2 },
      { attribute: "des", modifier: 1 },
      { attribute: "con", modifier: -1 }
    ]
  },
  { id: "Goblin",
    name: "Goblin",
    origin: "Tormenta20 - jogo do ano",
    image: "/racas/goblin.png",
    description: "Não importa se você gosta ou não de goblins. Se você se importa com eles ou se os odeia. Se os tem como amigos ou se acredita que são meras pestes.\n\n Goblins sempre existirão. \n\n Sabemos que eles se reproduzem em grande quantidade e de forma vertiginosa, mas sua origem divina é complicada, com explicações que dão voltas e se contradizem, assim como a tradição oral da raça. A mais popular é que Graolak, o Deus dos Goblins, foi o responsável direto, aproveitando para criar a raça à sua imagem e semelhança, usando os restos de um banquete do Panteão, enquanto os vinte deuses maiores dormiam. Mas academicamente existem dúvidas até se Graolak realmente existiu.\n O que se pode dizer de verdade é que poucos goblins se importam com o que os acadêmicos pensam. A menos que os acadêmicos queiram aprender sobre suas engenhocas insanas.\n Pequenos, de pele rugosa verde, marrom ou amarela, orelhas longas e nariz pontudo, os goblins vivem nas frestas do mundo civilizado. No Reinado, habitam zonas de grande pobreza. Nos ermos, ficam entocados em cavernas. Erroneamente são vistos como inferiores — ou, na pior das hipóteses, como monstros. \n Mas essa é uma visão simplista. O que define os goblins é perseverança e inventividade. Eles criam engenhocas que desafiam a lógica — máquinas cheias de peças, sempre expelindo fumaça e ameaçando explodir. Também são aeronautas pioneiros: um piloto ou baloeiro goblin pode levá-lo a qualquer lugar de Arton por um preço módico, desde que você não se importe com uma eventual queda desastrosa.\n O instinto de sobrevivência e a agilidade tornam os goblins aventureiros furtivos e malandros. A necessidade de se virar com o que têm faz com que possam improvisar melhor do que o mais criativo humano. Para quem nasceu sem nada, qualquer coisa é uma ferramenta, uma arma, um tesouro. Além disso, aos que sabem reconhecer seu valor, um goblin pode ser um parceiro para a vida toda.\n Se você não se importar com servir de cobaia para alguns inventos... — Leona Steelblade, humana cavaleira arcana \n\n Estes pequenos seres feiosos conseguiram um lugar entre os povos do Reinado. Podem ser encontrados em todas as grandes cidades, muitos vivendo na imundície, outros prosperando em carreiras que quase ninguém tentaria: espiões, aeronautas, engenhoqueiros. Onde o anão teimoso e o elfo empolado falham, o goblin pode dar um jeito. Porque ele não tem vergonha. Nem orgulho. Nem bom senso.",
    abilities: [
      {
      name: "Engenhoso",
      description: "Você não sofre penalidades em testes de perícia por não usar ferramentas. Se usar a ferramenta necessária, recebe +2 no teste de perícia.",
    },
    {
      name: "Espelunqueiro",
      description: "Você recebe visão no escuro e deslocamento de escalada igual ao seu deslocamento terrestre.",
    },
    {
      name: "Peste Esguia",
      description: "Seu tamanho é Pequeno, mas seu deslocamento se mantém 9m. Apesar de pequenos, goblins são rápidos.",
    },
    {
      name: "Rato das Ruas",
      description: "Você recebe +2 em Fortitude e sua recuperação de PV e PM nunca é inferior ao seu nível.",
    },
    ],
    attributeModifiers: [
      { attribute: "des", modifier: 2 },
      { attribute: "int", modifier: 1 },
      { attribute: "car", modifier: -1 }
    ]
  },
  { id: "Lefou",
    name: "Lefou",
    origin: "Tormenta20 - jogo do ano",
    image: "/racas/lefou.png",
    description: "Em minhas andanças, encontrei membros das mais variadas raças. De todas, a mais misteriosa é a dos lefou. De forma bem pouco lisonjeira, parcelas da sociedade os definem como pouco mais que filhos rejeitados da Tormenta. São considerados meios-demônios, como se a tempestade aberrante pudesse atacar um corpo e deixar suas marcas como faz com a própria Arton. Corrompendo de forma irreversível o que antes era puro. \n Pensando assim, até faz sentido. Um lefou pode surgir simplesmente porque os pais são aventureiros que tiveram contato com a Tormenta. Ou enfrentaram a tempestade rubra. Como uma doença, uma insidiosa vingança contra aqueles que a tentaram destruir, talvez? \n Em suas características, entretanto, um lefou não é distante de seus pais. Um filho de pais humanos parecerá humano. O mesmo é verdade para os lefou filhos de outras raças. Mas a cria carregará consigo sempre uma mácula. Algo diferente, uma deformidade ou característica que pode causar incômodo, embora lhe possa trazer alguma vantagem. Um par de antenas. Uma crosta sobre a pele. Garras. A marca indelével de que a Tormenta esteve ali e sempre estará. \n Claro, esta é uma versão preconceituosa. É verdade que, com a ascensão de Aharadak, os cultos se espalharam, e lefou têm sido procurados para assumir altas posições nas ordens de adoradores, mas muitos deles fazem exatamente o contrário. Aproveitam sua familiaridade com a maior ameaça de Arton para lutar contra ela. Estudam, treinam, dominam seus poderes para usá-los quando a tempestade rubra atacar. \n E o que é melhor do que ter ao seu lado alguém que conhece tão intimamente o inimigo? — Sir Porti, moreau do cão paladino de Thyatis \n\n Com a influência macabra da Tormenta permeando cada vez mais o mundo, surgiram os lefou. Estes meios-demônios de aparência grotesca passaram a nascer em famílias de outras raças, sendo logo sacrificados ou expulsos. Entre os que escapam, por sua facilidade em manifestar poderes aberrantes, muitos escolhem abraçar o mal, enquanto outros decidem combatê-lo.",
    abilities: [
      {
      name: "Cria da Tormenta",
      description: "Você é uma criatura do tipo monstro e recebe +5 em testes de resistência contra efeitos causados por lefeu e pela Tormenta.",
    },
    {
      name: "Deformidade",
      description: "Todo lefou possui defeitos físicos que, embora desagradáveis, conferem certas vantagens. Você recebe +2 em duas perícias à sua escolha. Cada um desses bônus conta como um poder da Tormenta (exceto para perda de Carisma). Você pode trocar um desses bônus por um poder da Tormenta à sua escolha (ele também não conta para perda de Carisma).",
    },
    ],
    attributeModifiers: [
      { description: "Escolha +1 em três atributos diferentes (Exceto Carisma)" },
      { attribute: "car", modifier: -1 }
    ]
  },
  { id: "Minotauro",
    name: "Minotauro",
    origin: "Tormenta20 - jogo do ano",
    image: "/racas/minotauro.png",
    description: "Ah, os minotauros. Talvez o maior paradoxo de Arton atualmente. E talvez o maior retrato de como as coisas são mutáveis e, no fim, a roda gira. \n Com suas legiões de soldados e disciplina pétrea, tomaram o que puderam com a justificativa de que o forte deve sempre proteger o mais fraco, preceito de Tauron, o Deus da Força. Provaram-se vencedores, conquistadores. A seus próprios olhos, protetores. E acima de tudo, fortes. \n Mas nada permanece como é por muito tempo em Arton, e a derrocada veio. Numa tentativa de proteger seu povo do Lorde da Tormenta Aharadak, Tauron desceu dos céus e o enfrentou. Mas perdeu. \n Tauron morreu na luta contra a Tormenta. \n Seu gigantesco cadáver está estirado sobre Tiberus, a capital do Império de Tauron, domínio dos minotauros. Tiberus se encontra numa luta incessante contra as forças da Tormenta, e o corpo do deus é a lembrança de que mesmo o mais forte um dia pode ser derrotado. \n As legiões dos minotauros lutam dia e noite contra a tempestade rubra, mantendo aceso o espírito guerreiro da raça e tentando preservar o império fragmentado. Os orgulhosos minotauros já conhecem a derrota, o medo e a fraqueza. \n Por conta disso, minotauros hoje se espalham por Arton para provar que seus princípios ainda são verdadeiros, mesmo que sua divindade não exista mais. São disciplinados, normalmente sisudos e determinados. Sua pelagem tem cores variadas, seus chifres são seu orgulho. Sua força é seu maior trunfo. Ter um minotauro como companheiro é contar com proteção constante e garantida. — Masaru Yudai, lefou monge feiticeiro \n\n Povo guerreiro, orgulhoso e poderoso, criadores de uma civilização avançada, com a missão sagrada de proteger e governar os fracos — ou assim se enxergavam. Em seus tempos áureos, tomaram grande parte de Arton. Hoje, após a morte de sua divindade e a decadência de seu Império, os minotauros lutam para recuperar a glória perdida ou encontrar um novo papel no mundo.",
    abilities: [
      {
      name: "Chifres",
      description: "Você possui uma arma natural de chifres (dano 1d6, crítico x2, perfuração). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com os chifres.",
    },
    {
      name: "Couro Rígido",
      description: "Sua pele é dura como a de um touro. Você recebe +1 na Defesa.",
    },
    {
      name: "Faro",
      description: "Você tem olfato apurado. Contra inimigos em alcance curto que não possa ver, você não fica desprevenido e camuflagem total lhe causa apenas 20% de chance de falha.",
    },
    {
      name: "Medo de Altura",
      description: "Se estiver adjacente a uma queda de 3m ou mais de altura (como um buraco ou penhasco), você fica abalado.",
    }
    ],
    attributeModifiers: [
      { attribute: "for", modifier: 2 },
      { attribute: "con", modifier: 1 },
      { attribute: "sab", modifier: -1 },
    ]
  },
  { id: "Qareen",
    name: "Qareen",
    origin: "Tormenta20 - jogo do ano",
    image: "/racas/qareen.png",
    description: "Embora lembrem humanos de aparência magnífica, qareen são seres mágicos. Não só no sentido de sua curiosidade e modo alegre de ver a vida, mas por serem uma mistura de mortais com gênios. Cada um deles carrega no corpo elaboradas tatuagens que são o símbolo de seu poder. Uma “marca de Wynna”, como eles mesmos chamam, que brilha sempre que uma de suas habilidades mágicas é utilizada. \n Os qareen são filhos de Wynna, a Deusa da Magia. Para eles, fazer mágica é tão natural quanto respirar e atender a desejos é um instinto primordial. Assim como sua deusa mãe, este povo é generoso, curioso e encantador. \n Os qareen têm o espírito desbravador inerente aos aventureiros, seja para satisfazer as próprias vontades, seja para auxiliar grupos de heróis mundanos. Carismáticos, atraem para si novos amigos assim como o calor de uma fogueira atrai um viajante perdido e enregelado. Concedem pequenos desejos, mágicos ou não, àqueles que abrem o coração e fazem um pedido. \n E, se você não acredita em receber um desejo sem dar algo em troca, é porque ainda não teve a felicidade de conhecer um qareen. — Nagard Wyrmslayer, humano guardião da realidade \n\n Descendentes de poderosos gênios, os qareen são otimistas, generosos e prestativos, sempre ansiosos por ajudar. Consideram-se abençoados pela Deusa da Magia, exibindo como evidência a marca de Wynna em seus corpos. Sua magia é mais poderosa quando usada para realizar desejos de outros.",
    abilities: [
      {
      name: "Desejos",
      description: "Se lançar uma magia que alguém tenha pedido desde seu último turno, o custo da magia diminui em –1 PM. Fazer um desejo ao qareen é uma ação livre.",
    },
    {
      name: "Resistência Elemental",
      description: "Conforme sua ascendência, você recebe redução 10 a um tipo de dano. Escolha uma: frio (qareen da água), eletricidade (do ar), fogo (do fogo), ácido (da terra), luz (da luz) ou trevas (qareen das trevas).",
    },
    {
      name: "Tatuagem Mística",
      description: "Você pode lançar uma magia de 1º círculo à sua escolha (atributo-chave Carisma). Caso aprenda novamente essa magia, seu custo diminui em –1 PM.",
    }
    ],
    attributeModifiers: [
      { attribute: "car", modifier: 2 },
      { attribute: "int", modifier: 1 },
      { attribute: "sab", modifier: -1 },
    ]
  },
  { id: "Golem",
    name: "Golem",
    origin: "Tormenta20 - jogo do ano",
    image: "/racas/golem.png",
    description: "Diz-se que estes seres são apenas construtos sem vida, criados não pelos deuses, mas por mortais. No entanto, são movidos por forças vivas — espíritos elementais selvagens, capturados e lacrados por meios mágicos em corpos de pedra e metal. Muitos conformam-se com seus papéis como trabalhadores e soldados, enquanto outros demonstram alta inteligência, personalidade e iniciativa. Podem fazer tudo que outras raças fazem, até mesmo conjurar magias. Será que têm alma? Será que encontrarão os deuses quando chegar sua hora?",
    abilities: [
      {
      name: "Chassi",
      description: "Seu corpo artificial é resistente, mas rígido. Seu deslocamento é 6m, mas não é reduzido por uso de armadura ou excesso de carga. Você recebe +2 na Defesa, mas possui penalidade de armadura –2. Você leva um dia para vestir ou remover uma armadura (pois precisa acoplar as peças dela a seu chassi). Por ser acoplada, sua armadura não conta no limite de itens que você pode usar (mas você continua só podendo usar uma armadura).",
    },
    {
      name: "Criatura Artificial",
      description: "Você é uma criatura do tipo construto. Recebe visão no escuro e imunidade a efeitos de cansaço, metabólicos e de veneno. Além disso, não precisa respirar, alimentar-se ou dormir, mas não se beneficia de cura mundana e de itens da categoria alimentação. Você precisa ficar inerte por oito horas por dia para recarregar sua fonte de energia. Se fizer isso, recupera PV e PM por descanso em condições normais (golens não são afetados por condições boas ou ruins de descanso). Por fim, a perícia Cura não funciona em você, mas Ofício (artesão) pode ser usada no lugar dela.",
    },
    {
      name: "Fonte Elemental",
      description: "Você possui um espírito elemental preso em seu corpo. Escolha entre água (frio), ar (eletricidade), fogo (fogo) e terra (ácido). Você é imune a dano desse tipo. Se fosse sofrer dano mágico desse tipo, em vez disso cura PV em quantidade igual à metade do dano. Por exemplo, se um golem com espírito elemental do fogo é atingido por uma Bola de Fogo que causa 30 pontos de dano, em vez de sofrer esse dano, ele recupera 15 PV.",
    },
    {
      name: "Propósito de Criação",
      description: "Você foi construído “pronto” para um propósito específico e não teve uma infância. Você não tem direito a escolher uma origem, mas recebe um poder geral à sua escolha.",
    },
    ],
    attributeModifiers: [
      { attribute: "for", modifier: 2 },
      { attribute: "con", modifier: 1 },
      { attribute: "car", modifier: -1 },
    ]
  },
  { id: "Hynne",
    name: "Hynne",
    origin: "Tormenta20 - jogo do ano",
    image: "/racas/hynne.png",
    description: "Também conhecidos como halflings ou “pequeninos”, os hynne são apreciadores de boa comida e casas aconchegantes, raras vezes escolhendo sair pelo mundo em aventuras perigosas. Quando decidem fazê-lo, contudo, recorrem à agilidade e encanto naturais para ludibriar os inimigos — mais de um taverneiro ou miliciano deixou-se enganar por suas mãos ligeiras e sorrisos inocentes. Foram recentemente forçados a fugir de seu antigo reino natal, sendo então acolhidos pelas Repúblicas Livres de Sambúrdia, onde cultivam ervas e especiarias valiosas. Para espanto de todos, também se tornaram astutos mercadores, muitos ascendendo a príncipes mercantes.",
    abilities: [
      {
      name: "Arremessador",
      description: "Quando faz um ataque à distância com uma funda ou uma arma de arremesso, seu dano aumenta em um passo.",
    },
    {
      name: "Pequeno e Rechonchudo",
      description: "Seu tamanho é Pequeno e seu deslocamento é 6m. Você recebe +2 em Enganação e pode usar Destreza como atributo-chave de Atletismo (em vez de Força).",
    },
    {
      name: "Sorte Salvadora",
      description: "Quando faz um teste de resistência, você pode gastar 1 PM para rolar este teste novamente.",
    },
    ],
    attributeModifiers: [
      { attribute: "des", modifier: 2 },
      { attribute: "car", modifier: 1 },
      { attribute: "for", modifier: -1 },
    ]
  },
  { id: "Kliren",
    name: "Kliren",
    origin: "Tormenta20 - jogo do ano",
    image: "/racas/kliren.png",
    description: "Estes visitantes de outro mundo seriam uma combinação entre humanos e gnomos — mas, afinal, o que são gnomos? São uma raça que talvez existisse em Arton, não fosse o envolvimento criminoso de seu deus Tilliann na criação da própria Tormenta. Seja como for, os kliren somam a alta inteligência gnômica e a curiosidade humana, resultando em seres de extrema engenhosidade, criatividade e talento com aparatos mecânicos. Seriam capazes de grandes feitos, talvez até dominar Arton, não fossem a impulsividade e imprudência que por vezes abreviam suas vidas...",
    abilities: [
      {
      name: "Híbrido",
      description: "Sua natureza multifacetada fez com que você aprendesse conhecimentos variados. Você se torna treinado em uma perícia à sua escolha (não precisa ser da sua classe).",
    },
    {
      name: "Engenhosidade",
      description: "Quando faz um teste de perícia, você pode gastar 2 PM para somar sua Inteligência no teste. Você não pode usar esta habilidade em testes de ataque. Caso receba esta habilidade novamente, seu custo é reduzido em –1 PM.",
    },
    {
      name: "Ossos Frágeis",
      description: "Você sofre 1 ponto de dano adicional por dado de dano de impacto. Por exemplo, se for atingido por uma clava (dano 1d6), sofre 1d6+1 pontos de dano. Se cair de 3m de altura (dano 2d6), sofre 2d6+2 pontos de dano.",
    },
    {
      name: "Vanguardista",
      description: "Você recebe proficiência em armas de fogo e +2 em Ofício (um qualquer, à sua escolha).",
    },
    ],
    attributeModifiers: [
      { attribute: "int", modifier: 2 },
      { attribute: "car", modifier: 1 },
      { attribute: "for", modifier: -1 },
    ]
  },
  { id: "Medusa",
    name: "Medusa",
    origin: "Tormenta20 - jogo do ano",
    image: "/racas/medusa.png",
    description: "Ainda que estas criaturas reclusas sejam famosas por transformar suas vítimas em pedra com um simples olhar, apenas as mais antigas e poderosas o fazem. Jovens medusas por vezes rejeitam a solidão e crueldade racial, aventurando-se no Reinado, até mesmo fazendo amigos ou integrando equipes de heróis. Conseguem se fazer passar por mulheres humanas, quando escondem o cabelo feito de serpentes. O único povo que não teme medusas são os anões, que as consideram belas musas.",
    abilities: [
      {
      name: "Cria de Megalokk",
      description: "Você é uma criatura do tipo monstro e recebe visão no escuro.",
    },
    {
      name: "Natureza Venenosa",
      description: "Você recebe resistência a veneno +5 e pode gastar uma ação de movimento e 1 PM para envenenar uma arma que esteja usando. A arma causa perda de 1d12 pontos de vida. O veneno dura até você acertar um ataque ou até o fim da cena (o que acontecer primeiro). Veneno.",
    },
    {
      name: "Olhar Atordoante",
      description: "Você pode gastar uma ação de movimento e 1 PM para forçar uma criatura em alcance curto a fazer um teste de Fortitude (CD Car). Se a criatura falhar, fica atordoada por uma rodada (apenas uma vez por cena).",
    },
    ],
    attributeModifiers: [
      { attribute: "des", modifier: 2 },
      { attribute: "car", modifier: 1 },
    ]
  },
  { id: "Osteon",
    name: "Osteon",
    origin: "Tormenta20 - jogo do ano",
    image: "/racas/osteon.png",
    description: "Esqueletos sempre foram temidos como monstros profanos, movidos por puro rancor pelos vivos. Isso mudou; conhecidos como osteon, estes esqueletos demonstram a inteligência e a consciência das raças vivas, sendo capazes de adotar quaisquer de suas profissões e devoções. Alguns atribuem seu surgimento à queda de Ragnar, antigo Deus da Morte; outros dizem ser consequência da ascensão de Ferren Asloth como um poderoso lich, transformando a nação de Aslothia em um reino necromante.",
    abilities: [
      {
      name: "Armadura Óssea",
      description: "Você recebe redução de corte, frio e perfuração 5.",
    },
    {
      name: "Memória Póstuma",
      description: "Você se torna treinado em uma perícia (não precisa ser da sua classe) ou recebe um poder geral à sua escolha. Como alternativa, você pode ser um osteon de outra raça humanoide que não humano. Neste caso, você ganha uma habilidade dessa raça à sua escolha. Se a raça era de tamanho diferente de Médio, você também possui sua categoria de tamanho.",
    },
    {
      name: "Natureza Esquelética",
      description: "Você é uma criatura do tipo morto-vivo. Recebe visão no escuro e imunidade a efeitos de cansaço, metabólicos, de trevas e de veneno. Além disso, não precisa respirar, alimentar-se ou dormir. Por fim, efeitos mágicos de cura de luz causam dano a você e você não se beneficia de itens da categoria alimentação, mas dano de trevas recupera seus PV.",
    },
    {
      name: "Preço da Não Vida",
      description: "Você precisa passar oito horas sob a luz de estrelas ou no subterrâneo. Se fizer isso, recupera PV e PM por descanso em condições normais (osteon não são afetados por condições boas ou ruins de descanso). Caso contrário, sofre os efeitos de fome.",
    }
    ],
    attributeModifiers: [
      { description: "Escolha +1 em três atributos diferentes (Exceto Constituição)." },
      { attribute: "con", modifier: -1 },
    ]
  },
  { id: "Sereia/Tritão",
    name: "Sereia/Tritão",
    origin: "Tormenta20 - jogo do ano",
    image: "/racas/sereia.png",
    description: "Sendo chamadas sereias quando femininas e tritões quando masculinos, os membros desta raça de torso humanoide e corpo de peixe podem adotar forma bípede para caminhar em terras emersas — algo que têm feito com cada vez mais frequência. Enquanto algumas sereias temem ou desprezam os humanos, outras enxergam Arton como um mundo misterioso, exótico, cheio de oportunidades e aventuras.",
    abilities: [
      {
      name: "Canção dos Mares",
      description: "Você pode lançar duas das magias a seguir: Amedrontar, Comando, Despedaçar, Enfeitiçar, Hipnotismo ou Sono (atributo-chave Carisma). Caso aprenda novamente uma dessas magias, seu custo diminui em –1 PM.",
    },
    {
      name: "Mestre do Tridente",
      description: "Para você, o tridente é uma arma simples. Além disso, você recebe +2 em rolagens de dano com azagaias, lanças e tridentes.",
    },
    {
      name: "Transformação Anfíbia",
      description: "Você pode respirar debaixo d’água e possui uma cauda que fornece deslocamento de natação 12m. Quando fora d’água, sua cauda desaparece e dá lugar a pernas (deslocamento 9m). Se permanecer mais de um dia sem contato com água, você não recupera PM com descanso até voltar para a água (ou, pelo menos, tomar um bom banho!).",
    }
    ],
    attributeModifiers: [
      { description: "Escolha +1 em três atributos diferentes." },
    ]
  },
  { id: "Sílfide",
    name: "Sílfide",
    origin: "Tormenta20 - jogo do ano",
    image: "/racas/silfide.png",
    description: "As mais numerosas fadas em Arton são estas criaturinhas (alguns diriam “pestes”) esvoaçantes, com suas delicadas asas de inseto e grandes olhos escuros. Curiosas e brincalhonas, parecem sempre à procura de alguma diversão, levando todos a subestimá-las quando o assunto exige seriedade. É verdade que seu entusiasmo e inocência podem causar problemas. Também é verdade que gostam de usar magias e ilusões para pregar peças. Pensando bem, ninguém até hoje encontrou um bom motivo para aceitar uma sílfide em um grupo de aventureiros...",
    abilities: [
      {
      name: "Asas de Borboleta",
      description: "Seu tamanho é Minúsculo. Você pode pairar a 1,5m do chão com deslocamento 9m. Isso permite que você ignore terreno difícil e o torna imune a dano por queda (a menos que esteja inconsciente). Você pode gastar 1 PM por rodada para voar com deslocamento de 12m.",
    },
    {
      name: "Espírito da Natureza",
      description: "Você é uma criatura do tipo espírito, recebe visão na penumbra e pode falar com animais livremente.",
    },
    {
      name: "Magia das Fadas",
      description: "Você pode lançar duas das magias a seguir (atributo-chave Carisma): Criar Ilusão, Enfeitiçar, Luz (como uma magia arcana) e Sono. Caso aprenda novamente uma dessas magias, seu custo diminui em –1 PM.",
    }
    ],
    attributeModifiers: [
      { attribute: "car", modifier: 2 },
      { attribute: "des", modifier: 1 },
      { attribute: "for", modifier: -2 }
    ]
  },
  { id: "Suraggel",
    name: "Suraggel",
    origin: "Tormenta20 - jogo do ano",
    image: "/racas/suraggel.png",
    description: "Descendentes de extraplanares divinos, esta raça é formada por seres com traços angelicais ou demoníacos — ou ambos. Por serem ligados às forças opostas da luz e trevas, suraggel têm traços diferentes quando orientados para seu lado celestial, sendo então conhecidos como aggelus; ou para o lado abissal, assim sendo chamados sulfure. Sua natureza em geral combina com a ascendência, lembrando habitantes dos Mundos dos Deuses, mas eles também podem ser surpreendentes e contraditórios: não se espante muito ao conhecer um aggelus ladino ou um sulfure paladino.",
    abilities: [
      {
      name: "Herança Divina",
      description: "Você é uma criatura do tipo espírito e recebe visão no escuro.",
      },
      {
        name: "Heranças da Raça",
        description: "Embora fossem vistos assim no passado, os deuses de Arton não podem ser considerados totalmente bons, maus, ordeiros ou caóticos (pelo menos em sua maioria). O mesmo vale para suas crias: seres celestiais e abissais podem se originar de qualquer reino divino. Um anjo nascido nos pântanos venenosos de Venomia? Um demônio erguendo-se nos campos floridos de Vitalia? Eventos raríssimos… mas não impossíveis.\nReconhecer a pluralidade dos celestiais abre um leque de opções para a raça suraggel. Não importando se é aggelus ou sulfure, você pode descender de criaturas nascidas em qualquer dos reinos, sem distinção entre o bem e o mal. Pode escolher à vontade ser um aggelus com traços de deuses malignos ou um sulfure com traços de deuses bondosos.\nUm total de 22 habilidades raciais para suraggel são listadas a seguir, nomeadas conforme seu Plano de origem. Um personagem suraggel pode substituir sua habilidade de raça Luz Sagrada ou Sombra Profana por qualquer um deles. Note que alguns dos reinos a seguir talvez não existam mais, sejam governados por deuses diferentes ou sequer pertençam a nenhum deus. Isso não impede a existência de suraggel com essa descendência, pois tais características podem vir de ancestrais planares que tenham surgido ali no passado remoto, antes da mudança.",
        subAbilities: [
        {
          name: "Luz Sagrada (Aggelus)",
          description: "Você recebe +2 em Diplomacia e Intuição. Além disso, pode lançar Luz (como uma magia divina; atributo-chave Carisma). Caso aprenda novamente essa magia, seu custo diminui em –1 PM."
        },
        {
          name: "Sombras Profanas (Sulfure)",
          description: "Você recebe +2 em Enganação e Furtividade. Além disso, pode lançar Escuridão (como uma magia divina; atributo-chave Inteligência). Caso aprenda novamente essa magia, seu custo diminui em –1 PM."
        },
        {
      name: "Herança de Al-Gazara",
      description: "Devido à presença do puro caos primordial de Nimb em seu sangue, você recebe +1 em um atributo aleatório.",
    },
    {
      name: "Herança de Arbória",
      description: "Como parte do Grande Ciclo de Allihanna, você recebe a habilidade Forma Selvagem para uma única forma, escolhida entre Ágil, Sorrateira e Veloz. Caso adquira essa habilidade novamente, o custo dessa forma diminui em –1 PM.",
    },
    {
      name: "Herança de Chacina",
      description: "Pela ferocidade de Megalokk, você recebe a habilidade Forma Selvagem para uma única forma, escolhida entre Feroz e Resistente. Caso adquira essa habilidade novamente, o custo dessa forma diminui em –1 PM.",
    },
    {
      name: "Herança de Deathok",
      description: "A mudança constante faz parte de sua alma. Você recebe +2 em duas perícias a sua escolha. A cada manhã, você pode trocar essas perícias.",
    },
    {
      name: "Herança de Drashantyr",
      description: "Graças ao poder elemental dos dragões, você recebe +1 PM e redução de ácido, eletricidade, fogo, frio, luz e trevas 5.",
    },
    {
      name: "Herança de Kundali",
      description: "Pelo espírito protetor, mas também opressor, de Tauron, você recebe +2 na Defesa e em testes de manobras de combate.",
    },
    {
      name: "Herança de Magika",
      description: "Você aprende e pode lançar uma magia arcana de 1º círculo a sua escolha (atributo-chave Inteligência ou Carisma, a sua escolha). Caso aprenda novamente essa magia, seu custo diminui em –1 PM.",
    },
    {
      name: "Herança de Nivenciuén",
      description: "Mesmo que o Reino de Glórienn tenha sofrido um destino terrível, a antiga soberania élfica ainda permeia seu sangue. Você recebe +2 em Misticismo e uma habilidade racial dos elfos entre Graça de Glórienn e Sangue Mágico.",
    },
    {
      name: "Herança de Odisseia",
      description: "Sua alma tocada por Valkaria está sempre preparada para problemas! Você recebe +2 em Iniciativa e Percepção, e sua capacidade de carga aumenta em 2 espaços.",
    },
    {
      name: "Herança de Ordine",
      description: "As forças da lei e ordem de Khalmyr afetam suas ações. Você recebe +2 em Intuição, em Investigação e em testes sem rolagens de dados (ao escolher 0, 10 ou 20).",
    },
    {
      name: "Herança de Pelágia",
      description: "Mesmo nas situações mais desesperadoras, seu espírito se mantém plácido e imperturbável como o próprio Oceano. Escolha três perícias. Com elas, você pode gastar 1 PM para escolher 10 em qualquer situação, exceto testes de ataque.",
    },
    {
      name: "Herança de Pyra",
      description: "Em algum lugar dentro de você, sempre existe uma segunda chance. Quando faz um teste de resistência ou um teste de atributo para remover uma condição, você pode gastar 2 PM para rolá-lo novamente.",
    },
    {
      name: "Herança de Ramknal",
      description: "Escolha duas perícias entre Acrobacia, Enganação, Furtividade, Jogatina e Ladinagem. Quando faz um teste da perícia escolhida, você pode gastar 2 PM para receber +5 nesse teste.",
    },
    {
      name: "Herança de Serena",
      description: "Pela proteção de Marah, você recebe +2 na Defesa e em testes de resistência contra oponentes aos quais não tenha causado dano, perda de PV ou condições (exceto enfeitiçado, fascinado e pasmo) nessa cena.",
    },
    {
      name: "Herança de Skerry",
      description: "Você carrega a força de criatividade. Quando faz um teste de Ofício, pode gastar 1 PM para ser treinado na perícia em questão ou para rolar dois dados e usar o melhor resultado.",
    },
    {
      name: "Herança de Solaris",
      description: "Pelo poder de Azgher, durante o dia você recebe +1 em todos os testes de perícia. Se estiver diretamente sob a luz do sol, esse bônus aumenta para +2.",
    },
    {
      name: "Herança de Sombria",
      description: "Pelo poder de Tenebra, durante a noite você recebe +1 em todos os testes de perícia. Se estiver num local sem nenhuma iluminação artificial (como tochas ou magia), esse bônus aumenta para +2.",
    },
    {
      name: "Herança de Sora",
      description: "Os honrados espíritos ancestrais de Lin-Wu abençoam sua perseverança. Você recebe +2 em Nobreza, Vontade e em testes de perícia estendidos (incluindo contra perigos complexos).",
    },
    {
      name: "Herança de Terápolis",
      description: "Você recebe +2 em Intuição e Vontade, e pode fazer testes dessas perícias contra ilusões automaticamente, sem precisar interagir com elas.",
    },
    {
      name: "Herança de Venomia",
      description: "Ser escorregadio como Sszzaas faz parte de sua natureza, mesmo que você não goste disso. Você recebe +2 em Enganação e em testes para evitar manobras de combate e efeitos de movimento.",
    },
    {
      name: "Herança de Vitalia",
      description: "A força da vida corre intensa em seu sangue. Você recebe +5 PV por patamar e sua recuperação de pontos de vida com descanso aumenta em uma categoria.",
    },
    {
      name: "Herança de Werra",
      description: "Você possui um conhecimento intuitivo para armas. Você recebe +1 em testes de ataque com armas e proficiência com armas marciais ou com duas armas exóticas.",
    }
        ]
    },
    ],
    attributeModifiers: [
      { description: "Sabedoria +2, Carisma +1 (Aggelus)" },
      { description: "Destreza +2, Inteligência +1 (Sulfure)" }
    ]
  },
  { id: "Trog",
    name: "Trog",
    origin: "Tormenta20 - jogo do ano",
    image: "/racas/trog.png",
    description: "Trogloditas (ou “trogs”) são homens-lagarto primitivos e subterrâneos que odeiam todos os outros seres — especialmente os que sabem forjar aço, aquilo que mais cobiçam. Suas tribos tramam incursões contra povoados humanos, fazem emboscadas em estradas, atacam exploradores em masmorras. Uns poucos, no entanto, divergem da crueldade e selvageria inerentes à raça. Abandonam a tribo ou são expulsos. Escolhem caminhos surpreendentes, inesperados; tornam-se druidas, ou clérigos, ou bucaneiros, ou sabe-se lá o que mais. Enfim, acabam aceitos como colegas por aventureiros tão estranhos e deslocados quanto eles próprios.",
    abilities: [
      {
      name: "Mau Cheiro",
      description: "Você pode gastar uma ação padrão e 2 PM para expelir um gás fétido. Todas as criaturas (exceto trogs) em alcance curto devem passar em um teste de Fortitude contra veneno (CD Con) ou ficarão enjoadas durante 1d6 rodadas. Uma criatura que passe no teste de resistência fica imune a esta habilidade por um dia.",
    },
    {
      name: "Mordida",
      description: "Você possui uma arma natural de mordida (dano 1d6, crítico x2, perfuração). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com a mordida.",
    },
    {
      name: "Reptiliano",
      description: "Você é uma criatura do tipo monstro e recebe visão no escuro, +1 na Defesa e, se estiver sem armadura ou roupas pesadas, +5 em Furtividade.",
    },
    {
      name: "Sangue Frio",
      description: "Você sofre 1 ponto de dano adicional por dado de dano de frio.",
    }
    ],
    attributeModifiers: [
      { attribute: "con", modifier: 2 },
      { attribute: "for", modifier: 1 },
      { attribute: "int", modifier: -1 }
    ]
  },
  //#endregion

  //#region Dragão Brasil
  // Dragão Brasil - 187
  { id: "Qunari",
    name: "Qunari Ω",
    origin: "Dragão Brasil - 187",
    image: "/racas/qunari.png",
    description: "Acredita-se que os Qunari vieram de além do mar, até pelo fato de costumarem ser os melhores navegadores de Thedas. Estabelecidos principalmente em Par Vollen e Seheron, os Qunari costumam ser vistos com suspeita pelo resto de Thedas. \n A cultura Qunari é muito fechada e existe variação nas nomenclaturas que são bem importantes. Apesar de existir a raça Qunari, você só é considerado um Qunari se seguir o Qun*, caso contrário é chamado de Tal-Vashoth, um termo para alguém que nasceu no Qun, mas o abandonou. Esse termo é considerado uma desonra. E alguém de outra raça que entre para o qun pode passar a ser chamado de qunari também. \n O Qun é o que rege a sociedade dos qunari, um conjunto de regras para manter a sociedade deles funcionando. Laços familiares não são tão fortes, e os qunari não são chamados pelos seus nomes normalmente, e sim pelo seu título. Por exemplo, o nome de Sten, em Dragon Age: Origins, é a função dele, mas nós tratamos como nome. Iron Bull, de Dragon Age: Inquisition, é uma exceção. O mais importante para o qunari é realizar a sua função e eles são regidos por três governantes, cada um responsável por uma área: Arishok (líder militar), Arigena (líder dos artesãos e trabalhadores braçais) e Ariqun (líder espiritual).",
    abilities: [
      {
      name: "Estatura Intimidadora",
      description: "Qunari podem usar Força em vez de Carisma para testes de Intimidação.",
    },
    {
      name: "Disciplina Militar",
      description: "A forte disciplina militar que permeia a cultura qunari concede +2 em Iniciativa e Guerra.",
    },
    {
      name: "Lógica do Qun",
      description: "Repressão da individualidade e foco cultural no autocontrole dão aos qunari +2 em Vontade e Guerra.",
    }
    ],
    attributeModifiers: [
      { attribute: "for", modifier: 2 },
      { attribute: "con", modifier: 1 },
      { attribute: "int", modifier: -1 }
    ]
  },
  // Dragão Brasil - 190
  { id: "Gorons",
    name: "Gorons Ω",
    origin: "Dragão Brasil - 190",
    image: "/racas/gorons.png",
    description: "Conhecidos como o povo das rochas, essas criaturas corpulentas e fortes vivem em regiões montanhosas, onde se alimentam de pedras e trabalham com mineração para sobreviver. Gorons costumam ser maiores que outras raças — alguns indivíduos lendários podem chegar ao tamanho de uma montanha! Por viverem em montanhas vulcânicas como a Death Mountain (“Montanha da Morte” em inglês), os gorons não são abalados pelo calor, fogo ou lava. Também são conhecidos por sua longa tradição na forja de armas e equipamentos.",
    abilities: [
      {
      name: "Dieta Rochosa",
      description: "Você só se alimenta de verdade ao comer pedras. Se não puder se alimentar de pedras por um dia inteiro, você deve fazer um teste de Fortitude.",
    },
    {
      name: "Grande como a Montanha",
      description: "Seu tamanho é Grande e seu deslocamento é 6m.",
    },
    {
      name: "Filho da Montanha",
      description: "Você é imune a dano de fogo e não precisa fazer testes de Fortitude para resistir ao calor.",
    },
    {
      name: "Rolar como uma Pedra",
      description: "Você pode gastar 2 PM para abraçar suas pernas com seus braços e assumir uma forma arredondada como um pedregulho por uma rodada. Nesta forma, seu deslocamento se torna 9m, você ignora terreno difícil não mágico e, se executar uma investida, não sofre a penalidade de –2 em Defesa.",
    },
    ],
    attributeModifiers: [
      { attribute: "for", modifier: 2 },
      { attribute: "con", modifier: 1 },
      { attribute: "des", modifier: -1 }
    ],
  },
  { id: "Korok",
    name: "Koroks Ω",
    origin: "Dragão Brasil - 190",
    image: "/racas/korok.png",
    description: "Essas criaturas astutas e admiráveis não são nada mais que um pequeno tronco de madeira com vida e locomoção. Usam uma folha de árvore com um rosto desenhado como máscara para expressarem seus sentimentos, mesmo que consigam falar normalmente. Koroks costumam ser reclusos, escondendo-se na natureza e levando uma vida sem grandes preocupações. São capazes de se esconder debaixo ou atrás de qualquer coisa, tornando-se praticamente invisíveis. Por isso, são poucos os que já viram um korok na vida. Atuam como guardiões das florestas em que habitam, guiando viajantes que merecem sua ajuda e fazendo pessoas com más intenções se perderem pela mata.",
    abilities: [
      {
        name: "Pequeno Notável",
        description: "Seu tamanho é Pequeno e seu deslocamento é 6m."
      },
      {
        name: "Boiar de Boas",
        description: "Por ser um tronco de árvore, você nunca se afoga e não precisa fazer testes de Atletismo para evitar afogamento."
      },
      {
        name: "Fogo, Não!",
        description: "Você tem vulnerabilidade a dano de fogo."
      },
      {
        name: "Ver no Breu da Mata",
        description: "Você tem visão no escuro."
      },
      {
        name: "Pique-Esconde",
        description: "Você pode gastar 3 PM e realizar um teste de Furtividade contra CD 20 para se esconder atrás ou debaixo de qualquer objeto, mesmo que não haja espaço para seu corpo. Se for bem-sucedido, é considerado invisível, a não ser que alguém investigue seu esconderijo ou você resolva atacar ou se revelar de alguma outra forma."
      },
      {
        name: "Descida Serena",
        description: "Em meio a uma queda, você pode usar sua reação e gastar 1 PM para invocar uma Folha Korok, que o faz planar e cair lentamente, sem sofrer nenhum dano por queda."
      }
    ],
    attributeModifiers: [
      { attribute: "sab", modifier: 2 },
      { attribute: "car", modifier: 1 },
      { attribute: "for", modifier: -1 }
    ]
  },
  { id: "Rito",
    name: "Rito Ω",
    origin: "Dragão Brasil - 190",
    image: "/racas/rito.png",
    description: "Os rito são seres humanoides com feições de ave, bico, penas, asas no lugar dos braços e garras no lugar dos pés. Mesmo com as asas, possuem mãos nas extremidades dos braços e por isso são capazes de empunhar e segurar objetos. Rito agem como mensageiros entre os povos e entre o seu. Sua capacidade de voar foi capaz de conectar os diversos povos de Hyrule nos momentos de maior necessidade.",
    abilities: [
      {
      name: "Habitante das Alturas",
      description: "Você recebe +2 em Acrobacia e redução de frio 5.",
    },
    {
      name: "Visão de Cima",
      description: "Você tem visão na penumbra e, quando está voando, recebe +5 em testes de Percepção para observar.",
    },
    {
      name: "Voo Veloz",
      description: "Você pode gastar 1 PM por rodada para voar com deslocamento de 9m. Se não tiver mais PM para gastar em meio ao voo ou for derrubado por qualquer motivo, cai e sofre dano de queda normalmente."
    }
    ],
    attributeModifiers: [
      { attribute: "des", modifier: 2 },
      { attribute: "sab", modifier: 1 },
      { attribute: "con", modifier: -1 }
    ]
  },
  { id: "Zora",
    name: "Zora Ω",
    origin: "Dragão Brasil - 190",
    image: "/racas/Zora.png",
    description: "Este povo é composto por pessoas humanoides com características aquáticas e anfíbias. Possuem guelras e uma cauda em sua cabeça, além de um corpo escamoso e úmido, que varia entre as cores branca, azul, vermelho e cinza. Costumam viver em lagos, rios e mares, especialmente nas partes submersas, e por isso são considerados os guardiões das águas. Sua cultura é conhecida pela grande admiração pela música e suas canções curativas e restauradoras. Apesar disso, ao longo das eras de Hyrule, muitos zora rescindiram a hábitos mais animalescos e irracionais, tornando-se inimigos da família real e do herói.",
    abilities: [
      {
      name: "Melodias do Povo Zora",
      description: "Você pode conjurar duas das seguintes magias: Área Escorregadia, Curar Ferimentos, Orientação, Primor Atlético ou Suporte Ambiental (atributo-chave Sabedoria). Caso aprenda novamente uma dessas magias, seu custo diminui em –1 PM.",
    },
    {
      name: "Um com a Água",
      description: "Você tem deslocamento de natação de 9m e pode falar (e lançar magias) debaixo d'água.",
    }
    ],
    attributeModifiers: [
      { attribute: "sab", modifier: 2 },
      { attribute: "des", modifier: 1 },
      { attribute: "int", modifier: -1 }
    ],
  },
  // Dragão Brasil - 196
  { id: "Danim",
    name: "Danim",
    origin: "Dragão Brasil - 196",
    image: "/racas/danim.png",
    description: "Os danins (singular danim) são um povo humanoide de três olhos nativo das Montanhas Sanguinárias. Pequenos e com mentes inquisitivas, conseguiram escapar dos grandes predadores que povoam a área e estabelecer uma cidade única nas Montanhas Sanguinárias. \n Nesse refúgio da civilização no meio da selvageria, desenvolveram artes arcanas e alquímicas, vivendo uma existência confortável e reclusa. \n Essa paz durou séculos, com ardis mágicos ajudando os danins a evitar os monstros ao redor. Entretanto, um certo dia, o olhar tenebroso de Megalokk, o Deus dos Monstros, caiu sobre a cidade deste povo. Descobrindo essa chaga chamada civilização em seu solo sagrado, no berço das suas criações mais queridas, o deus bestial vomitou uma maldição sobre os danins. \n Uma praga vegetal assolou a cidade, com vinhas grossas e mortíferas surgindo por entre os prédios, raízes espinhentas brotando no meio de ruas pavimentadas, plantas carnívoras devorando os incautos. Essa maldição verde destruiu completamente sua sociedade, pulverizando o trabalho de séculos em uma questão de dias. Mas a mera ruína não era castigo suficiente para aquele atrevimento, não aos olhos de Megalokk. Os danins foram transformados, cada um deles, sem nenhuma exceção, em monstros. A mesma massa vegetal que destruiu sua cidade passou a cobrir seus corpos, tornando-os criaturas muito maiores e mais assustadoras. Essa substância amaldiçoada carrega consigo o toque monstruoso de Megalokk, tornando-os violentos e brutos, quase desprovidos de consciência. E seu destino seria vagar pelas Sanguinárias, matando e morrendo, como tantos outros habitantes desse local brutal. \n Porém, por algum motivo, os danins receberam uma segunda chance. Talvez seja apenas descaso de Megalokk, talvez algum outro deus tenha se afeiçoado pelos pequeninos. Mas a maldição enfraquece conforme um danim envelhece. A matéria vegetal começa a apodrecer e morrer, dando lugar ao povo original, o povo pacífico e recluso que ousou desafiar o Deus dos Monstros. Esse processo leva quase um século, terminando com apenas alguns resquícios de matéria vegetal no corpo — raízes, vinhas e folhas, por cima e por baixo da pele. \n Os danins que escapam da maldição pela idade precisam fugir dos mais jovens, que os odeiam instintivamente. Tentam fazer sua marca no mundo, especialmente através das artes arcanas, para sentir algum propósito em uma vida tão trágica, em décadas perdidas na mais insossa violência sem sentido. Poucos sequer imaginam, porém, que ao morrer seu ciclo se reinicia. Poucos dias após a morte de um danim ancião, ele renasce como um danim jovem e pleno, colocando toda uma região em perigo e frequentemente eliminando tudo aquilo que o danim ancião conseguiu construir nos poucos anos de vida que lhe restavam.",
    abilities: [
      {
      name: "Natureza Mística",
      description: "Você recebe resistência a efeitos mentais e de metabolismo +2 e +1 PM por nível.",
    },
    {
      name: "Pequeno e Apressado",
      description: "Seu tamanho é Pequeno e seu deslocamento é 6m. Você recebe +2 em Iniciativa, mas sofre –2 em Diplomacia, por falar muito rápido.",
    },
    {
      name: "Visão Tripla",
      description: "Você recebe visão no escuro e +2 em Percepção. Além disso, pode lançar Visão Mística. Caso aprenda novamente essa magia, seu custo diminui em –1 PM.",
    },
    {
      name: "Intimidação Natural",
      description: "Recebe +2 em testes de Intimidação",
    },
    ],
    attributeModifiers: [
      { attribute: "sab", modifier: 2 },
      { description: "Escolha +1 em um atributo(Exceto Força)" }
    ],
    longevidade: "Normal.",
    devotos: "Tanna-Toh, Thyatis, Wynna.",
  },
  // Dragão Brasil - 224
  { id: "Anão da Superfície",
    name: "Anão da Superfície",
    origin: "Dragão Brasil - 224",
    image: "/racas/anao_superficie.png",
    description: "Nós, o povo anão da superfície, somos a prova viva de que a tradição anã não precisa estar presa ao subterrâneo para continuar firme. Enquanto doheritas erguem cidadelas sob as montanhas, nós preferimos as estradas, feiras e portos de Arton, viajando com carroças reforçadas, cofres bem trancados e um sorriso confiante sob a barba. Somos um povo de mercadores natos, conhecidos por negociar com justiça, cumprir acordos à risca e nunca trapacear — afinal, um anão pode até mudar de rota, mas jamais de palavra.\nMesmo longe das cavernas ancestrais, os anões da superfície mantêm vivos os costu­mes de nosso povo. Suas barbas exibem tranças que marcam clãs, viagens memoráveis ou contratos importantes. E suas forjas, embora menores e portáteis, produzem obras que fariam qualquer ferreiro de Doherimm erguer a sobrancelha em aprovação. Acostumados a lidar com diferentes culturas, nós aprendemos a rir alto, brindar com estranhos e contar boas histórias ao redor da fogueira, sem nunca esquecer quem somos.\n— Bartha Barba-de-Aço, anão da superfície paladino de Valkaria.",
    abilities: [
      {
      name: "Somente o Necessário",
      description: "Você nunca sai de casa sem estar preparado. Uma vez por sessão de jogo, você pode gastar uma ação completa e 1 PM para encontrar nos seus equipamentos um item de valor equivalente a T$ 1d10 + seu nível. Você também pode usar este poder para encontrar materiais de fabricação, mas o valor deve ser equivalente a T$ 1d6 + seu nível.",
      },
      {
      name: "Devagar e Sempre",
      description: "Seu deslocamento é 6m (em vez de 9m). Porém, seu deslocamento não é reduzido por uso de armadura ou excesso de carga.",
      },
      {
      name: "Duro como Pedra",
      description: "Você recebe +3 pontos de vida no 1º nível e +1 por nível seguinte.",
      },
      {
      name: "Tradição de Heredrimm",
      description: "Você é perito nas armas tradicionais anãs, seja por ter treinado com elas, seja por usá-las como ferramentas de ofício. Para você, todos os machados, martelos, marretas e picaretas são armas simples. Você recebe +2 em ataques com essas armas.",
      },
    ],
    // Modificadores FIXOS para Anão
    attributeModifiers: [
      { attribute: "con", modifier: 2 },
      { attribute: "int", modifier: 1 },
      { attribute: "des", modifier: -1 }
    ]
  },
  { id: "Elfo-Sombrio",
    name: "Elfo-Sombrio Ω",
    origin: "Dragão Brasil - 224",
    image: "/racas/Elfo-Sombrio.png",
    description: "Nos abismos de Sombria, onde a luz é uma lembrança distante e as sombras parecem ter vontade própria, meu povo aprendeu a transformar silêncio em poder e paciência em arma. Nossas cidades se erguem como colmeias de pedra e obsidiana, cheias de passagens ocultas, torres invertidas e salões iluminados por fungos bioluminescentes e chamas negras. Para um elfo-sombrio, sobreviver é entender o jogo social: alianças são afiadas como lâminas, promessas duram o tempo que for útil e a confiança é uma fraqueza rara.\nEmbora sejamos temidos em Arton, engana-se quem acredita que sejamos vilões. Nós somos herdeiros de um mundo mais honesto, onde a força e a astúcia definem o destino. Somos guerreiros, conjuradores e assassinos que treinam desde cedo, pois em Sombria não há espaço para fraqueza. Alguns poucos, porém, abandonam o reino divino de Tenebra e viajam até Arton, movidos por ambição, curiosidade ou exílio. Esses raros aventureiros carregam consigo o peso do preconceito e a fama sombria de nosso povo, mas também o potencial de se provar tão valoroso quanto qualquer herói.\n— Eleanorilanas Danthallas, elfa-sombria ladina de Hyninn.",
    abilities: [
      {
      name: "Arsenal de Tenebra",
      description: "Você recebe proficiência em florete, gadanho e mosquete e +2 em testes de ataque com essas armas. Se receber proficiência em uma dessas armas novamente, pode considerá-la uma arma leve.",
    },
    {
      name: "Manto das Sombras",
      description: "Você pode lançar Invisibilidade, mas apenas em você. Caso aprenda novamente essa magia, seu custo diminui em –1 PM.",
    },
    {
      name: "Sentidos Élficos",
      description: "Você recebe visão na penumbra e +2 em Misticismo e Percepção.",
    },
    {
      name: "Sensibilidade ao Sol",
      description: "Quando exposto à luz solar direta, você fica ofuscado e, a cada rodada, perde 2d6 PV por patamar de personagem.",
    },
    ],
    attributeModifiers: [
      { attribute: "des", modifier: 1 },
      { attribute: "int", modifier: 2 },
      { attribute: "con", modifier: -1 }
    ]
  },
  { id: "Humano Feérico",
    name: "Humano Feérico",
    origin: "Dragão Brasil - 224",
    image: "/racas/Humano_Feérico.png",
    description: "Raptados, trocados ou substituídos ainda crianças pelas fadas da Pondsmânia, nós feéricos crescemos em salões de cristal, bosques impossíveis e palácios que só existem à meia-noite. Lá, aprendemos que nomes têm poder, promessas são leis e a própria realidade pode se dobrar à vontade da Rainha Thantalla-Dhaedelin. Quando fugi e retornei a Deheon, até parecia um humano comum à primeira vista, mas algo em mim denunciava a passagem pelo Reino das Fadas. Depois de viver lá, a magia nos envolve de forma natural, quase instintiva.\nDe volta ao mundo mortal, nós feéricos nunca nos encaixamos por completo. Alguns pensam rápido demais, outros sentem demais e há quem deseje demais. As “bênçãos” que nos foram dadas pelos seres feéricos são curiosas, imprevisíveis e perigosas, nos fazendo alternar entre uma alegria contagiante e uma melancolia profunda por algo que não conseguimos explicar. No fim das contas, ser um humano feérico é carregar dois mundos no peito — e não pertencer completamente a nenhum deles.\n— Aedwlyn Dralinur, feérico druida de Allihanna.",
    abilities: [
      {
        name: "Bênção das Fadas",
        description: "Escolha quatro bênçãos da lista a seguir. Quando recebe um novo poder de classe, pode trocar este poder por uma bênção. Cada bênção só pode ser escolhida uma vez.",
        subAbilities: [
        {
          name: "Ardiloso Como uma Cobra",
          description: "Você pode lançar Disfarce Ilusório (atributo-chave Carisma)."
        },
        {
          name: "Duro Como Pedra",
          description: "Você recebe +1 em Constituição e resistência a magia +2."
        },
        {
          name: "Falante Como um Grilo",
          description: "Você recebe +2 em Adestramento e Sobrevivência, e pode falar com animais e plantas (como o efeito da magia Voz Divina)."
        },
        {
          name: "Forte Como um Touro",
          description: "Você recebe +1 em Força e +5 de capacidade de carga."
        },
        {
          name: "Mágico Como uma Borboleta",
          description: "Você pode lançar uma magia arcana de 1º círculo à sua escolha (atributo-chave Carisma). Se aprender novamente esta magia, seu custo diminui em –1 PM."
        },
        {
          name: "Raivoso Como um Carcaju",
          description: "Você possui uma arma natural de mordida (dano 1d6, crítico x2, perfuração). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma corpo a corpo, pode gastar 1 PM para fazer um ataque extra com a mordida."
        },
        {
          name: "Rápido Como um Coelho",
          description: "Você recebe +1 em Destreza e deslocamento +3m."
        },
        {
          name: "Sábio Como uma Coruja",
          description: "Você recebe +1 em Sabedoria e +3 PM."
        },
        {
          name: "Sagaz Como um Falcão",
          description: "Você recebe visão na penumbra e está permanentemente sob efeito da magia Visão Mística com o aprimoramento de enxergar criaturas e objetos invisíveis."
        },
        
        ]
    },
    ],
    attributeModifiers: [
      { description: "Escolha +1 em três atributos diferentes" }
    ]
  },
  { id: "Medusa Dracônica",
    name: "Medusa Dracônica",
    origin: "Dragão Brasil - 224",
    image: "/racas/medusa_draconica.png",
    description: "Nós somos herdeiras de um legado antigo e poderoso, fruto da união entre o sangue das medusas e a essência dos dragões. Diferente das medusas serpentinas, a magia flui em nós de forma quase instintiva, carregada da essência elemental dos dragões. Nossas serpentes exibem escamas mais duras e cores profundas, e nosso olhar não petrifica, ele lança magias. Para medusas dracônicas como eu, a herança dos dragões não é apenas um detalhe de nascimento, mas um chamado: fomos feitas para lembrar o mundo do poder de Kallyadranoch.\nCulturalmente, medusas dracônicas tendem a se organizar em círculos fechados, ordens ou linhagens, muitas vezes seguindo a tradição dos trios, um símbolo de equilíbrio, vigilância e domínio. Devotas de Kallyadranoch são mais comuns, embora não exclusivas, muitas de nós se dedicam também a Sckhar, Beluhga e outros Dragões-Reais; ou a divindades de poder semelhante, como Arsenal e Thwor. Orgulhosas e pacientes, nós acreditamos que governar é um dever natural, não uma ambição vulgar, e que a força deve ser usada com propósito, não por impulso. Quando uma de nós surge em Arton, raramente o faz em silêncio: nossa presença anuncia intriga, reverência e poder bruto.\n— Aleteia, medusa dracônica cavaleira de Kallyadranoch",
    abilities: [
      {
      name: "Cria de Megalokk",
      description: "Você é uma criatura do tipo monstro e recebe visão no escuro.",
    },
    {
      name: "Natureza Elemental",
      description: "Escolha um tipo de dano entre ácido, eletricidade, fogo ou frio. Você recebe RD 5 do tipo escolhido. Além disso, pode gastar uma ação de movimento e 1 PM para encantar uma arma que esteja usando. A arma causa +1d12 pontos de dano do tipo escolhido. O efeito dura até você acertar um ataque ou até o fim da cena (o que acontecer primeiro).",
    },
    {
      name: "Olhar Místico",
      description: "Você pode lançar uma magia de 1º círculo à sua escolha. A magia deve ser da energia correspondente à sua Natureza Elemental. Caso aprenda novamente essa magia, seu custo diminui em –1 PM. Se você estiver cego ou semelhante, não consegue conjurar essa magia.",
    },
    ],
    attributeModifiers: [
      { attribute: "int", modifier: 2 },
      { attribute: "car", modifier: 1 },
    ]
  },
  { id: "Teju - Tabrachi",
    name: "Teju - Tabrachi Ω",
    origin: "Dragão Brasil - 224",
    image: "/racas/teju.png",
    description: "Muito me ofende quem confunde meu povo com aqueles sapos brutamontes. Tejus são a face menos conhecida — e bem mais refinada — do sangue tabrachi. Enquanto os homens-sapos se aferram ao pântano e à brutalidade ritual, nós seguimos outro caminho: somos moldados por rios limpos, cavernas úmidas e ruínas alagadas onde agilidade vale mais que força bruta. Pequenos e esguios, somos salamandras bípedes, com caudas longas, pele fria e úmida e movimentos rápidos como um bote certeiro. Ouvi dizer que, à distância, já fomos confundidos com kobolds, mas basta um olhar atento para perceber que não temos escamas ou fogo; apenas músculos flexíveis, olhos atentos e uma elegância anfíbia.\nCulturalmente, somos mais organizados e curiosos que os tabrachi comuns. Nossas comunidades são estáveis, com tradições orais, líderes eleitos e um apreço surpreendente por diplomacia, comércio e artes práticas como navegação fluvial e engenharia mágica. Embora não rejeitemos o uso da força, preferimos astúcia e velocidade, atacando apenas quando necessário. Quando um teju deixa suas águas natais para se aventurar pelo Reinado, costuma fazê-lo como explorador, mensageiro ou aventureiro ágil, provavelmente em busca de um novo conhecimento mágico, teórico ou prático.\n— Rusk Ojawale, teju frade de Nerelim",
    abilities: [
      {
      name: "Mecanismo de Defesa",
      description: "Quando for alvo de um acerto crítico (ou de um efeito capaz de decepar um de seus membros), você pode gastar 3 PM para descolar o membro do corpo e reduzir o dano sofrido à metade. Um membro perdido dessa forma leva 2d6 dias para crescer novamente e, de acordo com o mestre, você pode sofrer o efeito de uma complicação que reflita a falta desse membro (como Maneta para a falta de um braço ou Vagaroso para a falta de uma perna) até que o membro perdido cresça novamente.",
      },
      {
      name: "Linguarudo",
      description: "Sua língua é uma arma natural que pode atacar inimigos a até 3m (dano 1d4, crítico x2, impacto). Ela é uma arma versátil, fornecendo +2 em testes para desarmar e derrubar. Uma vez por rodada, quando usa a ação agredir com outra arma, você pode gastar 1 PM para fazer um ataque corpo a corpo extra com a língua.",
      },
      {
      name: "Urodelo",
      description: "Você recebe visão na penumbra e deslocamento de escalada igual ao seu deslocamento terrestre.",
      },
    ],
    attributeModifiers: [
      { attribute: "con", modifier: 2 },
      { attribute: "for", modifier: 1 },
      { attribute: "car", modifier: -1 }
    ],
    longevidade: "Normal",
    devotos: "Allihanna, Megalokk, Nimb, Sszzaas, Tenebra."
  },
  // Dragão Brasil - 231
  { id: "Sahiri - Dahllan",
    name: "Sahiri Dahllan",
    origin: "Dragão Brasil - 231",
    image: "/racas/sahiri.png",
    description: "NÃO TEM TEXTO OFICIAL AINDA!!!!!!!!!!!!!!!!!!!!!!!!! \n\n\n Houve época em que meias-dríades eram muito, muito raras. Nascidas da união improvável entre uma dríade — uma fada das florestas — e um humano, eram consideradas meras lendas. Mesmo assim, bastou uma delas para tornar a raça conhecida em todos os reinos: Lisandra de Galrasia. Após uma campanha dramática para tentar ressuscitar o Paladino de Arton, não apenas se tornaria a maior druida guerreira no mundo, mas também a sumo-sacerdotisa de Allihanna, e uma das mortais mais poderosas a existir. \n Por algum motivo, algo mudou. \n Recentemente, jovens meias-dríades começaram a surgir no Reinado. A maior parte emergiu de matas profundas, tendo sido criadas por animais ou fadas. Outras, misteriosamente, nasceram de famílias humanas. Todas femininas; há rumores sobre meios-dríades masculinos, nunca confirmados. De qualquer forma, por não serem necessariamente filhas de dríades, receberam outro nome. Dahllan. \n Até hoje ninguém tem resposta para o mistério de sua origem. A própria Allihanna deve ser responsável, mas com que propósito? Uma tentativa de ajudar meu povo a proteger as florestas, dizem alguns. Uma resposta da Mãe Natureza contra a Tormenta, teorizam outros — um contra-ataque das forças primordiais de Arton contra a tempestade rubra. Embora tenham forte ligação com a Deusa da Natureza, nem todas as dahllan se tornam druidas. Têm sido vistas abraçando as mais variadas carreiras, desde arcanistas e bucaneiras até inventoras e cavaleiras. \n Dahllan são ágeis e sábias, mas também um tanto rústicas. Assim como as árvores antigas onde as almas das dríades habitam, as dahllan têm tipos físicos variados. Algumas são musculosas, outras esguias, outras ainda têm curvas acentuadas. O cabelo, como as folhas, pode ser verde, vermelho ou dourado — em algumas, a cor muda conforme as estações — mas os olhos são invariavelmente verdes e brilhantes. Não raro, trazem a cabeça ornamentada com caules ou filamentos delicados, como antenas feéricas. Também é normal ver flores brotando em seu cabelo, além de uma ocasional borboleta ou joaninha vinda sabe-se lá de onde. \n Por serem recém-chegadas a Arton, o tempo de vida dahllan é desconhecido. Talvez sejam tão longevas quanto os mais antigos carvalhos, ou mais. Talvez nunca envelheçam de fato, enquanto houver vida natural no mundo. \n — Arasthoriel, elfo mago. \n\n Parte humanas, parte fadas, as dahllan são uma raça de mulheres com a seiva de árvores correndo nas veias. Falam com os animais, controlam as plantas — mas também são ferozes em batalha, retorcendo madeira para formar armaduras.",
    abilities: [
      {
      name: "Animar Rochas",
      description: "Você pode usar magia para transformar rochas em criaturas sob seu controle. Isso funciona como a magia Conjurar Monstro, exceto que você precisa ter acesso a uma porção de terra ou rocha equivalente a uma criatura Pequena. Caso aprenda essa magia, seu custo diminui em –1 PM.",
      },
      {
      name: "Proteção da Terra",
      description: "Quando sofre dano enquanto está em contato com terra ou pedra, você pode gastar 1 PM para reduzir esse dano em 5.",
      },
      {
      name: "Empatia Selvagem",
      description: "Você pode se comunicar com animais por meio de linguagem corporal e vocalizações. Você pode usar Adestramento para mudar atitude e persuasão com animais (veja Diplomacia). Caso receba esta habilidade novamente, recebe +2 em Adestramento.",
      },
    ],
    attributeModifiers: [
      { attribute: "sab", modifier: 2 },
      { attribute: "des", modifier: 1 },
      { attribute: "int", modifier: -1 }
    ]
  },
  // Dragão Brasil - 233
  { id: "Qareen-Ubaneri",
    name: "Qareen Ubaneri",
    origin: "Dragão Brasil - 233",
    image: "/racas/qareen-ubaneri.png",
    description: "Por influência de Kallyadranoch, a linhagem das kipane é uma variante da raça qareen. Para criar um personagem qareen ubaneri, use as habilidades de qareen, mas substitua os modificadores de atributos por estes.",
    abilities: [
      {
      name: "Linhagem Kipane",
      description: "Você herdou um talento da sua ancestral que derrotou uma dracofera primordial.",
      subAbilities: [
        {
          name: "Água",
          description: "Como sua ancestral que driblou o kraken Kivulisi, você tem movimentos fluidos e ágeis. Recebe +2 em Acrobacia e, uma vez por rodada, pode gastar 1 PM para se mover 6m como uma ação livre."
        },
        {
          name: "Ar",
          description: "Como sua ancestral que perseguiu o roca Mirandege, você tem sentidos aguçados e paciência considerável. Recebe +2 em Percepção, +2 em testes em que escolhe 10 e +5 em testes para manter a concentração em magias."
        },
        {
          name: "Fogo",
          description: "Como sua ancestral que fez a salamandra Ejotó rir, você tem senso de humor afiado. Recebe +2 em Diplomacia e causa 1 ponto de dano adicional para cada dado de dano psíquico."
        },
        {
          name: "Luz",
          description: "Como sua ancestral que fez companhia ao unicórnio Darandaran, você trabalha bem em equipe. Recebe +2 em Cavalgar e aumenta o bônus de parceiro em 1. Se seu parceiro concede mais de um bônus, escolha um deles para aumentar (se fornece bônus em perícia, aumente em +1; se fornece bônus em rolagens de dano, aumente em +1; se fornece bônus na Defesa, aumente em +1; etc.)."
        },
        {
          name: "Terra",
          description: "Como sua ancestral que superou o bulette Ardile em força bruta, você tem um físico robusto. Recebe +2 em Atletismo e manobras de combate."
        },
        {
          name: "Trevas",
          description: "Como sua ancestral que emboscou o basilisco Ojumajele, você é esquivo. Recebe +2 em Furtividade e testes de resistência contra venenos."
        }
      ]
    },
    {
      name: "Resistência Elemental",
      description: "Conforme sua ascendência, você recebe redução 10 a um tipo de dano. Escolha uma: frio (qareen da água), eletricidade (do ar), fogo (do fogo), ácido (da terra), luz (da luz) ou trevas (qareen das trevas).",
    },
    {
      name: "Tatuagem Mística",
      description: "Você pode lançar uma magia de 1º círculo à sua escolha (atributo-chave Carisma). Caso aprenda novamente essa magia, seu custo diminui em –1 PM.",
    }
    ],
    attributeModifiers: [
    { attribute: "sab", modifier: 1 },
    { description: "Escolha +1 em dois atributos" }
    ]
  },
  //#endregion
  
  //#region Duelo de Dragões
  { id: "Naidora",
    name: "Naidora",
    origin: "Duelo de Dragões",
    image: "/racas/naidora.png",
    description: "Descendentes de Hydora, Dragão-Rei dos Ventos, e da exploradora elfa Hana, os naidora (também conhecidos pelo nome completo nailanandora; ou elfos-do-céu, no linguajar mais simples) são elfos alados extremamente raros. São tidos como lendas, invenções exageradas dos bardos, na maior parte dos lugares. Mesmo Valkaria, a maior metrópole do mundo conhecido, só teve três desses seres como moradores em toda a sua história. Seus números reduzidos impedem que estabeleçam sociedades, por isso normalmente vivem sozinhos, como nômades. \n Os naidora ficam completamente à vontade no ar. Podem até mesmo dormir enquanto voam. Alguns, à imagem de seu ancestral dragão, jamais tocam o chão. Costumam ficar desconfortáveis em espaços fechados ou no subterrâneo, acostumados com a liberdade de singrar os céus com suas asas. \n Visualmente, são como elfos de pele azulada, com grandes asas plumadas, similares às de pássaros. Quando totalmente abertas, têm largura igual ao dobro da altura do elfo — sendo esse o espaço mínimo de que precisa para decolar e voar. Sua maior diferença do povo de Lenórienn é a distância em relação às tragédias sofridas; afastados dessa sociedade e do culto à Glórienn, a cicatriz da Infinita Guerra ou da traição da deusa não afetam a vida despreocupada desses elfos alados.",
    abilities: [
      {
      name: "Alma das Nuvens",
      description: "Você recebe resistência a encantamento +2.",
    },
    {
      name: "Asas Emplumadas",
      description: "Você pode gastar 1 PM por rodada para voar com deslocamento de 12m. Enquanto está voando dessa forma, você recebe +2 na Defesa e em Reflexos.",
    },
    {
      name: "Sentidos Élficos",
      description: "Você recebe visão na penumbra e +2 em Misticismo e Percepção.",
    }
    ],
    attributeModifiers: [
      { attribute: "des", modifier: 2 },
      { attribute: "car", modifier: 1 },
      { attribute: "con", modifier: -1 }
    ],
    longevidade: "x5.",
    devotos: "Hyninn, Kallyadranoch, Nimb.",
  },
  //#endregion

  // Ameaças de Arton
  { id: "Meio-Orc",
  name: "Meio-Orc",
  origin: "Ameaças de Arton",
  image: "/ameacas/meio-orc.png",
  description: "“Acha que essa cara feia me assusta? Venha, tenho trabalho para você na minha estalagem.”\n — Ned Kallrogan, ex-aventureiro \n\n O forasteiro poderia ser descrito apenas como um “humano grande e feroz”, mas é algo mais. A pele possui tom cinza-esverdeado, os caninos inferiores são maiores, as orelhas e o nariz também parecem grandes demais para o resto da face. \n Meios-orcs não unem, necessariamente, o melhor das duas raças. São mais inteligentes e determinados que orcs, mas não tanto quanto humanos. São mais fortes que humanos, mas não se equiparam a orcs. Sua aparência pode causar repulsa entre humanos e entre orcs. Sua própria existência muitas vezes é rejeitada, pois a maior parte das duas raças não acredita que seus membros podem conviver em paz, respeito e até amor. \n No Reinado, meios-orcs se isolam nos ermos ou vivem em comunidades populosas, onde são apenas “mais um na multidão”. Vários detestam suas linhagens, revoltam-se quando lembrados de que são apenas “metade” de alguma coisa. Ficam mais confortáveis sozinhos. \n A maior parte dos povos trata um meio-orc como trataria um orc puro — atacando-o ou expulsando-o. Sua entrada será barrada na maioria das tavernas, estalagens ou mesmo cidades. Mas pessoas de bom coração podem, às vezes, dar-lhes chance de provar que são civilizados. E isso pode ser tudo de que precisam: estes seres são variados em personalidade, capazes de se adaptar, surpreender. Um meio-orc amistoso é raro — porque também é raro que o mundo seja amistoso com ele. \n Por sua maior esperteza e adaptabilidade, um meio-orc pode chefiar uma tribo orc de forma inteligente, até mesmo fazendo acordos com outros povos — ou atacando de formas mais astutas. De fato, quando um bando orc cresce a ponto de ameaçar as comunidades do Reinado, muitas vezes isso acontece sob a liderança de um meio-orc. \n Muitos meios-orcs se tornam aventureiros. Ser dono do próprio destino, viver sem se importar com o que outros pensam, desafiar todas as expectativas… essa pode ser a vida mais sonhada!",
  abilities: [
    {
      name: "Adaptável",
      description: "Você recebe +2 em Intimidação e se torna treinado em uma perícia a sua escolha.",
    },
    {
      name: "Criatura das Profundezas",
      description: "Você recebe visão no escuro e +2 em testes de Percepção e Sobrevivência realizados no subterrâneo.",
    },
    {
      name: "Sangue Orc",
      description: "Você recebe +1 em rolagens de dano com armas corpo a corpo e de arremesso e é considerado um orc para efeitos relacionados a raça.",
    }
  ],
  attributeModifiers: [
    { attribute: "for", modifier: 2 },
    { description: "Escolha +1 em outro atributo (exceto Carisma)" }
  ],
  longevidade: "Normal",
  devotos: "Qualquer"
  },
  { id: "Orc",
  name: "Orc",
  origin: "Ameaças de Arton",
  image: "/ameacas/orc.png",
  description: "“Você diz que orcs são impuros por serem miscigenados? Traz o narizinho mais perto e repete isso…”\n — Brivaria, meia-elfa lutadora \n\n O bando é formado por humanoides musculosos, com pele verde-acinzentada, focinho suíno e presas inferiores que se projetam fora da boca. Os olhos trazem um sinistro brilho avermelhado. \n Quando alguém diz que humanoides monstruosos são violentos e estúpidos, quase sempre está falando de orcs. \n Orcs são, talvez, o povo humanoide mais brutal e violento de Arton. Orcs existem em números vastos, espalhados por todo o mundo — de fato, é uma surpresa que nunca tenham formado reinos ou mesmo erguido impérios. Vivem em cavernas e túneis sob Arton, tanto por hábito quanto por necessidade: são sensíveis à luz do sol, que ofusca sua visão e reduz suas habilidades de combate. \n A origem dos orcs é um mistério. Alguns afirmam que eles podem ter sido o povo mais antigo do mundo — ainda um esboço rudimentar, uma primeira tentativa dos deuses para povoar Arton. Para outros, orcs seriam seres misturados, mestiços, uma combinação de traços vistos em outras grandes raças. Talvez nem tenham sido criados pelos deuses; podem ser uma ocorrência acidental, ou então nascidos de algum experimento doentio. \n Orcs existem há muito tempo, mas não parecem capazes de evoluir. Não aprendem nada novo, nem absorvem conhecimentos de outras culturas — a maior parte mal domina o fogo. Também não se organizam em grandes comunidades; formam apenas pequenas tribos que fazem guerra com as demais, lutando por território e recursos. Não sabem plantar ou criar animais, vivendo puramente de caça e pilhagem de outros povos. Talvez a única atividade “produtiva” que conseguem desempenhar bem seja a mineração: por viverem sob a terra, sabem escavar e encontrar minérios úteis, que usam para fabricar suas armas simples, mas letais. \n Embora a raça orc apresente variações físicas extremas, todos são mental e culturalmente muito parecidos: ferozes e brutais, incapazes de entender qualquer linguagem exceto a força. Em combate, são rudes e óbvios — avançam em fúria aos urros, agitando as armas, sem qualquer tática ou estratégia. É quase impossível intimidar um orc: mesmo diante de coisas que não compreendem, como magia, sua reação imediata é atacar. Para o orc típico, não existe poder maior que a força bruta, nem resposta melhor que a violência. \n Orcs são liderados por um chefe, que conquista esse posto pela força e selvageria. É raro um líder se manter no comando por muito tempo — logo será desafiado e vencido por alguém mais forte, jovem ou oportunista. O destino de qualquer orc um pouco mais esperto que seus iguais é abandonar a tribo, ou ser logo massacrado. Esses podem se tornar aventureiros, com muito custo; ainda que bandos de heróis sejam conhecidos por acolher todo tipo de criatura inusitada, mesmo entre eles um orc será raro. Aqueles que conseguem ser aceitos precisam se esforçar em dobro para provar seu valor.",
  abilities: [
    {
      name: "Feroz",
      description: "Você recebe +2 em rolagens de dano com armas corpo a corpo e de arremesso. Quando sofre dano de um inimigo, esse bônus se torna +4 até o fim de seu próximo turno.",
    },
    {
      name: "Habitante das Cavernas",
      description: "Você recebe visão no escuro e +2 em testes de Percepção e Sobrevivência realizados no subterrâneo. Entretanto, recebe sensibilidade a luz.",
    },
    {
      name: "Vigor Brutal",
      description: "Você recebe +2 em Fortitude e soma sua Força em seu total de pontos de vida.",
    }
  ],
  attributeModifiers: [
    { attribute: "for", modifier: 2 },
    { attribute: "con", modifier: 1 },
    { attribute: "int", modifier: -1 }
  ],
  longevidade: "Normal",
  devotos: "Allihanna, Arsenal, Megalokk, Nimb, Tenebra"
  },
  { id: "Trog Anão",
    name: "Trog Anão",
    origin: "Ameaças de Arton",
    image: "/ameacas/trog-anao.png",
    description: "“Me chamou de nanico? ME CHAMOU DE NANICO??”\n— Tork, trog anão\nA criatura parece uma estranha combinação entre um anão e um homem-lagarto. Tem a estatura atarracada do primeiro, a face reptiliana escamada do segundo e a rabugice somada de ambos! Usa armadura metálica e empunha um machado, parecendo muito disposto a enterrá-lo nas tripas de quem chegar perto.\nTrogloditas temem os deuses mais do que os respeitam ou veneram. Para eles, sua criadora Tenebra é uma terrível Rainha das Trevas, pronta a puni-los por qualquer pequeno deslize. Desesperados por agradá-la, realizam cerimônias tribais que muitas vezes envolvem oferendas e sacrifícios.\nTrogs consideram sua ligação com os anões uma maldição. Pensam neles como os filhos que a deusa realmente ama. Assim, o ocasional nascimento de um trog anão é visto com grande ressentimento — um sinal agourento de que a deusa está mostrando aos trogs como eles foram um dia, ou como “deveriam ser”. Esses anões são logo mortos ou, por temor de desagradar ainda mais a deusa, expulsos de suas cavernas.\nSem uma tribo e com escassas chances de aceitação nas cidades humanas, o trog anão pode acabar isolado como um monstro qualquer nas profundezas de alguma masmorra. Alguns, contudo, conseguem se tornar aventureiros e integrar equipes.",
    abilities: [
      {
      name: "Mau Cheiro",
      description: "Você pode gastar uma ação padrão e 2 PM para expelir um gás fétido. Todas as criaturas (exceto trogs) em alcance curto devem passar em um teste de Fortitude contra veneno (CD Con) ou ficarão enjoadas durante 1d6 rodadas. Uma criatura que passe no teste de resistência fica imune a esta habilidade por um dia.",
    },
    {
      name: "Mordida",
      description: "Você possui uma arma natural de mordida (dano 1d6, crítico x2, perfuração). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com a mordida.",
    },
    {
      name: "Quase Anão",
      description: "Você é uma criatura do tipo monstro e recebe visão no escuro e +1 PV por nível. Além disso, seu deslocamento é 6m (em vez de 9m), mas não é reduzido por uso de armadura ou excesso de carga.",
    },
    {
      name: "Sangue Frio",
      description: "Você sofre 1 ponto de dano adicional por dado de dano de frio.",
    }
    ],
    attributeModifiers: [
      { attribute: "con", modifier: 2 },
      { attribute: "for", modifier: 1 },
      { attribute: "des", modifier: -1 }
    ]
  },
  { id: "Ogro",
  name: "Ogro",
  origin: "Ameaças de Arton",
  image: "/ameacas/ogro.png",
  description: "“Eles são fortes como touros e quase tão espertos. Ah, você já ouviu essa…”\n — Horatikk, bardo goblin \n\n Quando ouvia que algo é “grande como um ogro”, talvez você não soubesse o significado exato da comparação — mas agora sabe. Aquilo que se aproxima a passadas pesadas é alto e robusto como um antigo carvalho, uma montanha de músculos em forma humanoide, encimada por uma cabeça diminuta. Tão feio quanto forte, coberto de pelos desgrenhados, verrugas e manchas. Veste peles e couro de animais que matou, e empunha uma clava grande como uma tora. \n Grandes e fortes como touros (e quase tão espertos), estes gigantes primitivos são também solitários e mal-humorados, quase nunca encontrados em bandos. No entanto, por sua estupidez, são frequentemente convencidos a acompanhar bandidos e gnolls, em troca de diversão ou guloseimas. Também é comum encontrá-los servindo a bruxos ou cultistas. Enganar um ogro não é tarefa difícil, sendo muito mais recomendado que tentar vencê-lo pela força bruta. Mesmo quando enfurecidos, ogros podem cair em provocações e ser levados a cometer erros. \n Ogros são combatentes brutais, mas rústicos. Normalmente usam apenas tacapes, embora causem grande dano com essas armas improvisadas. Sua estratégia é simples: bater com força, matar e devorar os restos da vítima enquanto ainda quentes… \n Ogros não desenvolvem tecnologia; vivem de saque, roubo e pilhagem. Carnívoros, alimentam-se de praticamente qualquer criatura — incluindo humanos, elfos, anões e hynne (pelos quais têm certa predileção). Sua única outra forma de conseguir comida e equipamento é recebendo-os de algum vilão que os recrute; por sua combinação de força e inépcia, ogros são muito utilizados como guardas, soldados e capangas. Estes recebem armas e armaduras melhores, tornando-se uma ameaça ainda maior que seus primos mais selvagens. \n Contam-se histórias sobre ogros que teriam se reunido a grupos de aventureiros. Essa ocorrência é muito rara, mas não impossível; o gigante bruto contribui com sua enorme força e resistência, embora também cause problemas de muitas maneiras.",
  abilities: [
    {
      name: "Quanto Maior o Tamanho…",
      description: "Você é um humanoide do subtipo gigante; seu tamanho é Grande e você recebe visão na penumbra.",
    },
    {
      name: "…Maior a Porrada!",
      description: "Quando acerta um ataque corpo a corpo, você pode gastar 1 PM para causar +1d8 pontos de dano do mesmo tipo.",
    },
    {
      name: "Camada de Ingenuidade",
      description: "Você sofre –5 em Intuição e Vontade.",
    }
  ],
  attributeModifiers: [
    { attribute: "for", modifier: 3 },
    { attribute: "con", modifier: 2 },
    { attribute: "int", modifier: -1 },
    { attribute: "car", modifier: -1 }
  ],
  longevidade: "Normal",
  devotos: "Allihanna, Arsenal, Megalokk, Tenebra"
  },
  { id: "Bugbear",
  name: "Bugbear",
  origin: "Ameaças de Arton",
  image: "/ameacas/bugbear.png",
  description: "“Cuidado! Esse monstrengo feioso é muito mais perigoso do que parece!”\n — Amorphir Thamior, elfo ladino \n\n Os seres enormes e abrutalhados parecem desatentos, quase adormecidos, os corpos imensos quase desabando sobre as pernas curtas. Não parecem capazes de oferecer um grande desafio. \n Ainda que o próprio Thwor tenha se tornado lenda, bugbears estão entre os adversários mais subestimados por aventureiros — o que é um grande erro. Seus corpos imensos parecem desajeitados, mal sustentados pelas pernas desproporcionalmente curtas. Essa imagem é enganosa: os goblins gigantes são mais rápidos do que parecem, mais ágeis que um humano médio. Mas seus movimentos trôpegos, enganadores, fazem crer o contrário. Até a expressão bestial é falsa, escondendo uma argúcia superior à humana. \n Entre as forças duyshidakk, bugbears são carrascos e guarda-costas eficazes. Quando amedrontam suas vítimas, os bugbears sorvem esse medo, deleitando-se e nutrindo-se com ele. Por isso, muitos são deliberadamente cruéis.",
  abilities: [
    {
      name: "Empunhadura Poderosa",
      description: "Ao usar uma arma feita para uma categoria de tamanho maior que a sua (por exemplo, uma arma aumentada para uma criatura Pequena ou Média), a penalidade que você sofre nos testes de ataque diminui para –2. Caso receba esta habilidade novamente, a penalidade diminui para 0 e você pode também usar armas de até duas categorias de tamanho maiores que a sua com uma penalidade de –5 nos testes de ataque.",
    },
    {
      name: "Saborear Pavor",
      description: "Você pode usar Força como atributo-chave de Intimidação (em vez de Carisma). Além disso, se estiver em alcance curto de outra criatura abalada ou apavorada, você recebe um bônus em testes de ataque igual à penalidade causada pela condição.",
    },
    {
      name: "Sentidos de Predador",
      description: "Você recebe faro e visão no escuro.",
    }
  ],
  attributeModifiers: [
    { attribute: "for", modifier: 2 },
    { attribute: "des", modifier: 1 },
    { attribute: "car", modifier: -1 }
  ],
  longevidade: "Normal",
  devotos: "Arsenal, Megalokk, Tenebra"
  },
  { id: "Hobgoblin",
    name: "Hobgoblin",
    origin: "Ameaças de Arton",
    image: "/ameacas/hobgoblin.png",
    description: "“Serei morto um dia, é certo que sim. Mas não agora. Nem por você!”\n — Latanaur de Tollon, humano caçador \n\n O hobgoblin de armadura leve recua, protegido pelos soldados na linha de frente. Ele empunha um tipo de lança metálica robusta, de aspecto peculiar, cheia de peças com mecanismos incomuns. Súbito, com um estampido, a extremidade parece cuspir uma breve labareda — e um ferimento explode em seu peito. Aquilo não é uma lança! \n Não apenas os bandoleiros do Reinado usam armas de fogo. Se os hobgoblins roubaram esse segredo, ou se foram eles os primeiros a idealizar tais artefatos de morte, talvez nem os deuses saibam. \n O uso de pólvora é muito difundido entre os militaristas hobgoblins, nem um pouco perturbados por sua possível procedência demoníaca. Com sua alta inteligência e perícia em forjar armas de alta qualidade, eles conseguem produzir uma variedade de mosquetes, rifles e outras armas de cano longo equipadas com baionetas em suas extremidades — ou mesmo combinadas com armas de combate corporal, podendo ser assim utilizadas quando o inimigo está muito próximo ou acaba a munição. \n Assim, embora seja capaz de empunhar sua arma como uma lança ou alabarda quando necessário, o hobgoblin atirador prefere se manter recuado, provendo fogo de cobertura aos soldados. Não raras vezes um ou mais destes também estarão escondidos enquanto o resto do bando faz uma emboscada de beira de estrada.",
    abilities: [
      {
        name: "Arte da Guerra",
        description: "Você é treinado em Guerra e recebe proficiência em armas marciais. Se receber essa proficiência novamente, recebe +2 em rolagens de dano com essas armas.",
      },
      {
        name: "Metalurgia Hobgoblin",
        description: "Você recebe +2 em Ofício (armeiro) e, se for treinado nesta perícia, pode fabricar armas e armaduras superiores com uma melhoria. Se aprender a fabricar itens superiores desses tipos por outra habilidade, gasta apenas ¼ do preço das melhorias que aplica nesses itens (em vez de ⅓).",
      },
      {
        name: "Táticas de Guerrilha",
        description: "Você recebe visão no escuro e +2 em Furtividade.",
      }
    ],
    attributeModifiers: [
      { attribute: "con", modifier: 2 },
      { attribute: "des", modifier: 1 },
      { attribute: "car", modifier: -1 }
    ],
    longevidade: "Normal",
    devotos: "Arsenal, Megalokk, Tenebra"
  },
  { id: "Centauro",
  name: "Centauro",
  origin: "Ameaças de Arton",
  image: "/ameacas/centauro.png",
  description: "“É perto daqui, um dia de viagem. Não, espera! Para vocês, bípedes… dois dias.”\n — Hipólita, centaura xamã de Allihanna \n\n Centauros vivem em pequenas comunidades silvestres, ocultas em florestas, planícies e savanas. São bastante gregários entre si, mas reservados quanto a estranhos. Em uma comunidade de centauros há caçadores que rastreiam e lutam, enquanto os demais se ocupam da colheita e dos afazeres domésticos. \n Centauros evitam cometer abusos contra a natureza. Não caçam ou pescam em demasia, nem na época reprodutiva de cada animal. As maiores tribos praticam a agricultura; algumas chegam a comercializar alimentos e artesanato com outras raças. Aldeias vizinhas a comunidades humanas podem manter relações pacíficas de comércio ou proteção mútua contra outras ameaças. Em certas regiões, centauros podem ser contratados para escoltar caravanas através de grandes extensões selvagens. Mas no geral eles evitam contato com povos bípedes; incursões de humanos em seus territórios de caça podem resultar em confrontos violentos. \n Centauros têm afinidade com elfos, dahllan, hynne e sílfides, por seus espíritos livres e sua ligação com a natureza. Seus maiores inimigos são os kobolds; esses pequenos covardes atacam e roubam suas aldeias, então se escondem em lugares de acesso impossível para os centauros. Não chegam a ser raros os casos de centauros que abandonam os modos de sua gente para viver em povoados humanos, ou mesmo atuar como aventureiros. Um centauro só aceita ser cavalgado em situações de vida ou morte, ou por alguém muito íntimo.",
  abilities: [
    {
      name: "Avantajado",
      description: "Seu tamanho é Grande e seu deslocamento é 12m.",
    },
    {
      name: "Cascos",
      description: "Você possui uma arma natural de cascos (dano 1d8, crítico x2, impacto). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com os cascos.",
    },
    {
      name: "Ginete Natural",
      description: "Você é considerado montado para efeito de fazer investidas e para benefícios das armas que empunha, e pode escolher o poder Carga de Cavalaria mesmo sem cumprir seus pré-requisitos. Entretanto, não pode se beneficiar de uma montaria e, se estiver carregando um cavaleiro, sofre −2 em testes (além das penalidades de sobrecarga, se houver) e é considerado em condição ruim para lançar magias.",
    },
    {
      name: "Medo de Altura",
      description: "Se estiver adjacente a uma queda de 3m ou mais (como um buraco ou penhasco), você fica abalado.",
    }
  ],
  attributeModifiers: [
    { attribute: "sab", modifier: 2 },
    { attribute: "for", modifier: 1 },
    { attribute: "int", modifier: -1 }
  ],
  longevidade: "Normal",
  devotos: "Allihanna, Hippion, Megalokk"
  },
  { id: "Gnoll",
    name: "Gnoll",
    origin: "Ameaças de Arton",
    image: "/ameacas/gnoll.png",
    description: "Arton é um mundo habitado por inúmeros povos e raças. Nem todos são cordiais: muitos são hostis, perigosos. Podem ser mais ou menos inteligentes, mais ou menos parecidos com feras. Não raras vezes mostram uma aparência híbrida entre humanos e algum animal selvagem. É o caso dos gnolls. \n Estes humanoides com traços de hiena vivem em regiões ermas. São caçadores e salteadores, espreitando rotas comerciais menos protegidas. Embora perigosos, são muitas vezes considerados um problema “menor” por regentes e outras autoridades. Roubam e pilham, mas raramente matam — exceto quando a vítima mostra resistência. Por isso em geral, apenas aventureiros iniciantes (ou baratos) são contratados para lidar com eles. \n A cultura gnoll considera a rendição um ato honrado. Quando estão perdendo uma luta ou percebem que subestimaram um inimigo, gnolls não têm pudor em largar as armas e parar de lutar. Rendem-se de imediato, esperando receber a liberdade, ainda que percam todas as posses. Da mesma forma, um gnoll sempre aceita a rendição de um inimigo, levando o que puder carregar, mas deixando o oponente vivo e livre. Sob o ponto de vista gnoll, atacar alguém que já ofereceu rendição é impensável — quem fizer isso será considerado louco ou maligno, possivelmente caçado sem trégua por todas as alcateias da região. Ainda mais honrado é o ato de se render quando em clara vantagem, ou mesmo após vencer uma luta: entre gnolls, não há prova maior de dignidade e bravura. \n Exceto por seu código de rendição, gnolls são animalescos: respeitam apenas a lei do mais forte, fazem o que têm vontade, seguem seus instintos e desejos. Tomam o que pertence a outros sem cerimônia. Aqueles que se distanciam muito deste comportamento são vistos como “anormais” e muitas vezes expulsos do bando, ou se afastam por vontade própria. Não é improvável que acabem se juntando a grupos de aventureiros.",
    abilities: [
      {
        name: "Faro",
        description: "Você tem olfato apurado. Contra inimigos em alcance curto que não possa ver, você não fica desprevenido e camuflagem total lhe causa apenas 20% de chance de falha.",
      },
      {
        name: "Mordida",
        description: "Você possui uma arma natural de mordida (dano 1d6, crítico x2, perfuração). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com a mordida.",
      },
      {
        name: "Oportunista",
        description: "Você recebe +2 nas rolagens de dano contra criaturas que tenham sofrido dano de outras criaturas desde seu último turno.",
      },
      {
        name: "Rendição",
        description: "Quando um inimigo se rende, você recebe 1d4 PM temporários cumulativos. Da mesma forma, quando é reduzido a um quarto de seus PV ou menos, seu instinto é se render. Caso continue lutando, fica alquebrado.",
      }
    ],
    attributeModifiers: [
      { attribute: "con", modifier: 2 },
      { attribute: "sab", modifier: 1 },
      { attribute: "int", modifier: -1 }
    ],
    longevidade: "Normal",
    devotos: "Allihanna, Hyninn, Marah, Megalokk, Nimb, Tenebra"
  },
  { id: "Golens-Despertos",
  name: "Golens Despertos",
  origin: "Ameaças de Arton",
  image: "/racas/golens-despertos.png",
  description: "“Compor uma sinfonia? Produzir uma obra de arte? Não, não sou capaz. Você é?”\n — Sonniah, golem lutadora \n\n Entre as raças disponíveis para personagens jogadores em Tormenta20, é apresentado o golem em sua versão mais comum — o golem de ferro elemental médio. As habilidades a seguir expandem essas regras e permitem criar outros tipos de golens despertos.",
  abilities: [
    {
      name: "Chassi",
      description: "Você leva um dia para vestir ou remover uma armadura (pois precisa acoplar as peças dela a seu chassi). Entretanto, por ser acoplada, sua armadura não conta no limite de itens que você pode usar (mas você só pode usar uma armadura). Além disso, escolha um material para seu chassi entre os abaixo.",
      subAbilities: [
        {
          name: "Barro",
          description: "Constituição +2. Seu deslocamento não é afetado por terreno difícil e você passa automaticamente em testes de Acrobacia para passar por espaços apertados. Se permanecer mais de um dia sem contato com água, você não recupera PM com descanso até voltar para a água."
        },
        {
          name: "Bronze",
          description: "+1 em dois atributos. Seu deslocamento não é reduzido por armaduras pesadas ou excesso de carga. Sua armadura não é acoplada ao seu corpo; você pode removê-la e colocá-la no tempo normal, mas ela conta em seu limite de itens vestidos."
        },
        {
          name: "Carne",
          description: "Constituição +2, Força +1, Carisma –1. Seu deslocamento é 6m, mas não é reduzido por uso de armadura ou excesso de carga. Você recebe imunidade a metamorfose e trevas, mas não pode escolher elemental (água ou fogo) ou vapor como sua fonte de energia, e dano mágico de fogo e frio o deixa lento por 1d4 rodadas."
        },
        {
          name: "Espelhos",
          description: "Carisma +2, Sabedoria +1, Constituição –1. Quando uma criatura em alcance curto usa uma habilidade de classe que você possa ver, você pode gastar 1 PM para copiar essa habilidade. Até o fim do seu próximo turno, você pode usá-la como uma habilidade de raça (se ela usar um atributo para algo, use seu Carisma). Se copiar outra habilidade, você perde a anterior."
        },
        {
          name: "Ferro",
          description: "Força +1 e Constituição +1. Seu deslocamento é 6m, mas não é reduzido por uso de armadura ou excesso de carga. Você recebe +2 na Defesa, mas possui penalidade de armadura –2."
        },
        {
          name: "Gelo Eterno",
          description: "Constituição +2. Seu deslocamento é 6m, mas não é reduzido por uso de armadura ou excesso de carga. Você recebe imunidade a frio e redução de fogo 10, mas não pode escolher elemental (fogo) ou vapor como sua fonte de energia."
        },
        {
          name: "Pedra",
          description: "Constituição +2. Você não pode correr e seu deslocamento é 6m, mas não é reduzido por uso de armadura ou excesso de carga. Você recebe redução de corte, fogo e perfuração 5."
        },
        {
          name: "Sucata",
          description: "Força +1 e Constituição +1. Seu deslocamento é 6m, mas não é reduzido por uso de armadura ou excesso de carga. Quando recebe cuidados prolongados com a perícia Ofício (artesão), sua recuperação de PV aumenta em +2 por nível nesse dia (em vez de +1)."
        },
        {
          name: "Chassi Dourado",
          description: " Carisma +2, Força +1. Você pode gastar 1 PM para marcar uma criatura em alcance curto como culpada. Até o fim da cena, ou até você usar esta habilidade em outra criatura, você sempre sabe onde a criatura culpada está e, uma vez por rodada, um de seus ataques contra essa criatura causa +1d6 pontos de dano de luz.\nEmbora inevitáveis sejam criados com um único propósito e não tenham o livre arbítrio necessário para se tornarem aventureiros plenos, é possível encontrar golens feitos a partir de partes e peças de um desses seres. Se você tiver o suplemento Ameaças de Arton, esses inevitáveis podem ser usados como um tipo de chassi para golens despertos."
        },
        {
          name: "Palha",
          description: "Força +1 e Destreza +1. Você recebe redução de dano 5/corte ou fogo e +2 em Furtividade em florestas, e pode lançar Controlar Plantas (CD For); caso aprenda novamente essa magia, seu custo diminui em –1 PM. Entretanto, você não pode escolher um tamanho inicial maior que Médio."
        },
        {
          name: "Topiaria",
          description: "Destreza +2, Sabedoria +1 e Inteligência –1. Você recebe Natureza Vegetal e +2 em testes para agarrar e desarmar. Além disso, pode gastar uma ação de movimento para se posicionar como uma planta. Enquanto você permanecer nessa posição e completamente imóvel, outras criaturas precisam passar em um teste de Percepção (oposto por sua Enganação ou Furtividade com um bônus de +10) para perceber que você é uma criatura. Por fim, você não pode escolher elemental (fogo) ou vapor como sua fonte de energia."
        },
      ]
    },
    {
      name: "Criatura Artificial",
      description: "Você é uma criatura do tipo construto. Recebe visão no escuro e imunidade a cansaço, efeitos metabólicos e veneno. Além disso, não precisa respirar, alimentar-se ou dormir, mas não se beneficia de cura mundana e de itens da categoria alimentação. Você precisa ficar inerte por 8 horas por dia para recarregar sua fonte de energia. Se fizer isso, recupera PV e PM por descanso em condições normais (golens não são afetados por condições boas ou ruins de descanso). Por fim, a perícia Cura não funciona em você, mas Ofício (artesão) pode ser usada no lugar dela."
    },
    {
      name: "Fonte de energia",
      description: "Escolha sua fonte de energia da lista abaixo.",
      subAbilities: [
        {
          name: "Alquímica",
          description: "Uma mistura alquímica gera a energia necessária à sua vida. Você pode gastar uma ação padrão para ingerir um item alquímico qualquer; se fizer isso, recupera 1 PM."
        },
        {
          name: "Elemental",
          description: "Você possui um espírito elemental preso em seu corpo. Escolha entre água (frio), ar (eletricidade), fogo (fogo) e terra (ácido). Você é imune a dano desse tipo. Se fosse sofrer dano mágico deste tipo, em vez disso cura PV em quantidade igual à metade do dano."
        },
        {
          name: "Sagrada",
          description: "Você foi animado por um texto ou símbolo sagrado depositado em seu corpo. Você pode lançar uma magia divina de 1º círculo a sua escolha (atributo-chave Sabedoria). Caso aprenda novamente essa magia, seu custo diminui em –1 PM. Alguém treinado em Religião pode trocar essa magia com um ritual que demora um dia e exige o gasto de um pergaminho mágico com outra magia de 1° círculo."
        },
        {
          name: "Vapor",
          description: "Seu corpo é movido por vapor e engrenagens. Você é imune a dano de fogo; se fosse sofrer dano desse tipo, em vez disso seu deslocamento aumenta em 4,5m por 1 rodada. Entretanto, dano de frio deixa-o lento por 1 rodada. Você pode gastar uma ação padrão e PM para soprar um jato de vapor escaldante em um cone de 4,5m. Criaturas na área sofrem 1d6 pontos de dano de fogo por PM gasto e ficam em chamas (Ref CD Con reduz à metade e evita a condição)."
        }
      ]
    },
    {
      name: "Propósito de Criação",
      description: "Você foi construído “pronto” para um propósito específico e não teve uma infância. Você não tem direito a escolher uma origem, mas recebe um poder geral a sua escolha."
    },
    {
      name: "Tamanho",
      description: "Escolha seu tamanho da lista abaixo.",
      subAbilities: [
        {
          name: "Pequeno",
          description: "Destreza +1."
        },
        {
          name: "Médio",
          description: "Sem ajustes."
        },
        {
          name: "Grande",
          description: "Destreza –1."
        }
      ]
    }
  ],
  attributeModifiers: [
    { attribute: "for", modifier: 1 },
    { attribute: "car", modifier: -1 },
    { description: "Modificadores adicionais variam cumulativamente conforme a escolha do Chassi e Tamanho." }
  ],
  longevidade: "Indefinida",
  devotos: "Qualquer",
  extra: "Golem de Espelhos e Habilidades de Classe: O chassi de espelhos permite que um golem copie habilidades de classe de outras criaturas. Habilidades de classe são explicadas em detalhes em Tormenta20, Capítulo 1. Lembre-se de que cada magia fornecida por uma classe é uma habilidade individual. É possível também copiar habilidades de ameaças. Qualquer magia fornecida pela habilidade Magias, bem como qualquer habilidade com o mesmo nome de uma habilidade de classe, é considerada uma habilidade de classe."
  },
  { id: "Kallyanach",
  name: "Kallyanach",
  origin: "Ameaças de Arton",
  image: "/ameacas/kallyanach.png",
  description: "“Sempre suspeitei haver algo em meu sangue… agora sei do que se trata!”\n — Ben-Hakk, meio-dragão bardo \n\n O ser humanoide é coberto de escamas robustas, tem cabeça adornada de chifres e presas, mãos com garras e grandes asas. Se foi humano um dia, ou elfo, ou mesmo minotauro, é impossível dizer — os traços dracônicos predominam por completo. \n Um meio-dragão pode surgir de várias maneiras. E, apesar da conhecida volúpia dos dragões, o acasalamento pode ser a menos comum de todas. Dragões são seres extremamente mágicos: sua própria presença emana uma aura elemental que se estende por toda a região que dominam, às vezes perdurando por anos após sua morte ou partida. Essa emanação pode ser pressentida ou farejada por predadores, que ficam prudentemente afastados. No entanto, quando povos humanoides vivem na área, um bebê nascido ali pode ser meio-dragão. \n Também ocorre que a transformação seja intencional, em vez de acidental. Para um devoto de Kally, não há honra maior do que ser abençoado com essa metamorfose em algo mais próximo de sua divindade. Muitos dracomantes também perseguem esse objetivo, através de fórmulas e rituais. Fala-se em pequenas aldeias bárbaras formadas apenas por meios-dragões, em alguns pontos das Sanguinárias. \n E existe ainda uma causa muito mais evidente: Kallyadranoch voltou a ser um deus maior. Se ele desejar que qualquer nascimento no mundo resulte em um meio-dragão, por motivos que apenas um deus conhece, assim será.",
  abilities: [
    {
      name: "Herança Dracônica",
      description: "Você é uma criatura do tipo monstro e recebe redução 5 contra um tipo de dano a sua escolha entre ácido, eletricidade, fogo, frio, luz ou trevas."
    },
    {
      name: "Bênção de Kallyadranoch",
      description: "Escolha dois dos poderes a seguir. Uma vez por patamar, você pode escolher uma bênção no lugar de um poder de classe.",
      subAbilities: [
        {
          name: "Armamento Kallyanach",
          description: "Você possui uma arma natural (dano 1d6, crítico x2) escolhida entre cauda (impacto), chifres (perfuração) ou mordida (perfuração). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com essa arma."
        },
        {
          name: "Asas Dracônicas",
          description: "Você pode gastar 1 PM por rodada para voar com deslocamento de 9m. Enquanto estiver voando desta forma, você fica vulnerável."
        },
        {
          name: "Escamas Elementais",
          description: "Sua pele é recoberta de escamas resistentes e brilhantes, que fornecem +2 na Defesa e aumentam a RD de sua Herança Dracônica para 10."
        },
        {
          name: "Prática Arcana",
          description: "Escolha uma magia arcana de 1º círculo que cause dano do mesmo tipo de sua Herança Dracônica. Você pode lançar essa magia (atributo-chave Inteligência). Caso aprenda novamente essa magia, seu custo diminui em –1 PM. Você pode escolher esta bênção mais de uma vez para outras magias."
        },
        {
          name: "Sentidos Dracônicos",
          description: "Seus sentidos são impregnados com poder dracônico. Você recebe faro e visão no escuro."
        },
        {
          name: "Sopro de Dragão",
          description: "Você pode gastar uma ação padrão e 1 PM para soprar um cone de 6m que causa 1d12 pontos de dano do tipo de sua Herança Dracônica (Ref CD Constituição reduz à metade). A cada quatro níveis após o 1º, você pode gastar +1 PM para aumentar o dano do sopro em +1d12."
        }
      ]
    }
  ],
  attributeModifiers: [
    { description: "Escolha +2 em um atributo a sua escolha ou +1 em dois atributos a sua escolha" }
  ],
  longevidade: "x2",
  devotos: "Arsenal, Kallyadranoch, Megalokk, Wynna",
  extra: "Kallyanach Feiticeiros Dracônicos\nA combinação de heranças místicas em um kallyanach feiticeiro da linhagem dracônica concede a ele certas habilidades especiais. Primeiramente, o kallyanach feiticeiro dracônico pode escolher Carisma como atributo-chave de seu Sopro de Dragão e das magias recebidas por Prática Arcana. Além disso, seu Sopro de Dragão conta como uma magia de feiticeiro para efeitos de habilidades e itens que beneficiem suas magias."
  },
  { id: "Kaijin",
  name: "Kaijin",
  origin: "Ameaças de Arton",
  image: "/ameacas/kaijin.png",
  description: "“Você tem a mácula. Ainda assim, sinto honra em você. Por Lin-Wu, como isso é possível?”\n — Kanemi Hino, Alta-Magistrada Imperial \n\n O monstro aberrante é, obviamente, um demônio da Tormenta — mas algo parece diferente. É monstruoso, mas também humanoide. Tem um braço em forma de garra imensa, mas no outro há uma mão. A carapaça é insetoide e horrenda, mas também lembra a armadura de um samurai tamuraniano. É um homem-monstro perigoso, por certo; ainda assim, parece existir algo humano nele. \n Kaijin é como os meios-demônios da Tormenta são chamados em Tamu-ra. No entanto, uma vez que sua terra foi corrompida pela tempestade por tantos anos, estes seres são ainda mais fortes e monstruosos. \n Diferente dos lefou, poucos kaijin apresentam traços humanos. Seus corpos são revestidos de verrugas, couro, pelagem ou carapaça. Seus rostos são amontoados de crostas, olhos, presas, quelíceras e antenas. Braços e pernas são longos ou curtos demais, ou dobram-se em lugares errados. Suas mãos podem ser garras, pinças ou tentáculos. Espinhos e lâminas projetam-se de todas as partes. Exceto por manter uma estrutura humanoide básica (cabeça, tronco, dois braços, duas pernas), são pouco diferentes de outros lefeu. \n Quase todos os kaijin são criaturas selvagens, insanas, amaldiçoadas, pouco ou nada restando de sua alma humana. Ainda que alguns demonstrem inteligência cruel, são cheios de ódio pelo que se tornaram, com o único propósito de causar morte e sofrimento. São os vilões monstruosos que surgem regularmente com intenções de “destruir a humanidade”. Kaijin normalmente agem sozinhos — pois sua reação natural, ao encontrar outro kaijin, é lutar até a morte. Os mais fortes e espertos conseguem comandar capangas, ou até mesmo ninjas, para executar seus loucos planos de vingança contra o mundo.",
  abilities: [
    {
      name: "Couraça Rubra",
      description: "Você recebe redução de dano 2. Sua couraça conta como um poder da Tormenta, exceto para perda de Carisma.",
    },
    {
      name: "Cria da Tormenta",
      description: "Você é uma criatura do tipo monstro e recebe +5 em testes de resistência contra efeitos causados por lefeu e pela Tormenta. Além disso, efeitos da Tormenta que não afetem lefou também não afetam você.",
    },
    {
      name: "Disforme",
      description: "Por sua anatomia anômala, você não pode empunhar nem vestir itens, a menos que sejam mágicos ou especialmente adaptados para você (o que demora um dia e custa 50% do preço do item, sem contar melhorias). Seus itens iniciais, e aqueles recebidos por sua origem ou habilidades, são adaptados para você. Esta habilidade conta como um poder da Tormenta, exceto para perda de Carisma.",
    },
    {
      name: "Terror Vivo",
      description: "Você pode usar Força como atributo-chave de Intimidação (em vez de Carisma) e recebe um poder da Tormenta a sua escolha, que não conta para perda de Carisma.",
    }
  ],
  attributeModifiers: [
    { attribute: "for", modifier: 2 },
    { attribute: "con", modifier: 1 },
    { attribute: "car", modifier: -2 }
  ],
  longevidade: "Normal",
  devotos: "Arsenal, Lin-Wu"
  },
  { id: "Kappa",
    name: "Kappa",
    origin: "Ameaças de Arton",
    image: "/ameacas/kappa.png",
    description: "“Mas essa postura de luta… será isso algum tipo de… tartaruga ninja?”\n — Yellsew Sadlac, qareen bucaneiro \n\n Os estranhos seres aquáticos têm o aspecto de tartarugas bípedes, com faces reptilianas, olhos redondos e vermelhos, escamas verde-amareladas e uma grande carapaça às costas. Têm pés com três dedos e mãos com quatro. Seus movimentos demonstram ser mais rápidos e ágeis do que sugere o parentesco animal. \n Demônio aquático tamuraniano, o kappa começou a surgir também em vários outros pontos de Arton — sobretudo rios e lagos nas proximidades de aldeias onde vivem nativos de Tamu-ra ou devotos de Lin-Wu. É como se estivessem perdidos e buscando alguma proximidade com o antigo lar — mas ao mesmo tempo são orgulhosos e arrogantes demais para admitir isso. \n Talvez o traço mais curioso sobre os kappa seja a depressão que trazem no alto da cabeça, como uma tigela ou vasilha, contendo um pouco d’água. Se essa água é derramada, o kappa fica enfraquecido. Tal façanha, no entanto, não é simples: por sua extrema agilidade, um kappa consegue manter a depressão sempre cheia, mesmo enquanto luta. De fato, estes seres são artistas marciais exímios. \n Embora não sejam extremamente cruéis, kappa são pouco honrados e muito inquietos. É possível negociar com eles usando de diplomacia e paciência, com muito cuidado para não os aborrecer. Quando cooperativos, podem prover informações importantes sobre a região. Caso se enfureça, contudo, um kappa ataca e tenta afogar seus inimigos, derrubando-os e segurando-os sob a água com manobras de artes marciais.",
    abilities: [
      {
        name: "Alma da Água",
        description: "Você é uma criatura do tipo espírito e tem deslocamento de natação igual ao seu deslocamento terrestre."
      },
      {
        name: "Carapaça Kappa",
        description: "Você não pode ser flanqueado e recebe cobertura leve se estiver submerso ou caído. Você soma sua Constituição na Defesa, limitado pelo seu nível, mas apenas se não estiver usando armaduras pesadas (se já faz isso, como pela habilidade Casca Grossa, em vez disso você recebe +2 na Defesa)."
      },
      {
        name: "Cura das Águas",
        description: "Você pode lançar a magia Curar Ferimentos (atributo-chave Sabedoria). Caso aprenda novamente essa magia, seu custo diminui em –1 PM. Você não pode usar esta habilidade se a água de sua cabeça estiver derramada."
      },
      {
        name: "Tigela D’água",
        description: "Sempre que falhar por 5 ou mais em um teste para evitar ser agarrado, derrubado ou empurrado, você derrama a água de sua cabeça. Você fica enjoado até encher a tigela novamente (o que exige uma fonte de água e uma ação padrão)."
      }
    ],
    attributeModifiers: [
      { attribute: "des", modifier: 2 },
      { attribute: "con", modifier: 1 },
      { attribute: "car", modifier: -1 }
    ],
    longevidade: "x2",
    devotos: "Hyninn, Lena, Lin-Wu, Oceano"
  },
  { id: "Mashin",
    name: "Mashin",
    origin: "Ameaças de Arton",
    image: "/ameacas/mashin.png",
    description: "“Quanta honra, ser danificado em combate contra inimigos do Império!”\n — Makoto Tsume, mashin samurai \n\n À primeira vista, lembra um ser humano esbelto em armadura metálica, ou uma estátua de manufatura sofisticada. A cabeça parece um elmo fechado, sem rosto, com gemas luzindo como olhos. Placas metálicas em formas elegantes deslizam sobre o corpo com precisão impecável, deixando entrever uma musculatura interna de fibras mágicas sedosas, milimetricamente trançadas. Gravuras e ideogramas grafados no metal brilham e lampejam com a energia elemental interior. \n Golens vivos não são raros em Arton. O Império de Jade, no entanto, sempre contou com os mais extraordinários e talentosos artífices, capazes de produzir engenhos mecânicos inimagináveis no Reinado. E, embora grande parte dessa arte tenha se perdido com a destruição de Tamu-ra, ainda existem construtos remanescentes daqueles tempos, bem como novas gerações de inventores buscando recriar as antigas técnicas. \n Mashin são golens de origem tamuraniana, tão belos que são considerados obras de arte, tão sofisticados que igualam os humanos em qualquer tarefa. Todos têm inteligência, vontade própria e são reconhecidos como cidadãos no Império de Jade. Servem a clãs da nobreza, ajudam na reconstrução de Tamu-ra ou se aventuram em Arton por razões pessoais. \n Mashin foram criados para viver em sociedade. São educados, respeitosos e corteses, mesmo com inimigos. Quase todos são honrados — não por serem feitos assim, mas por influência da cultura tamuraniana. Demonstram senso de dever, dignidade e nobreza. Mas, conforme sua criação e experiências, a mente elemental pode adotar qualquer moral ou ética, não sendo incomum que alguns se tornem trapaceiros, cruéis ou até loucos.",
    abilities: [
      {
        name: "Mashin (chassi)",
        description: "+1 em dois atributos a sua escolha. Você se torna treinado em duas perícias a sua escolha e pode substituir uma dessas perícias por uma maravilha mecânica. Entretanto, você é sempre Médio."
      },
      {
        name: "Maravilha Mecânica",
        description: "Se escolher uma maravilha mecânica, você recebe um dos poderes a seguir. Uma vez por patamar, você pode escolher uma maravilha mecânica no lugar de um poder de classe.",
        subAbilities: [
          {
            name: "Adaptação Elemental",
            description: "Quando sofre dano de ácido, eletricidade, fogo, frio, luz ou trevas, você pode gastar 2 PM para receber redução 10 contra esse tipo de dano até o fim da cena."
          },
          {
            name: "Arma Acoplada",
            description: "Você possui uma arma acoplada ao seu corpo. Ela fica recolhida em um compartimento e não pode ser desarmada, e você conta como se tivesse Saque Rápido para usá-la. Um personagem treinado em Ofício (artesão) pode substituir essa arma com uma hora de trabalho e o gasto de T$ 100."
          },
          {
            name: "Arma Elemental",
            description: "Você pode gastar uma ação de movimento e 2 PM para fazer uma arma que esteja empunhando causar +1d6 pontos de dano do tipo de sua fonte elemental até o fim da cena. Pré-requisito: Fonte de Energia (elemental)."
          },
          {
            name: "Auxílio de Mira",
            description: "Quando faz um ataque à distância, você pode pagar 1 PM para aumentar em +2 a margem de ameaça desse ataque."
          },
          {
            name: "Caminho da Perfeição",
            description: "Escolha uma de suas perícias treinadas. Você recebe +2 nessa perícia."
          },
          {
            name: "Canalizar Reparos",
            description: "Como uma ação completa, você pode gastar pontos de mana para recuperar pontos de vida, à taxa de 5 PV por PM."
          },
          {
            name: "Canhão Energético",
            description: "Se sua arma acoplada for uma arma de fogo, você pode gastar uma ação de movimento e 1 PM para energizá-la. Até o fim da cena, seu próximo ataque com ela causa +1 dado de dano do mesmo tipo. Múltiplos usos deste poder são cumulativos (limitado por sua Constituição). Pré-requisito: Arma Acoplada."
          },
          {
            name: "Dínamo de Mana",
            description: "Escolha uma de suas habilidades com um custo em PM. Você pode gastar uma ação de movimento para canalizar seu mana. Quando faz isso, até o fim do seu turno, o custo do próximo uso da habilidade escolhida é reduzido em –1 PM. Um personagem treinado em Ofício (artesão) pode substituir essa habilidade com uma hora de trabalho e o gasto de T$ 100."
          },
          {
            name: "Pernas Aprimoradas",
            description: "Você pode gastar 2 PM para receber +6m em seu deslocamento e +5 em Atletismo até o fim da cena."
          },
          {
            name: "Reservatório Alquímico",
            description: "Você possui um reservatório em seu corpo que pode armazenar até duas doses de preparados alquímicos. Uma vez por rodada, você pode usar um desses preparados ou pode consumi-lo para sua fonte de energia. Carregar seu reservatório exige uma ação completa e o gasto dos itens com os quais você quiser carregá-lo. Pré-requisito: Fonte de Energia (alquímica)."
          }
        ]
      }
    ],
    attributeModifiers: [
      { attribute: "for", modifier: 1 },
      { attribute: "car", modifier: -1 },
    ],
    extra: "Mashins são golens especiais criados com técnicas tamuranianas. Eles são um tipo de chassi para personagens golens."
  },
  { id: "Nezumi",
    name: "Nezumi",
    origin: "Ameaças de Arton",
    image: "/ameacas/nezumi.png",
    description: "“Homens-ratos? Saqueando nas estradas? Mas era o que me faltava!”\n — George Ruud, prefeito de Nova Malpetrim \n\n Os recém-chegados podem ser facilmente descritos como pessoas-ratos. Seres de pelagem cinzenta com grandes orelhas, focinhos alongados, olhos vermelhos e garras ameaçadoras. Quase todos têm cicatrizes e pedaços das orelhas e caudas faltando. Embora pequenos, parecem perigosos, prontos a explodir em fúria e arrancar os olhos de seus inimigos. \n No passado, o perigoso povo-rato estava entre as maiores ameaças ao Império de Jade. Ambos, humanos e nezumi, acreditavam ser os legítimos donos da ilha. Viviam em guerra contra os “invasores”, tentavam expulsá- los de todas as formas. Hoje, após sobreviverem aos horrores da Tormenta, os antigos inimigos buscam colocar de lado as diferenças para reconstruir Tamu-ra. \n Nezumi tratam outros povos como inimigos, mas sem necessariamente odiá-los. Sob seu estranho ponto de vista, considerar alguém “inimigo” é mostrar respeito, reconhecer sua força. Para os nezumi, inimigos são valiosos, dão significado ao mundo. Uma vida sem adversários é uma vida vazia, é apenas esperar pela temível morte por velhice ou doença. Na cultura nezumi, se você não tem um inimigo, também não tem valor. Bandos nezumi que desprezam a honra e a paz têm sido vistos abandonando Tamu-ra para se estabelecer no Reinado, tornando-se assaltantes ou mercenários.",
    abilities: [
      {
        name: "Empunhadura Poderosa",
        description: "Ao usar uma arma feita para uma categoria de tamanho maior que a sua (por exemplo, uma arma aumentada para uma criatura Pequena ou Média), a penalidade que você sofre nos testes de ataque diminui para –2. Caso receba esta habilidade novamente, a penalidade diminui para 0.",
      },
      {
        name: "Pequeno, Mas Não Metade",
        description: "Seu tamanho é Pequeno, mas seu deslocamento se mantém 9m e você recebe resistência a medo +5 contra criaturas maiores que você e +2 em Intimidação.",
      },
      {
        name: "Roedor",
        description: "Você possui uma arma natural de mordida (dano 1d6, crítico x2, corte). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com a mordida. Além disso, quando faz um acerto crítico com sua mordida, você deixa a armadura da vítima avariada ou, se ela estiver sem armadura, aumenta em +1 o multiplicador desse crítico.",
      },
      {
        name: "Sentidos Murídeos",
        description: "Você recebe faro e visão na penumbra.",
      }
    ],
    attributeModifiers: [
      { attribute: "con", modifier: 2 },
      { attribute: "des", modifier: 1 },
      { attribute: "int", modifier: -1 }
    ],
    longevidade: "Normal",
    devotos: "Arsenal, Megalokk, Tenebra"
  },
  { id: "Tengu",
    name: "Tengu",
    origin: "Ameaças de Arton",
    image: "/ameacas/tengu.png",
    description: "“Como essas coisas-corvos estridentes conseguem lutar tão BEM?”\n — Sigmund Egill, humano guerreiro \n\n O vulto humanoide é escuro como a noite, todo coberto de penas profundamente negras. Tem cabeça de corvo e grandes asas às costas. Usa armadura tamuraniana tradicional e empunha uma bela espada katana. A postura é ereta e confiante, até mesmo digna, em oposição ao aspecto animalesco. \n Este povo alado de homens-corvos é formado por guerreiros habilidosos, orgulhosos de suas técnicas. Eram honrados no passado, mas os horrores da Tormenta talvez tenham sido demasiados para eles. Hoje atuam como bandoleiros, atacando viajantes e vilarejos. No entanto, por preferirem usar as melhores armas e armaduras, seus alvos favoritos são guerreiros e cavaleiros bem equipados, que os tengu enfrentam sem nenhum temor — alguns deles até mesmo buscando novos desafios longe de Tamu-ra. É o chamado Caminho do Céu, parte da cultura tengu: viajar pelos céus de forma nômade em busca de novidades e vivências. \n Quase todos os tengu empunham boas espadas, mas alguns lutam desarmados. Derrotar um tengu não é façanha simples; muitos guerreiros sonham em vencer tal duelo, acreditando ser o melhor teste para suas habilidades (e também um meio de conseguir boas armas). \n Alguns bandos tengu são liderados por um daitengu, mais poderoso e capaz de conjurar magias.",
    abilities: [
      {
        name: "Asas Desorientadoras",
        description: "Quando estão livres, suas asas podem ser usadas para distrair seus oponentes. Se não estiver usando-as para voar, você recebe os benefícios de Finta Aprimorada. Se tiver esse poder, em vez disso o bônus em Enganação para fintar aumenta para +5.",
      },
      {
        name: "Caminhante do Céu",
        description: "Você pode pairar a 1,5m do chão com deslocamento 9m. Isso permite que você ignore terreno difícil e o torna imune a dano por queda (a menos que esteja inconsciente). Você pode gastar 1 PM por rodada para voar com deslocamento de 12m. Você precisa de espaço para abrir suas asas; quando paira ou voa, ocupa o espaço de uma criatura de uma categoria de tamanho maior que a sua.",
      },
      {
        name: "Espírito Corvino",
        description: "Você é uma criatura do tipo espírito e recebe visão no escuro e +2 em Percepção.",
      }
    ],
    attributeModifiers: [
      { attribute: "des", modifier: 2 },
      { attribute: "int", modifier: 1 }
    ],
    longevidade: "Normal",
    devotos: "Arsenal, Khalmyr, Lin-Wu, Tanna-Toh, Valkaria, Wynna"
  },
  { id: "Minauro",
    name: "Minauro",
    origin: "Ameaças de Arton",
    image: "/ameacas/minauro.png",
    description: "“Fui embora daquele reino maldito porque sou minaura. Achavam que eu era a mais fraca, mas agora vamos ver!”\n — Minara Minostini, minaura guerreira \n\n Ela lembra uma humana robusta, como a maioria dos minotauros. Também tem cabeça bovina, mas com olhos grandes e expressivos, focinho curto e chifres menores que aqueles vistos em minotauros. Tem pés humanos calçando sandálias. Veste armadura de couro e empunha algo que, se não fosse absurdo, poderia ser um canhão. \n Minotauros precisam de fêmeas humanas, élficas ou qareen para se reproduzir — pois, apesar de existirem minotauras mulheres, não existem minotauros fêmeas. Filhos do sexo masculino são minotauros. Filhas do sexo feminino são humanas, elfas ou qareen. No entanto, em raras ocasiões, uma criatura totalmente nova vem à luz. \n Os meios-minotauros, ou minauros, lembram humanos com traços táuricos. Não demonstram a grande força da raça de Tauron, mas também estão livres de suas fraquezas. E, diferente destes, podem ter qualquer sexo. Já foram considerados aberrações, “coisas que não deveriam existir” — preconceito que ficou no passado, exceto para os mais intolerantes. \n Quando nascidos e criados no Império de Tauron, meios-minotauros agem e se comportam como seus pais, demonstrando disciplina, honra e orgulho. No entanto, talvez por sua força física inferior, sentem mais necessidade de demonstrar suas capacidades, competindo com minotauros “puros” o tempo todo. Sua parte humana também pode levar a uma curiosidade imprudente por assuntos “proibidos” para o povo táurico, como armas de longo alcance, magia arcana ou talentos ladinos. De fato, minauros tendem a mostrar comportamento mais diverso, desenvolvem gostos e aversões imprevisíveis. \n Minauros e minotauros não se relacionam bem. Mesmo o minotauro mais nobre e generoso não consegue disfarçar a mágoa, considerando os minauros inferiores, dignos de pena. Minauros são tratados como doentes, inválidos ou “irmãozinhos” pequenos — o que eles detestam! Por isso preferem deixar o convívio com minotauros para viver entre outras raças, onde sua força acima da média é respeitada e bem-vinda. \n Se resolvem ser aventureiros, minauros ficam muito à vontade em grupos formados por pessoas diversas. Entendem que sua grande força é importante para a equipe, adotando classes combativas, mas também podem “nadar contra a corrente” e seguir carreiras totalmente contrárias à raça dos pais, como arcanistas, bardos, inventores e ladinos.",
    abilities: [
      {
        name: "Faro",
        description: "Você tem olfato apurado. Contra inimigos em alcance curto que não possa ver, você não fica desprevenido e camuflagem total lhe causa apenas 20% de chance de falha."
      },
      {
        name: "Mente Aberta",
        description: "Você recebe +2 em Diplomacia e Investigação."
      },
      {
        name: "Plurivalente",
        description: "Você recebe um poder geral a sua escolha."
      }
    ],
    attributeModifiers: [
      { attribute: "for", modifier: 1 },
      { description: "Escolha +1 em dois atributos" }
    ],
    longevidade: "Normal",
    devotos: "Qualquer"
  },
  { id: "Herois-Kobolds",
    name: "Kobolds",
    origin: "Ameaças de Arton",
    image: "/ameacas/kobold.png",
    description: "Pequenas pestes acostumadas a saquear e pilhar, kobolds raramente possuem as características e a inclinação necessárias para se tornarem aventureiros. Entretanto, como tudo em Arton, isso também tem suas exceções. Assim, é possível que, inspirados pelas lendas de algum herói, um pequeno grupo de kobolds de algum recanto do mundo reúna coragem suficiente para explorar o mundo e tentar seguir os passos de outros aventureiros. \n Um personagem kobolds é, na verdade, um pequeno grupo dessas criaturinhas. Ainda que em termos de regras seja tratado como um único indivíduo, em termos narrativos é um amontoado de kobolds que encontram nos números, e no trabalho coletivo e minimamente coordenado, a força e a capacidade de enfrentar grandes perigos. \n Ao jogar com kobolds, você certamente encontrará alguns desafios descritivos. Como seus kobolds vestem uma armadura? Talvez eles se empilhem em uma forma vagamente humanoide, vestindo a armadura como um construto gigante, ou então um dos membros pode ser escolhido para trajar a armadura e ficar à frente dos demais. Da mesma forma, um ataque com uma espada pode representar diversas lâminas menores, ou uma única arma empunhada por uma profusão de bracinhos escamosos. Aqui o que vale é a criatividade.",
    abilities: [
      {
        name: "Ajuntamento Escamoso",
        description: "Embora sejam um grupo de kobolds, para todos os efeitos vocês são uma única criatura Média com dois braços. Entretanto, contam como Pequenos para efeitos dos espaços por onde podem passar e, quando fazem um teste de resistência contra um efeito que afeta apenas uma criatura e não causa dano, rolam dois dados e usam o melhor resultado. Por fim, têm vulnerabilidade a dano de área."
      },
      {
        name: "Praga Monstruosa",
        description: "Vocês são criaturas do tipo monstro e recebem visão no escuro e +2 em Sobrevivência."
      },
      {
        name: "Sensibilidade a Luz",
        description: "Quando expostos à luz do sol ou similar, vocês ficam ofuscados."
      },
      {
        name: "Talentos do Bando",
        description: "Escolham dois dos poderes a seguir. Uma vez por patamar, vocês podem escolher outro desses poderes no lugar de um poder de classe.",
        subAbilities: [
          {
            name: "Amontoados",
            description: "Vocês são considerados uma criatura Grande para efeitos de espaço ocupado e modificadores de manobras de combate. Além disso, podem se organizar em qualquer forma equivalente a quatro cubos de 1,5m, desde cada um tenha pelo menos um lado adjacente a outro. Efeitos que aumentem seu tamanho se acumulam com este poder, e permitem que vocês se organizem em mais cubos (9 cubos de 1,5m para Enorme e 9 cubos de 3m para Colossal). Vocês podem mudar de configuração sempre que fizerem uma ação de movimento para se deslocar."
          },
          {
            name: "Armadilha Terrível",
            description: "Escolham uma magia de 1º círculo que tenha como alvo uma criatura ou que tenha um efeito em área e que cause dano ou um efeito negativo (como uma condição ou penalidade). Vocês possuem uma armadilha portátil que contém essa magia. Sua armadilha usa as mesmas regras de engenhocas (veja Tormenta20, p. 70), mas é acionada com Sobrevivência e tem Sabedoria como atributo-chave. Vocês podem escolher esta habilidade mais de uma vez para magias diferentes."
          },
          {
            name: "Diferentão",
            description: "Escolham um poder de outra classe cujos requisitos vocês cumpram (como um poder de bardo da lista de Poderes de Bardo). Vocês recebem o poder escolhido; para efeitos de nível na classe desse poder, considere seu nível de personagem −4."
          },
          {
            name: "Ex-Familiar",
            description: "Vocês recebem +2 PM e os benefícios de um tipo de familiar, escolhidos entre os familiares básicos de arcanista (veja Tormenta20, p. 38). Se não tiverem um atributo-chave para conjuração, para efeitos desta habilidade vocês usam Carisma."
          },
          {
            name: "O Ousado",
            description: "Uma vez por cena, vocês podem gastar 1 PM e uma ação de movimento para que um membro do bando se afaste e aja sozinho. Ele age a partir da sua próxima rodada, tem deslocamento 9m e pode gastar uma ação padrão para causar 2d4 pontos de dano de corte em uma criatura adjacente (a cada patamar além de iniciante, cada dado desse dano aumenta em um passo). Ele é Pequeno, tem as mesmas características do restante do bando, 1 PV, e retorna ao bando quando “morto” ou ao fim da cena. Usos criativos para o ousado ficam a critério do mestre."
          },
          {
            name: "Os do Fundo",
            description: "Vocês conseguem formar o equivalente a um terceiro braço, que pode empunhar um objeto (mas não concede ações extras). Se usarem-no para empunhar uma arma leve, uma vez por rodada, quando usam a ação agredir para atacar com outra arma, podem gastar 1 PM para fazer um ataque corpo a corpo extra com essa arma. Pré-requisito: Organizadinhos."
          },
          {
            name: "Organizadinhos",
            description: "Vocês podem usar Destreza para estabelecer seu limite de carga (em vez de Força) e podem se beneficiar de um item vestido adicional."
          },
          {
            name: "Pestes Oportunistas",
            description: "Uma vez por rodada, quando causam dano em uma criatura que já sofreu dano nessa rodada, vocês causam +1d6 pontos de dano do mesmo tipo. A cada patamar além de iniciante, esse dano extra aumenta em um passo."
          },
          {
            name: "Somos Explosivos",
            description: "Vocês podem gastar uma ação completa, 1 PM e uma quantidade de PV (limitado pelo seu nível) para arremessar um kobold explosivo em um ponto em alcance curto. Criaturas a até 3m desse ponto sofrem 1d6 pontos de dano de impacto por PV gasto (Ref CD Des reduz à metade). Sempre que rolar o valor máximo em um dos dados de dano, o dano aumenta em +1d6."
          },
          {
            name: "Tática de Enxame",
            description: "Vocês podem gastar 2 PM para assumir uma forma de enxame com duração sustentada. Nessa forma, vocês podem ocupar o espaço de criaturas inimigas, tornam-se imunes a manobras de combate e sofrem apenas metade do dano de armas. Entretanto, não podem fazer nenhuma ação que exija coordenação e concentração (como usar a perícia Furtividade ou lançar magias). Criaturas dentro do espaço que vocês ocupam são consideradas em condição ruim para lançar magias. Pré-requisito: Amontoados."
          }
        ]
      }
    ],
    attributeModifiers: [
      { attribute: "des", modifier: 2 },
      { attribute: "for", modifier: -1 }
    ],
    longevidade: "Normal",
    devotos: "Kallyadranoch, Khalmyr, Lena, Megalokk, Tenebra"
  },
  { id: "Harpia",
    name: "Harpia",
    origin: "Ameaças de Arton",
    image: "/ameacas/harpia.png",
    description: "“Estamos sendo observados. Não, não é nenhuma sensação. Estão bem ali!”\n — Allysen Naviere, humana inventora \n\n O monstro lembra uma mulher humana, velha e sinistra como uma bruxa, com cabelo emaranhado e sujo de sangue. Tem a parte inferior do corpo, pernas e asas de um pássaro enorme, com penas marrons e imundas. A face feroz e a voz estridente chegam a amedrontá-los. \n Harpias são criaturas sádicas e malignas, que caçam não apenas para se alimentar, mas pelo regozijo de causar sofrimento e morte. São encontradas em masmorras, mas também espreitam comunidades humanas em busca de novas vítimas — especialmente crianças, que gostam de atormentar na presença dos pais. \n Não se sabe sobre a existência de harpias machos, nem se estes monstros têm formas naturais de procriação. Como outros seres mágicos, talvez seu nascimento seja alguma ocorrência sobrenatural ou simples desejo dos deuses. Também existe a teoria de que harpias machos são pequenos e fracos, mantidos confinados em cavernas secretas apenas como reprodutores. \n Harpias não usam roupas ou armadura, mas às vezes empunham armas com os pés. Preferem arcos e bestas, atacando à distância enquanto voam. No entanto, quando as vítimas já estão muito feridas, muitas vezes não resistem ao impulso assassino de mergulhar e acabar de matá-las com as próprias garras. Também é comum que capturem vítimas para torturá-las durante horas, ou mesmo dias, antes da refeição. \n Apesar de sua ferocidade incontrolável, harpias às vezes podem ser encontradas atuando como guardas ou capangas para vilões, sobretudo devotos de Megalokk. Dizem existir harpias heroicas, que acabam se reunindo a grupos de aventureiros — mas estas são incrivelmente raras.",
    abilities: [
      {
        name: "Asas de Abutre",
        description: "Você possui asas no lugar dos braços e das mãos. Você pode pairar a 1,5m do chão com deslocamento 12m. Isso permite que você ignore terreno difícil e o torna imune a dano por queda (a menos que esteja inconsciente). Se não estiver usando armadura pesada, você pode gastar 1 PM por rodada para voar com deslocamento de 12m."
      },
      {
        name: "Cria de Masmorra",
        description: "Você é uma criatura do tipo monstro e recebe visão no escuro e +2 em Intimidação e Sobrevivência."
      },
      {
        name: "Grito Aterrorizante",
        description: "Você pode gastar uma ação padrão e 1 PM para emitir um grito estridente. Criaturas em alcance curto ficam abaladas (Von CD Car evita)."
      },
      {
        name: "Pés Rapinantes",
        description: "Seus pés podem ser usados como mãos ou como duas armas naturais de garras (dano 1d6 cada, crítico x2, corte). Uma vez por rodada, quando usa a ação agredir para atacar com uma arma, você pode gastar 1 PM para fazer um ataque corpo a corpo extra com uma das garras, desde que ela esteja livre e não tenha sido usada para atacar neste turno. Como alternativa, se tiver habilidades que exijam uma arma secundária (como Estilo de Duas Armas), você pode usá-las com suas garras."
      }
    ],
    attributeModifiers: [
      { attribute: "des", modifier: 2 },
      { attribute: "car", modifier: 1 },
      { attribute: "int", modifier: -1 }
    ],
    longevidade: "Normal",
    devotos: "Hyninn, Megalokk, Tenebra"
  },
  { id: "Ceratops",
    name: "Ceratops",
    origin: "Ameaças de Arton",
    image: "/ameacas/ceratops.png",
    description: "“Hah! Pois uma vez enfrentei um desses numa arena, só com os meus punhos! Adivinhem quem venceu?”\n — Murro, humano lutador \n\n Alta e forte como um ogro, a criatura exibe uma cabeçorra de formato incomum, ostentando um escudo de osso e vários longos chifres. Tem couro rosa-alaranjado, coberto de pinturas de rituais. A cauda é longa, musculosa e também com chifres. Veste um manto orgulhoso feito com a pele de algum grande felino, além de joias cravejadas com gemas locais. \n Ceratops são os maiores e mais fortes entre os thera. Descendem de enormes quadrúpedes com cabeças blindadas e repletas de chifres. São guerreiros truculentos, orgulhosos e agressivos; na maior parte dos casos, sua simples aparência basta para desencorajar qualquer agressor. \n Ceratops são caçadores-coletores, saindo em expedições para colher vegetais e caçar — embora herbívoros, abatem animais por seu couro, ossos e outras matérias-primas. Sua sociedade é separada em chefes e família. Chefes são aqueles que lideram, lutam e caçam; família são aqueles que coletam, fabricam e consertam. Ainda que o papel de chefe seja muitas vezes reservado aos homens (particularmente em Galrasia), não é assim em todas as comunidades; algumas são matriarcais, enquanto outras dividem as funções igualmente entre os gêneros. \n Suas aldeias são construídas em clareiras ou praias, perto de florestas. Têm casas de alvenaria, redondas, com telhados de palha. A proximidade de um rio ou lago também é desejada. \n Como outros thera, ceratops nascem quadrúpedes e atarracados, como pequenos rinocerontes. Começam a caminhar nas pernas traseiras aos 10 anos e atingem a maturidade perto dos 14, quando os chifres estão crescidos. Filhotes são criados e educados pela família, tratando todos os adultos como “mãe” e “pai”. \n Como a maioria dos animais de pasto, seus ancestrais nunca se afastaram do chão durante toda a vida; seu mundo não tem noções como “acima”, “abaixo”, “subir” ou “descer”. Por isso, de forma similar aos minotauros, ceratops temem altura.",
    abilities: [
      {
        name: "Chifres",
        description: "Você possui uma arma natural de chifres (dano 1d8, crítico x2, perfuração). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com os chifres."
      },
      {
        name: "Papel Tribal",
        description: "Você é treinado em uma perícia a sua escolha entre Cura, Intimidação, Ofício ou Sobrevivência."
      },
      {
        name: "Paquidérmico",
        description: "Seu tamanho é Grande. Você recebe +1 na Defesa e pode usar Força como atributo-chave de Intimidação (em vez de Carisma)."
      },
      {
        name: "Medo de Altura",
        description: "Se estiver adjacente a uma queda de 3m ou mais (como um buraco ou penhasco), você fica abalado."
      }
    ],
    attributeModifiers: [
      { attribute: "con", modifier: 2 },
      { attribute: "for", modifier: 1 },
      { attribute: "des", modifier: -1 },
      { attribute: "int", modifier: -1 }
    ],
    longevidade: "Normal",
    devotos: "Allihanna, Arsenal, Azgher, Lena, Megalokk"
  },
  { id: "Pteros",
    name: "Pteros",
    origin: "Ameaças de Arton",
    image: "/ameacas/pteros.png",
    description: "“Ele acha que é bom só porque voa! Deixa só eu mostrar um pouco da minha magia!”\n — Lassiantre, elfa maga \n\n A criatura de um metro e meio parece magra, mirrada, mas de musculatura rija. Os braços abertos revelam ser asas membranosas, com mãos rústicas, atrofiadas. A cabeça apresenta olhos de águia, focinho longo e uma crista colorida de cartilagem. A pele é lisa, coberta com uma fina penugem cinza-esverdeada. Tem cauda longa e fina, com ponta em forma de folha. As garras nos pés parecem bem perigosas. \n Pteros, ou “voadores”, são os únicos thera capazes de voar. Talvez por possuírem mãos subdesenvolvidas, são também os menos avançados tecnologicamente. Quase não usam qualquer arma ou instrumento — exceto pedras para quebrar conchas duras, e ninhos de galhos e algas marinhas. Também dispensam vestimentas, porque as asas dificultam seu uso. Quando necessário, recorrem a pequenas perfurações nas membranas das asas para a passagem de cintos, alças e cordões. \n Pteros formam grandes bandos, mas com organização social muito simples: não formam tribos, não adotam líderes, não dividem tarefas. Só vivem juntos porque são os únicos capazes de atingir os rochedos, penhascos e grandes árvores que escolhem para construir ninhos. Cada casal se ocupa com a própria sobrevivência e com sua prole. Apenas grandes emergências — como um predador perigoso na região — podem unir o bando contra uma ameaça comum. \n Pteros são monogâmicos, muito ligados a seus parceiros. O casal permanece unido por toda a vida; um voador pode se sacrificar para proteger o(a) companheiro(a). Quando um morre, o outro também pode morrer de tristeza. Aqueles que sobrevivem à perda, não raras vezes, tornam-se aventureiros. \n Apesar de sua reclusão, não é impossível negociar com pteros. Por seu acesso aos pontos mais remotos da região onde vivem, eles conhecem muitos segredos e podem ser convencidos a conduzir expedições. Como pagamento, estão sempre interessados em itens mágicos que consigam usar.",
    abilities: [
      {
        name: "Ligação Natural",
        description: "Você possui uma ligação mental com uma criatura inteligente (Int –3 ou mais). Vocês podem se comunicar mentalmente em alcance longo e sempre sabem em que direção e distância podem encontrar o outro. Você pode trocar a criatura com a qual mantém o vínculo no início de cada aventura."
      },
      {
        name: "Mãos Rudimentares",
        description: "Suas mãos não permitem que você empunhe itens, a menos que sejam mágicos ou especialmente adaptados para você (o que demora um dia e custa 50% do preço do item, sem contar melhorias). Seus itens iniciais, e aqueles recebidos por sua origem ou habilidades, são adaptados para você."
      },
      {
        name: "Pés Rapinantes",
        description: "Seus pés são duas armas naturais de garras (dano 1d6 cada, crítico x2, corte). Uma vez por rodada, quando usa a ação agredir para atacar com uma arma, você pode gastar 1 PM para fazer um ataque corpo a corpo extra com uma das garras, desde que ela esteja livre e não tenha sido usada para atacar neste turno. Como alternativa, se tiver habilidades que exijam uma arma secundária (como Estilo de Duas Armas), você pode usá-las com suas garras."
      },
      {
        name: "Senhor dos Céus",
        description: "Você pode pairar a 1,5m do chão com deslocamento 9m. Isso permite que você ignore terreno difícil e o torna imune a dano por queda (a menos que esteja inconsciente). Se não estiver usando armadura pesada, você pode gastar 1 PM por rodada para voar com deslocamento de 12m. Quando abre suas asas para pairar ou voar, você ocupa o espaço de uma criatura de uma categoria de tamanho maior que a sua."
      },
      {
        name: "Sentidos Rapinantes",
        description: "Você recebe visão na penumbra e +2 em Percepção e Sobrevivência."
      }
    ],
    attributeModifiers: [
      { attribute: "sab", modifier: 2 },
      { attribute: "des", modifier: 1 },
      { attribute: "int", modifier: -1 }
    ],
    longevidade: "Normal",
    devotos: "Allihanna, Lena, Marah, Wynna"
  },
  { id: "Velocis",
    name: "Velocis",
    origin: "Ameaças de Arton",
    image: "/ameacas/velocis.png",
    description: "“Você chama de covardia. Eu chamo de presente de Allihanna a eles, para evitar derrota e morte.”\n — Lisandra de Allihanna, sumo-sacerdotisa \n\n Ele é alto e esguio, de pele azul-acinzentada, com manchas de negro profundo nas pernas, antebraços, pescoço e ao redor dos olhos. Tem um par de pequenos chifres voltados para trás, uma crina curta atrás do pescoço e outra na cauda delgada. Veste uma tanga simples. Empunha uma lança e um escudo grande, mas de aspecto leve. \n Parecidos com antílopes, os membros do povo-trovão chamados velocis são verdadeiras máquinas de correr e saltar. Alguns os descrevem como as criaturas terrestres mais rápidas de Arton. \n Estes thera nômades vivem em campo aberto, especialmente na Grande Savana, colhendo o que precisam por onde passam. Erguem acampamentos temporários em épocas de clima rigoroso, mas nunca ficam muito tempo no mesmo lugar; sua sobrevivência depende da fuga rápida. Comem quase qualquer matéria vegetal (até madeira), mas também caçam para abastecer a tribo de ossos, peles e ingredientes para magia. Uma grande tribo velocis é como uma manifestação de Allihanna: utiliza cada parte de suas dádivas, deixando para trás apenas vegetação rasteira e galhos nus. \n Velocis nascem quadrúpedes, como pequenas gazelas. São transportados pelas mães nas costas, em mochilas simples; uma ou duas semanas mais tarde, conseguem trotar e acompanhar o bando. Seus chifres crescem aos 9 anos, quando adotam a postura humanoide dos adultos e atingem a maturidade. \n Bastante espirituais, estes thera são os únicos que escolhem devotos divinos como líderes — tradicionalmente uma clériga de Marah, que eles chamam Sarana. Algumas tribos convivem com os ceratops, beneficiando-se de sua força guerreira e intimidação contra predadores — enquanto estes, por sua vez, são alertados contra perigos pelos incríveis sentidos aguçados dos velocis. \n Velocis não são apenas covardes, são orgulhosamente covardes. Nenhuma honra ou amor próprio impedem que violem promessas, abandonem companheiros ou recorram a golpes baixos. Ainda assim, são mestres em sobrevivência — não enfrentam perigos, mas sabem evitá-los, sendo valiosos como batedores, rastreadores ou curandeiros.",
    abilities: [
      {
        name: "Através de Espinheiros",
        description: "Você recebe redução de corte e perfuração 2 e não sofre redução em seu deslocamento por terreno difícil natural."
      },
      {
        name: "Sentidos Selvagens",
        description: "Você recebe +2 em Sobrevivência, visão na penumbra e faro (contra inimigos em alcance curto que não possa ver, você não fica desprevenido e camuflagem total lhe causa apenas 20% de chance de falha)."
      },
      {
        name: "Velocista da Planície",
        description: "Seu deslocamento é 12m. Você pode usar Destreza como atributo-chave de Atletismo (em vez de Força) e, quando faz testes de Atletismo para correr ou saltar, pode rolar dois dados e usar o melhor resultado."
      }
    ],
    attributeModifiers: [
      { attribute: "des", modifier: 2 },
      { attribute: "sab", modifier: 1 },
      { attribute: "int", modifier: -1 }
    ],
    longevidade: "Normal",
    devotos: "Allihanna, Lena, Marah"
  },
  { id: "Voracis",
    name: "Voracis",
    origin: "Ameaças de Arton",
    image: "/ameacas/voracis.png",
    description: "“Espreitei-o muitas vezes. Era ainda fraco, perdido. Deixei-o livre para crescer. Tornar-se forte, digno. Sonhei com este futuro.”\n — Ghanna dos Voracis \n\n Embora pareça uma mulher baixa e esguia, sua postura lembra mais uma pantera. A cabeça é feral, de focinho alongado. Tem pele marrom-avermelhada, olhos amarelos de leoa, uma cauda fina e escamada, e uma crista de cores vivas. Veste uma tanga leve e adornos feitos de ossos, garras e dentes. Uma mão empunha uma adaga serrilhada enquanto a outra exibe garras negras. \n Também conhecidas como “caçadoras”, voracis estão entre os humanoides mais agressivos de Arton, temidas até pelos outros thera. São as rainhas de seus territórios, o topo da cadeia alimentar — aquelas que caçam todos, sem serem caçadas por ninguém. Arrogância, orgulho e confiança encarnados, voracis são quase incapazes de acreditar na própria derrota: atacam qualquer inimigo sem medir consequências. Como demonstração de sua supremacia, capturam e conservam membros de outras raças como “mascotes”, por assim dizer. \n A sociedade voracis é rígida e matriarcal. As mulheres caçam, lutam e lideram. Os machos da espécie são raros, quase nunca vistos; suas vidas são consideradas valiosas, sendo incomum que abandonem a segurança da aldeia. Alguns acabam se tornando druidas. Outros, rebeldes, escapam de suas “protetoras” em busca de aventura — ou pelo menos um pouco de liberdade até que sejam recapturados. \n Voracis habitam vilas nas copas das árvores, em grandes tablados de madeira com cabanas semi-esféricas, feitas de ossos e decoradas com troféus de caça. Elevadores de cordas com roldanas de pedra (um dos mais espantosos avanços técnicos vistos entre os povos thera) conectam a vila ao solo; uma vez que as próprias caçadoras são exímias em escaladas, os elevadores são usados apenas para transportar cargas e prisioneiros. \n Voracis escolhem sua líder em combate, não raras vezes até a morte. Desafios pela liderança são comuns (chega a ser raro que uma líder mantenha seu posto por mais que algumas semanas). Seguem uma hierarquia baseada em força e intimidação — as mais fortes humilham as mais fracas para demarcar seu status.",
    abilities: [
      {
        name: "Garras",
        description: "Suas mãos são duas armas naturais de garras (dano 1d6 cada, crítico x2, corte). Uma vez por rodada, quando usa a ação agredir para atacar com uma arma, você pode gastar 1 PM para fazer um ataque corpo a corpo extra com uma das garras, desde que ela esteja livre e não tenha sido usada para atacar neste turno. Como alternativa, se tiver habilidades que exijam uma arma secundária (como Estilo de Duas Armas), você pode usá-las com suas garras."
      },
      {
        name: "Rainha da Selva",
        description: "Você recebe deslocamento de escalada 9m, +2 em Atletismo e recupera +1 PV por nível quando descansa."
      },
      {
        name: "Sentidos Selvagens",
        description: "Você recebe +2 em Sobrevivência, visão na penumbra e faro (contra inimigos em alcance curto que não possa ver, você não fica desprevenido e camuflagem total lhe causa apenas 20% de chance de falha)."
      }
    ],
    attributeModifiers: [
      { attribute: "des", modifier: 2 },
      { attribute: "con", modifier: 1 },
      { attribute: "int", modifier: -1 }
    ],
    longevidade: "Normal",
    devotos: "Allihanna, Arsenal, Megalokk"
  },
  { id: "Tabrachi",
    name: "Tabrachi",
    origin: "Ameaças de Arton",
    image: "/racas/Tabrachi.png",
    description: "“Tenham cuidado. Soube que um povo-sapo maldito ronda por estes pântanos.”\n— Hyakunen, o Imortal (emboscado)\nEmbora humanoide, a criatura tem o aspecto de um grande sapo. Veste uma armadura rústica de couro e empunha uma lança. Da boca larga e rasgada pende uma língua grossa, mas ligeira, que lambe um dos olhos grandes e salientes.\nOs tabrachi, mais conhecidos como “homens-sapos”, são encontrados em pequenos bandos, sempre à procura de vítimas, para roubar seus pertences e oferecê-las como sacrifício a Inghlblhphollstgt, o Grande Deus Sapo. Embora sejam mais numerosos no infame Pântano dos Juncos, entre Deheon e Wynlla, podem ser encontrados por todo o Reinado. Sua tática favorita é manter-se à espreita sob as águas do pântano ou nas copas das árvores, usando sua furtividade para atacar transeuntes de surpresa.",
    abilities: [
      {
      name: "Batráquio",
      description: "Você recebe visão na penumbra e deslocamento de natação igual ao seu deslocamento terrestre.",
      },
      {
      name: "Linguarudo",
      description: "Sua língua é uma arma natural que pode atacar inimigos a até 3m (dano 1d4, crítico x2, impacto). Ela é uma arma versátil, fornecendo +2 em testes para desarmar e derrubar. Uma vez por rodada, quando usa a ação agredir com outra arma, você pode gastar 1 PM para fazer um ataque corpo a corpo extra com a língua.",
      },
      {
      name: "Saltador",
      description: "Você recebe +10 em testes de Atletismo para saltar.",
      },
    ],
    attributeModifiers: [
      { attribute: "con", modifier: 2 },
      { attribute: "for", modifier: 1 },
      { attribute: "car", modifier: -1 }
    ],
    longevidade: "Normal",
    devotos: "Allihanna, Megalokk, Nimb, Sszzaas, Tenebra."
  },
  { id: "Moreau",
    name: "Moreau",
    origin: "Ameaças de Arton",
    image: "/racas/moreau.png",
    description: "“Você não tá esperando que eu faça ‘miau’, né?”\n — Jayle, herdeira da raposa \n\n É um bando curioso, para dizer o mínimo. Uma atrevida mulher-raposa em trajes coloridos de bucaneira, um robusto homem-búfalo em armadura pesada e um homem-coruja que poderia ser um druida. Poderia ser um bando de aventureiros. Ou bandidos dispostos a saquear. \n De acordo com sua própria mitologia, esta raça teria se originado de Doze Animais míticos, não existindo moreau de outras espécies. Exceto pela aparência incomum, os moreau são totalmente humanos em cultura e comportamento — e seus aventureiros adotam as mesmas carreiras. Uma diferença é que quase todos os moreau demonstram grande amor ou respeito à natureza; até os mais urbanos ficam à vontade na presença de animais. Em sua terra, é comum conviver com animais diversos no ambiente familiar, mesmo entre membros da nobreza. O típico moreau se considera civilizado, sofisticado, mas mesmo assim não vê grande distância entre sua raça e os animais de que vieram. \n Muitos moreau têm aparência quase humana. Trazem apenas traços bestiais mínimos, como orelhas levemente pontiagudas, dentes caninos salientes, unhas um pouco escuras, manchas leves sobre a pele, olhos ou cabelos de cores incomuns… Detalhes perceptíveis apenas com um exame atento. Apenas aqueles conhecidos como Herdeiros possuem atributos ferais mais acentuados. \n Entre os moreau encontrados no continente, os mais comuns são druidas, bucaneiros e cavaleiros, por refletirem as culturas de suas três maiores cidades na terra natal. Grupos moreau podem se opor a aventureiros do Reinado pelas mesmas razões que levariam humanos a fazê-lo — afinal, eles receberam dos Irmãos Selvagens a capacidade de escolher entre o bem e o mal. \n\n “As crianças da Dama, atemorizadas, pediram para nunca mais sofrer tanto. Esses somos nós.”\n — Alvorrrais Hvanholdt, herdeiro do coelho bucaneiro",
    abilities: [
      {
        name: "Herança",
        description: "Escolha uma das heranças descritas a seguir. Ela representa sua ascendência e determina suas demais habilidades de raça. Além disso, você é considerado também um humano para quaisquer fins.",
        subAbilities: [
          {
            name: "Herança da Coruja",
            description: "Sabedoria +1, +1 em dois atributos.\n Espreitador. Você recebe visão no escuro e +2 em Percepção e Vontade.\n Garras. Você tem duas armas naturais de garra (dano 1d6, crítico x2, corte), uma em cada mão. Uma vez por rodada, quando usa a ação agredir para atacar com uma arma, você pode gastar 1 PM para fazer um ataque corpo a corpo extra com uma das garras, desde que ela esteja livre e não tenha sido usada para atacar neste turno. Como alternativa, se tiver habilidades que exijam uma arma secundária (como Estilo de Duas Armas), você pode usá-las com suas garras.\n Sapiência. Você pode lançar uma magia de 1º círculo de adivinhação a sua escolha (atributo-chave Sabedoria). Caso aprenda novamente essa magia, seu custo diminui em –1 PM."
          },
          {
            name: "Herança da Hiena",
            description: "Sabedoria +1, +1 em dois atributos.\n Destemor. Você recebe +2 em rolagens de dano e em testes de resistência contra criaturas maiores que você.\n Faro. Você tem olfato apurado. Contra inimigos em alcance curto que não possa ver, você não fica desprevenido e camuflagem total lhe causa apenas 20% de chance de falha.\n Mordida. Você possui uma arma natural de mordida (dano 1d6, crítico x2, perfuração). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com a mordida."
          },
          {
            name: "Herança da Raposa",
            description: "Inteligência +1, +1 em dois atributos.\n Agarra-me Se Puderes. Seu deslocamento é 12m (em vez de 9m) e você tem visão na penumbra.\n Esperteza Vulpina. Você recebe +2 em duas perícias originalmente baseadas em Inteligência ou Carisma, a sua escolha.\n Faro. Você tem olfato apurado. Contra inimigos em alcance curto que não possa ver, você não fica desprevenido e camuflagem total lhe causa apenas 20% de chance de falha."
          },
          {
            name: "Herança da Serpente",
            description: "Inteligência +1, +1 em dois atributos.\n Arborícola. Você recebe deslocamento de escalada 6m e +2 em Furtividade.\n Constritor. Você recebe +2 em testes para agarrar e em rolagens de dano contra criaturas que estiver agarrando.\n Instintos Traiçoeiros. Você recebe visão no escuro e +2 em Diplomacia e na CD de seus efeitos mentais."
          },
          {
            name: "Herança do Búfalo",
            description: "Força +1, +1 em dois atributos.\n Chifres. Você possui uma arma natural de chifres (dano 1d6, crítico x2, perfuração). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com os chifres.\n Faro. Você tem olfato apurado. Contra inimigos em alcance curto que não possa ver, você não fica desprevenido e camuflagem total lhe causa apenas 20% de chance de falha.\n Marrada Impressionante. Você recebe +2 em ataques em investida e em testes para empurrar, e pode usar Força como atributo-chave de Intimidação (em vez de Carisma)."
          },
          {
            name: "Herança do Coelho",
            description: "Destreza +1, +1 em dois atributos.\n Patas Ligeiras. Seu deslocamento é 12m e, quando faz uma investida ou um teste de Atletismo para correr, você não precisa percorrer uma linha reta.\n Pé de Coelho. Quando faz um teste de uma perícia baseada em Destreza (exceto testes de ataque), você pode gastar 1 PM para rolar dois dados e usar o melhor resultado.\n Senso de Preservação. Você recebe visão na penumbra e +2 em Percepção e Reflexos."
          },
          {
            name: "Herança do Crocodilo",
            description: "Constituição +1, +1 em dois atributos.\n Mordida Poderosa. Você possui uma arma natural de mordida (dano 1d6, crítico x2, perfuração), com a qual recebe +2 em testes de agarrar. Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com a mordida.\n Predador Aquático. Você tem deslocamento de natação 6m e recebe +1 na Defesa e +2 em Furtividade.\n Surto Reptiliano. Uma vez por cena, você pode gastar 1 PM para realizar uma ação de movimento adicional em seu turno."
          },
          {
            name: "Herança do Gato",
            description: "Carisma +1, +1 em dois atributos.\n As Muitas Vidas de um Gato. Você soma seu Carisma em testes de Constituição para estabilizar sangramento e em Acrobacia e, se estiver consciente em uma queda, reduz o dano dela em 3d6.\n Garras. Você tem duas armas naturais de garra (dano 1d6, crítico x2, corte), uma em cada mão. Uma vez por rodada, quando usa a ação agredir para atacar com uma arma, você pode gastar 1 PM para fazer um ataque corpo a corpo extra com uma das garras, desde que ela esteja livre e não tenha sido usada para atacar neste turno. Como alternativa, se tiver habilidades que exijam uma arma secundária (como Estilo de Duas Armas), você pode usá-las com suas garras.\n Sentidos Felinos. Você recebe visão na penumbra e +2 em Furtividade e Percepção."
          },
          {
            name: "Herança do Leão",
            description: "Força +1, +1 em dois atributos.\n Mordida. Você possui uma arma natural de mordida (dano 1d8, crítico x2, perfuração). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com a mordida.\n Rugido Imponente. Você pode gastar uma ação de movimento e 1 PM para emitir um rugido assustador. Todos os inimigos em alcance curto sofrem -2 em rolagens de dano por 1 rodada. Medo.\n Sentidos da Realeza. Você recebe visão na penumbra e +2 em Intimidação e Percepção."
          },
          {
            name: "Herança do Lobo",
            description: "Carisma +1, +1 em dois atributos.\n Faro. Você tem olfato apurado. Contra inimigos em alcance curto que não possa ver, você não fica desprevenido e camuflagem total lhe causa apenas 20% de chance de falha.\n Mordida. Você possui uma arma natural de mordida (dano 1d6, crítico x2, perfuração). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com a mordida.\n Táticas de Matilha. Você recebe +2 nas rolagens de dano e na margem de ameaça em ataques contra oponentes que esteja flanqueando."
          },
          {
            name: "Herança do Morcego",
            description: "Destreza +1, +1 em dois atributos.\n Asas. Você pode pairar a 1,5m do chão com deslocamento 9m. Isso permite que você ignore terreno difícil e o torna imune a dano por queda (a menos que esteja inconsciente). Se não estiver usando armadura pesada, você pode gastar 1 PM por rodada para voar com deslocamento de 12m. Você precisa de espaço para abrir suas asas; quando paira ou voa, ocupa o espaço de uma criatura de uma categoria de tamanho maior que a sua.\n Criatura da Noite. Você recebe visão no escuro e +2 em Furtividade e Percepção.\n Ecolocalização. Você pode gastar 1 PM para receber percepção às cegas em alcance médio por 1 rodada."
          },
          {
            name: "Herança do Urso",
            description: "Constituição +1, +1 em dois atributos.\n Abraço de Urso. Você é Grande e pode usar Constituição como atributo-chave de Intimidação (em vez de Carisma).\n Faro. Você tem olfato apurado. Contra inimigos em alcance curto que não possa ver, você não fica desprevenido e camuflagem total lhe causa apenas 20% de chance de falha.\n Mordida. Você possui uma arma natural de mordida (dano 1d8, crítico x2, perfuração). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com a mordida."
          }
        ]
      }
    ],
    attributeModifiers: [
      { description: "Os modificadores variam de acordo com a Herança escolhida (+1 em um atributo fixo e +1 em dois atributos a sua escolha)" }
    ],
    longevidade: "Normal",
    devotos: "Qualquer",
    extra: "Mais Humanos que Humanos: Nem todos os moreau são herdeiros completos. Alguns lembram humanos artonianos mais comuns, com traços físicos de animais que não concedem nenhuma habilidade. Para representar isso, ao criar um personagem humano de Moreania, você pode definir que ele possui traços cosméticos de algum animal, como escamas em alguns pontos do corpo, orelhas de gato e outros. Em termos de características de raça, entretanto, ele será um humano."
  },
  { id: "Yidishan",
    name: "Yidishan",
    origin: "Ameaças de Arton",
    image: "/ameacas/yidishan.png",
    description: "“Misericordiosa Valkaria, vamos acabar logo com o sofrimento dessa coisa!”\n — Lothar Algherulff, humano paladino \n\n O monstro cambaleante parece ser um bugbear, mas algo está errado, muito errado! Partes de seu corpo são feitas de maquinário, dolorosamente enterrado na carne. Tem um braço metálico no lugar de seu braço direito normal e várias placas de aço enxertadas no dorso. A criatura parece enlouquecida de dor e agonia, avançando feroz para que talvez vocês coloquem fim a seu sofrimento. \n Tentando sobreviver à própria pestilência e prolongar sua longevidade, os darash desenvolveram formas de substituir seus órgãos naturais por partes mecânicas. O resultado final, os yidishan, foi um sucesso parcial. Os meios-golens são realmente imunes a doenças, envelhecimento, fome ou sede — mas são também insanos e malignos, enlouquecidos pela dor da transformação. \n Meios-golens são seres bizarros, com peças de metal presas à carne com grampos, cravos e arames, de formas muito dolorosas. Suas partes mecânicas oferecem grande força e resistência, mas a agonia constante sufoca qualquer pensamento racional. A maior parte deles vaga pelo Reino das Torres em bandos, muitos a serviço do vilão Bunkman Berenwocket, aquele que criou a maior parte destes monstros.",
    abilities: [
      {
        name: "Híbrido Mecânico",
        description: "Você é uma criatura do tipo construto. Recebe visão no escuro e imunidade a cansaço, efeitos metabólicos e veneno. Além disso, não precisa respirar, alimentar-se ou dormir, mas não se beneficia de itens da categoria alimentação e efeitos de cura mundana são reduzidos pela metade em você. Você precisa ficar inerte por 8 horas por dia para recarregar suas forças. Se fizer isso, recupera PV e PM por descanso em condições normais (yidishan não são afetados por condições boas ou ruins de descanso)."
      },
      {
        name: "Natureza Orgânica",
        description: "Você se torna treinado em uma perícia (que não precisa ser da sua classe) ou recebe um poder geral a sua escolha. Como alternativa, você pode ser um yidishan de outra raça humanoide além de humano. Neste caso, você ganha uma habilidade dessa raça a sua escolha. Se a raça era de tamanho diferente de Médio, você também possui sua categoria de tamanho."
      },
      {
        name: "Peças Metálicas",
        description: "As partes mecânicas que complementam seu corpo fornecem +2 na Defesa, mas impõem uma penalidade de armadura de –2."
      }
    ],
    attributeModifiers: [
      { attribute: "car", modifier: -2 },
      { description: "Escolha +1 em três atributos diferentes (exceto Carisma)" }
    ],
    longevidade: "x5",
    devotos: "Arsenal, Megalokk, Nimb"
  },
  { id: "Elfo-do-Mar",
    name: "Elfo-do-Mar",
    origin: "Ameaças de Arton",
    image: "/ameacas/elfo-do-mar.png",
    description: "“Temos histórias de guerra entre nosso povo e eles. Nunca ouviu nenhuma? Pois então.”\n — Marcielle, sereia barda \n\n Este ser lembra um elfo terrestre, embora mais baixo e corpulento, de ombros largos. Tem pele lustrosa, perolada, azul-acinzentada. As grandes orelhas têm raios, como barbatanas de peixe. Tem cabelo branco, longo, e olhos azuis amendoados. Veste apenas uma tanga leve que parece feita de algas, enquanto empunha um tridente farpado, de aspecto muito perigoso. \n Em contraste com sereias e tritões, mais inclinados à conjuração de magias, elfos-do-mar são bárbaros orgulhosos e perigosos. Lançam ataques contra em-barcações e comunidades costeiras para matar, saquear e — principalmente — roubar objetos de metal, que eles próprios não podem forjar em seu habitat. \n Estes são apenas os fatos mais conhecidos sobre os elfos-do-mar. A verdade é que muitos são pacíficos, cuidando da própria vida em suas comunidades submarinas, sem nenhum interesse em guerrear com o Reinado. Várias de suas aldeias, em regiões de ar molhado, aceitam visitantes da superfície e até moradores fixos sem receios — justamente para comercializar instrumentos e itens da terra seca, em troca de pescado, materiais únicos e tesouros do mar. Não é raro que estes elfos acabem se unindo a grupos de aventureiros; no passado, uma elfa-do-mar chamada Lenora foi aliada a heróis ilustres como Vladislav Tpish e o próprio Paladino de Arton. Apenas os membros mais rebeldes e malignos da raça se tornam saqueadores — infelizmente são estes que trazem infâmia aos demais.",
    abilities: [
      {
        name: "Arsenal do Oceano",
        description: "Você recebe proficiência em arpão, rede e tridente e +2 em testes de ataque com essas armas. Se receber proficiência em uma dessas armas novamente, pode considerá-la uma arma leve."
      },
      {
        name: "Cria das Águas",
        description: "Você possui deslocamento de natação igual a seu deslocamento em terra e visão na penumbra. Quando dentro d’água, você recebe percepção às cegas e +2 na Defesa e, em Furtividade e Sobrevivência."
      },
      {
        name: "Dependência de Água",
        description: "Se permanecer mais de um dia sem contato com água, você não recupera PM com descanso até voltar para a água (ou, pelo menos, tomar um bom banho!)."
      }
    ],
    attributeModifiers: [
      { attribute: "des", modifier: 2 },
      { attribute: "con", modifier: 1 },
      { attribute: "int", modifier: -1 }
    ],
    longevidade: "x2",
    devotos: "Allihanna, Arsenal, Hyninn, Megalokk, Oceano"
  },
  { id: "Nagah",
    name: "Nagah",
    origin: "Ameaças de Arton",
    image: "/ameacas/nagah.png",
    description: "“Belas cimitarras. Vejamos se sabe usá-las tão bem quanto uso as minhas!”\n — Orib, o Dançarino de Sangue \n\n O templo secreto de Sszzaas parece enfim desprotegido, seus poucos cultistas restantes correm para salvar suas peles. Ou não? Como tudo ligado a esse deus, isto também é uma armadilha. Vocês se percebem cercados por poderosos homens-serpente empunhando cimitarras reluzentes. \n Na sociedade nagah, enquanto as mulheres são clérigas ou arcanistas que lideram, os homens quase sempre são guerreiros. Nagahs defensores atuam como soldados e guarda-costas para sszzaazitas. Muitos estão plenamente cientes de sua situação, procurando se manter úteis para evitar serem descartados. Outros, tolos e ingênuos, de fato acreditam ser recompensados por sua lealdade.",
    abilities: [
      {
        name: "Cauda",
        description: "Você possui uma arma natural de cauda (dano 1d6, crítico x2, impacto). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com a cauda."
      },
      {
        name: "Inocência Dissimulada",
        description: "Você recebe +2 em Enganação e pode gastar 2 PM para substituir um teste de perícia originalmente baseada em Inteligência, Sabedoria ou Carisma por Enganação."
      },
      {
        name: "Presentes de Sszzaas",
        description: "Você recebe visão na penumbra, +1 na Defesa e resistência a veneno +5."
      },
      {
        name: "Fraquezas Ofídicas",
        description: "Você sofre 1 ponto de dano adicional para cada dado de dano de frio e –5 em testes de resistência contra Músicas de bardo."
      }
    ],
    attributeModifiers: [
      { description: "Força +1, Destreza +1 e Constituição +1 (macho) ou Inteligência +1, Sabedoria +1 e Carisma +1 (fêmea)" }
    ],
    longevidade: "Normal",
    devotos: "Allihanna, Hyninn, Kally, Megalokk, Sszzaas, Tenebra, Wynna"
  },
  { id: "Finntroll",
    name: "Finntroll",
    origin: "Ameaças de Arton",
    image: "/ameacas/finntroll.png",
    description: "“Sou fascinado por magia, é verdade. Mas para tudo existe limite, canalha!”\n — Gabrix A’ Leirb, o Capuz \n\n Pouco da pele pálida pode ser visto sob o manto negro e elegante, adornado com bordas prateadas e esmeraldas cintilantes. Sem que ele desvie os olhos profundos, a boca de lábios finos vocifera palavras arcanas enquanto a mão de dedos longos e unhas escuras gesticula uma conjuração. \n Exceto pelos caçadores e feitores, a maioria dos trolls nobres não usa armas, nem exerce qualquer forma de combate físico. Por se considerarem mentalmente superiores, delegam essas “tarefas braçais rústicas” a soldados trolls e outros servos. \n Isso não significa que sejam inofensivos em combate, muito pelo contrário. Por seu elevado intelecto e tradições arcanas, finntroll são praticantes de magia exímios, até capazes de rivalizar com as artes élficas em seu auge. Arcanistas finntroll estão entre os conjuradores arcanos mais perigosos de Arton. Em geral dispensam magias de dano direto por achá-las “primitivas e deselegantes”, preferindo efeitos incapacitantes, paralisia, controle mental e morte instantânea. \n É bastante raro que um arcanista abandone o conforto de sua torre luxuosa e seus escravos mentalmente dominados. Quando forçado a viajar pela necessidade, está sempre acompanhado por um séquito de servos e soldados. E caso seja de alguma forma apanhado sem trolls para protegê-lo, vai simplesmente conjurar alguns.",
    abilities: [
      {
        name: "Corpo Vegetal",
        description: "Você é uma criatura do tipo monstro e recebe natureza vegetal e visão no escuro."
      },
      {
        name: "Presença Arcana",
        description: "Você recebe +2 em Misticismo e resistência a magia +2."
      },
      {
        name: "Regeneração Vegetal",
        description: "Uma vez por rodada, você pode gastar 1 PM para recuperar 5 PV. Esta habilidade não cura dano de ácido ou fogo."
      },
      {
        name: "Intolerância a Luz",
        description: "Você recebe sensibilidade a luz e, quando exposto à luz do sol ou similar, não consegue ativar sua Regeneração Vegetal."
      }
    ],
    attributeModifiers: [
      { attribute: "int", modifier: 2 },
      { attribute: "con", modifier: 1 },
      { attribute: "for", modifier: -1 }
    ],
    longevidade: "Normal",
    devotos: "Kallyanadroch, Megalokk, Sszzaas, Tenebra. Finntroll que rejeitam a maldade do Império Trollkyrka podem ser devotos de qualquer divindade.",
    extra: "Personagens jogadores finntroll são sempre membros da raça que abandonaram o Império Trollkyrka e rejeitam suas práticas escravistas."
  },
  { id: "Soterrado",
    name: "Soterrado",
    origin: "Ameaças de Arton",
    image: "/ameacas/soterrado.png",
    description: "“Está morto há semanas. O pobre coitado não teve a menor — AHH, CUIDADO!”\n — Sigbert Claydenn, lefou paladino de Thyatis \n\n Aquilo que pareciam ser ossadas presas no gelo logo se revela como algo diferente e terrível. Os seres macabros parecem a esqueletos humanos, enegrecidos, mas sob armaduras translúcidas de gelo azulado. Luzes azuis pálidas brilham nas órbitas vazias. \n Soterrados são esqueletos revestidos com grossas camadas de gelo que os tornam mais resistentes. Permanecem imóveis no gelo e na neve, até que qualquer criatura viva se aproxime: talvez por guardarem recordação de sua morte horrível — ou movidos por uma necessidade desesperada do calor dos vivos —, buscam agarrar vítimas para sugar sua energia vital. \n Supõe-se que estes mortos-vivos surgem a partir de vítimas soterradas em avalanches, explicando seu nome. Contudo, também é verdade que alguns necromantes conseguem conjurá-los. Uns poucos, ainda, manifestam inteligência e vontade próprias; acabam integrando a curiosa raça osteon, muito embora não sejam particularmente queridos entre aventureiros. \n Esqueletos sempre foram temidos como monstros profanos, movidos por puro rancor pelos vivos. Isso mudou; conhecidos como osteon, estes esqueletos demonstram a inteligência e a consciência das raças vivas, sendo capazes de adotar quaisquer de suas profissões e devoções.",
    abilities: [
      {
        name: "Abraço Gélido",
        description: "Você recebe +2 em testes para agarrar. Além disso, seus ataques desarmados e com armas naturais causam 2 pontos de dano de frio extras."
      },
      {
        name: "Esquife de Gelo",
        description: "Você recebe redução de corte e perfuração 5 e redução de frio 10. Entretanto, sofre 1 ponto de dano adicional por dado de dano de fogo."
      },
      {
        name: "Natureza Esquelética",
        description: "Você é uma criatura do tipo morto-vivo. Recebe visão no escuro e imunidade a efeitos de cansaço, metabólicos, de trevas e de veneno. Além disso, não precisa respirar, alimentar-se ou dormir. Por fim, efeitos mágicos de cura de luz causam dano a você e você não se beneficia de itens da categoria alimentação, mas dano de trevas recupera seus PV."
      },
      {
        name: "Preço da Não Vida",
        description: "Você precisa passar oito horas sob a luz de estrelas ou no subterrâneo. Se fizer isso, recupera PV e PM por descanso em condições normais (osteon não são afetados por condições boas ou ruins de descanso). Caso contrário, sofre os efeitos de fome."
      }
    ],
    attributeModifiers: [
      { attribute: "con", modifier: -1 },
      { description: "Escolha +1 em três atributos diferentes (exceto Constituição)" }
    ],
    longevidade: "Indefinida",
    devotos: "Qualquer",
    extra: "Raça Variante: Soterrado é uma variante da raça osteon. Para criar um personagem desta raça, são usadas as habilidades de osteon, mas substituindo Armadura Óssea e Memória Póstuma por Abraço Gélido e Esquife de Gelo."
  },
  
  
  
 
  { id: "Jotunn",
    name: "Jotunn Ω",
    origin: "Dragão Brasil - God of War Ragnarok",
    image: "/racas/jotunn.png",
    description: "Jötunheim, o Reino dos Gigantes de Gelo \n Lar das montanhas mais altas de todos os Nove Reinos, este Reino não possui mais nativos, todos mortos em uma campanha genocida feita por Thor e seu Mjölnir. Nem todos os Jötnar (Jötunn no singular, outro nome para os gigantes de gelo) eram realmente grandes em tamanho. Muitos tinham o tamanho de um humano comum, outros possuíam cabeças de animais ou até eram animais por completo, como a própria Serpente do Mundo, Jörmungandr. \n\n Muspelheim, o Reino dos Gigantes de Fogo \n Um dos Reinos mais primordiais da mitologia nórdica, este lugar é tomado de lava e fumaça vulcânica, completamente inabitável. Já foi habitada por gigantes, mas isso foi há muito tempo. Não se sabe o paradeiro de seu rei, Sutr — alguns supõem que esteja dormindo apenas esperando o Ragnarök. É um dos reinos mais avessos à vida humana, então aventureiros devem estar bem preparados se quiserem desbravá-lo. \n\n Os Jotunns \n As poderosas e ancestrais raças de gigantes nativas de Jötunheim e Muspelheim, antigamente abundante em Midgard, mas praticamente dizimada pelos Aesir por conta de seu medo e inveja. Apesar de sua alcunha, os jotnar variam muito de estatura, apresentando desde corpos enormes como montanhas até o tamanho de humanos comuns.",
    abilities: [
      {
      name: "Poder Jotunn",
      description: "Escolha três poderes da lista a seguir:",
      subAbilities: [
        {
          name: "Gigante",
          description: "Seu tamanho é Grande e você recebe 3 espaços de inventário por ponto de Força, ao invés de 2."
        },
        {
          name: "Manipulação Elemental",
          description: "Você aprende e pode lançar Explosão de chamas (fogo), Névoa (gelo) ou Transmutar objetos (rocha) (atributo-chave Força). Caso aprenda novamente essa magia, seu custo diminui em –1 PM."
        },
        {
          name: "Percepção Paracronal",
          description: "Você tem visões sobre o futuro, vislumbrando eventos que não aconteceram ainda. Você aprende e pode lançar Augúrio, mas o tempo de execução da magia aumenta para 1 minuto."
        },
        {
          name: "Resistência Superior",
          description: "Sua pele é um couro grosso feito de matéria elemental. Você recebe +2 na Defesa e redução 10 contra fogo (fogo), frio (gelo) ou ácido (rocha)"
        },
      ]
    }
    ],
    attributeModifiers: [
      { description: "Jotunn de fogo: Força +2, Destreza +1, Sabedoria -1" },
      { description: "Jotunn de gelo: Força +2, Inteligência +1, Carisma -1" },
      { description: "Jotunn de rocha: Constituição +2, Força +1, Inteligência -1" }
    ]
  },
  { id: "Vanir",
    name: "Vanir Ω",
    origin: "Dragão Brasil - God of War Ragnarok",
    image: "/racas/vanir.png",
    description: "Vanaheim, o Reino dos Vanir \n Este reino tomado de selvas, criaturas perigosas e umidade já foi o lar dos deuses Vanir, inimigos derrotados dos Aesir. Poucas pessoas, além dos próprios Vanir, puderam pisar em Vanaheim nos últimos tempos, já que Odin também bloqueou a passagem para o Reino. Em meio às ruínas erguidas aos deuses Vanir, os últimos poucos membros de uma resistência tramam planos para enfrentar os Aesir novamente, enquanto impedem que os deuses asgardianos invadam e tomem Vanaheim de forma definitiva. \n Considerados divinos como os Aesir, os Vanir são uma raça escassa e desconfiada desde sua quase aniquilação e vivem escondidos dos Aesir, tramando sua vingança. Sua afinidade com as energias mágicas e com a magia antiga é um grande poder e uma grande maldição.",
    abilities: [
      {
      name: "Afinidade Mágica",
      description: "Você aprende e pode lançar três magias de 1º círculo, arcanas ou divinas, à sua escolha (atributo-chave Carisma). As magias são consideradas divinas para todos os efeitos e você pode aplicar aprimoramentos nessas magias como se fosse um Druida de mesmo nível que seu nível de personagem. Caso aprenda novamente essas magias, seu custo diminui em –1 PM.",
    },
    {
      name: "Bênção da Magia Ancestral",
      description: "Você pode lançar qualquer magia que conheça sobre outra criatura inteligente com que possa se comunicar. Ao invés de ser alvo dos efeitos normais da magia, essa criatura recebe a capacidade de lançar esta magia uma única vez até o fim da cena, com os mesmos efeitos mas sem custo em PM.",
    },
    {
      name: "Elusivo",
      description: "Você passou a vida escondendo sua origem e poderes para evadir seus perseguidores. Você recebe +2 em Enganação e Intuição.",
    }
    ],
    attributeModifiers: [
      { attribute: "sab", modifier: 2 },
      { attribute: "car", modifier: 1 },
      { attribute: "con", modifier: -1 }
    ]
  },
  { id: "Elfo de Elfheim",
    name: "Elfo de Elfheim Ω",
    origin: "Dragão Brasil - God of War Ragnarok",
    image: "/racas/elfo_elfheim.png",
    description: "Alfheim, o Reino dos Elfos \n Não fosse palco de uma longa guerra entre elfos luminosos e elfos negros, este Reino possuiria ares tranquilos com suas florestas densas e volumosas. O motivo para o conflito é a Luz de Alfheim, disputada pelos dois grupos de maneira ferrenha. Os céus do Reino sempre estão azuis quando os luminosos estão sob controle da Luz, mas logo o firmamento é tingido de vermelho quando os elfos negros tomam controle. \n Apesar de elfos negros serem vistos como cruéis e malignos por natureza quando comparados aos elfos luminosos, as coisas não são assim tão simples. Há mais tons de cinza nesse conflito do que qualquer analogia fácil entre luz e trevas. Duas raças ancestrais que dividem uma mesma origem, os elfos luminosos (Ljósálfar) são seres pálidos de pele quase translúcida e olhos brilhantes, enquanto os elfos negros (Dökkalfar) têm a pele variando em tons de grafite e características insetóides." ,
    abilities: [
      {
      name: "Dökkalfar",
      description: "Ao escolher ser da linhagem Dökkalfar ganha todos estas habilidades. ",
      subAbilities: [
        {
          name: "Armamento das Sombras",
          description: "Você pode gastar 1 PM para cobrir sua arma com energia das trevas. Sua próxima rolagem de dano com a arma nesta cena causa +1d6 pontos de dano de trevas."
        },
        {
          name: "Ser das Sombras",
          description: "Você recebe visão no escuro, deslocamento de escalada 9m e redução de trevas 10."
        }
      ]
    },
    {
      name: "Ljósálfar",
      description: "Ao escolher ser da linhagem Ljósálfar ganha todos estas habilidades. ",
      subAbilities: [
        {
          name: "Armas Luminosas",
          description: "Você pode gastar uma ação de movimento e 1 PM para criar uma arma que saiba usar feita de luz sólida. A arma dura até o fim da cena ou até você soltá-la, é considerada mágica e fornece +1 em testes de ataque."
        },
        {
          name: "Filho da Luz",
          description: "Você recebe +2 em Percepção, visão no escuro e imunidade às condições cego e ofuscado."
        }
      ]
    },
    {
      name: "Voo",
      description: "Enquanto a maioria dos elfos escuros têm asas insetóides, os elfos luminosos conseguem voar usando a bênção da Luz. Você pode gastar 1 PM por rodada para voar com deslocamento de 12m.", 
    },
    ],
    attributeModifiers: [
      { description: "Ljósálfar: Destreza +2, Inteligência +1" },
      { description: "Dökkalfar:  Força +2, Carisma +1" },
    ]
  },
  { id: "Anão de Svartalfheim",
    name: "Anão de Svartalfheim Ω",
    origin: "Dragão Brasil - God of War Ragnarok",
    image: "/racas/anao_svaltafheim.png",
    description: "Svartalfheim, o Reino dos Anões \n Um Reino próspero, tranquilo, mas ao mesmo tempo apreensivo e temeroso da benevolência de seu patrono, Odin. Os anões são gênios da manufatura e da arquitetura, e trabalham para o Pai-de-Todos em troca de proteção. Não possuem permissão para falar com ninguém que não seja Aesir ou de Asgard. \n As terras de Svartalfheim são mais férteis, o clima também é mais ameno e agradável. A genialidade anã também oferece mais comodidades, como maquinário e sistemas de fornecimento de água. As riquezas naturais são exploradas pelos artesãos anões e por Asgard — seu aço é tão superior que é conhecido como “aço de Svartalfheim” em outros Reinos. \n Anões de Svartalfheim, os mais astutos e talentosos artesãos, alquimistas e cientistas dos Nove Reinos, responsáveis por construir e aperfeiçoar as armas que os deuses irão brandir no dia do Ragnarok.",
    abilities: [
      {
      name: "Caminhar entre os Reinos",
      description: "Você usa as fendas entre os reinos para se mover sem ser detectado. Você aprende e pode lançar a magia Salto Dimensional (atributo-chave Inteligência), mas só pode lançá-la sobre si mesmo. Caso aprenda novamente essa magia, seu custo diminui em –1 PM.",
    },
    {
      name: "Pacifista",
      description: "Violência é sempre o último recurso para um anão. Você recebe +5 em Diplomacia e Furtividade e sempre fica abalado durante o primeiro turno de um combate.",
    },
    {
      name: "Tecelão do Improvável",
      description: "Você é capaz de usar materiais “impossíveis” como o canto dos pássaros, o aroma do orvalho ou o choro de uma criança, como matéria-prima para fabricar itens. Para você, o custo de fabricação de qualquer item mundano é um quinto do preço, ao invés de um terço.",
    },
    ],
    attributeModifiers: [
      { attribute: "int", modifier: 2 },
      { attribute: "con", modifier: 1 },
      { attribute: "car", modifier: -1 }
    ]
  },
  
  
  
  { id: "Duende",
    name: "Duende",
    origin: "Herois de Arton",
    image: "/racas/duende.png",
    description: "Embora as fadas mais comuns no Reinado sejam as diminutas sílfides, nas profundezas das florestas de Arton há seres féericos com tamanhos, formas e aparências tão diversas quanto o humor de sua rainha. Essas fadas são chamadas de duendes… E nenhuma é igual à outra!\nUm duende pode ser um enorme ovo, com braços e pernas muito finos, enquanto outro é similar a um mordomo esguio e pomposo de pele azulada e roupas aristocráticas. Sua aparência física não segue nenhum padrão, sendo quase impossível identificá-los como uma única raça. Como único traço em comum, todos lembram personagens de histórias infantis, até mesmo tolos aos olhos de adultos.\nDuendes costumam se entregar a tarefas que parecem bobas e sem sentido para outros povos, mas que são muito importantes para eles próprios — coisas como levar um raio de sol a um pardal ou vigiar um riacho para evitar que alguém o roube. Como outras fadas, duendes podem ser apenas brincalhões ou então maléficos: alguns realizam trabalhos domésticos em troca de leite e biscoitos, outros pregam peças perigosas e comem carne crua. Duendes levam suas “tarefas” muito a sério.\nTodo duende tem um tabu, um ato que ele nunca pode fazer — ou deixar de fazer. Pode ser algo inofensivo como sempre entrar de costas em uma casa, ou sério como matar o filho primogênito de qualquer pessoa que lhe faça uma pergunta. Tabus de duendes podem ser complexos ou cheios de regras arbitrárias: um duende pode ser seu amigo desde que você nunca olhe em seu rosto, exceto no equinócio de inverno, quando deixar de olhar em seu rosto é uma ofensa punida com pobreza eterna. Um duende nunca diz qual é seu tabu. Quando é impedido de cumpri-lo, um duende morre em poucos dias.\nDuendes não vivem em sociedade, exceto na Pondsmânia; nenhum tipo de grupo ou organização formada por duendes consegue durar mais que alguns momentos. Quando surgem em cidades, sua incapacidade de seguir qualquer regra ou padrão torna impossível sua permanência. Uns poucos conseguem encontrar lugar em grupos de aventureiros, quando esses têm mente aberta e paciência — muita paciência — com suas atitudes imprevisíveis.\nDuendes aventureiros, de alguma forma, conseguem se adaptar às táticas de suas classes escolhidas — existe dentro deles algum tipo de lógica misteriosa governando tais habilidades. Um duende guerreiro usará bem suas armas, talvez de formas esquisitas, mas com os mesmos resultados. Um duende bardo vai entoar canções estranhas em estilos não existentes, um clérigo vai falar com sua divindade de formas chocantes, um druida mudará para formas selvagens que parecem desenhadas por crianças e assim por diante.",
    abilities: [
      {
        name: "Habilidades dos Duendes",
        description: "Nenhum conjunto pré-determinado de habilidades poderia representar os diferentes membros desta raça. Assim, para criar um duende, você precisará fazer algumas escolhas.",
      },
      {
      name: "Passo 1: Natureza",
      description: "Você é uma criatura do tipo espírito. Além disso, escolha se você será animal, vegetal ou mineral.",
      subAbilities: [
        {
          name: "Animal",
          description: "Você é feito de carne e osso. Seu corpo é humanoide, mas sua aparência varia: pode ser algo similar a um elfo ou sílfide, um animal que anda sobre duas patas ou uma mistura dessas possibilidades. Você recebe +1 em um atributo a sua escolha."
        },
        {
          name: "Vegetal",
          description: "Você é feito de folhas, vinhas, cortiça ou madeira. Você recebe as habilidades Natureza Vegetal (é imune a atordoamento e metamorfose, mas é afetado por efeitos que afetam plantas monstruosas — se o efeito não tiver um teste de resistência, você tem direito a um teste de Fortitude) e Florescer Feérico (uma vez por rodada, pode gastar uma quantidade de PM limitada pela sua Constituição para curar 2d8 PV por PM gasto no início do seu próximo turno)."
        },
        {
          name: "Mineral",
          description: "Você é feito de material inorgânico, como argila, rocha, cristal ou vidro. Você recebe imunidade a efeitos de metabolismo e redução de corte, fogo e perfuração 5, mas não se beneficia de itens da categoria alimentação."
        },
      ]
      },
      {
      name: "Passo 2: Tamanho",
      description: "Escolha seu tamanho, entre Minúsculo, Pequeno, Médio ou Grande.",
      subAbilities: [
        {
          name: "Minúsculo",
          description: " Você é miudinho e fofinho. Pode ser uma caneca falante, um gato de monóculo ou um corvo com cara de velho (é, talvez não seja tão fofo assim). Você é Minúsculo (+5 em testes de Furtividade, –5 em testes de manobras de combate, usa armas reduzidas), possui deslocamento base 6m e sofre –1 em Força."
        },
        {
          name: "Pequeno",
          description: "Você tem o tamanho de um hynne, de uma criança, de um cachorro ou de um barril. Talvez você seja um barril! Você é Pequeno (+2 em testes de Furtividade, –2 em testes de manobra) e possui deslocamento base 6m."
        },
        {
          name: "Médio",
          description: "Você é Médio (sem modificadores por tamanho) e possui deslocamento base 9m. Blé!"
        },
        {
          name: "Grande",
          description: "Agora sim! Meta medo em qualquer um que achar que fadas são fracotes. Você é Grande (–2 em testes de Furtividade, +2 em testes de manobra, usa armas aumentadas), possui deslocamento base 9m e sofre –1 em Destreza."
        },
      ]
      },
      {
        name: "Passo 3: Dons",
        description: "Escolha dois atributos diferentes. Você recebe +1 em cada atributo escolhido. Não, não pode ser +2 em um único atributo. Xô, larga disso! Porém, se você for animal, pode adicionar um desses +1 no mesmo atributo que aumentou pela natureza. Se você estiver criando seu duende de forma aleatória, a rolagem de 2d6 determina os atributos nos quais você receberá +1, sendo uma rolagem 1 = Força, 2 = Destreza, 3 = Constituição e assim por diante.",
      },
      {
      name: "Passo 4: Presentes de Magia e de Caos",
      description: "Duendes não só são esquisitos: eles também conseguem fazer coisas esquisitas. Escolha três poderes da lista abaixo. Todos eles são mágicos. No caso de habilidades que permitam teste de resistência, a CD é Car, a menos que especificado em contrário. Uma vez por patamar, você pode escolher um presente no lugar de um poder de classe.",
      subAbilities: [
        {
          name: "Afinidade Elemental",
          description: " Você possui ligação com um tipo de elemento do mundo natural, entre água, fogo ou vegetação (escolha uma quando adquirir este presente). Seu atributo-chave para as magias a seguir é Carisma. Caso aprenda novamente qualquer uma delas, seu custo diminui em –1 PM.\n- Água: Você é ligado a lagos e rios. Provavelmente tem a pele e/ou os cabelos azulados. Você recebe deslocamento de natação igual ao seu deslocamento base e pode lançar as magias Criar Elementos (apenas água) e Névoa\n- Fogo: Você é ligado a calor e chamas. Provavelmente tem a pele e/ou os cabelos avermelhados. Você recebe redução de fogo 5 e pode lançar as magias Criar Elementos (apenas fogo) e Explosão de Chamas.\n- Vegetação. Você é ligado a bosques e florestas. Provavelmente tem a pele e/ou os cabelos esverdeados. Você pode atravessar terrenos difíceis naturais sem sofrer redução em seu deslocamento e pode lançar as magias Armamento da Natureza e Controlar Plantas."
        },
        {
          name: "Encantar Objetos",
          description: "Você pode gastar uma ação de movimento e 3 PM para tocar um item e colocar nele um encanto pertinente a sua escolha (por exemplo, se tocar uma arma, pode colocar um encanto de arma nela). O encanto não pode ter pré-requisitos e dura até o fim da cena ou até você usar este poder novamente."
        },
        {
          name: "Enfeitiçar",
          description: "Suas feições feéricas podem deslumbrar outros seres. Você pode lançar Enfeitiçar e usar seus aprimoramentos como se tivesse acesso aos mesmos círculos de magia que um arcanista de seu nível."
        },
        {
          name: "Invisibilidade",
          description: "Um poder comum entre duendes e responsável por boa parte do folclore confuso sobre eles (“Como assim você não viu aquela tartaruga alada falante que estava aqui agora há pouco?”). Você pode lançar Invisibilidade e usar seus aprimoramentos como se tivesse acesso aos mesmos círculos de magia que um arcanista de seu nível."
        },
        {
          name: "Língua da Natureza",
          description: "Você recebe +2 em Adestramento e Sobrevivência, e pode falar com animais e plantas (como o efeito da magia Voz Divina)."
        },
        {
          name: "Maldição",
          description: "Nem todos os poderes feéricos são fofos ou engraçados… Você pode gastar uma ação padrão e 3 PM para amaldiçoar uma criatura em alcance curto. A criatura tem direito a um teste de resistência. Se falhar, sofre o efeito da maldição. Se passar, fica imune a este presente por um dia. Para construir sua maldição, escolha qual resistência ela permite (entre Fortitude ou Vontade) e seu efeito (da lista abaixo). Uma vez feitas, essas escolhas não podem ser mudadas. A maldição é permanente, mas você pode cancelá-la como uma ação livre, e ela pode ser curada por Purificação com o aprimoramento de +7 PM. Além disso, você só pode manter uma maldição por vez (se quiser amaldiçoar uma nova criatura, precisa cancelar a maldição anterior). Com a permissão do mestre, você pode criar uma maldição personalizada, usando os efeitos abaixo como referência.\n- Apatia Profunda. A criatura fica alquebrada e frustrada.\n-Coração de Geleia. A criatura fica abalada e, na primeira vez que tentar fazer uma ação hostil em cada cena, deve repetir o teste de resistência. Se falhar, não consegue e perde sua ação.\n-Envelhecimento Súbito. A criatura fica fraca e lenta.\n-Loucura do Verão. No início de cada cena, a criatura deve repetir o teste de resistência. Se falhar, fica confusa.\n-Mil Verrugas. A vítima sofre –2 em Carisma e, na primeira vez em cada cena que outra criatura inicie seu turno em alcance curto dela, essa segunda criatura deve fazer um teste de Vontade. Se falhar, a atitude dela em relação à criatura amaldiçoada piora em uma categoria. Ser feio pode matar!\n-Ruína do Corpo. A criatura fica fatigada e vulnerável."
        },
        {
          name: "Mais Lá do que Aqui",
          description: "Você pode gastar uma ação padrão e 2 PM para fazer seu corpo, exceto por uma parte (como a cabeça ou uma cauda), desaparecer pela cena. Nesse estado, recebe camuflagem leve e +5 em Furtividade."
        },
        {
          name: "Metamorfose Animal",
          description: "Você pode se transformar em um tipo de animal. Escolha uma forma selvagem do druida, como ágil ou veloz. Você pode gastar uma ação completa e 3 PM para assumir essa forma, recebendo todos seus modificadores. Ao contrário de um druida, você pode falar e lançar magias mesmo em sua forma selvagem. Porém, você pode assumir apenas a forma escolhida, e apenas em sua versão básica."
        },
        {
          name: "Sonhos Proféticos",
          description: "Uma vez por cena, você pode gastar 3 PM para ter uma visão que, graças a sua natureza feérica, provavelmente se concretizará. Role 1d20. Até o fim da cena, você pode substituir o resultado do d20 de um teste realizado por uma criatura em alcance curto pelo resultado do dado que você rolou ao usar este presente."
        },
        {
          name: "Velocidade do Pensamento",
          description: "Em seu primeiro turno em cada cena, você pode gastar 2 PM para realizar uma ação padrão adicional. Se fizer isso, você pula seu turno na segunda rodada."
        },
        {
          name: "Visão Feérica",
          description: "Você recebe visão na penumbra e está permanentemente sob efeito da magia Visão Mística com o aprimoramento de enxergar criaturas e objetos invisíveis."
        },
        {
          name: "Voo",
          description: "Você possui asas ou alguma fonte de voo mágico. Consegue flutuar 1,5m acima do nível do chão com deslocamento igual ao seu deslocamento base +3m, o que permite que ignore terreno difícil e torna-o imune a dano por queda (a menos que esteja inconsciente). Você também pode voar, mas isso é cansativo: você gasta 1 PM por rodada para voar com deslocamento igual ao seu deslocamento base +6m."
        },
      ]
      },
      {
      name: "Passo 5: Limitações",
      description: "A natureza mágica e caótica dos duendes faz com que eles sejam poderosos — mas também lhes impõe várias limitações. Você recebe as habilidades a seguir.",
      subAbilities: [
        {
          name: "Aversão a Ferro",
          description: "Um material rígido e inflexível, o ferro é nocivo a duendes. Você sofre 1 ponto de dano adicional por dado de dano de ataques com armas de ferro e sofre 1d6 pontos de dano por rodada se estiver empunhando ou vestindo um item de ferro. Isso também se aplica a aço, que inclui ferro em sua composição. Na prática, duendes usam apenas armas de madeira ou de materiais especiais, como mitral."
        },
        {
          name: "Aversão a Sinos",
          description: "O badalar de um sino representa ordem e devoção, algo que faz mal a duendes. Se você escutar esse som, fica alquebrado e esmorecido até o fim da cena. No início de qualquer cena em um ambiente urbano no qual haja uma ou mais igrejas ou templos (o que inclui praticamente todas as aldeias e cidades do Reinado!), role 1d6. Em um resultado 1, você escutará um sino badalando em algum lugar."
        },
        {
          name: "Tabu",
          description: "Você possui um tabu — algo que nunca pode fazer (ou deixar de fazer). Crie seu tabu junto com o mestre. Em termos de regras, a esquisitice de seu tabu impõe uma penalidade de –5 em Diplomacia, Iniciativa, Luta ou Percepção, a sua escolha (um tabu que afete seu comportamento, por exemplo, impõe –5 em Diplomacia). Se você desrespeitar seu tabu, fica fatigado por um dia (mesmo que seja imune a essa condição). Nenhum efeito pode curar essa condição. Se no dia seguinte continuar desrespeitando o tabu, você fica exausto. Se no terceiro dia não mudar seu comportamento, você morre."
        },
      ]
      },
    ],
    attributeModifiers: [
      { description: "Conforme escolhas" }
    ],
    longevidade: " Duendes não seguem o ciclo natural. Sua longevidade varia de duende para duende.",
    devotos: "Allihanna, Hyninn, Nimb, Wynna.",
    extra: "Sonhos Malucos: \nSabe quando você tem um sonho maluco, no qual nada faz sentido? Alguns duendes são exatamente assim. O que não é de se estranhar — afinal, Nimb tem um dedo na criação das fadas. Se quiser emular essa esquisitice toda, você pode criar seu duende de forma aleatória. Para isso, role 1d3, 1d4, 2d6 e 3d12, todos ao mesmo tempo. Esses dados irão definir, respectivamente, sua natureza, tamanho, dois bônus de atributos e três poderes (se você rolar bônus de atributos ou poderes repetidos, role novamente). Você ainda recebe as três limitações de todos os duendes (veja o passo 5) e ainda precisa definir seu tabu junto com o mestre. Se criar seu duende de forma aleatória, você começa o jogo com +2 PM — um presente do Deus do Caos por sua ousadia.\n\nTabus de Duendes\nEm teoria, duendes podem ter qualquer tipo de tabu. Na prática, apenas os comportamentos mais esquisitos, absurdos e desprovidos de sentido surgem como tabus para esta raça peculiar. Aqui vão alguns exemplos.\n\n- Sempre remenda as roupas de qualquer mortal que esteja dormindo sob o mesmo teto que ele.\n- Come apenas carne crua.\n- Nunca pode ouvir um agradecimento.\n- Sempre entra em qualquer lugar de costas.\n- Não revela o próprio nome.\n- Compõe um pequeno poema para todos que encontra, descrevendo a morte de cada um.\n- Não pode ver crianças em noites de lua cheia.\n- Nunca senta em cadeiras.\n- Carrega sempre consigo um pote fechado. Diz que ali dentro está seu coração.\n- Usa sapatos muito pequenos e reclama de dor nos pés o tempo todo. Fica enfurecido se alguém sugerir ou oferecer sapatos diferentes.\n- Age como se estivesse paralisado se qualquer quantidade de sal tocar sua pele.\n- Um dia por semana, atende por um nome diferente e demonstra personalidade um pouco diferente. Diz não lembrar de seu outro nome.\n- Varre qualquer cômodo onde esteja.\n- Tem pavor do próprio reflexo.\n- Nunca pode aceitar um favor sem pagar pelo menos uma moeda.\n- Ao passar na frente de qualquer templo, cobre os olhos com uma venda.\n- Rouba um garfo de qualquer casa na qual entre.\n- Precisa atravessar todos os espinheiros que encontra em seu caminho.\n- Sempre responde uma pergunta com outra pergunta.\n- Não pode falar a verdade durante um dia inteiro por mês. Esse dia varia a cada mês. Não pode avisar ninguém sobre a chegada desse dia, ou sobre este tabu.\n- Em intervalos de tempo aleatórios, lembra-se de que está atrasado para um compromisso importante e corre para longe, sumindo por algumas horas.\n- Não pode olhar pessoas feridas nos olhos."
  },
  { id: "Eiradaan",
    name: "Eiradaan",
    origin: "Herois de Arton",
    image: "/racas/eiradaan.png",
    description: "Seres féericos ancestrais, os eiradaan foram criados pelo Panteão para proteger Vitalia, o Reino de Lena, de todo o mal da Criação, e chegaram a Arton após um evento que trouxe grande tristeza à Deusa da Vida. Não há registros acurados sobre o que teria exatamente acontecido; sabe-se apenas que os eiradaan falharam em sua tarefa sagrada, sendo expulsos de seu lar divino.\nEm Arton, os eiradaan se refugiaram nas florestas mais densas e profundas. Lendas dizem que, nesses locais secretos, ergueram reinos mágicos que governam conforme seus caprichos. De fato, muitos nobres na corte de Thantalla-Dhaedelin, a Rainha da Pondsmânia, são eiradaan.\nFisicamente, o eiradaan lembra um elfo, com as mesmas orelhas pontiagudas, olhos amendoados e traços delicados. Mas seu corpo ostenta a exuberância do mundo natural, com galhadas ramificando-se na cabeça. Nos olhos, exibe grande inteligência, mas também certo resquício de tristeza profunda.\nEiradaan entregam-se a longos períodos de melancolia, ou então buscam se manter ocupados para afastar a tristeza (mas nunca se dedicam a um mesmo projeto por muito tempo). Apesar de seu poder mágico fenomenal, eiradaan ainda são fadas: vulneráveis a emoções fortes, tornando-se perigosos quando algo desperta sua antiga mágoa.\nEntre os eiradaan, muitos são arcanistas, mas também há nobres e cavaleiros — em sua maioria, atuam como guardiões e soldados de elite da Rainha das Fadas. Esses são especialmente imponentes e dignos, vivendo conforme códigos e tabus de honra e glória, duelando (entre si ou com mortais) e protegendo locais sagrados. Suas montarias são grandes gamos celestiais presenteados por Allihanna; dizem que a deusa, às vezes, também oferta essas montarias sagradas a outros devotos valorosos.\nAlguns eiradaan aceitam acompanhar grupos de aventureiros, seja para aplacar a melancolia ancestral, seja para procurar pistas sobre o mistério de seu banimento divino.",
    abilities: [
      {
      name: "Essência Feérica",
      description: "Você é uma criatura do tipo espírito, recebe visão na penumbra e pode falar com animais livremente.",
    },
    {
      name: "Magia Instintiva",
      description: "Você pode usar Sabedoria no lugar de seu atributo-chave de magias arcanas e Misticismo. Além disso, quando lança uma magia, você recebe +1 PM para gastar em seus aprimoramentos (não cumulativo com outros efeitos que fornecem PM para aprimoramentos, como bolsa de pó).",
    },
    {
      name: "Sentidos Místicos",
      description: "Você está sempre sob o efeito básico da magia Visão Mística.",
    },
    {
      name: "Canção da Melancolia",
      description: "Quando faz um teste de Vontade contra efeitos mentais, você rola dois dados e usa o pior resultado.",
    },
    ],
    attributeModifiers: [
      { attribute: "sab", modifier: 2 },
      { attribute: "car", modifier: 1 },
      { attribute: "for", modifier: -1 }
    ],
    longevidade: "x5.",
    devotos: "Allihanna, Lena, Thyatis, Wynna.",
  },
  { id: "Galokk",
    name: "Galokk",
    origin: "Herois de Arton",
    image: "/racas/galokk.png",
    description: "A Era de Megalokk foi um período de violência e carnificina, dominado por feras colossais. Khalmyr, então líder do Panteão, pôs fim a essa época terrível confinando essas criaturas medonhas a lugares remotos, permitindo à vida natural florescer. Enfurecido pelo domínio dos povos civilizados, o Deus dos Monstros criou os gigantes, raças humanoides, mas monstruosas, que assolam Arton.\nGigantes são os humanos de Megalokk. São opostos aos filhos de Valkaria por serem estagnados: não buscam, não evoluem, não ambicionam. A Deusa da Ambição os despreza, não teve nenhuma participação em sua gênese. Ou teve? Xamãs do Deus dos Monstros provocam, gargalham que ele derrotou a deusa em um combate brutal e a forçou a partilhar a humanidade com Megalokk. Devotos de Valkaria renegam tal absurdo, mas a existência dos galokk pode ser evidência de que a Deusa da Ambição teve, sim, algum envolvimento na origem desses monstros.\nTambém chamados de meios-gigantes, galokk não são uma raça ou um povo. Não surgem de cruzamentos entre humanos e gigantes, mas de formas não naturais: nascem em famílias humanas, mas crescem muito mais do que o normal. Outros são devotos de Megalokk, recompensados e transformados por aprazê-lo. Outros ainda são vítimas de acidentes alquímicos ou maldições.\nApós a manifestação do poder de Megalokk, os galokk podem chegar a três metros de altura, grandes como ogros. Diferente desses, contudo, seus corpos têm proporções humanas, mas são duros feito rocha.\nMeios-gigantes raramente encontram lugar em cidades feitas para seres menores. Também não existem em número suficiente para formar suas próprias comunidades. Muitos acabam como capangas, guarda-costas, gladiadores ou soldados. Mas existem aqueles que desafiam suas naturezas e adotam carreiras inesperadas como arcanistas, bardos e inventores. Afinal, galokk são gigantes… mas também humanos.",
    abilities: [
      {
      name: "Força dos Titãs",
      description: "Quando acerta um ataque corpo a corpo ou de arremesso, você pode gastar 1 PM. Se fizer isso, sempre que rolar o resultado máximo em um dado de dano da arma, role um dado extra, até um limite de dados extras igual à sua Força.",
    },
    {
      name: "Meio-Gigante",
      description: " Você é uma criatura do tipo humanoide (gigante). Seu tamanho é Grande e você pode usar Força como atributo-chave de Intimidação.",
    },
    {
      name: "Infância entre os Pequenos",
      description: "Você se torna treinado em uma perícia a sua escolha.",
    },
    ],
    attributeModifiers: [
      { attribute: "for", modifier: 1 },
      { attribute: "con", modifier: 1 },
      { description: "Escolha +1 em um atributo" },
      { attribute: "car", modifier: -1 }
    ],
    longevidade: "Normal.",
    devotos: "Allihanna, Arsenal, Megalokk.",
  },
  { id: "Meio-Elfo",
    name: "Meio-Elfo",
    origin: "Herois de Arton",
    image: "/racas/Meio-Elfo.png",
    description: "Após a queda de Lenórienn e a dispersão dos elfos por Arton, muitos deles se viram obrigados a conviver nos reinos humanos e se misturar com outras raças. O orgulho e a arrogância ancestrais deram lugar a uma nova realidade, em que tais sentimentos foram esquecidos, enterrados ou, pelo menos, disfarçados.\nA interação com outras raças despertou nos elfos uma gama diversa de sentimentos. Alguns nutrem ódio profundo em seus corações. Outros descobriram nos humanos um povo apaixonante, intenso, que vive cada momento. E há aqueles que, como servos ou escravos, foram silenciados e obrigados a ocultar suas emoções. Assim, por amor ou resignação, humanos e elfos cruzam seus destinos, dando origem aos meios-elfos.\nÉ possível que existam meios-elfos desde a chegada dos próprios elfos a Arton, mais de um milênio atrás. Contudo, ficaram mais comuns apenas nas últimas décadas. Atualmente já estão se tornando mais numerosos que os elfos “puros”, sendo agora a norma, não a exceção.\nEmbora elfos e humanos sejam parecidos fisicamente, os meios-elfos são um meio-termo. Têm a mesma altura e peso dos humanos, mas também olhos amendoados, orelhas pontudas e traços delicados. Sua cor de pele pode variar do escuro ao albino, passando por todos os intermediários. São mais robustos que os elfos e, como seus pais humanos, podem desenvolver barba.\nTolerantes por natureza, meios-elfos convivem bem com indivíduos de todas as raças, embora às vezes enfrentem o preconceito, principalmente por parte de elfos puros, que veem neles um sinal de decadência. São mais bem recebidos entre os humanos, devido a sua beleza e natureza amigável.\nMuitos, no entanto, não se sentem à vontade com nenhum povo. Assim, aventuram-se — não em busca de tesouros, fama ou renome, mas de sua própria identidade e seu lugar em Arton. Muitos abraçam as artes e se tornam bardos, viajando e coletando histórias. Bucaneiros, clérigos, druidas, guerreiros e ladinos também são comuns. E vários acabam como arcanistas, devido à natureza mágica de seus parentes élficos.",
    abilities: [
      {
      name: "Ambição Herdada",
      description: "Você recebe um poder geral ou poder único de origem a sua escolha.",
    },
    {
      name: "Entre Dois Mundos",
      description: "Você recebe +1 em perícias baseadas em Carisma.",
    },
    {
      name: "Sangue Élfico",
      description: "Você recebe visão na penumbra e +1 ponto de mana a cada nível ímpar (incluindo o 1º). Além disso, é considerado um elfo para efeitos relacionados a raça.",
    }
    ],
    // Modificadores FIXOS para Anão
    attributeModifiers: [
      { attribute: "int", modifier: 1 },
      { description: "Escolha +1 em dois atributos exceto constituição" }
    ],
    longevidade: "x2",
    devotos: "Qualquer",
  },
  { id: "Sátiro",
    name: "Sátiro",
    origin: "Herois de Arton",
    image: "/racas/Sátiro.png",
    description: "Sátiros são humanoides feéricos de baixa estatura com tronco, cabeça e braços humanos, mas também chifres recurvados, pele coberta de pelagem castanha e pernas de bode, com cascos. Muitos carregam um arco às costas e uma aljava de flechas na cintura, sendo essa a arma preferida da raça. Quase todos usam cavanhaque e trazem no rosto um sorriso divertido, mas também selvagem.\nDiferente de outras fadas, sátiros costumam ter aparência masculina — embora existam exceções. São bem-humorados, joviais, apreciadores dos prazeres da vida: comida, bebida, dança e romance… especialmente romance. Parecem motivados puramente pela busca da próxima diversão, assim que descansam da anterior. E, infelizmente para os demais povos, nem todas as diversões de um sátiro são inofensivas.\nSátiros costumam ser arqueiros exímios, apreciando caçar por esporte; muitos se contentam apenas com pássaros ou coelhos, enquanto os mais devassos flecham humanos e outras raças, para seu prazer perverso. Felizmente para a vítima perseguida, existe uma chance certa de escapar: basta evitar o caçador até que ele fique cansado e perca o interesse. Preguiçosos, sátiros nunca se esforçam muito para alcançar coisa alguma.\nAssim, quando indispostos a caçadas cansativas, sátiros muitas vezes preferem enfeitiçar suas vítimas com música de flauta ou harpa — que eles utilizam para seduzir interesses românticos ou fazer adormecer viajantes para roubar seus pertences. Com seus sentidos aguçados e sua agilidade natural, é simples para um sátiro se aproximar sem ser percebido.\nQuando forçados a lutar, sátiros usam arco e flechas; em combate corpo a corpo, podem contar com a cabeçada poderosa. Mas é possível negociar com sátiros: eles conhecem bem as regiões onde vivem, podendo apontar o caminho para qualquer lugar. Contudo, só aceitam fazer isso quando são derrotados em alguma disputa, ou subornados com algo que apreciem.\nO sátiro que escolhe viver em uma comunidade humana é extremamente raro — seus modos desordeiros não combinam com a vida em sociedade. Mas há aqueles que moderam (um pouco) seu comportamento indisciplinado e acabam unidos a grupos de aventureiros, considerando cada aventura uma grande diversão. Quase todos os sátiros se tornam caçadores ou ladinos, embora outros insistam em seguir os caminhos mais inesperados ou impróprios, como clérigos, inventores, paladinos e até nobres.",
    abilities: [
      {
      name: "Festeiro Feérico",
      description: "Você é uma criatura do tipo espírito, recebe visão na penumbra e +2 em Atuação e Fortitude.",
    },
    {
      name: "Instrumentista Mágico",
      description: "Se estiver empunhando um instrumento musical, você pode lançar as magias Amedrontar, Enfeitiçar, Hipnotismo e Sono (atributo-chave Carisma). Caso aprenda novamente uma dessas magias, seu custo diminui em –1 PM.",
    },
    {
      name: "Marrada",
      description: "Você possui uma arma natural de marrada (dano 1d6, crítico x2, impacto). Uma vez por rodada, quando usa a ação agredir para atacar com outra arma, pode gastar 1 PM para fazer um ataque corpo a corpo extra com a marrada.",
    },
    {
      name: "Pernas Caprinas",
      description: "Seu deslocamento é 12m e você pode usar Destreza como atributo-chave de Atletismo (em vez de Força)."
    }
    ],
    attributeModifiers: [
      { attribute: "car", modifier: 2 },
      { attribute: "des", modifier: 1 },
      { attribute: "sab", modifier: -1 }
    ],
    longevidade: "Normal.",
    devotos: "Allihanna, Hyninn, Marah, Nimb, Wynna.",
  },
  
  
  
  
  
  
];