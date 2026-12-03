"use client";

import Link from "next/link";
import { useState, useMemo, useRef } from "react";
import { GameClass, ClassAbility } from "@/types/class";
import { getOriginGroup } from "@/types/power";
import { classes } from "@/data/classes";
import ThemeToggle from "@/components/ThemeToggle";
import {
  FOCUS,
  READING_TEXT,
  RULE_LINK,
  Corners,
  SectionTitle,
  Paragraphs,
  EndFlourish,
  PageTitle,
  CatalogToolbar,
  ResultsHeading,
  EmptyResults,
  RpgCard,
  OriginSeal,
  ModalShell,
  ModalTitle,
  SectionTabs,
  RulesModal,
  useRulesModal,
  useScrollSpy,
  useCenterInStrip,
  useItemLink,
  SiteHeader,
  SiteFooter,
  type RuleChapter,
} from "@/components/Grimorio";

function WizardGlyph({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="40"
      height="40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M4 20l6-15 2 4 2-4 6 15" />
      <path d="M9 9l3 2 3-2" />
      <circle cx="12" cy="5.5" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

/* ---------- Progressão: liga os nomes da tabela às habilidades ---------- */

// Divide "Magias (1º círculo), poder de mago" em partes, preservando os separadores
// originais (índices pares = trecho, ímpares = separador) para o texto sair idêntico.
function splitAbilityList(text: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === "(") depth++;
    else if (ch === ")") depth = Math.max(0, depth - 1);
    else if (ch === "," && depth === 0) {
      let j = i + 1;
      while (j < text.length && text[j] === " ") j++;
      parts.push(text.slice(start, i));
      parts.push(text.slice(i, j));
      start = j;
      i = j - 1;
    }
  }
  parts.push(text.slice(start));
  return parts;
}

function normalizeName(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\([^)]*\)/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => (word.length > 3 ? word.replace(/s$/, "") : word))
    .join(" ");
}

function findAbilityIndex(token: string, abilities: ClassAbility[]): number {
  const t = normalizeName(token);
  if (!t) return -1;
  const exact = abilities.findIndex((a) => normalizeName(a.name) === t);
  if (exact >= 0) return exact;
  return abilities.findIndex((a) => {
    const n = normalizeName(a.name);
    return n.length >= 5 && t.startsWith(n + " ");
  });
}

// Primeiro nível em que cada habilidade aparece na tabela de progressão
function firstLevels(cls: GameClass): Record<number, number> {
  const map: Record<number, number> = {};
  for (const row of cls.levelProgression) {
    const parts = splitAbilityList(row.abilities);
    for (let i = 0; i < parts.length; i += 2) {
      const idx = findAbilityIndex(parts[i], cls.abilities);
      if (idx >= 0 && map[idx] === undefined) map[idx] = row.level;
    }
  }
  return map;
}

// "20 + Constituição" -> número em destaque + complemento menor
function splitStat(value: string): { lead: string; rest: string } {
  const match = value.match(/^\s*(\d+)\s*(.*)$/);
  if (!match) return { lead: value, rest: "" };
  return { lead: match[1], rest: match[2] };
}

const TIERS: { from: number; to: number; label: string; bar: string; text: string }[] = [
  { from: 1, to: 4, label: "Iniciante", bar: "border-l-amber-900/35", text: "text-amber-950/75" },
  { from: 5, to: 10, label: "Veterano", bar: "border-l-[rgb(var(--gilt-rgb))]", text: "text-[rgb(var(--gilt-rgb))]" },
  { from: 11, to: 16, label: "Campeão", bar: "border-l-red-700", text: "text-heading" },
  { from: 17, to: 20, label: "Lenda", bar: "border-l-purple-500", text: "text-purple-500" },
];
const tierFor = (level: number) => TIERS.find((t) => level >= t.from && level <= t.to) ?? TIERS[0];

