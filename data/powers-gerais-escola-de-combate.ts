import { Power } from "@/types/power";

export const powersGeraisEscola: Power[] = [
  { id: "Caminho Pacificador",
    name: "Caminho Pacificador",
    description: "Dentro da igreja de Lena, os pacificadores são conhecidos como o braço militar da igreja. São raros, incluindo entre seus membros principalmente paladinos da Deusa da Vida e mercenários arrependidos resgatados de campos de batalha. Usam seu conhecimento da guerra para trazer a paz. Você recebe +5 em testes para fazer manobras com ataques desarmados. Além disso, não sofre penalidades no ataque quando faz um ataque desarmado sob o efeito de Combate Defensivo.",
    prerequisite: "Ataque Piedoso, Combate Defensivo, Estilo Desarmado (ou Briga).",
    origin: "Dragão Brasil - 190"
  },
  { id: "Cheiro do Medo",
    name: "Cheiro do Medo",
    description: "Entre os duyshidakk, o mundo que deveria ser não é um objetivo, é um modo de vida. Essa filosofia se traduz em uma escola de combate extremamente pragmática, voltada para se aproveitar de qualquer vantagem e terminar lutas o mais rápido possível. Você aumenta em um passo o dano dos seus ataques desarmados no primeiro turno de um combate. Além disso, você recebe +5 em ataques contra oponentes vulneráveis, caídos ou sob um efeito de medo.",
    prerequisite: "treinado em iniciativa, Estilo Desarmado (ou Briga), Presença Aterradora, Reflexos de Combate.",
    origin: "Dragão Brasil - 190"
  },
  { id: "Coração da Montanha",
    name: "Coração da Montanha",
    description: "Os anões de Doherimm são conhecidos por sua maestria de machados e martelos. Porém, na longa guerra contra os trolls nobres, às vezes os valorosos filhos de Khalmyr e Tenebra precisavam lutar sem suas ferramentas preferidas. O último recurso de um anão precavido, quando afastado da disciplina de sua unidade e das suas armas ancestrais, são seus punhos duros como pedra e sua força de vontade inquebrantável, nascida da teimosia dos longevos. Você recebe +2 no dano dos seus ataques desarmados quando está com metade dos seus pontos de vida ou menos. Além disso, quando faz um ataque desarmado contra um oponente que não esteja adjacente a nenhum aliado seu, você recebe redução de dano 10 contra aquele oponente.",
    prerequisite: "Estilo Desarmado (ou Briga), Vitalidade, Vontade de Ferro.",
    origin: "Dragão Brasil - 190"
  },
  { id: "Escudo da Luz",
    name: "Escudo da Luz",
    description: "Os cavaleiros da luz prezam suas espadas como representantes de seu dever, especialmente quando são relíquias de Khalmyr. Depois da Guerra Artoniana, porém, muitos membros da ordem têm estudado um estilo de combate alternativo, baseado apenas no uso do escudo e das mãos nuas. Aumente em um passo o dano do seu escudo quando fizer um ataque com escudo no mesmo turno que tiver acertado um ataque desarmado. Além disso, você pode arremessar seu escudo como se fosse uma arma de arremesso com alcance curto. Quando ataca com seu escudo dessa forma, você pode gastar 1 PM. Se fizer isso, após o ataque o escudo ricocheteia e volta para sua mão (pegá-lo é uma reação).",
    prerequisite: "Ataque com Escudo, Estilo de Arma e Escudo, Estilo Desarmado (ou Briga).",
    origin: "Dragão Brasil - 190"
  },
  { id: "Folha no Vento",
    name: "Folha no Vento",
    description: "A tranquilidade que imperava no auge de Lenórienn levou ao desenvolvimento de uma série de artes marciais. Muitas foram inspiradas na observação dos fenômenos da natureza. A escola da Folha no Vento adota esses princípios, cruzando o ar com velocidade variável e passando despercebido por seus inimigos. Você recebe +5 em Acrobacia. Além disso, quando usa Acrobacia com sucesso para passar por um inimigo, esse inimigo é considerado desprevenido contra seu próximo ataque desarmado.",
    prerequisite: "treinado em Acrobacia, Acrobático, Estilo Desarmado (ou Briga), Reflexos de Combate.",
    origin: "Dragão Brasil - 190"
  },
  { id: "Garra do Dragão",
    name: "Garra do Dragão",
    description: "Muito comum em Khubar, nas Montanhas Uivantes e em Sckharshantallas, esse estilo de luta emula o poder de um dragão através do combate desarmado. Seus usuários formam garras com as mãos e conseguem, com ferocidade e pujança inigualáveis, despedaçar seus oponentes como se estivessem armados. Você pode causar dano por corte ou perfuração em vez de impacto com seus ataques desarmados. Além disso, quando faz um ataque desarmado com Ataque Poderoso, sua margem de crítico e seu multiplicador de crítico aumentam em 1.",
    prerequisite: "Ataque Poderoso, Estilo Desarmado (ou Briga), Foco em Arma (ataque desarmado).",
    origin: "Dragão Brasil - 190"
  },
  { id: "Gladiador Imperial",
    name: "Gladiador Imperial",
    description: "Os combatentes da arena de Valkaria são muito diversos entre si, mas lutam para animar o público e obter glórias, acima e além da vitória no ringue. Gostam de fazer lutas longas, desferir golpes dramáticos e esquivar de objetos arremessados pela audiência. Você pode fazer um teste de Atuação (CD 20) como uma ação de movimento para fazer uma firula e incitar um público que já esteja a seu favor. Caso tenha sucesso, seus bônus por Torcida são dobrados enquanto o público estiver ao seu favor ou até o final da cena, o que vier primeiro. Além disso, quando usa Surto Heróico, você recebe +2 em testes de ataque e rolagens de dano com quaisquer ataques realizados durante a ação concedida pelo Surto. Finalmente, você recebe +5 na Defesa contra armas de arremesso (incluindo as improvidas, como tomates).",
    prerequisite: "treinado em Atuação, Esquiva, Torcida, Surto Heroico.",
    origin: "Dragão Brasil - 190"
  },
  { id: "Lâmina da Lua",
    name: "Lâmina da Lua",
    description: "Uma das ordens mais temidas de Arton são os Garras de Tenebra, conhecidos por perseguir elfos e matá-los como oferenda à Mãe Noite. Seu estilo de luta particular envolve ataques sequenciais vindos das sombras. Você recebe +5 em rolagens de dano contra oponentes desprevenidos. Caso você faça mais de um ataque como parte de uma ação agredir contra um alvo desprevenido, todos esses ataques considerarão o alvo desprevenido.",
    prerequisite: "treinado em Furtividade, Acuidade com Arma, Estilo de Duas Armas (ou Ambidestria), Esquiva.",
    origin: "Dragão Brasil - 190"
  },
  {
    id: "Siroco Eterno",
    name: "Siroco Eterno",
    description: "O modo de vida de muitos dos povos do Deserto da Perdição está intrinsecamente ligado à devoção a Azgher. O Deus Sol é tão bondoso quanto severo, ensinando que seus devotos se comportem da mesma forma. Uma de suas dádivas é o milagre de envolver uma espada em chamas. Ao longo de gerações, isso foi aprimorado em uma dança rodopiante, mortífera com ou sem espada. Você pode usar Espada Solar nos seus ataques desarmados. Quando causa dano de fogo a um alvo com um ataque corpo a corpo, você recebe +5 na Defesa contra aquele alvo até o início do seu próximo turno.",
    prerequisite: "treinado em Sobrevivência, Espada Solar, Estilo Desarmado (ou Briga), Estilo de Duas Armas (ou Ambidestria).",
    origin: "Dragão Brasil - 190"
  },
  {
    id: "Tigre Branco Devora o Céu",
    name: "Tigre Branco Devora o Céu",
    description: "A nova geração de artistas marciais de Tamu-ra parece menos ligada à tradição do que seus ancestrais. Mesclar combate desarmado com a arte da espada não é novidade, mas atacar a própria espada para aumentar o impacto é visto como quase uma heresia. Essa escola já foi responsável pela destruição de algumas relíquias do Império de Jade, mas seus usuários costumam ser vitoriosos. Quando acerta um ataque com katana, você pode gastar 1 PM para causar dano adicional igual ao seu ataque desarmado. Além disso, quando acerta dois ataques desarmados na mesma rodada, você pode gastar 1 PM para fazer um ataque com katana. Caso você obtenha um resultado 1 com um ataque de katana enquanto usa essa escola, sua arma se quebra.",
    prerequisite: "proficiente com katana, Atlético, Estilo Desarmado, Estilo de Uma Mão.",
    origin: "Dragão Brasil - 190"
  }

];