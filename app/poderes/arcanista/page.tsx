"use client";

import { Bird, Bug, Cat, Droplet, Egg, Feather, Fish, Flame, FlaskConical, Ghost, Moon, Mountain, Rabbit, Rat, Shell, Snowflake, Sparkles, Squirrel, Turtle, WandSparkles, Waves, Wind, Worm, Zap, type LucideIcon } from "lucide-react";
import { powersArcanista } from "@/data/powers-arcanista";
import ClassPowersPage, { type ClassTheme } from "@/components/ClassPowers";
import { FOCUS, EmptyResults } from "@/components/Grimorio";

/* Identidade do Arcanista: violeta arcano e círculo de conjuração ao fundo */
const THEME: ClassTheme = {
  slug: "arcanista",
  name: "Arcanista",
  title: "Poderes do Arcanista",
  icon: WandSparkles,
  accent: { dark: "160,130,255", light: "104,64,196" },
  motif: (
    <g strokeWidth="0.8">
      <circle cx="100" cy="100" r="96" />
      <circle cx="100" cy="100" r="88" strokeDasharray="2 4" />
      <circle cx="100" cy="100" r="62" />
      <circle cx="100" cy="100" r="24" />
      <path d="M100 12 176 144H24z" />
      <path d="M100 188 24 56h152z" />
      <path d="M100 4v16M100 180v16M4 100h16M180 100h16M32 32l11 11M157 157l11 11M168 32l-11 11M43 157l-11 11" />
      <path d="M92 88l8-8 8 8-8 8zM100 76v-8M100 132v-8" />
    </g>
  ),
  facts: [
    { label: "PV", value: "8 + Constituição" },
    { label: "PM", value: "6 PM por nível" },
  ],
  classLink: "/classes?classe=arcanista",
};

/* ------------------------------------------------------------------ */
/* Familiares (texto preservado; o nome sem os dois-pontos)            */
/* ------------------------------------------------------------------ */

type Familiar = { name: string; source: string; icon: LucideIcon; text: string };
type FamiliarGroup = { id: string; title: string; icon: LucideIcon; intro: string[]; items: Familiar[] };

