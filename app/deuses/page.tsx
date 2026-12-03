"use client";

import { useState, useMemo, useRef, useEffect, type ReactNode } from "react";
import Link from "next/link";
import { God, GodStatus } from "@/types/god";
import { gods } from "@/data/gods";
import { powersGeraisConcedido } from "@/data/powers-gerais-concedido";
import { weapons } from "@/data/weapons";
import ThemeToggle from "@/components/ThemeToggle";
import {
  FOCUS,
  READING_TEXT,
  Corners,
  OpenBookGlyph,
  PageTitle,
  EmptyResults,
  Paragraphs,
  RpgCard,
  ModalShell,
  ModalTitle,
  SectionTabs,
  RulesModal,
  useRulesModal,
  useScrollSpy,
  useCenterInStrip,
  useItemLink,
  slugify,
  SiteHeader,
  SiteFooter,
  type RuleChapter,
} from "@/components/Grimorio";

/* ---------- Glifos ---------- */

function TempleGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M3 9l9-7 9 7" />
      <path d="M3 9h18v2H3z" />
      <path d="M5 11v8M9 11v8M15 11v8M19 11v8" />
      <path d="M3 19h18" />
    </svg>
  );
}

/* Energia canalizada: sol (positiva), lua (negativa) ou os dois (qualquer) */
type Energy = "Positiva" | "Negativa" | "Qualquer" | "";
const energyOf = (g: God): Energy => {
  const e = (g.channelEnergy || "").replace(/\.$/, "").trim();
  return e === "Positiva" || e === "Negativa" || e === "Qualquer" ? e : "";
};

function EnergyGlyph({ energy, className = "" }: { energy: Energy; className?: string }) {
  if (energy === "Positiva")
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" className={className}>
        <circle cx="12" cy="12" r="4.2" fill="currentColor" stroke="none" />
        <path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" />
      </svg>
    );
  if (energy === "Negativa")
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" className={className}>
        <path d="M15.5 3.2A9 9 0 1 0 20.8 15 7.2 7.2 0 0 1 15.5 3.2z" fill="currentColor" />
      </svg>
    );
  if (energy === "Qualquer")
    return (
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" className={className}>
        <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" />
      </svg>
    );
  return null;
}

const ENERGY_TONE: Record<string, string> = {
  Positiva: "text-amber-500 [[data-theme=light]_&]:text-amber-600",
  Negativa: "text-violet-400 [[data-theme=light]_&]:text-violet-700",
  Qualquer: "text-[rgb(var(--gilt-rgb))]",
};

/* ---------- Dados derivados ---------- */

type TabId = "panteao" | "menores" | "caidos" | "crossover";
const TAB_STATUS: Record<TabId, GodStatus> = { panteao: "normal", menores: "menor", caidos: "caido", crossover: "crossover" };
const TAB_LABEL: Record<TabId, { label: string; title: string }> = {
  panteao: { label: "Panteão", title: "Os Vinte" },
  menores: { label: "Deuses menores", title: "Deuses menores" },
  caidos: { label: "Caídos", title: "Deuses caídos" },
  crossover: { label: "Crossover", title: "Os perpétuos" },
};

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const statusOf = (g: God): GodStatus => g.status ?? "normal";
const imagesOf = (g: God) => (Array.isArray(g.image) ? g.image : [g.image]).filter((i) => i && i.trim() !== "");
const SORTED = [...gods].sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));

/* Deuses menores: "Mortal ascendido, status divino 3" */
const rankInfo = (g: God) => {
  const r = g.rank || "";
  const m = r.match(/status divino\s*(\d)/i);
  const nature = r.split(/[,.\n]/)[0].trim();
  return { level: m ? +m[1] : 0, nature: m && nature && !/status/i.test(nature) ? nature : "" };
};
const NATURES = Array.from(new Set(gods.filter((g) => statusOf(g) === "menor").map((g) => rankInfo(g).nature).filter(Boolean))).sort((a, b) =>
  a.localeCompare(b, "pt-BR")
);

/* Poderes concedidos: a lista do livro básico e os de suplementos, que trazem os deuses entre parênteses no nome */
const squash = (s: string) => norm(s).replace(/[^a-z]/g, "").replace(/(.)\1+/g, "$1");
function grantedOf(g: God) {
  const me = squash(g.name.replace(/\s*\(.*\)$/, ""));
  const seen = new Set<string>();
  const out: { name: string; description: string; prerequisite?: string; origin?: string }[] = [];
  powersGeraisConcedido.forEach((p) => {
    const m = p.name.match(/^(.*?)\s*\(([^)]*)\)\s*$/);
    const base = m ? m[1].trim() : p.name.trim();
    const owners = m ? m[2].split(/,|\s+e\s+/).map(squash) : [];
    if ((owners.includes(me) || g.grantedPowers.some((n) => norm(n) === norm(base))) && !seen.has(norm(base))) {
      seen.add(norm(base));
      out.push({ name: base, description: p.description, prerequisite: p.prerequisite, origin: p.origin });
    }
  });
  g.grantedPowers.forEach((n) => {
    if (!seen.has(norm(n))) {
      seen.add(norm(n));
      out.push({ name: n, description: "" });
    }
  });
  return out;
}

/* Arma preferida com link para o Arsenal quando ela existe lá */
const weaponLink = (text: string) => {
  const w = weapons.find((x) => norm(x.name) === norm(text.replace(/\.$/, "").trim()));
  return w ? `/equipamentos/armas?arma=${slugify(w.name)}` : null;
};

/* ---------- Capítulos das regras (texto preservado) ---------- */