const CHAPTERS: RuleChapter[] = [
  {
    id: "escolhendo",
    chip: "Escolhendo",
    title: "Escolhendo sua Classe",
    content: () => (
      <p>A classe é a característica mais importante de um personagem e define que papel você terá no grupo de aventureiros. Tormenta20 contém quatorze classes. A tabela a seguir traz um resumo das classes, com uma descrição curta, sugestão de atributo principal, e PV, PM e perícias iniciais.</p>
    ),
  },
  {
    id: "caracteristicas",
    chip: "Características",
    title: "Características das Classes",
    content: () => (
      <p>Sua classe define seus pontos de vida e pontos de mana, quais perícias são treinadas e quais os tipos de armas e armaduras que você sabe usar (além de armas simples e armaduras leves, que todos os personagens sabem usar).</p>
    ),
  },
  {
    id: "habilidades-e-poderes",
    chip: "Habilidades e Poderes",
    title: "Habilidades e Poderes de Classes",
    content: () => (
      <p>Você começa o jogo com todas as habilidades do 1º nível da sua classe. Todas as classes possuem uma habilidade “Poder” (Poder de Arcanista, Poder de Bárbaro, Poder de Bardo...) que permite que você escolha um poder de uma lista. Alguns poderes têm pré-requisitos. Para escolhê-los e usá-los, você deve possuir todos os requerimentos mencionados. Você pode escolher um poder no nível em que atinge seus pré-requisitos. A menos que especificado o contrário, você não pode escolher um mesmo poder mais de uma vez. Você sempre pode substituir um poder de classe por um poder geral. Para outros propósitos, poderes funcionam como habilidades. Poderes que aumentam o custo em PM de uma magia são poderes de aprimoramento.</p>
    ),
  },
  {
    id: "subindo-de-nivel",
    chip: "Subindo de Nível",
    title: "Subindo de Nível",
    content: (go) => (
      <>
        <p>Quando acumula XP suficiente você sobe de nível. Quando isso acontece, você ganha três benefícios, seus PV e PM aumentam de acordo com a sua classe. Some sua Constituição aos PV que ganha por nível (mas você sempre ganha pelo menos 1 PV ao subir de nível). Você ganha todas as habilidades do nível alcançado. Consulte a página da sua classe para saber quais. E por fim, seu bônus em perícias é igual à metade do seu nível. Assim, a cada nível par (2º, 4º, 6º etc.) ele aumenta em +1. Isso representa o fato de que heróis experientes se tornam mais capazes. Você usa o número antes da barra para perícias treinadas e o número depois da barra para perícias não treinadas.</p>
        <p className="text-heading italic">
          Mais informações sobre{" "}
          <button type="button" onClick={() => go("patamares")} className={RULE_LINK}>Patamares</button>
          {" "}e{" "}
          <button type="button" onClick={() => go("multiclasse")} className={RULE_LINK}>Multiclasses</button>
          {" "}estão no final da página.
        </p>
      </>
    ),
  },
  {
    id: "multiclasse",
    chip: "Multiclasse",
    title: "Multiclasse",
    content: () => (
      <>
        <p>Quando sobe de nível, você pode escolher outra classe. Essa opção é conhecida como multiclasse e fornece mais versatilidade, em troca de poder bruto. O qareen Zaled Rayeder, um arcanista de 3º nível, encontra um propósito para seus dons mágicos selvagens na ordem de Khalmyr, o Deus da Justiça. Ao subir para o 4º nível, escolhe um nível de paladino, tornando-se um arcanista 3/paladino 1. Zaled terá as habilidades de um arcanista de 3º nível e de um paladino de 1º nível.</p>
        <div className="space-y-4 pl-4 sm:pl-5 border-l-2 border-[rgb(var(--gilt-rgb))]/40">
          <p><span className="text-heading font-semibold">Pontos de Vida:</span> Quando você ganha o primeiro nível em uma nova classe, ganha os PV de um nível subsequente, não do primeiro. Zaled ganha 5 PV pelo primeiro nível de paladino, não 20.</p>
          <p><span className="text-heading font-semibold">Pontos de Mana:</span> Some os PM fornecidos por cada classe para determinar seu montante total.</p>
          <p><span className="text-heading font-semibold">Perícias & Proficiências:</span> Quando você ganha o primeiro nível em uma nova classe, não ganha as perícias treinadas ou proficiências da nova classe.</p>
          <p><span className="text-heading font-semibold">Níveis de Classe e de Personagem:</span> Nível de classe são níveis numa classe específica. Já seu nível de personagem é a soma dos níveis de todas as suas classes. Zaled é um arcanista de 3º nível, um paladino de 1º nível e um personagem de 4º nível (a soma dos dois).</p>
        </div>
      </>
    ),
  },
  {
    id: "patamares",
    chip: "Patamares",
    title: "Patamares de Jogo",
    content: () => (
      <>
        <p>As classificações abaixo fornecem uma noção da escala de poder dos personagens e afetam certas habilidades.</p>
        <div className="space-y-4">
          <p className="pl-4 border-l-2 border-amber-900/30"><span className="text-amber-950 font-semibold">Iniciante (1º ao 4º nível):</span> Aventureiro novato, envolvido em missões locais, como proteger vilas do ataque de bandidos e escoltar caravanas.</p>
          <p className="pl-4 border-l-2 border-amber-700/50"><span className="text-amber-700 font-semibold">Veterano (5º ao 10º nível):</span> Neste patamar, o herói presta serviços importantes a nobres e líderes de guildas.</p>
          <p className="pl-4 border-l-2 border-red-800/60"><span className="text-heading font-semibold">Campeão (11º ao 16º nível):</span> Já famoso por suas façanhas, o aventureiro trabalha para monarcas e enfrenta grandes vilões e monstros terríveis.</p>
          <p className="pl-4 border-l-2 border-purple-500/60"><span className="text-purple-500 font-semibold">Lenda (17º ao 20º nível):</span> Entre os mais poderosos de Arton, o herói lida com perigos que ameaçam todo o mundo... Ou mesmo toda a realidade!</p>
        </div>
      </>
    ),
  },
  {
    id: "classes-variantes",
    chip: "Variantes",
    title: "Classes Variantes",
    content: () => (
      <>
        <p>As classes de Tormenta20 são versáteis, típicas e abrangentes. Representam a grande maioria dos aventureiros de Arton — são classes básicas.</p>
        <p>Contudo, existem outros tipos de aventureiros. Heróis que se dedicam a um aspecto específico de seu caminho, abrindo mão de conhecimentos, habilidades e poderes genéricos. Suas personalidades não se adaptam ao treinamento “comum”. Eles procuram se concentrar em áreas e tarefas específicas. Adotam classes variantes.</p>
        <p>Classes variantes são modificações de suas versões básicas; as características e habilidades descritas aqui substituem as da classe básica (aquelas não listadas não fazem parte da variante). Exceto por isso, a classe variante funciona como sua contraparte básica: usa a mesma lista de poderes e serve para cumprir quaisquer pré-requisitos que exijam a classe básica. Não é possível fazer multiclasse entre uma classe básica e uma de suas variantes — para todos os efeitos, ambas são a mesma classe.</p>
        <p>A escolha por uma classe variante deve ser feita na criação do personagem ou ao alcançar o 1º nível da classe. Uma vez feita, não pode ser mudada. Nesta página, serão as classes representadas por <span className="font-semibold italic">&quot;Nome da Classe (Classe Base)&quot;</span>.</p>
      </>
    ),
  },
  {
    id: "classes-divinas",
    chip: "Classes Divinas",
    title: "Classes Divinas",
    content: () => (
      <>
        <p>O livro básico Tormenta20 descreve as classes básicas dedicadas aos deuses (clérigo, druida e paladino) em termos gerais. Em Deuses, foi adicionado descrições específicas para personagens dessas classes — e também do novo frade — dedicadas para cada divindade. Esse conteúdo estará como &quot;Regras Especiais & Notas&quot; na página dessas classes.</p>
        <div className="space-y-4 pl-4 sm:pl-5 border-l-2 border-[rgb(var(--gilt-rgb))]/40">
          <p><span className="text-heading font-semibold">Indumentária:</span> Vestimenta típica para o devoto. Usar outras vestes não viola as Obrigações & Restrições, mas pode influenciar testes sociais com outros devotos da mesma divindade.</p>
          <p><span className="text-heading font-semibold">Fundamentalistas:</span> Enquanto um devoto normal às vezes questiona sua divindade, até mesmo desafiando-a, o fundamentalista é um seguidor extremo de seus ideais, beirando o fanatismo. Ele acredita que outros devotos são infiéis, que sua igreja tem sido liberal e tolerante demais! Não apenas segue as Obrigações & Restrições padrão à risca, mas também adota dogmas muito mais rígidos. A recompensa divina por tamanha lealdade é maior, assim como o castigo por falhar em cumprir essa doutrina severa.</p>
          <p>Um fundamentalista recebe um poder concedido adicional, mas, além das Obrigações & Restrições de sua divindade, deve seguir também seus dogmas. Se violar qualquer deles, perde seus pontos de mana e habilidades de classe divina, só podendo recuperá-los a partir do próximo dia (habilidades são recuperadas após um descanso). Se violar obrigações ou dogmas de novo na mesma aventura, só pode recuperar os PM e habilidades após cumprir uma penitência — que deve ser imposta por outro fundamentalista do mesmo deus. Além disso, fundamentalistas usam apenas a arma favorita de sua divindade. Utilizar qualquer outra arma configura violação de seus dogmas.</p>
          <p className="italic text-amber-900/70 text-base">Note que alguns dogmas fundamentalistas os tornam inviáveis como personagens jogadores, servindo melhor a NPCs.</p>
          <p><span className="text-heading font-semibold">Outros Fundamentalistas:</span> Quase todos os fundamentalistas em Arton são clérigos, druidas, frades e paladinos: essas são as classes mais próximas dos deuses. São os “mais devotos dos devotos”, por assim dizer. Por isso, embora existam devotos de outras classes, fundamentalistas são muitíssimo raros — mas não impossíveis. É o proverbial leigo que “ensina o evangelho ao vigário”, considera os clérigos frouxos e tolerantes, acredita saber mais sobre sua religião que o próprio sumo-sacerdote! Quase todos são simples fanfarrões — mas, algumas vezes, os deuses decidem retribuir seu fervor com milagres reais.</p>
          <p>Um devoto fundamentalista que não seja clérigo, druida, frade ou paladino pode escolher seu dogma entre essas classes, conforme a afinidade. Por exemplo, um guerreiro devoto fundamentalista de Azgher pode adotar o dogma do clérigo (atacar e destruir devotos de Tenebra) ou do paladino (idem, e também atacar e destruir necromantes e mortos-vivos). O benefício mecânico é o mesmo (um poder concedido a mais), bem como a punição por violações. Dogmas de paladinos tendem a ser mais rigorosos, mas o jogador pode escolhê-los como desafio de interpretação.</p>
        </div>
      </>
    ),
  },
  {
    id: "mais-de-uma-divindade",
    chip: "Mais de uma divindade?",
    title: "“Posso servir a mais de uma divindade?”",
    content: () => (
      <>
        <p>Sim. Mas sem poderes, espertinho! Ser devoto significa lealdade e devoção totais para com uma divindade. Os poderes concedidos são uma forma de recompensa divina para aqueles que concordam em atuar como servos de um deus. Apenas um.</p>
        <p>Qualquer personagem pode seguir as Obrigações & Restrições de duas ou mais divindades, simplesmente como demonstração de respeito. No entanto, embora essa atitude tenha alguma chance de atrair simpatia pontual — por parte das próprias divindades ou de seus devotos —, não concede quaisquer poderes concedidos.</p>
      </>
    ),
  },
  {
    id: "devocao-ampla",
    chip: "Devoção Ampla",
    title: "Nova Regra: Devoção Ampla",
    content: () => (
      <p>Clérigos e frades do Panteão, druidas de Arton e paladinos do bem não recebem poderes concedidos. Em compensação, por sua devoção ampla, recebem +2 PM por patamar.</p>
    ),
  },
];