const FAMILIARS: FamiliarGroup[] = [
  {
    id: "arcanos",
    title: "Familiares Arcanos",
    icon: Sparkles,
    intro: ["Um familiar é uma criatura mágica. Em termos de jogo, é um parceiro especial com o qual você pode se comunicar telepaticamente em alcance longo. Ele obedece a suas ordens, mas ainda está limitado ao que uma criatura de sua espécie pode fazer. Se ele morrer, você fica atordoado por uma rodada. Você pode invocar um novo familiar com um ritual que exige um dia e T$ 100 em ingredientes."],
    items: [
      { name: "Borboleta", source: "", icon: Sparkles, text: "A CD dos testes de Vontade para resistir a suas magias aumenta em +1." },
      { name: "Cobra", source: "", icon: Worm, text: "A CD dos testes de Fortitude para resistir a suas magias aumenta em +1." },
      { name: "Coruja", source: "", icon: Bird, text: "Quando lança uma magia com alcance de toque, você pode pagar 1 PM para aumentar seu alcance para curto." },
      { name: "Corvo", source: "", icon: Feather, text: "Quando faz um teste de Misticismo ou Vontade, você pode pagar 1 PM para rolar dois dados e usar o melhor resultado." },
      { name: "Falcão", source: "", icon: Bird, text: "Você não pode ser surpreendido e nunca fica desprevenido." },
      { name: "Gato", source: "", icon: Cat, text: "Você recebe visão no escuro e +2 em Furtividade." },
      { name: "Lagarto", source: "", icon: Turtle, text: "A CD dos testes de Reflexos para resistir a suas magias aumenta em +1." },
      { name: "Morcego", source: "", icon: Moon, text: "Você adquire percepção às cegas em alcance curto." },
      { name: "Rato", source: "", icon: Rat, text: "Você pode usar seu atributo-chave em Fortitude, no lugar de Constituição." },
      { name: "Sapo", source: "", icon: Droplet, text: "Você soma seu atributo-chave ao seu total de pontos de vida (cumulativo)." },
      { name: "Canifado", source: "", icon: Sparkles, text: "Um canifado familiar permite que você lance Leque Cromático. Caso aprenda novamente essa magia, seu custo diminui em –1 PM." },
      { name: "Grifilho", source: "", icon: Feather, text: "O grifilho permite gastar 1 PM, quando você lança uma magia com alcance de toque, para receber +2 na CD dessa magia." },
      { name: "Lagarto-Elétrico", source: "", icon: Zap, text: "Um lagarto-elétrico familiar fornece +1 PM para gastar em aprimoramentos sempre que você lança uma magia de eletricidade." },
      { name: "Fuinha", source: "A Lenda de Ghanor", icon: Squirrel, text: "Você recebe +2 em Iniciativa e Investigação." },
      { name: "Macaco", source: "A Lenda de Ghanor", icon: Rabbit, text: "Uma vez por rodada, você pode usar seu familiar para sacar ou guardar um item, ou para pegar um item solto Pequeno ou menor (1 espaço ou menos) em alcance curto e que ele consiga alcançar." },
      { name: "Tartaruga", source: "A Lenda de Ghanor", icon: Turtle, text: "Você recebe +1 na Defesa e deslocamento de natação igual ao seu deslocamento básico." },
      { name: "Dragão filhote", source: "", icon: Egg, text: "Dragões filhotes de qualquer tipo podem ser invocados como familiares. Entretanto, isso exige obter um ovo de dragão. (Dragões filhotes são muito bestiais, e transformar um filhote já chocado em familiar é quase impossível). Se tiver um dragão filhote como familiar, suas magias que causam dano do mesmo tipo que o sopro do dragão têm a CD aumentada em +2 e custam –1 PM (cumulativo com outras reduções)." },
      { name: "Estirge", source: "", icon: Bug, text: "Um estirge pode ser invocado como familiar, mas isso requer uma ova de estirge. Um estirge familiar permite que você receba 1 PV temporário cumulativo (até o limite de seu nível) sempre que causa dano a uma criatura viva com uma magia." },
      { name: "Chibi-Kabuto", source: "", icon: Bug, text: "Um chibi-kabuto familiar aumenta em +1 o bônus na Defesa que você recebe por suas magias." },
      { name: "Homúnculo", source: "", icon: FlaskConical, text: "O homúnculo fornece +1 PM para gastar em aprimoramentos sempre que você lança uma magia de transmutação ou veneno." },
      { name: "Tentacute", source: "", icon: Shell, text: "Um tentacute familiar pode ser usado, uma vez por rodada, para sacar ou guardar um item, ou para pegar um item solto Pequeno ou menor (1 espaço ou menos) em alcance curto e que ele consiga alcançar." },
      { name: "Asa-Assassina", source: "", icon: Bird, text: "Uma asa-assassina permite que você gaste 1 PM quando causa dano de corte ou perfuração a uma criatura para deixá-la sangrando." },
      { name: "Stagh", source: "", icon: Snowflake, text: "Um stagh concede +1 na CD de suas magias de frio." },
      { name: "Escorpião de Madeira", source: "", icon: Bug, text: "Um escorpião de madeira familiar fornece resistência a magia e venenos +2. (Dragão Brasil)" },
      { name: "Anomalocaris", source: "", icon: Fish, text: "Um anomalocaris familiar fornece +1 PM para gastar em aprimoramentos sempre que você lança uma magia de Conjuração. Apenas lefou e devotos de Aharadak podem invocar essas criaturas como familiares.(Dragão Brasil)" },
    ],
  },
  {
    id: "elementais",
    title: "Familiares Elementais",
    icon: Flame,
    intro: ["Você possui um familiar elemental que o acompanha como um familiar com as habilidades de um adepto iniciante. Estes familiares são atrelados ao poder \"Familiar Elemental\", concedido por Wynna. Se perder esse parceiro, você pode receber outro com uma cerimônia que exige 1 dia e T$ 100 em oferendas."],
    items: [
      { name: "Aquin'ne", source: "", icon: Waves, text: "Um aquin'ne familiar concede deslocamento de natação 9m e permite lançar magias e respirar debaixo d'água." },
      { name: "T'Peel", source: "", icon: Wind, text: "Um t'peel familiar pode carregar 2 espaços de itens e permite que você lance Queda Suave." },
      { name: "Pakk", source: "", icon: Flame, text: "Um pakk familiar permite que você lance Explosão de Chamas. Caso aprenda novamente essa magia, seu custo diminui em –1 PM." },
      { name: "Terrier", source: "", icon: Mountain, text: "Um terrier familiar concede redução de dano 2/impacto." },
    ],
  },
  {
    id: "vestigios",
    title: "Vestígios como Familiares",
    icon: Ghost,
    intro: ["Vestígios são familiares cobiçados por conjuradores interessados em uma fração do poder mágico feérico. Entretanto, convocar uma destas criaturas não é tarefa simples, mesmo para alguém experiente nos caminhos da magia.", "Para estabelecer o laço necessário para transformar um vestígio em familiar, primeiramente o personagem deve localizar um vestígio. A critério do mestre, isso pode envolver desde uma ou mais cenas de investigação ou interpretação em busca de informações sobre a localização dessas criaturas até uma busca completa (veja Tormenta20, p. 278). Uma vez que tenha localizado um vestígio, o personagem deverá fazer amizade com ele. Novamente, pode ser uma cena de interpretação ou pode envolver outras ações, como cumprir uma missão para as fadas da região. Por fim, o personagem deve realizar um ritual de ligação com o vestígio, que exige um dia e T$ 100 em ingredientes. Isso cria o vínculo mágico necessário para que o vestígio se torne um familiar.", "Obviamente, vilões e outros personagens malignos interessados em um familiar vestígio irão recorrer a outros subterfúgios, que podem até envolver transformar o vestígio em familiar contra sua vontade. Salvar um vestígio nessa situação pode inclusive ser uma forma de incluir uma dessas criaturinhas em sua campanha."],
    items: [
      { name: "Vestígio da Encruzilhada", source: "", icon: Ghost, text: "Um vestígio da encruzilhada familiar reduz em –1 PM o custo de habilidades que permitem rolar dois dados ao fazer um teste e usar o melhor resultado (como a magia Orientação)." },
      { name: "Vestígio da Transformação", source: "", icon: Ghost, text: "Um vestígio da transformação familiar reduz em –1 PM o custo de habilidades com efeitos de metamorfose (como Forma Selvagem ou a magia Metamorfose)." },
      { name: "Vestígio do Limiar", source: "", icon: Ghost, text: "Se uma de suas habilidades causar ao menos dois tipos de dano (como uma Bola de Fogo lançada com um catalisador líquen lilás), o vestígio do limiar familiar aumenta o dano de dois de seus tipos em +2 pontos cada." },
    ],
  },
];