const CHAPTERS: RuleChapter[] = [
  {
    id: "devocao",
    chip: "Devoção",
    title: "Escolhendo seu deus",
    content: () => (
      <div className="deuses-regras space-y-6">
              <p className="font-medium mb-2">Você pode se tornar devoto na construção de seu personagem ou sempre que subir de nível. Porém, só pode ter uma devoção e não pode mudá-la (exceto sob critério do mestre). Se você for clérigo, druida ou paladino, automaticamente será um devoto.</p>
              <p className="font-medium mb-2">Para ser devoto de um deus, sua raça ou sua classe devem estar listadas na seção "Devotos" do deus em questão. Humanos e clérigos são exceção — podem ser devotos de qualquer divindade.</p>
              <p className="font-medium mb-2">Ao se tornar devoto, você recebe um poder concedido à sua escolha da lista do deus e passa a seguir as Obrigações & Restrições dele. Se violá-las, perde todos os seus PM e só pode recuperá-los a partir do próximo dia. Se violá-las de novo na mesma aventura, perde todos os seus PM e não pode recuperá-los até fazer uma penitência (veja a perícia Religião).</p>
              <p className="font-medium mb-2">Devotos são todos os personagens, aventureiros ou não, que aceitam venerar uma divindade do Panteão, seguindo suas Obrigações & Restrições. Em troca, passam a ter acesso aos poderes concedidos. Um personagem pode se tornar devoto através de habilidade de classe (clérigo, druida, frade, paladino) ou pertencendo a uma raça ou classe permitida para cada deus.</p>
              <p className="mb-2"><span className="text-red-800 font-bold uppercase tracking-widest text-sm">Raças </span><span className="font-medium">Humanos, meios-elfos, meios-orcs, minauros, moreau e finntroll (vistos em Ameaças de Arton) são livres para escolher qualquer divindade. Membros de outras raças podem se tornar devotos de certas divindades quando a raça aparece em sua lista de devotos, não importando a classe.</span></p>
              <p className="mb-2"><span className="text-red-800 font-bold uppercase tracking-widest text-sm">Exceção </span><span className="font-medium">Suraggel sempre podem ser devotos da divindade relacionada a sua herança planar.</span></p>
              <p className="mb-2"><span className="text-red-800 font-bold uppercase tracking-widest text-sm">Classes </span><span className="font-medium">Clérigos e frades são livres para escolher qualquer divindade como padroeira, não importando sua raça. Druidas e paladinos são restritos a certos deuses, listados em suas habilidades de classe. Membros de outras classes podem se tornar devotos de uma divindade quando a classe aparece em sua lista de devotos, não importando a raça.</span></p>
              <p className="mb-2"><span className="text-red-800 font-bold uppercase tracking-widest text-sm">Exceção </span><span className="font-medium">feiticeiros abençoados sempre podem ser devotos do deus de sua herança de linhagem.</span></p>
              <p className="mb-2"><span className="text-red-800 font-bold uppercase tracking-widest text-sm">Multiclasse </span><span className="font-medium">No caso de classes com listas de devoções permitidas, a classe com menos opções determina a que deve ser seguida (isso permite que uma devoção anterior seja mudada). Se não houver devoções compatíveis, a multiclasse não pode ser feita.</span></p>
      </div>
    ),
  },
  {
    id: "caracteristicas",
    chip: "Características",
    title: "Características dos deuses",
    content: () => (
      <div className="deuses-regras space-y-6">
              <div className="space-y-4 pl-4 border-l-4 border-amber-900/30">
                  <p><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> Crenças e Objetivos:</span><span className="font-medium"> Um resumo da doutrina da divindade, aquilo em que os devotos creem.</span></p>
                  <p><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> Símbolo Sagrado:</span><span className="font-medium"> O símbolo do deus, normalmente usado como um medalhão ou na roupa.</span></p>
                  <p><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> Canalizar Energia:</span><span className="font-medium"> O tipo de energia que a divindade canaliza. Devotos de alguns deuses podem escolher o tipo de energia (nesse caso, uma vez feita, a escolha não pode ser mudada).</span></p>
                  <p><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> Arma Preferida:</span><span className="font-medium"> A arma típica de devotos do deus, importante para certas habilidades e magias.</span></p>
              </div>
      </div>
    ),
  },
  {
    id: "deuses-menores",
    chip: "Deuses menores",
    title: "Deuses Menores",
    content: () => (
      <div className="deuses-regras space-y-6">
              <div className="space-y-4 mb-8">
                  <p className="font-medium mb-2">Dizem que o poder do Panteão vem de seus adoradores. Quanto mais amada, prestigiada e respeitada uma divindade, mais poderosa ela é. Embora seja uma teoria bastante aceita nos círculos religiosos, explicando numerosos eventos na história de Arton, ela também traz consigo uma contradição: os deuses já existiam muito antes de seus devotos pisarem sobre Arton. De onde, então, provinha sua força? Como podiam ostentar seus milagres, travar suas batalhas, forjar seus mundos? Talvez isso nunca seja descoberto. Contudo, uma hipótese radical e controversa afirma que os deuses seriam, no início, muito menos poderosos do que são hoje. Capazes de forjar conceitos da realidade, mas não tão distantes dos mortais que viriam a criar. Então, quando começaram a ser venerados, esses deuses teriam alcançado o status atual.</p>
                  <p className="font-medium mb-2">Essa hipótese é parcialmente corroborada pela existência atual de seres acima dos mortais, mas abaixo do Panteão. Seres, talvez, semelhantes ao que os deuses eram no início de tudo. São os deuses menores.</p>
                  <p className="font-medium mb-2">Enquanto os vinte deuses maiores governam aspectos amplos e importantes da existência — Vida, Morte, Sol, Trevas, Paz, Guerra… —, cada deus menor está relacionado a um único povo, criatura, local, arte, ciência, emoção ou ideia. Existe o Deus da Vaidade, o Deus das Viagens, a Deusa das Avós e centenas de outros. Um deus menor surge quando um bom número de seres inteligentes escolhe cultuá-lo, adorar como divino aquilo que ele representa. Cada vez que um artoniano mostra deferência a algo ou alguém, sempre que expressa seu fascínio, respeito e gratidão, pode estar contribuindo para a ascensão de um novo deus.</p>
                  <p className="font-medium mb-2">Embora sejam intitulados "deuses", a diferença entre eles e um membro do Panteão é abismal — muitos, inclusive, acham blasfemo chamá-los assim. Os Vinte são quase onipotentes em comparação. Ainda que alguns deuses menores estejam entre os seres mais poderosos de Arton, a maioria seria incapaz de desafiar o avatar de um deus maior, talvez pudesse tombar frente a aventureiros experientes. Muitos são na verdade entidades modestas, ainda capazes de prover pequenos milagres a seus parcos devotos, mas sem outras habilidades extraordinárias.</p>
              </div>

              <div className="space-y-4">
              <h3 className="font-display text-xl font-bold text-red-800 mb-2 uppercase tracking-wide">Menores, mas Necessários</h3>
                  <p className="font-medium mb-2">Por que existem deuses menores? Por que o Panteão permite que atuem, arrebanhando seus seguidores, diluindo a devoção das populações mortais? Talvez isso não os afete de modo algum? Talvez sejam impotentes para fazer algo a respeito, pois significaria privar os mortais de seu livre-arbítrio? Essas podem ser razões legítimas, mas existe um fator mais importante: sempre deve haver vinte. Quando um deus cai, quando o Panteão está incompleto, o equilíbrio cósmico decretado pelo Nada e pelo Vazio é perturbado — Arton passa por catástrofes, pode acabar despedaçada. Assim, deuses menores são como uma medida de segurança para evitar essa calamidade. Sempre que uma divindade maior deixa seu posto, outra ascende em seu lugar. Tais eventos já ocorreram na história de Arton, sempre trazendo consequências, mas também assegurando a continuidade da existência.</p>
                  <p className="font-medium mb-2">Perceba que nem todos os seres poderosos se tornam deuses menores — ou sequer buscam esse status. Como exemplos mais evidentes temos os arquimagos Talude e Vectorius. Ambos rivalizam o título de mais poderoso arcanista vivente em Arton (isso é, espera-se que Talude ainda esteja entre os vivos...). Com seus nomes amplamente conhecidos e respeitados através dos reinos, qualquer um deles poderia se tornar deus menor com certa facilidade se assim quisesse. Contudo, Talude jamais aceitaria tal coisa por sua própria devoção a Wynna — cogitar ser um deus ele próprio seria enorme desrespeito à amada padroeira. Vectorius, por sua vez, tem a convicção de que cabe a cada conjurador conquistar seus poderes com esforço próprio, em vez de apenas recebê-los como alguma graça concedida. Outros indivíduos poderosos não querem se tornar deuses porque essa posição demanda responsabilidades constantes (veja adiante).</p>
                  <p className="font-medium mb-2">Por outro lado, deuses menores podem ser ativamente criados — não apenas por aqueles que buscam o título para si mesmos, mas também por aqueles que consideram algo importante e merecedor de devoção. Um bardo obcecado por uma canção poderia entoá-la taverna após taverna, arrebanhando devotos para a futura Deusa da Balada de Nova Malpetrim. Da mesma forma, uma serva leal e apaixonada de um vilão caído tentaria iniciar um culto para, talvez, ressuscitá-lo como divindade. Tanto o bardo quanto a serva consideram a canção ou o vilão algo sagrado.</p>
              </div>
              <h3 className="font-display text-2xl font-bold text-red-800 mb-4 tracking-wide border-b-2 border-amber-900/20 pb-2">Características de Deuses Menores</h3>
              <div className="space-y-4">
              <p className="font-medium mb-4">Todos os deuses menores possuem suas próprias crenças e objetivos, seu símbolo sagrado e todas as demais características dos deuses descritas em Tormenta20. Além dessas, cada deus menor possui uma natureza e um status divino.</p>

              <h3 className="font-display text-xl font-bold text-red-800 mb-2 uppercase tracking-wide"> Natureza</h3>
              <p className="font-medium mb-2">Divindades menores podem emergir de simples mortais, sejam humanos ou qualquer outra raça. Várias outras são animais, monstros ou objetos. Outras ainda são criaturas únicas que surgem espontaneamente, como resultado da adoração voltada a certo objetivo. Deuses podem resultar de atos, eventos ou até ideias — enfim, qualquer coisa em que as pessoas acreditem. Um Deus da Pesca não precisaria se originar necessariamente de um pescador mortal; poderia surgir pela simples devoção dos pescadores a seu ofício.</p>
              <p className="font-medium mb-2">Muitos seres se tornaram deuses menores por sua majestade e soberania extremas; os Dragões-Reais são divindades com seus próprios cultos. Também não é raro um herói alcançar esse status, venerado através dos reinos por suas façanhas. Bastante conhecida é a trajetória da elfa Gwendolynn, antiga clériga de Tanna-Toh que, após colocar fim ao escravagismo dos minotauros, se tornou Deusa da Liberdade.</p>
              <p className="font-medium mb-4">Cada deus menor tem uma natureza entre as seguintes.</p>

              <div className="space-y-3 pl-4 border-l-4 border-amber-900/30 mb-8">
                <p><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> Conceito Vivo:</span><span className="font-medium"> A divindade se origina de uma ideia, um ato ou um evento específicos, que desperta a fé e devoção de um número suficiente de pessoas. Diferente de outros deuses menores, um conceito vivo não tem forma física.</span></p>
                <p><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> Entidade Primordial:</span><span className="font-medium"> São seres fundamentais, necessários para a vida dos artonianos ou para a própria existência em Arton, que surgiram espontaneamente nos primórdios da Criação. Embora sejam quase tão antigos quanto o próprio mundo, apenas aqueles que atraem a atenção de devotos se tornam deuses menores.</span></p>
                <p><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> Dragão-Real:</span><span className="font-medium"> Feras ancestrais de enorme poder físico e místico. Aqueles que descendem do pai de todos os dragões, Kallyadranoch, são dotados também de centelha divina, ocupando o posto de deuses menores. Alguns, como Sckhar, o Dragão-Rei do Fogo, exibem seu status divino abertamente; outros podem escolher formas mais discretas de exercer sua divindade.</span></p>
                <p><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> Mortal Ascendido:</span><span className="font-medium"> Este é o caminho dos mortais que buscam alcançar a divindade. Heróis que realizam grandes feitos podem atrair a admiração, e a devoção, daqueles impactados positivamente por seus atos. Mestres de habilidade extrema podem se tornar paradigmas divinos de sua arte ou técnica. Mesmo criaturas ditas irracionais, como animais, podem se tornar símbolos que despertam a fé de outros.</span></p>
                <p><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> Objeto Desperto:</span><span className="font-medium"> Um item inanimado, como uma arma ou estatueta, pode se tornar magicamente consciente e ser cultuado por adoradores. Sua consciência pode ser resultado de um grande feito em que teve participação, ou fruto de algum ritual que lhe concedeu grande poder. Objetos despertos geralmente não se movem, repousando em um santuário ou local seguro. Não raro, sua localização é destino de devotos peregrinos.</span></p>
              </div>

              <h3 className="font-display text-xl font-bold text-red-800 mb-2 uppercase tracking-wide"> Status Divino</h3>
              <p className="font-medium mb-4">Esta é a medida do poder de um deus menor. Opera em uma escala de 1 a 5 (status maiores que 5 correspondem a deuses maiores) e indica quais habilidades ele é capaz de conceder a seus devotos e quantas dádivas pessoais pode acumular.</p>

              <div className="space-y-3 pl-4 border-l-4 border-amber-900/30 mb-8">
                <p><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> Status 1:</span><span className="font-medium"> Estes "deuses" são pouco mais que santos ou heróis locais. Um deus menor de status 1 pode ser um ídolo de origem misteriosa, uma formação natural peculiar, uma antiga joia de família ou algum animal curioso da região — como aquela raposa de esperteza ímpar que sempre evita todas as armadilhas. Outros ainda são líderes carismáticos, que sequer se consideram "deuses", até ficando constrangidos quando são chamados assim. É quase impossível para este deus menor ser conhecido por qualquer pessoa afastada de seu círculo. Seu culto é restrito a aldeias, famílias, tribos ou pequenos grupos de cultistas.</span></p>
                <p><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> Status 2:</span><span className="font-medium"> Este deus tem considerável poder pessoal, e seus feitos divinos já alcançam fiéis longe das fronteiras de sua região de origem. Além de sua própria potência divina, conta com o apoio de um grande número de adoradores e/ou de uma modesta organização formal estabelecida, capaz de acolher novos devotos e transmitir suas crenças.</span></p>
                <p><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> Status 3:</span><span className="font-medium"> Neste nível surgem deuses menores cujos nomes são entoados através de reinos inteiros, ou conhecidos mesmo em terras distantes. Podem ser animais ou monstros de determinado tipo — um Deus dos Coelhos, uma Deusa das Múmias, um Deus dos Trobos. Estes deuses também podem estar ligados a emoções menores, fenômenos estranhos, objetos importantes, festivais locais ou atividades valiosas. Tais deuses possuem um considerável número de fiéis e muitas vezes contam com algum tipo de organização, local ou regional, capaz de oferecer suporte ao culto e alcançar novos devotos. Grande parte dos deuses menores mais conhecidos em Arton atingiu este status.</span></p>
                <p><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> Status 4:</span><span className="font-medium"> Neste status estão vários deuses menores que representam grandes povos ou raças (isso é, aqueles sem seu próprio deus maior), como Hurlaagh, o Deus dos Hobgoblins. Ou ideias poderosas, como o Deus das Cidades. Ou ainda aspectos culturais muito importantes em nações inteiras, como Hippion, o Deus dos Cavalos, cultuado no reino equestre de Namalkah. Um povo que cultua sua própria divindade criadora pode também venerar certo número de deuses menores. Os anões reconhecem Khalmyr e Tenebra como seus deuses principais. Contudo, muitos são devotados a Goharom, o Deus dos Machados; Granto, o Deus dos Escultores; Klangor, o Deus das Armaduras, e Zakharov, o Deus da Bravura, entre outros.</span></p>
                <p><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> Status 5:</span><span className="font-medium"> Os mais soberanos e influentes deuses menores estão também entre os seres mais poderosos de Arton. Talvez os exemplos mais conhecidos sejam os Dragões-Reais divinos, como Sckhar e Beluhga, ou Tibar, o Deus do Comércio. Até onde se sabe, estes deuses são os únicos capazes de ascender como divindades maiores quando o Panteão está incompleto.</span><span className="font-medium"> Deuses menores deste status já foram mais numerosos. Muitos, no entanto, acabaram abatidos durante a histórica e devastadora Batalha dos Deuses contra as forças da Tormenta, pela retomada de Tamura. Na falta de bons substitutos viáveis, dizem que Valkaria vem trazendo a Arton oportunidades (alguns dizem "problemas") para que mais deuses menores prosperem. Alguns de seus irmãos concordam com a iniciativa, outros a rejeitam — talvez temendo serem derrotados por futuros aspirantes.</span></p>
              </div>

              <h3 className="font-display text-xl font-bold text-red-800 mb-2 uppercase tracking-wide"> Deuses Menores e Paladinos</h3>
              <p className="font-medium mb-2">Estes campeões divinos são um luxo para deuses menores; abençoá-los com poderes especiais muitas vezes está no limite de suas capacidades. Assim, um deus menor que aceite paladinos entre seus seguidores pode ter apenas um deles por vez. Este guerreiro santo costuma ser responsável pela segurança pessoal do deus, atuando como fiel guarda-costas, mas também pode ser enviado em missões especiais. A ligação entre um deus menor e seu paladino único é sempre muito forte — mais que servo e senhor, muitas vezes são grandes amigos, ou mesmo amantes.</p>
              </div>
              <h3 className="font-display text-2xl font-bold text-red-800 mb-4 tracking-wide border-b-2 border-amber-900/20 pb-2">Devotos de Deuses Menores</h3>
              <div className="space-y-4">
              <p className="font-medium mb-4">Todos os deuses menores podem ter clérigos e frades. Conforme suas naturezas, também podem ter druidas e paladinos, bem como aceitar devotos de outras raças ou classes.</p>
                  <p className="mb-2"><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> Círculos de Magias:</span><span className="font-medium"> Devotos de deuses menores em classes conjuradoras divinas (clérigos, druidas, frades...) podem aprender e lançar magias até o círculo máximo que seu deus oferece, mesmo que o nível do devoto permita acesso a círculos superiores. Quando esse limite é atingido, existem três caminhos possíveis para o conjurador: acatar a limitação por lealdade ao deus; abandonar sua devoção e buscar uma divindade mais poderosa, ou ativamente buscar elevar o status de sua divindade, arrebanhando mais devotos e/ou realizando outros feitos que promovam sua causa.</span><span className="font-medium"> Essa limitação é apenas para os seus devotos. Se você for um conjurador divino (clérigo, druida ou frade), ou por qualquer outro efeito puder lançar magias divinas, e se tornar um deus menor, continua mantendo sua capacidade de lançar qualquer círculo de magias que já pudesse lançar, independente de seu status divino. Por exemplo, se você for um clérigo de 13º nível e um deus menor de status 2, continua podendo lançar magias de 4º círculo.</span></p>
                  <p className="mb-2"><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> Poder Concedido:</span><span className="font-medium"> Cada deus menor oferece um único poder concedido. Para devotos de classes divinas (que normalmente teriam acesso a dois poderes concedidos), em vez de um segundo poder, o devoto recebe uma quantidade de PM adicionais igual a 1 + o status divino do deus, limitada por seu nível.</span></p>
              </div>
      </div>
    ),
  },
  {
    id: "deus-menor-jogador",
    chip: "Jogando como deus menor",
    title: "Jogando como um Deus Menor",
    content: () => (
      <div className="deuses-regras space-y-6">
              <div className="space-y-4 mb-8">
                  <p className="font-medium mb-2">Arton é um mundo de problemas, mas também de oportunidades. Aqui qualquer mortal tem a possibilidade de atingir a divindade (ainda que menor), desde que se dedique a ser o representante de um conceito, valor ou causa importante o suficiente para atrair a fé de outros mortais. Embora o caminho para se tornar um deus menor não seja exclusivo de aventureiros, pela natureza de suas vidas eles estão entre os principais candidatos a alcançar o status divino.</p>
              </div>

              <h3 className="font-display text-2xl font-bold text-red-800 mb-4 tracking-wide border-b-2 border-amber-900/20 pb-2">Tornando-se Deus Menor</h3>
              <div className="space-y-4 mb-8">
                  <p className="font-medium mb-2">Ser um deus parece muito divertido, certo? Ganhar poderes divinos, ser quase imortal, ter um monte de devotos para lhe servir. Bem, se fosse assim tão simples, qualquer ser minimamente poderoso em Arton teria esse status.</p>
                  <p className="font-medium mb-2">A verdade é que, embora qualquer personagem possa tentar se tornar um deus menor, apenas alguns conseguem reunir a capacidade, vontade e oportunidade para tal. Ascender à divindade, mesmo como um deus menor, é uma tarefa difícil e, muitas vezes, perigosa.</p>
                  <p className="font-medium mb-2">O primeiro passo para se tornar um deus menor é realizar um feito relevante, que transforme o personagem em um símbolo com um significado específico. Isso pode ser algo grandioso, como as ações de Gwen para salvar a capital tapistana, ou uma ação com um efeito mais restrito, mas ainda assim importante, como proteger uma pequena aldeia de um mal ancestral. O importante é começar a ser visto como sagrado. Qualquer que seja esse feito, ele deve ser realizado em jogo, como parte das aventuras do personagem. Não é necessário que você execute essa façanha sozinho: não há nada nas regras divinas que impeça um futuro deus de contar com a ajuda de seus aliados. Em todos os casos, o mestre tem a palavra final sobre se um feito é relevante o suficiente.</p>
                  <p className="font-medium mb-2">Tendo realizado o feito pelo qual será reconhecido, é hora de você buscar sua divindade. Isso pode ser feito de várias formas: você pode reunir fiéis para formar a base de seu rebanho, isolar-se nos ermos para comungar com seus ancestrais, dedicar-se a estudos que vão guiá-lo em sua busca divina… Qualquer que seja o caminho escolhido, você precisa executar uma busca (veja Tormenta20, p. 278) relacionada ao tipo de deus menor que almeja se tornar.</p>
                  <p className="font-medium mb-2">Para ser bem-sucedido, você precisa acumular duas recompensas (que não oferecem outros benefícios). As recompensas não precisam ser obtidas na mesma busca e as buscas não precisam ser sequenciais. Uma vez que obtenha as recompensas, você se torna um deus menor de status divino 1. Sua natureza será mortal ascendido, a menos que seja um guardião divino (veja o quadro). Você perde qualquer devoção e se torna devoto de si mesmo, a menos que seja um guardião divino. Caso seja um guardião divino, você se torna devoto do novo deus menor.</p>
              </div>

              <h3 className="font-display text-2xl font-bold text-red-800 mb-4 tracking-wide border-b-2 border-amber-900/20 pb-2">Evoluindo Seu Status Divino</h3>
              <div className="space-y-4 mb-8">
                  <p className="font-medium mb-2">Uma vez que o personagem (ou que a entidade da qual ele é o guardião divino) se torne um deus menor de status divino 1, é hora de espalhar a fé. Como todas as divindades artonianas, o poder de um deus menor vem de seus fiéis. Mais precisamente, da quantidade de adoradores que o cultuam. Assim, tudo que um deus menor precisa fazer para aumentar seu status divino é obter mais seguidores.</p>
                  <p className="font-medium mb-2">Em termos de regras, obter seguidores é uma busca especial que segue as mesmas regras descritas em "Tornando-se Deus Menor". A forma exata de cada busca depende de como o personagem pretende executá-la: ele pode passar algum tempo construindo um pequeno santuário para seus fiéis se reunirem ou peregrinando entre comunidades de uma região enquanto soluciona problemas e espalhando sua fé, por exemplo. Uma vez que tenha obtido as duas recompensas nessas buscas, o personagem aumenta seu status divino em 1.</p>
              </div>

              <h3 className="font-display text-2xl font-bold text-red-800 mb-4 tracking-wide border-b-2 border-amber-900/20 pb-2">Dádivas de Deuses menores</h3>
              <div className="space-y-4 mb-8">
                  <p className="font-medium mb-2">Além dos benefícios que concede a seus fiéis (como poder concedido e acesso a magias divinas), um deus menor recebe benefícios pessoais, chamados de dádivas, conforme sua natureza e status divino.</p>
                  <p className="font-medium mb-2">Dádivas não são conquistadas automaticamente. Uma vez que se torne um deus menor, o personagem pode dedicar seu tempo entre aventuras para aprimorar seus poderes divinos. Isso é uma busca, como descrito em "Tornando-se Deus Menor". Entretanto, para cada recompensa nessa busca, o personagem recebe uma dádiva a sua escolha. Um deus menor só pode conquistar dádivas cujos pré-requisitos cumpra, e pode ter um número máximo de dádivas igual a duas vezes seu status divino. Benefícios de dádivas contam como bônus de estruturas e não se acumulam com outros bônus de estruturas (como os de bases, domínios e negócios).</p>
                  <p><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> Dádivas e Itens Despertos.</span><span className="font-medium"> Poderes marcados com funcionam de forma diferente se o deus menor for um item desperto. Nesse caso, em vez de receber o benefício listado, o deus menor pode conceder o benefício a seu usuário (a critério do próprio deus).</span></p>
              </div>

              <h3 className="font-display text-2xl font-bold text-red-800 mb-4 tracking-wide border-b-2 border-amber-900/20 pb-2">Dádivas</h3>
              <div className="space-y-4 mb-8">
                  <p className="mb-2"><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> Ampliar Conhecimento</span><br/><span className="font-medium"> Você se torna treinado em até três perícias associadas ao seu conceito (aprovadas pelo mestre). Pré-requisito: conceito vivo.</span></p>
                  <p className="mb-2"><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> Aprimoramento Divino</span><br/><span className="font-medium"> Você recebe +1 em um atributo. Pré-requisito: status divino 2.</span></p>
                  <p className="mb-2"><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> Aptidão Divina</span><br/><span className="font-medium"> Você recebe +5 em uma perícia relacionada ao seu conceito, exceto Luta ou Pontaria. Você pode escolher esta dádiva outras vezes para perícias diferentes. Pré-requisito: entidade primordial, Dragão-Real ou mortal ascendido.</span></p>
                  <p className="mb-2"><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> Clero</span><br/><span className="font-medium"> Você passa a ser acompanhado por um sacerdote de sua fé. Ele é um parceiro iniciante de um tipo a sua escolha entre adepto, magivocador ou médico, que fornece +2 em Religião e em uma segunda perícia relacionada ao seu conceito (exceto Luta ou Pontaria). Quando você alcança status divino 3, esse sacerdote se torna veterano e, quando alcança status divino 5, ele se torna mestre. Caso o sacerdote morra, você pode treinar outro com uma semana de trabalho. Pré-requisito: Paróquia.</span></p>
                  <p className="mb-2"><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> Defesa Divina</span><br/><span className="font-medium"> Você recebe +2 na Defesa.</span></p>
                  <p className="mb-2"><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> Essência Divina</span><br/><span className="font-medium"> Você recebe +1 PM por status divino.</span></p>
                  <p className="mb-2"><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> Imortal</span><br/><span className="font-medium"> Você se torna imune a efeitos de cansaço, metabólicos e de veneno. Além disso, não tem longevidade máxima: pode viver para sempre, morrendo apenas de causas violentas ou por razões excepcionais (como escolher deixar de viver). Pré-requisito: Semi-Imortal.</span></p>
                  <p className="mb-2"><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> Intuição Divina</span><br/><span className="font-medium"> Você soma seu status divino em Intuição. Além disso, quando fica surpreendido, você pode fazer um teste de Intuição para pressentimento (Tormenta20, p. 120). Se passar, ignora essa condição.</span></p>
                  <p className="mb-2"><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> Manifestação Divina</span><br/><span className="font-medium"> Você é capaz de manifestar sua divindade na forma de ajuda a seus fiéis. Você pode gastar 1 PM e uma ação de movimento para conceder a uma criatura +5 em um teste de perícia, ou +1 em todos os testes de uma perícia durante uma cena. Também pode encantar um item para que forneça +1 em determinados testes durante uma cena. Além disso, pode executar pequenas manifestações de poder divino relacionadas ao seu conceito, como intensificar o sabor de uma bebida, mover objetos próximos ou embelezar uma canção. O mestre define exatamente o que você pode fazer, mas em geral esses pequenos efeitos sem custo são narrativos. Em todos os casos, a manifestação deve estar relacionada a suas crenças e objetivos divinos.</span></p>
                  <p className="mb-2"><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> Milagre</span><br/><span className="font-medium"> Você aprende e pode lançar uma magia divina de 1º círculo (atributo-chave Sabedoria). Você pode escolher esta dádiva outras vezes. Se fizer isso, a nova magia pode ser de um círculo igual ao número de Milagres que possui (limitado por seu status divino). Além disso, você pode cumprir pré-requisitos de círculo igual ao número de Milagres que possui (limitado por seu status divino). e</span></p>
                  <p className="mb-2"><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> Paladino Único</span><br/><span className="font-medium"> Você passa a ser acompanhado pelo paladino único de sua fé. Ele é um parceiro iniciante (veja o quadro). Quando você alcança status divino 4, seu paladino se torna veterano e, quando alcança status divino 5, ele se torna mestre. Caso o paladino morra, você pode sagrar outro com uma semana de oração. Você não pode escolher esta dádiva se você ou outro membro do grupo for o paladino único. Pré-requisito: aceitar paladinos entre seus devotos.</span></p>
                  <p className="mb-2"><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> Paróquia</span><br/><span className="font-medium"> Você passa a ser acompanhado por um grupo de devotos fervorosos que o auxiliam em tarefas cotidianas (veja o quadro). Sua condição de descanso é uma categoria acima do padrão pelos cuidados que eles prestam e eles podem executar pequenas tarefas, como entregar mensagens e comprar itens. Quando você alcança status divino 2, seus devotos se tornam veteranos e, quando alcança status divino 3, eles se tornam mestres. Se os devotos morrerem, você pode conclamar outros com uma semana de pregação.</span></p>
                  <p className="mb-2"><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> Presença Divina</span><br/><span className="font-medium"> Você emana uma aura que impressiona aqueles que possuem alguma conexão com os deuses. Você recebe +5 em Diplomacia e Intimidação contra pessoas treinadas em Religião ou devotos de qualquer deus. No início de cada cena, você pode gastar 1 PM para fazer um teste de uma dessas perícias com essas pessoas. e</span></p>
                  <p className="mb-2"><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> Resiliência Divina</span><br/><span className="font-medium"> Você recebe +2 em testes de resistência.</span></p>
                  <p className="mb-2"><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> Semi-imortal</span><br/><span className="font-medium"> Você recebe um bônus igual ao seu status divino em testes de resistência contra efeitos de cansaço, metabólicos e de veneno. Pré-requisito: entidade primordial, Dragão-Real ou mortal ascendido.</span></p>
                  <p className="mb-2"><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> Vigor Divino</span><br/><span className="font-medium"> Você recebe +10 PV por status divino.</span></p>
              </div>

              <h3 className="font-display text-2xl font-bold text-red-800 mb-4 tracking-wide border-b-2 border-amber-900/20 pb-2">Desafios Divinos</h3>
              <div className="space-y-4 mb-8">
                  <p className="font-medium mb-2">Tornar-se deus menor é relativamente simples; continuar sendo é bem mais trabalhoso. Uma divindade menor ausente, que não demonstra afeição ou preocupação por seus servos, acaba por perder seu respeito e sua fé em pouco tempo. Se ninguém mais conta histórias, se nenhum milagre acontece aqui ou ali, não há motivo para acreditar. Mesmo um deus maligno ainda precisa manter a lealdade de seus cultistas, através de intimidação ou promessas de poder. Quando elas acabam, o mesmo vale para a divindade.</p>
                  <p className="font-medium mb-2">Mas não são apenas as demandas dos fiéis que podem atribular a vida de uma divindade menor. Ao trilhar este caminho, você está lidando com forças divinas e energias cósmicas, sujeitando-se a perigos e desafios dignos… dos deuses.</p>
                  <p className="font-medium mb-4">As demandas e complicações que podem afetar um deus menor são representadas por desafios divinos. No início de cada tempo entre aventuras, role 1d10 + seu status divino e consulte a lista a seguir.</p>

                  <div className="space-y-3 pl-4 border-l-4 border-amber-900/30 mb-8">
                    <p><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> 2 a 6. Nenhum desafio</span><br/><span className="font-medium"> Seus fiéis estão satisfeitos e nenhum problema os aflige por ora.</span></p>
                    <p><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> 7 a 8. Súplicas dos Fiéis</span><br/><span className="font-medium"> Você precisa auxiliar alguns fiéis com uma tarefa complexa, como fazer a colheita, construir uma casa ou resolver uma disputa. Faça um teste de Religião (ou de outra perícia relacionada ao seu conceito e aprovada pelo mestre) com CD 20 + o dobro de seu status divino. Se falhar, durante a próxima aventura seus pontos de mana máximos diminuem em 1 por nível de personagem.</span></p>
                    <p><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> 9. Ladainha Incessante</span><br/><span className="font-medium"> Um monte de gente descobre que você é um deus e começa a importuná-lo pedindo milagres! É cansativo... Você fica fatigado pela próxima aventura (mesmo que seja imune a essa condição).</span></p>
                    <p><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> 10. Reza Torta</span><br/><span className="font-medium"> Outras pessoas ficam rezando contra você, culpando-o por pequenas desgraças em suas próprias vidas. Essa energia divina azeda seu humor. Você fica frustrado pela próxima aventura (mesmo que seja imune a essa condição).</span></p>
                    <p><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> 11. Inquisidores</span><br/><span className="font-medium"> Um grupo espalha que você é um herege ou falso deus e atrapalha sua influência. Pela próxima aventura, seu status divino é reduzido em 1.</span></p>
                    <p><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> 12. Visita Extraplanar</span><br/><span className="font-medium"> Um ser dos mundos dos deuses vem atazaná-lo; ninguém mandou você se envolver com as forças divinas! Um espírito (como um celestial ou abissal, veja o Capítulo 4) de ND equivalente ao do grupo surge em algum momento da próxima aventura. Esse extraplanar pode lutar ao lado dos inimigos do grupo, ou atrapalhá-lo de alguma outra forma.</span></p>
                    <p><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> 13. Interferência Pessoal</span><br/><span className="font-medium"> A energia divina que você emana interfere com seu equipamento encantado. Um de seus itens mágicos, escolhido aleatoriamente, é destruído.</span></p>
                    <p><span className="text-red-800 font-bold uppercase tracking-widest text-sm"> 14+. Maldição de Deus Maior</span><br/><span className="font-medium"> Um deus maior fica com inveja por você estar reunindo muitos devotos e joga um raio em sua cabeça. Você deve fazer três testes de perícias diferentes (como se fosse uma busca; veja Tormenta20, p. 278) e passar nos três. Caso contrário, seu status divino é reduzido em 1 e, pela próxima aventura, você fica alquebrado.</span></p>
                  </div>
              </div>

              <h3 className="font-display text-2xl font-bold text-red-800 mb-4 tracking-wide border-b-2 border-amber-900/20 pb-2">Guardiões Divinos</h3>
              <div className="space-y-4 mb-8">
                  <p className="font-medium mb-2">As regras para jogar como um deus menor presumem que o próprio personagem irá se tornar uma divindade, geralmente um mortal ascendido. Entretanto, existem casos em que um jogador deseja promover a fé em um deus menor de outra natureza (como um conceito vivo ou um item desperto). Nesse caso, em vez de ser o deus menor, ele será seu guardião divino.</p>
                  <p className="font-medium mb-2">Um guardião divino é o principal representante de um deus menor em sua busca por reconhecimento e poder. Ele pode ser o paladino encarregado de empunhar um deus-escudo, um orador dedicado a espalhar a fé em um conceito vivo e assim por diante. Em termos de regras, é o guardião divino quem executa todas as ações necessárias para que o deus aumente seu status divino e obtenha dádivas (como se ele próprio fosse o deus menor). Jogar como guardião divino é indicado quando o deus menor é um NPC ou possui uma natureza não adequada a um personagem jogador (como um item desperto).</p>
                  <p className="font-medium mb-2">Em troca de seus serviços, o guardião divino possui uma relação especial com seu deus menor e se beneficia diretamente de seus poderes. Em primeiro lugar, o guardião recebe os benefícios de qualquer dádiva do deus menor que, a critério do mestre, possa se aplicar a ele. Assim, o guardião divino de um deus com a dádiva Aprimoramento Divino também receberá +1 em um de seus atributos.</p>
                  <p className="font-medium mb-2">Além dos benefícios das dádivas, o guardião também pode contar com a própria presença do deus menor. Um deus que seja um mortal ascendido pode, por exemplo, acompanhar seu guardião como um parceiro, enquanto um item desperto pode ser usado pelo guardião. Em todos os casos, o mestre tem a palavra final sobre como e se um deus menor acompanha seu guardião divino.</p>
                  <p className="font-medium mb-2 italic border-l-4 border-red-800 pl-4 py-3 bg-[rgb(var(--bg-card-rgb))]/50 rounded-r">Ghortur, um orc caçador, foi escolhido por seu povo como o guardião divino de Alzakir, o Deus Menor das Flechas, um arco longo desperto de status divino 1. Como seu guardião, Ghortur pode realizar quaisquer ações necessárias para aumentar o status divino de Alzakir e obter novas dádivas para ele. Em troca, Ghortur pode empunhar Alzakir como uma de suas armas e se beneficia de quaisquer dádivas que se apliquem a ele.</p>
              </div>

              <h3 className="font-display text-2xl font-bold text-red-800 mb-4 tracking-wide border-b-2 border-amber-900/20 pb-2">Paladino Único</h3>
              <div className="space-y-4 mb-8">
                  <p className="font-medium mb-2">Um paladino único é um guerreiro sagrado, protetor, campeão e, muitas vezes, melhor amigo do deus menor. Cada paladino único fornece os seguintes benefícios. Iniciante: você recebe +2 em testes de ataque e na Defesa. Veterano: você pode usar a habilidade Golpe Divino* como um paladino de nível igual ao seu. Mestre: muda para +3 em testes de ataque e na Defesa, e você pode usar a habilidade Cura Pelas Mãos* como um paladino de nível igual ao seu.</p>
                  <p className="font-medium mb-2 italic">*Se tiver alguma dessas habilidades, em vez disso seu custo diminui em –1 PM.</p>
              </div>

              <h3 className="font-display text-2xl font-bold text-red-800 mb-4 tracking-wide border-b-2 border-amber-900/20 pb-2">Devotos Fervorosos</h3>
              <div className="space-y-4 mb-8">
                  <p className="font-medium mb-2">Você possui um grupo de capangas devotos que o acompanham como um único parceiro. Iniciante: seis devotos (deslocamento 9m, Defesa 10 + sua Sabedoria, 1 PV, dano 1d6+1 de perfuração cada). Veterano: o grupo aumenta para sete devotos. Mestre: o grupo aumenta para nove devotos e o dano deles se torna 1d8+1.</p>
                  <p className="font-medium mb-2">Para usar os devotos em combate, você precisa gastar uma ação completa para posicionar cada um em um espaço desocupado em alcance curto. Uma vez posicionados, você pode gastar uma ação de movimento para fazê-los se mover seu deslocamento ou uma ação padrão para fazê-los causar dano automático a criaturas adjacentes. Os devotos falham automaticamente em qualquer teste oposto. Um devoto reduzido a 0 PV não pode ser usado pelo restante da cena. Para mais informações sobre capangas, veja Heróis de Arton, Capítulo 4: Regras Opcionais.</p>
              </div>

              <h3 className="font-display text-2xl font-bold text-red-800 mb-4 tracking-wide border-b-2 border-amber-900/20 pb-2">Deuses Jogadores ou NPCs</h3>
              <div className="space-y-4">
                  <p className="font-medium mb-2">As regras para se tornar um deus menor e promover sua divindade descritas aqui se destinam apenas a personagens jogadores que sejam deuses menores ou guardiões divinos. Demais deuses menores (ou seja, NPCs) dispensam estas regras.</p>
              </div>
      </div>
    ),
  },
  {
    id: "crossovers",
    chip: "Crossovers",
    title: "Crossovers",
    content: () => (
      <div className="deuses-regras space-y-6">
            <p className="font-medium mb-4">
                A matéria apresenta novos elementos de jogo para aqueles que desejam usar personagens devotos inspirados pela mitologia de Sandman, mas é declaradamente uma adaptação com bastante licença poética. Um exercício de imaginação. A presença dos seres e artefatos apresentados NÃO é oficial em Arton.
            </p>
            <p className="font-medium mb-6">
                Dito isso, se crossovers não são sua praia, ou a mesa em que você joga usa alguns materiais de maneira mais estrita, converse com o grupo. É perfeitamente possível adaptar mecânicas ou conceitos apresentados aqui a outras divindades, ou aspectos da mitologia artoniana.
            </p>
            <div className="p-5 bg-[rgb(var(--bg-card-rgb))]/50 rounded-xl border-l-4 border-l-red-800 mb-2">
                <p className="font-bold text-red-800 text-center tracking-wide uppercase">
                Não é um material canônico. E sim herético. Use por sua conta e risco!
                </p>
            </div>
            <h3 className="font-display text-3xl md:text-4xl font-bold text-red-800 mb-6 tracking-wide">O panteão dos perpétuos</h3>
            <p className="font-medium mb-4">No começo, havia apenas a Noite e o Tempo. Da conjunção dessas entidades distantes, antes mesmo de que os seres vivos existissem, materializou-se o primeiro perpétuo. Como os demais seres desse tipo, não exatamente um deus. Algo mais. Não tinha nem mesmo nome real — era uma função fundamental do universo, tão duradoura quanto.</p>
            <p className="font-medium mb-4">Da mesma maneira que deuses maiores esculpem o mundo com sua personalidade e caprichos, e seres com poder e seguidores o bastante se tornam deuses menores, perpétuos são capazes de imbuir os mortais que os seguem com poderes e dádivas.</p>
            <p className="font-medium mb-4">Sua suposta existência é apenas especulada entre os intrigados teólogos de Arton, que atribuem os poderes dos clérigos dessas divindades a outras fontes, ou criam complexas teorias quanto à posição do panteão forasteiro na ordem cosmológica das coisas. Em termos práticos, alguém que não seja treinado em Religião, não consegue distinguir um perpétuo de divindades maiores, mas há diferenças sutis e marcantes.</p>
            <p className="font-medium mb-4">Perpétuos são mais vulneráveis do que os deuses do panteão artoniano. Se forem afastados de seus reinos, e suas fontes de poder usurpadas, esses aspectos-vivos podem ser vencidos com relativa facilidade por criaturas poderosas. Mas logo são substituídos por um novo ser distinto. Outro ponto de vista do mesmíssimo aspecto ou função, com o mesmo nome.</p>
            <p className="font-medium mb-6">Não são só as materializações de um conceito, mas o próprio conceito em si. Estão a serviço dos mortais, e diferente dos membros do Panteão, suas personalidades podem evoluir e mudar. Mesmo que isso demore milênios. Nenhuma pessoa prudente, contudo, jamais vislumbrará a possibilidade de matá-los. Pois se o sangue de um perpétuo for derramado, caberá àqueles que também o trazem em suas veias vingá-lo.</p>

            <h3 className="font-display text-xl md:text-2xl font-bold text-red-800 uppercase tracking-wide mb-3">Cultos de Mistério</h3>
            <p className="font-medium mb-4">Ao contrário de outras deidades artonianas, também não existem templos de acesso público consagrados a eles, ou religiões convencionais girando ao seu redor. Essas entidades são celebradas através dos chamados "cultos de mistério": espécie de irmandades secretas que apenas os iniciados podem frequentar. Adentrar uma delas sempre envolve passar por algum tipo de ritual ou provação. Às vezes, isso é bastante dificultoso e complexo. Em outras, trilhar esse caminho é tão simples quanto conversar com o mestre de um séquito e pedir sua autorização.</p>
            <p className="font-medium mb-6">Os templos dos perpétuos ficam em cavernas ou outros lugares escondidos. Os fiéis se identificam por meio de tatuagens, senhas e apertos de mão conhecidos apenas entre eles. O motivo da discrição é que nem todos os clérigos de Arton aceitam essa nova crença, que enxergam como herética. Outro motivo é serem seitas pequenas, sem o espaço e recurso de igrejas já estabelecidas. A última e principal distinção entre perpétuos e deuses são seus paladinos.</p>

            <h3 className="font-display text-xl md:text-2xl font-bold text-red-800 uppercase tracking-wide mb-3">Os Paladinos dos Perpétuos</h3>
            <p className="font-medium mb-4">Perpétuos podem ter quantos paladinos desejarem, como qualquer deus maior, mas esse tipo de herói a seu serviço é muito raro, pois só surgem em determinada ocasião: quando um perpétuo é removido da existência temporariamente, sendo aprisionado por um ritual, ou afastado de alguma outra maneira de seu reino.</p>
            <p className="font-medium mb-4">Nesse caso, a realidade tenta compensar o vácuo deixado para trás. Forja um campeão especial, que reproduz a aparência do perpétuo (adaptada à sua própria cultura) e age inspirado pela entidade — mesmo que, muitas vezes, o próprio paladino não tenha consciência disso. Entre os perpétuos listados a seguir, apenas Morte e Sonho podem ter paladinos.</p>
            <p className="font-medium">Segundo alguns viajantes extraplanares, existem sete perpétuos ao todo. Mas até hoje apenas o culto de quatro deles foi identificado nas terras do Reinado. O que não quer dizer que não existam outros escondidos por aí...</p>
      </div>
    ),
  },
];
const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