type SectionId = "geral" | "ficha" | "habilidades" | "extras" | "progressao";

const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

export default function ClassesPage() {
  const [selectedClass, setSelectedClass] = useState<GameClass | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [originFilter, setOriginFilter] = useState<string>("todos");
  const rules = useRulesModal(CHAPTER_IDS);
  useItemLink("classe", classes, selectedClass, setSelectedClass);

  const classBodyRef = useRef<HTMLDivElement>(null);
  const classStripRef = useRef<HTMLDivElement>(null);

  const availableOrigins = useMemo(() => {
  const origins = new Set<string>();
  classes.forEach((cls) => origins.add(getOriginGroup(cls.origin)));
  return Array.from(origins).sort((a, b) => a.localeCompare(b, "pt-BR"));
  }, []);

  const filteredClasses = classes
    .filter((cls) => {
    const matchesSearch =
      cls.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cls.origin.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesOrigin =
      originFilter === "todos" || getOriginGroup(cls.origin) === originFilter;

    return matchesSearch && matchesOrigin;
  })
  .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));

  /* ----- Seções do modal da classe ----- */
  const sections: { id: SectionId; label: string; short: string }[] = selectedClass
    ? [
        { id: "geral", label: "Visão geral", short: "Geral" },
        { id: "ficha", label: "Características", short: "Ficha" },
        { id: "habilidades", label: "Habilidades", short: "Habilidades" },
        ...(selectedClass.extras && selectedClass.extras.length > 0
          ? [{ id: "extras" as SectionId, label: "Regras especiais", short: "Especiais" }]
          : []),
        { id: "progressao", label: "Progressão", short: "Progressão" },
      ]
    : [];

  const classSpy = useScrollSpy(classBodyRef, sections.map((s) => s.id), "sec-", !!selectedClass);
  useCenterInStrip(classStripRef, `tab-${classSpy.current}`);

  const abilityLevels = useMemo(
    () => (selectedClass ? firstLevels(selectedClass) : {}),
    [selectedClass]
  );

  const closeClass = () => setSelectedClass(null);
  const readingText = READING_TEXT;

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">
      
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      <SiteHeader current="Classes" themeToggle={<ThemeToggle />} />

      {/* Main Content */}
      <main className="relative z-10 w-full px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Classes</PageTitle>

        <CatalogToolbar
          searchId="busca-classe"
          searchLabel="Buscar classe"
          searchTerm={searchTerm}
          onSearch={setSearchTerm}
          origins={availableOrigins}
          originFilter={originFilter}
          onOrigin={setOriginFilter}
          onOpenRules={rules.openRules}
        />

        <ResultsHeading>{filteredClasses.length} Classes Encontradas</ResultsHeading>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-x-3 gap-y-3 sm:gap-x-6 sm:gap-y-8 w-full mb-16">
          {filteredClasses.map((cls) => {
            const pv = splitStat(cls.characteristics.pvBase).lead;
            const pm = splitStat(cls.characteristics.pmPerLevel).lead;
            return (
              <RpgCard
                key={cls.id}
                name={cls.name}
                image={cls.image}
                fallback={<WizardGlyph className="text-[rgb(60,55,50)]/35" />}
                onOpen={() => setSelectedClass(cls)}
              >
                {/* PV inicial e PM por nível em gemas */}
                <div className="mt-3 flex items-center justify-center gap-3 sm:gap-5" aria-label={`${pv} PV iniciais, ${pm} PM por nível`}>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="rpg-gem" aria-hidden="true">{pv}</span>
                    <span className="font-display text-[11px] sm:text-xs font-bold text-amber-950/70" aria-hidden="true">PV</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="rpg-gem gem-mana" aria-hidden="true">{pm}</span>
                    <span className="font-display text-[11px] sm:text-xs font-bold text-amber-950/70" aria-hidden="true">PM</span>
                  </span>
                </div>
                <OriginSeal>{cls.origin}</OriginSeal>
              </RpgCard>
            );
          })}
        </div>

        {filteredClasses.length === 0 && <EmptyResults>Nenhuma classe encontrada nos registros.</EmptyResults>}
      </main>

      {/* ================= Modal: Regras de Classes ================= */}
      {rules.open && (
        <RulesModal
          title="Regras de Classes"
          intro={<p>Uma classe é como uma profissão. Ela representa a forma que você escolheu para enfrentar os perigos do mundo e perseguir seus objetivos — com armas, perícias ou magias.</p>}
          chapters={CHAPTERS}
          initialChapter={rules.initialChapter}
          onChapter={rules.onChapter}
          onClose={rules.closeRules}
        />
      )}

      {/* ================= Modal: Classe ================= */}
      {selectedClass && (
        <ModalShell
          labelledBy="classe-titulo"
          onClose={closeClass}
          bodyRef={classBodyRef}
          header={
            <>
              <ModalTitle id="classe-titulo" name={selectedClass.name} origin={selectedClass.origin} onClose={closeClass} />
              <SectionTabs
                items={sections}
                current={classSpy.current}
                onSelect={(id) => classSpy.goTo(id)}
                idPrefix="tab-"
                stripRef={classStripRef}
                label="Seções da classe"
              />
            </>
          }
        >
          <div className="px-4 py-7 sm:px-6 md:px-10 md:py-9 space-y-14">
            {/* ---------- Visão geral ---------- */}
            <section id="sec-geral" className="flow-root">
              {selectedClass.image && (
                <figure className="rpg-arch mx-auto mb-6 w-44 sm:w-52 md:float-right md:ml-8 md:mb-4 md:w-60 bg-[rgb(var(--portrait-rgb))] overflow-hidden">
                  <img
                    src={selectedClass.image}
                    alt={selectedClass.name}
                    className="w-full h-auto px-3 pt-6 pb-3 mix-blend-multiply"
                  />
                </figure>
              )}
              <Paragraphs text={selectedClass.description} className={`text-amber-950/90 ${readingText}`} />

              {selectedClass.famousExamples && selectedClass.famousExamples.length > 0 && (
                <div className="mt-8 md:clear-both text-center px-2">
                  <h3 className="font-display text-sm font-bold text-[rgb(var(--gilt-rgb))] mb-2 tracking-widest uppercase">
                    Nomes Grandiosos
                  </h3>
                  <p className="text-amber-950/80 text-lg md:text-xl italic">
                    &quot;{selectedClass.famousExamples.join(", ")}.&quot;
                  </p>
                </div>
              )}
            </section>

            {/* ---------- Ficha da classe ---------- */}
            <section id="sec-ficha">
              <SectionTitle className="text-xl md:text-2xl mb-5">Características de Classe</SectionTitle>

              <div className="rpg-frame card-grain relative rounded-sm bg-[rgb(var(--bg-card-rgb))]">
                <Corners />
                <div className="relative z-[2]">
                  <div className="grid grid-cols-3 divide-x divide-[rgb(var(--gilt-rgb))]/20 border-b border-[rgb(var(--gilt-rgb))]/25">
                    {[
                      { label: "PV iniciais", value: selectedClass.characteristics.pvBase, gem: "" },
                      { label: "PV por nível", value: selectedClass.characteristics.pvPerLevel, gem: "" },
                      { label: "PM por nível", value: selectedClass.characteristics.pmPerLevel, gem: "gem-mana" },
                    ].map((stat) => {
                      const { lead, rest } = splitStat(stat.value);
                      return (
                        <div key={stat.label} className="py-4 sm:py-5 px-1 flex flex-col items-center text-center">
                          <p className="font-display text-[11px] sm:text-xs font-bold text-amber-950/70 tracking-wide mb-2">
                            {stat.label}
                          </p>
                          <span className={`rpg-gem gem-lg ${stat.gem}`}>{lead}</span>
                          {rest && <p className="text-amber-950/65 text-xs sm:text-sm mt-2">{rest}</p>}
                        </div>
                      );
                    })}
                  </div>

                  <div className="p-5 sm:p-6">
                    <h4 className="font-display text-base sm:text-lg font-bold text-amber-950 mb-3 tracking-wide">Perícias</h4>
                    <p className="text-[1.0625rem] sm:text-lg mb-4">
                      <span className="text-amber-950/65 mr-2">Começa com</span>
                      {selectedClass.skills.mandatory.map((skill, index) => (
                        <span key={index} className="inline-flex items-baseline gap-1 mr-3 text-amber-950 font-semibold">
                          <span className="text-[rgb(var(--gilt-rgb))] text-sm" aria-hidden="true">✓</span>
                          {skill}
                        </span>
                      ))}
                    </p>
                    <p className="text-sm text-amber-950/70 mb-2">
                      Escolha mais <span className="rpg-seal !w-6 !h-6 !inline-flex align-middle text-xs mx-0.5">{selectedClass.skills.optional.count}</span> entre
                    </p>
                    <ul className="flex flex-wrap gap-1.5">
                      {selectedClass.skills.optional.skills.map((skill, index) => (
                        <li key={index} className="px-2 py-0.5 rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-inset-rgb))]/60 text-amber-950/90 text-[0.95rem]">
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Proficiências: uma linha, porque o texto costuma ser curto */}
                  <div className="px-5 sm:px-6 py-3.5 border-t border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-inset-rgb))]/40">
                    <p className="text-[1.0625rem] sm:text-lg leading-relaxed">
                      <span className="font-display text-base sm:text-lg font-bold text-amber-950 mr-2 tracking-wide">Proficiências</span>
                      <span className="text-amber-950/90">{selectedClass.proficiency}</span>
                    </p>
                  </div>
                </div>
              </div>

              {selectedClass.powersUrl && (
                <Link
                  href={selectedClass.powersUrl}
                  className={`rpg-btn-blood mt-5 block w-full text-center py-4 rounded-sm ${FOCUS}`}
                >
                  <span className="font-display text-base md:text-lg font-bold uppercase tracking-widest">
                    Ver Poderes de {selectedClass.name}
                  </span>
                </Link>
              )}
            </section>

            {/* ---------- Habilidades ---------- */}
            <section id="sec-habilidades">
              <SectionTitle className="text-xl md:text-2xl mb-5">Habilidades de Classe</SectionTitle>
              <div className="space-y-5">
                {selectedClass.abilities.map((ability, index) => {
                  const level = abilityLevels[index];
                  return (
                    <article
                      key={index}
                      id={`hab-${index}`}
                      className="rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/55"
                    >
                      <header className="flex items-center gap-3 px-4 sm:px-5 pt-4 pb-2">
                        {level !== undefined && (
                          <span className="rpg-seal shrink-0" title={`Obtida no ${level}º nível`}>
                            <span className="text-sm">{level}º</span>
                            <span className="text-[7px] tracking-[0.12em] uppercase mt-0.5">nível</span>
                          </span>
                        )}
                        <h4 className="font-display text-lg md:text-xl font-bold text-heading tracking-wide leading-snug">
                          {ability.name}
                        </h4>
                      </header>
                      <div className="px-4 sm:px-5 pb-5">
                        {ability.description && (
                          <p className={`text-amber-950/85 whitespace-pre-wrap ${readingText}`}>
                            {ability.description}
                          </p>
                        )}

                        {ability.subAbilities && ability.subAbilities.length > 0 && (
                          <div className="space-y-5 mt-5">
                            {ability.subAbilities.map((subAbility, subIndex) => (
                              <div key={subIndex} className="pl-4 border-l-2 border-[rgb(var(--gilt-rgb))]/35">
                                <h5 className="font-display text-base md:text-lg font-bold text-amber-950 mb-1.5">
                                  {subAbility.name}
                                </h5>
                                <p className={`text-amber-950/80 whitespace-pre-wrap ${readingText}`}>
                                  {subAbility.description}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            {/* ---------- Regras especiais ---------- */}
            {selectedClass.extras && selectedClass.extras.length > 0 && (
              <section id="sec-extras">
                <SectionTitle className="text-xl md:text-2xl mb-5">Regras Especiais & Notas</SectionTitle>
                <div className="space-y-10">
                  {selectedClass.extras.map((extra, index) => {
                    const extraSections = extra.sections ?? [];
                    return (
                      <article key={index}>
                        <h4 className="font-display text-lg md:text-xl font-bold text-amber-950 tracking-wide mb-3">
                          {extra.title}
                        </h4>

                        {extra.description && (
                          <div className="mb-5">
                            <Paragraphs text={extra.description} className={`text-amber-950/85 ${readingText}`} />
                          </div>
                        )}

                        {extraSections.length > 3 && (
                          <nav aria-label={`Atalhos de ${extra.title}`} className="mb-5">
                            <ul className="flex flex-wrap gap-1.5">
                              {extraSections.map((section, sIndex) => (
                                <li key={sIndex}>
                                  <button
                                    type="button"
                                    onClick={() => classSpy.scrollToElement(`extra-${index}-${sIndex}`)}
                                    className={`rounded-sm border border-[rgb(var(--gilt-rgb))]/30 px-2 py-1 text-sm text-amber-950/85 hover:border-[rgb(var(--gilt-rgb))] hover:text-amber-950 transition-colors ${FOCUS}`}
                                  >
                                    {section.title}
                                  </button>
                                </li>
                              ))}
                            </ul>
                          </nav>
                        )}

                        <div className="space-y-5">
                          {extraSections.map((section, sIndex) => (
                            <div
                              key={sIndex}
                              id={`extra-${index}-${sIndex}`}
                              className="rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/55 border-l-[3px] border-l-red-800/70 px-4 sm:px-5 py-4"
                            >
                              <h5 className="font-display text-heading font-bold text-lg md:text-xl mb-2 tracking-wide">
                                {section.title}
                              </h5>

                              {section.intro && (
                                <div className="mb-4">
                                  <Paragraphs text={section.intro} className={`text-amber-950/85 ${readingText}`} />
                                </div>
                              )}

                              <dl className="space-y-3">
                                {section.content.map((item, cIndex) => (
                                  <div key={cIndex} className={readingText}>
                                    <dt className="text-amber-950 font-semibold sm:inline">
                                      {item.name}:
                                    </dt>
                                    <dd className="text-amber-950/80 sm:inline sm:ml-2">
                                      {item.description}
                                    </dd>
                                  </div>
                                ))}
                              </dl>
                            </div>
                          ))}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            )}

            {/* ---------- Progressão ---------- */}
            <section id="sec-progressao">
              <SectionTitle className="text-xl md:text-2xl mb-4">Tabela de Progressão</SectionTitle>

              <div className="flex flex-wrap gap-x-4 gap-y-1 mb-3 text-sm text-amber-950/75" aria-hidden="true">
                {TIERS.map((t) => (
                  <span key={t.label} className="inline-flex items-center gap-1.5">
                    <span className={`inline-block w-3 h-3 border-l-4 ${t.bar}`} />
                    {t.label} ({t.from}º–{t.to}º)
                  </span>
                ))}
              </div>

              <div className="rpg-frame rounded-sm overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[rgb(var(--bg-card-rgb))] border-b-2 border-[rgb(var(--gilt-rgb))]/40">
                      <th scope="col" className="font-display py-3 px-3 text-amber-950/80 font-bold text-sm tracking-wide w-16 sm:w-20 text-center border-r border-[rgb(var(--gilt-rgb))]/25">Nível</th>
                      <th scope="col" className="font-display py-3 px-3 sm:px-4 text-amber-950/80 font-bold text-sm tracking-wide">Habilidades Adquiridas</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedClass.levelProgression.map((progression, index) => {
                      const tier = tierFor(progression.level);
                      const parts = splitAbilityList(progression.abilities);
                      return (
                        <tr
                          key={index}
                          className={`border-b border-[rgb(var(--gilt-rgb))]/10 last:border-b-0 align-top ${
                            index % 2 === 0 ? "bg-[rgb(var(--bg-inset-rgb))]" : "bg-[rgb(var(--bg-card-rgb))]/60"
                          }`}
                        >
                          <td className={`py-2.5 px-3 text-center font-bold text-base sm:text-lg border-r border-[rgb(var(--gilt-rgb))]/20 border-l-4 ${tier.bar} ${tier.text}`}>
                            <span className="sr-only">{tier.label}, </span>
                            {progression.level}º
                          </td>
                          <td className="py-2.5 px-3 sm:px-4 text-amber-950/85 text-base sm:text-lg leading-relaxed">
                            {parts.map((part, i) => {
                              if (i % 2 === 1) return <span key={i}>{part}</span>;
                              const target = findAbilityIndex(part, selectedClass.abilities);
                              if (target < 0) return <span key={i}>{part}</span>;
                              return (
                                <button
                                  key={i}
                                  type="button"
                                  onClick={() => classSpy.scrollToElement(`hab-${target}`)}
                                  className={`text-left underline decoration-dotted decoration-[rgb(var(--gilt-rgb))]/70 underline-offset-4 hover:text-amber-950 hover:decoration-solid transition-colors ${FOCUS}`}
                                >
                                  {part}
                                </button>
                              );
                            })}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </section>

            <EndFlourish />
          </div>
        </ModalShell>
      )}

      <SiteFooter />
    </div>
  );
}