const TOTAL = FAMILIARS.reduce((n, g) => n + g.items.length, 0);
const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/* Carta de criatura: medalhão com o bichinho, nome e o benefício */
function FamiliarCard({ f }: { f: Familiar }) {
  const Icon = f.icon;
  return (
    <article className="card-grain group relative flex flex-row sm:flex-col items-start sm:items-center gap-3 sm:gap-0 rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-card-rgb))] px-3.5 sm:px-4 py-3.5 sm:pt-5 sm:pb-4 text-left sm:text-center shadow-[0_2px_10px_rgba(0,0,0,0.2)] transition-all hover:-translate-y-0.5 hover:border-[rgb(var(--cls-rgb))]/60 hover:shadow-[0_10px_28px_rgba(var(--cls-rgb),0.22)]">
      <span className="relative grid place-items-center shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-full">
        <span className="absolute inset-0 rounded-full border border-dashed border-[rgb(var(--cls-rgb))]/45 transition-transform duration-700 group-hover:rotate-90" aria-hidden="true" />
        <span
          className="absolute inset-1.5 rounded-full border border-[rgb(var(--cls-rgb))]/60"
          style={{ background: "radial-gradient(circle at 35% 30%, rgba(var(--cls-rgb),0.3), rgb(var(--bg-inset-rgb)) 70%)" }}
          aria-hidden="true"
        />
        <Icon size={26} strokeWidth={1.5} className="relative text-[rgb(var(--cls-rgb))]" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex flex-col items-start sm:items-center">
      <h3 className="sm:mt-3 font-display text-lg font-bold text-heading tracking-wide leading-snug">{f.name}</h3>
      {f.source && (
        <span className="mt-1 rounded-sm border border-[rgb(var(--gilt-rgb))]/40 px-1.5 py-0.5 font-display text-[10px] font-bold uppercase tracking-widest text-amber-950/65">{f.source}</span>
      )}
      <span className="my-1.5 sm:my-2.5 h-px w-12 bg-gradient-to-r from-transparent via-[rgb(var(--cls-rgb))]/60 to-transparent" aria-hidden="true" />
      <p className="text-amber-950/90 text-[1rem] leading-[1.55]">{f.text}</p>
      </div>
    </article>
  );
}