/* ---------- Peças ---------- */

function StatusPips({ level }: { level: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" title={`Status divino ${level}`} aria-label={`Status divino ${level} de 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={`w-1.5 h-1.5 rotate-45 ${i <= level ? "bg-[rgb(var(--gilt-rgb))]" : "bg-amber-950/15 border border-[rgb(var(--gilt-rgb))]/30"}`} />
      ))}
    </span>
  );
}

/* Retratos do deus: troca manual, sem girar sozinho */
function Portraits({ god }: { god: God }) {
  const list = imagesOf(god);
  const [i, setI] = useState(0);
  if (list.length === 0) {
    return (
      <div className="rpg-arch aspect-[3/4] w-full bg-[rgb(var(--portrait-rgb))] flex flex-col items-center justify-center text-[rgb(60,55,50)]/40">
        <TempleGlyph className="mb-2" />
        <span className="font-display text-[11px] font-bold uppercase tracking-widest">Sem imagem oficial</span>
      </div>
    );
  }
  return (
    <div>
      <div className="rpg-arch relative aspect-[3/4] w-full bg-[rgb(var(--portrait-rgb))] overflow-hidden">
        {list.map((src, k) => (
          <img
            key={src}
            src={src}
            alt={k === i ? god.name : ""}
            className={`absolute inset-0 w-full h-full object-contain px-3 pt-7 pb-3 mix-blend-multiply transition-opacity duration-500 ${k === i ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>
      {list.length > 1 && (
        <div className="mt-3 flex justify-center gap-2" role="group" aria-label="Outras imagens">
          {list.map((src, k) => (
            <button
              key={src}
              type="button"
              onClick={() => setI(k)}
              aria-label={`Imagem ${k + 1} de ${list.length}`}
              aria-pressed={k === i}
              className={`w-12 h-14 rounded-t-full overflow-hidden border bg-[rgb(var(--portrait-rgb))] transition-all ${FOCUS} ${
                k === i ? "border-[rgb(var(--gilt-rgb))] ring-1 ring-[rgb(var(--gilt-rgb))]" : "border-[rgb(var(--gilt-rgb))]/30 opacity-60 hover:opacity-100"
              }`}
            >
              <img src={src} alt="" loading="lazy" className="w-full h-full object-contain p-1 mix-blend-multiply" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="py-2.5 border-b border-[rgb(var(--gilt-rgb))]/15 last:border-b-0">
      <dt className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[rgb(var(--gilt-rgb))]">{label}</dt>
      <dd className="mt-0.5 text-amber-950 text-[1.0625rem] leading-snug">{children}</dd>
    </div>
  );
}

function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-4">
      <h3 className="font-display text-xl sm:text-2xl font-bold text-heading tracking-wide mb-4 flex items-center gap-3">
        <span className="w-2 h-2 rotate-45 bg-[rgb(var(--gilt-rgb))] shrink-0" aria-hidden="true" />
        {title}
        <span className="h-px flex-1 bg-gradient-to-r from-[rgb(var(--gilt-rgb))]/40 to-transparent" aria-hidden="true" />
      </h3>
      {children}
    </section>
  );
}

/* ---------- Página ---------- */

type SectionId = "geral" | "historia" | "devocao" | "poderes" | "igreja";

export default function DeusesPage() {
  const [tab, setTab] = useState<TabId>("panteao");
  const [search, setSearch] = useState("");
  const [energy, setEnergy] = useState<Energy | "todas">("todas");
  const [level, setLevel] = useState(0);
  const [nature, setNature] = useState("todas");
  const [selected, setSelected] = useState<God | null>(null);
  const rules = useRulesModal(CHAPTER_IDS);
  const bodyRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);

  useItemLink("deus", gods, selected, setSelected, (g) => setTab((Object.keys(TAB_STATUS) as TabId[]).find((t) => TAB_STATUS[t] === statusOf(g)) ?? "panteao"));

  /* Abas com link direto: /deuses#menores */
  useEffect(() => {
    const h = window.location.hash.replace("#", "");
    if (h === "menores" || h === "caidos" || h === "crossover") setTab(h);
  }, []);
  const changeTab = (t: TabId) => {
    setTab(t);
    setLevel(0);
    setNature("todas");
    const base = window.location.pathname + window.location.search;
    window.history.replaceState(null, "", t === "panteao" ? base : `${base}#${t}`);
  };

  const term = norm(search.trim());
  const matches = (g: God) =>
    (!term || [g.name, g.subtitle, g.otherNames, g.areasOfInfluence, g.beliefs].some((t) => t && norm(t).includes(term))) &&
    (energy === "todas" || energyOf(g) === energy);
  const inTab = (t: TabId) => SORTED.filter((g) => statusOf(g) === TAB_STATUS[t] && matches(g));
  const list = useMemo(
    () =>
      inTab(tab).filter((g) => {
        if (tab !== "menores") return true;
        const r = rankInfo(g);
        return (!level || r.level === level) && (nature === "todas" || r.nature === nature);
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [tab, term, energy, level, nature]
  );
  const tabs = (Object.keys(TAB_LABEL) as TabId[]).map((t) => ({ id: t, ...TAB_LABEL[t], count: inTab(t).length }));

  /* ----- Modal ----- */
  const granted = useMemo(() => (selected ? grantedOf(selected) : []), [selected]);
  const sections: { id: SectionId; label: string; short: string }[] = selected
    ? ([
        { id: "geral", label: "Visão geral", short: "Geral" },
        selected.history ? { id: "historia", label: "História", short: "História" } : null,
        selected.devotees || selected.obligationsRestrictions ? { id: "devocao", label: "Devoção", short: "Devoção" } : null,
        granted.length ? { id: "poderes", label: `Poderes concedidos (${granted.length})`, short: "Poderes" } : null,
        selected.motivations || selected.relationships || selected.churchAndClergy ? { id: "igreja", label: "Igreja e relações", short: "Igreja" } : null,
      ].filter(Boolean) as { id: SectionId; label: string; short: string }[])
    : [];
  const spy = useScrollSpy(bodyRef, sections.map((s) => s.id), "sec-", !!selected);
  useCenterInStrip(stripRef, `tab-${spy.current}`);
  const close = () => setSelected(null);

  const filtering = !!term || energy !== "todas" || level > 0 || nature !== "todas";
  const clear = () => {
    setSearch("");
    setEnergy("todas");
    setLevel(0);
    setNature("todas");
  };

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      <SiteHeader current="Deuses" themeToggle={<ThemeToggle />} />

      <main className="relative z-10 w-full px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Deuses</PageTitle>
        <p className="-mt-4 mb-8 text-amber-950/80 text-lg leading-relaxed max-w-[70ch]">
          O Panteão, os deuses menores e as divindades que já caíram. Escolha um para ver suas crenças, devotos, obrigações e poderes concedidos.
        </p>

        {/* Como se tornar devoto */}
        <section aria-label="Devoção" className="rpg-frame card-grain relative mb-8 rounded-sm bg-[rgb(var(--bg-card-rgb))] px-4 py-5 sm:px-8 sm:py-6">
          <Corners />
          <div className="grid gap-5 md:grid-cols-[1fr_1fr_auto] md:items-center">
            <div className="flex gap-3">
              <span className="rpg-seal shrink-0 !w-9 !h-9 text-base" aria-hidden="true">✦</span>
              <p className="text-amber-950/85 text-[1.0625rem] leading-[1.6]">
                Você pode se tornar devoto na construção de seu personagem ou sempre que subir de nível. Porém, só pode ter uma devoção e não pode mudá-la (exceto sob critério do mestre).
              </p>
            </div>
            <div className="flex gap-3">
              <span className="rpg-seal shrink-0 !w-9 !h-9 text-base" aria-hidden="true">☩</span>
              <p className="text-amber-950/85 text-[1.0625rem] leading-[1.6]">
                Ao se tornar devoto, você recebe um poder concedido à sua escolha da lista do deus e passa a seguir as Obrigações & Restrições dele.
              </p>
            </div>
            <button type="button" onClick={rules.openRules} className={`rpg-btn shrink-0 px-4 py-2.5 text-sm self-start md:self-center ${FOCUS}`}>
              <OpenBookGlyph className="text-[rgb(var(--gilt-rgb))]" />
              Regras de devoção
            </button>
          </div>
        </section>

        {/* Abas: marcadores de livro */}
        <nav aria-label="Grupos de deuses" className="mb-6 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex gap-1 border-b border-[rgb(var(--gilt-rgb))]/30 min-w-max">
            {tabs.map((t) => {
              const active = t.id === tab;
              return (
                <button
                  key={t.id}
                  type="button"
                  aria-current={active ? "page" : undefined}
                  onClick={() => changeTab(t.id)}
                  className={`relative -mb-px flex items-center gap-2 rounded-t-sm border px-4 py-2.5 font-display text-sm sm:text-base font-bold tracking-wide transition-colors ${FOCUS} ${
                    active ? "border-[rgb(var(--gilt-rgb))]/50 border-b-[rgb(var(--bg-rgb))] bg-[rgb(var(--bg-card-rgb))] text-amber-950" : "border-transparent text-amber-950/60 hover:text-amber-950"
                  }`}
                >
                  {active && <span className="absolute inset-x-3 top-0 h-0.5 bg-[rgb(var(--gilt-rgb))]" aria-hidden="true" />}
                  {t.label}
                  <span className={`text-xs font-semibold ${active ? "text-[rgb(var(--gilt-rgb))]" : "text-amber-950/45"}`}>{t.count}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Busca e filtros */}
        <div className="mb-4 flex flex-col lg:flex-row gap-3">
          <div className="relative flex-1">
            <label htmlFor="busca-deuses" className="sr-only">Buscar deus</label>
            <input
              id="busca-deuses"
              type="search"
              placeholder="Buscar por nome, título, área de influência ou crença..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-5 pr-4 py-3 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/35 rounded text-base text-amber-950/90 placeholder-amber-900/45 focus:outline-none focus:border-[rgb(var(--gilt-rgb))] focus:ring-1 focus:ring-[rgb(var(--accent-rgb))]/50 transition-colors"
            />
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Energia canalizada">
            {(["todas", "Positiva", "Negativa", "Qualquer"] as const).map((e) => {
              const on = energy === e;
              return (
                <button
                  key={e}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setEnergy(on && e !== "todas" ? "todas" : e)}
                  className={`inline-flex items-center gap-2 rounded border px-3.5 py-2.5 font-display text-sm font-semibold tracking-wide transition-colors ${FOCUS} ${
                    on ? "border-[rgb(var(--gilt-rgb))] bg-[rgb(var(--gilt-rgb))]/20 text-amber-950" : "border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-card-rgb))]/60 text-amber-950/75 hover:border-[rgb(var(--gilt-rgb))]/70"
                  }`}
                >
                  {e !== "todas" && <EnergyGlyph energy={e} className={ENERGY_TONE[e]} />}
                  {e === "todas" ? "Toda energia" : e}
                </button>
              );
            })}
            <button type="button" onClick={rules.openRules} className={`rpg-btn px-4 py-2.5 text-sm lg:hidden ${FOCUS}`}>
              <OpenBookGlyph className="text-[rgb(var(--gilt-rgb))]" />
              Ler regras
            </button>
          </div>
        </div>

        {/* Deuses menores: status divino e natureza */}
        {tab === "menores" && (
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="font-display text-xs font-bold uppercase tracking-widest text-amber-950/55 mr-1">Status divino</span>
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={level === n}
                onClick={() => setLevel(level === n ? 0 : n)}
                className={`min-w-10 rounded border px-2.5 py-1.5 font-display text-sm font-bold transition-colors ${FOCUS} ${
                  level === n ? "border-[rgb(var(--gilt-rgb))] bg-[rgb(var(--gilt-rgb))]/20 text-amber-950" : "border-[rgb(var(--gilt-rgb))]/30 text-amber-950/70 hover:border-[rgb(var(--gilt-rgb))]/70"
                }`}
              >
                {n === 0 ? "Todos" : n}
              </button>
            ))}
            <label htmlFor="filtro-natureza" className="sr-only">Natureza</label>
            <select
              id="filtro-natureza"
              value={nature}
              onChange={(e) => setNature(e.target.value)}
              className="ml-auto font-display text-sm font-semibold px-3 py-2 rounded border bg-[rgb(var(--bg-card-rgb))] border-[rgb(var(--gilt-rgb))]/35 text-amber-950/85 focus:outline-none focus:border-[rgb(var(--gilt-rgb))] cursor-pointer"
            >
              <option value="todas">Toda natureza</option>
              {NATURES.map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>
        )}

        {tab === "crossover" && (
          <p className="mb-4 rounded-sm border-l-4 border-l-[rgb(var(--blood-hi-rgb))] bg-[rgb(var(--bg-card-rgb))]/60 px-4 py-3 font-display font-bold tracking-wide text-heading">
            Não é um material canônico. E sim herético. Use por sua conta e risco!
          </p>
        )}

        <div className="mb-2 flex items-baseline gap-3 border-b border-[rgb(var(--gilt-rgb))]/20 pb-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-heading tracking-wide">{TAB_LABEL[tab].title}</h2>
          <span className="text-sm text-amber-950/55">{list.length} {list.length === 1 ? "divindade" : "divindades"}</span>
          {filtering && (
            <button type="button" onClick={clear} className={`ml-auto font-display text-xs font-bold uppercase tracking-widest text-amber-950/60 hover:text-amber-950 ${FOCUS}`}>
              Limpar filtros
            </button>
          )}
          <button type="button" onClick={rules.openRules} className={`hidden lg:inline-flex ${filtering ? "" : "ml-auto"} items-center gap-2 font-display text-sm font-bold text-amber-950/70 hover:text-amber-950 ${FOCUS}`}>
            <OpenBookGlyph className="text-[rgb(var(--gilt-rgb))]" />
            Ler regras
          </button>
        </div>

        {list.length === 0 ? (
          <div className="mt-6">
            <EmptyResults>Nenhuma divindade encontrada nos registros sagrados.</EmptyResults>
          </div>
        ) : (
          <div
            className={`grid gap-x-3 gap-y-1 sm:gap-x-5 ${
              tab === "panteao" ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5" : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6"
            }`}
          >
            {list.map((g) => {
              const e = energyOf(g);
              const r = rankInfo(g);
              return (
                <RpgCard key={g.id} name={g.name} image={imagesOf(g)[0]} fallback={<TempleGlyph className="text-[rgb(60,55,50)]/35" />} onOpen={() => setSelected(g)}>
                  <div className="mt-2.5 px-1 text-center">
                    {g.subtitle && <p className="font-display text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-amber-950/70 leading-snug line-clamp-2">{g.subtitle}</p>}
                    <div className="mt-2 flex items-center justify-center gap-2.5 text-xs text-amber-950/60">
                      {e && (
                        <span className="inline-flex items-center gap-1" title={`Canaliza energia ${e.toLowerCase()}`}>
                          <EnergyGlyph energy={e} className={ENERGY_TONE[e]} />
                          <span className="sr-only">Energia</span> {e}
                        </span>
                      )}
                      {r.level > 0 && <StatusPips level={r.level} />}
                    </div>
                  </div>
                </RpgCard>
              );
            })}
          </div>
        )}
      </main>

      {/* ================= Modal do deus ================= */}
      {selected && (
        <ModalShell
          labelledBy="deus-titulo"
          onClose={close}
          wide
          bodyRef={bodyRef}
          header={
            <>
              <ModalTitle id="deus-titulo" name={selected.name} origin={selected.subtitle || TAB_LABEL[(Object.keys(TAB_STATUS) as TabId[]).find((t) => TAB_STATUS[t] === statusOf(selected)) ?? "panteao"].label} onClose={close} />
              <SectionTabs items={sections} current={spy.current} onSelect={(id) => spy.goTo(id)} idPrefix="tab-" stripRef={stripRef} label="Seções do deus" />
            </>
          }
        >
          <div className="px-4 py-7 sm:px-6 md:px-10 md:py-9 space-y-14">
            {/* Visão geral */}
            <section id="sec-geral" className="grid gap-8 md:grid-cols-[minmax(0,15rem)_1fr]">
              <div className="mx-auto w-52 md:w-full">
                <Portraits key={selected.id} god={selected} />
              </div>
              <div className="min-w-0">
                {selected.motto && (
                  <blockquote className="relative mb-6 pl-5 border-l-2 border-[rgb(var(--gilt-rgb))]">
                    <p className="font-display text-xl sm:text-2xl italic text-amber-950 leading-snug">“{selected.motto.trim().replace(/^["“”]+|["“”]+$/g, "")}”</p>
                  </blockquote>
                )}
                {selected.beliefs && (
                  <>
                    <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[rgb(var(--gilt-rgb))] mb-1">Crenças e objetivos</p>
                    <Paragraphs text={selected.beliefs} className={`text-amber-950/90 ${READING_TEXT}`} />
                  </>
                )}
                <dl className="mt-6 grid sm:grid-cols-2 gap-x-8 rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/50 px-4 py-1">
                  {selected.sacredSymbol && <Fact label="Símbolo sagrado">{selected.sacredSymbol}</Fact>}
                  {selected.channelEnergy && (
                    <Fact label="Canalizar energia">
                      <span className="inline-flex items-center gap-2">
                        <EnergyGlyph energy={energyOf(selected)} className={ENERGY_TONE[energyOf(selected)] ?? ""} />
                        {selected.channelEnergy}
                      </span>
                    </Fact>
                  )}
                  {selected.preferredWeapon && (
                    <Fact label="Arma preferida">
                      {weaponLink(selected.preferredWeapon) ? (
                        <Link href={weaponLink(selected.preferredWeapon)!} className={`underline decoration-dotted decoration-[rgb(var(--gilt-rgb))] underline-offset-4 hover:text-heading ${FOCUS}`}>
                          {selected.preferredWeapon}
                        </Link>
                      ) : (
                        selected.preferredWeapon
                      )}
                    </Fact>
                  )}
                  {selected.significantColors && <Fact label="Cores significativas">{selected.significantColors}</Fact>}
                  {selected.areasOfInfluence && <Fact label="Áreas de influência">{selected.areasOfInfluence}</Fact>}
                  {selected.otherNames && <Fact label="Outros nomes">{selected.otherNames}</Fact>}
                  {selected.rank && (
                    <Fact label="Natureza e status">
                      <span className="inline-flex flex-wrap items-center gap-2">
                        <span className="whitespace-pre-line">{selected.rank}</span>
                        {rankInfo(selected).level > 0 && <StatusPips level={rankInfo(selected).level} />}
                      </span>
                    </Fact>
                  )}
                </dl>
              </div>
            </section>

            {selected.history && (
              <Block id="sec-historia" title="História">
                <Paragraphs text={selected.history} className={`text-amber-950/90 ${READING_TEXT}`} />
              </Block>
            )}

            {(selected.devotees || selected.obligationsRestrictions) && (
              <Block id="sec-devocao" title="Devoção">
                {selected.devotees && (
                  <div className="mb-6">
                    <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[rgb(var(--gilt-rgb))] mb-1">Devotos</p>
                    <p className={`text-amber-950/90 ${READING_TEXT}`}>{selected.devotees}</p>
                  </div>
                )}
                {selected.obligationsRestrictions && (
                  <div className="relative rounded-sm border border-[rgb(var(--blood-hi-rgb))]/45 bg-[rgb(var(--blood-rgb))]/[0.07] px-4 py-4 sm:px-6">
                    <p className="font-display text-sm font-bold uppercase tracking-[0.14em] text-heading mb-2 flex items-center gap-2">
                      <span className="rpg-seal !w-6 !h-6 text-[11px]" aria-hidden="true">!</span>
                      Obrigações & Restrições
                    </p>
                    <Paragraphs text={selected.obligationsRestrictions} className={`text-amber-950/90 ${READING_TEXT}`} />
                  </div>
                )}
              </Block>
            )}

            {granted.length > 0 && (
              <Block id="sec-poderes" title="Poderes concedidos">
                <p className="mb-4 text-amber-950/70">Ao se tornar devoto, você escolhe um destes.</p>
                <div className="grid gap-3 md:grid-cols-2">
                  {granted.map((p) => (
                    <article key={p.name} className="rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/60 px-4 py-3">
                      <h4 className="font-display text-base sm:text-lg font-bold text-heading tracking-wide">{p.name}</h4>
                      {p.prerequisite && (
                        <p className="mt-1 text-sm text-amber-950/70">
                          <strong className="font-semibold text-amber-950">Pré-requisito:</strong> {p.prerequisite}
                        </p>
                      )}
                      {p.description ? (
                        <p className="mt-1.5 text-amber-950/85 text-[1.0rem] leading-[1.6]">{p.description}</p>
                      ) : (
                        <p className="mt-1.5 text-amber-950/50 italic text-sm">Descrição não encontrada nos poderes concedidos.</p>
                      )}
                      {p.origin && <p className="mt-2 font-display text-[10px] font-bold uppercase tracking-widest text-amber-950/45">{p.origin}</p>}
                    </article>
                  ))}
                </div>
                <p className="mt-4 text-sm text-amber-950/60">
                  Lista completa em{" "}
                  <Link href="/poderes/poderes-gerais-concedidos" className={`underline decoration-dotted decoration-[rgb(var(--gilt-rgb))] underline-offset-4 hover:text-amber-950 ${FOCUS}`}>
                    Poderes concedidos
                  </Link>
                  .
                </p>
              </Block>
            )}

            {(selected.motivations || selected.relationships || selected.churchAndClergy) && (
              <Block id="sec-igreja" title="Igreja e relações">
                <div className="space-y-6">
                  {selected.churchAndClergy && (
                    <div>
                      <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[rgb(var(--gilt-rgb))] mb-1">Igreja e clero</p>
                      <Paragraphs text={selected.churchAndClergy} className={`text-amber-950/90 ${READING_TEXT}`} />
                    </div>
                  )}
                  {selected.motivations && (
                    <div>
                      <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[rgb(var(--gilt-rgb))] mb-1">Motivações</p>
                      <Paragraphs text={selected.motivations} className={`text-amber-950/90 ${READING_TEXT}`} />
                    </div>
                  )}
                  {selected.relationships && (
                    <div>
                      <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[rgb(var(--gilt-rgb))] mb-1">Relações</p>
                      <Paragraphs text={selected.relationships} className={`text-amber-950/90 ${READING_TEXT}`} />
                    </div>
                  )}
                </div>
              </Block>
            )}
          </div>
        </ModalShell>
      )}

      {rules.open && (
        <RulesModal title="Regras de Devoção" chapters={CHAPTERS} initialChapter={rules.initialChapter} onChapter={rules.onChapter} onClose={rules.closeRules} />
      )}

      <style jsx global>{`
        .deuses-regras p {
          margin-bottom: 0.75rem;
        }
        .deuses-regras h3 {
          margin-top: 1.5rem;
        }
      `}</style>

      <SiteFooter />
    </div>
  );
}