function Familiares({ term }: { term: string }) {
  const groups = FAMILIARS.map((g) => ({
    ...g,
    shown: g.items.filter((f) => !term || norm(f.name).includes(term) || norm(f.text).includes(term) || norm(f.source).includes(term)),
  })).filter((g) => g.shown.length > 0);

  if (!groups.length) return <EmptyResults>Nenhum familiar encontrado.</EmptyResults>;

  return (
    <div className="mb-16 space-y-12">
      {/* atalhos para os três tipos */}
      <nav aria-label="Tipos de familiar" className="flex flex-wrap gap-2">
        {groups.map((g) => {
          const Icon = g.icon;
          return (
            <a
              key={g.id}
              href={`#familiares-${g.id}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(`familiares-${g.id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className={`flex items-center gap-2 rounded-sm border border-[rgb(var(--cls-rgb))]/40 bg-[rgb(var(--cls-rgb))]/10 px-3 py-1.5 font-display text-sm font-bold text-amber-950/90 hover:bg-[rgb(var(--cls-rgb))]/20 transition-colors ${FOCUS}`}
            >
              <Icon size={16} className="text-[rgb(var(--cls-rgb))]" aria-hidden="true" />
              {g.title}
              <span className="text-xs font-normal text-amber-950/55">{g.shown.length}</span>
            </a>
          );
        })}
      </nav>

      {groups.map((g) => {
        const Icon = g.icon;
        return (
          <section key={g.id} id={`familiares-${g.id}`} aria-labelledby={`titulo-${g.id}`} className="scroll-mt-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="grid place-items-center w-10 h-10 rounded-full border border-[rgb(var(--cls-rgb))]/60 bg-[rgb(var(--bg-inset-rgb))] text-[rgb(var(--cls-rgb))]">
                <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h2 id={`titulo-${g.id}`} className="font-display text-2xl sm:text-3xl font-bold text-heading tracking-wide">{g.title}</h2>
              <div className="h-px flex-1 bg-gradient-to-r from-[rgb(var(--cls-rgb))]/50 to-transparent" />
            </div>
            {!term && (
              <div className="mb-6 max-w-4xl space-y-3 rounded-sm border border-[rgb(var(--gilt-rgb))]/20 bg-[rgb(var(--bg-card-rgb))]/50 px-4 sm:px-5 py-3.5 shadow-[inset_3px_0_0_rgb(var(--cls-rgb))] text-amber-950/85 text-[1.0625rem] leading-[1.65]">
                {g.intro.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {g.shown.map((f) => (
                <FamiliarCard key={f.name} f={f} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

export default function ArcanistaPoderesPage() {
  return (
    <ClassPowersPage
      theme={THEME}
      powers={powersArcanista}
      extraTab={{ id: "familiares", label: "Familiares", count: TOTAL, render: (term) => <Familiares term={term} /> }}
    />
  );
}