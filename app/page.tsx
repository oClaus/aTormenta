import ThemeToggle from "@/components/ThemeToggle";
import { Corners, SiteFooter } from "@/components/Grimorio";
import { races } from "@/data/races";
import { classes } from "@/data/classes";
import { origins } from "@/data/origins";
import { gods } from "@/data/gods";
import { spells } from "@/data/spells";
import { threats } from "@/data/threats";
import { conditions } from "@/data/conditions";
import { complications } from "@/data/complicacoes";
import { distinctions } from "@/data/distinctions";

import HomeGrid, { type HomeTheme } from "@/components/HomeGrid";

/* A página roda no servidor: as contagens vêm dos dados sem pesar no navegador */

const n = (value: number, one: string, many: string) => `${value.toLocaleString("pt-BR")} ${value === 1 ? one : many}`;

/* "keywords" só ajudam a busca a achar a seção por outras palavras */
const THEMES: HomeTheme[] = [
  { id: "racas", title: "Raças", icon: "/temas/racas.png", count: n(races.length, "raça", "raças"), keywords: "povos humano elfo anao" },
  { id: "classes", title: "Classes", icon: "/temas/classes.png", count: n(classes.length, "classe", "classes"), keywords: "arcanista guerreiro clerigo ladino" },
  { id: "origem", title: "Origem", icon: "/temas/origem.png", count: n(origins.length, "origem", "origens"), keywords: "origens passado" },
  { id: "deuses", title: "Deuses", icon: "/temas/deuses.png", count: n(gods.length, "divindade", "divindades"), keywords: "divindades panteao devocao devoto" },
  { id: "poderes", title: "Poderes", icon: "/temas/poderes.png", keywords: "gerais concedidos combate destino tormenta" },
  { id: "pericias", title: "Perícias", icon: "/temas/pericias.png", keywords: "testes" },
  { id: "complicacoes", title: "Complicações", icon: "/temas/complicacoes.png", count: n(complications.length, "complicação", "complicações"), keywords: "idade" },
  { id: "distincoes", title: "Distinções", icon: "/temas/distincoes.png", count: n(distinctions.length, "distinção", "distinções") },
  { id: "equipamentos", title: "Equipamentos", icon: "/temas/equipamentos.png", keywords: "armas armaduras escudos itens magicos esotericos alquimicos" },
  { id: "magias", title: "Magias", icon: "/temas/magias.png", count: n(spells.length, "magia", "magias"), keywords: "arcanas divinas feiticos" },
  { id: "tesouros", title: "Tesouros", icon: "/temas/tesouro.jpg", keywords: "recompensas riquezas" },
  { id: "parceiros", title: "Parceiros", icon: "/temas/parceiros.png", keywords: "familiar aliados" },
  { id: "montarias", title: "Montarias", icon: "/temas/montarias.png", keywords: "cavalo" },
  { id: "regras", title: "Regras do Jogo", icon: "/temas/regras.png", keywords: "testes atributos" },
  { id: "combate", title: "Combate", icon: "/temas/combate.png", keywords: "acoes ataque iniciativa manobras" },
  { id: "condicoes", title: "Condições", icon: "/temas/condicoes.png", count: n(conditions.length, "condição", "condições"), keywords: "abalado caido atordoado" },
  { id: "perigos", title: "Perigos", icon: "/temas/perigos.png", keywords: "armadilhas" },
  { id: "ameacas", title: "Ameaças", icon: "/temas/ameacas.png", count: n(threats.length, "ameaça", "ameaças"), keywords: "monstros criaturas inimigos bestiario chefes" },
  { id: "mundo-de-arton", title: "Mundo de Arton", icon: "/temas/mundo-de-arton.png", keywords: "historia regioes reinado lore crossover" },
  { id: "ficha-t20", title: "Fichas", icon: "/temas/fichas.png", href: "/fichas-t20.html", keywords: "ficha personagem" },
  { id: "mesa-do-mestre", title: "Escudo do Mestre", icon: "/temas/mestre.png", href: "/mesa-do-mestre.html", keywords: "mestre mesa encontros npc" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      {/* Cabeçalho */}
      <header className="relative z-10 w-full border-b-4 border-double border-[rgb(var(--gilt-rgb))]/40 bg-[rgb(var(--bg-card-rgb))]/90 backdrop-blur-md shadow-sm px-4 pt-14 pb-8 sm:pt-12 sm:pb-10 text-center">
        <ThemeToggle className="absolute top-4 right-4 md:top-6 md:right-8" />
        <h1
          className="font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-[0.12em] uppercase text-transparent bg-clip-text bg-gradient-to-b from-red-700 via-red-800 to-red-950 drop-shadow-sm"
          style={{ textShadow: "0 0 28px rgba(127,29,29,0.3)" }}
        >
          A-Tormenta
        </h1>
        <div className="mt-4 flex items-center justify-center gap-4">
          <span className="hidden sm:block h-px w-16 bg-gradient-to-r from-transparent to-[rgb(var(--gilt-rgb))]" aria-hidden="true" />
          <span className="w-1.5 h-1.5 rotate-45 bg-[rgb(var(--gilt-rgb))]" aria-hidden="true" />
          <p className="font-display text-sm tracking-[0.28em] uppercase font-bold text-[rgb(var(--gilt-rgb))]">Compêndio de Tormenta</p>
          <span className="w-1.5 h-1.5 rotate-45 bg-[rgb(var(--gilt-rgb))]" aria-hidden="true" />
          <span className="hidden sm:block h-px w-16 bg-gradient-to-l from-transparent to-[rgb(var(--gilt-rgb))]" aria-hidden="true" />
        </div>
      </header>

      <main className="relative z-10 w-full max-w-[1920px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="mb-8 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-heading tracking-wide">Grimório de Conteúdos</h2>
          <p className="mt-2 text-amber-950/75 italic text-lg">&quot;Escolha seu caminho e prepare-se para o que há de vir...&quot;</p>
        </div>

        <HomeGrid themes={THEMES} />

        {/* Sobre */}
        <section className="rpg-frame card-grain relative mt-20 rounded-sm bg-[rgb(var(--bg-inset-rgb))] px-5 py-8 sm:px-10 text-center">
          <Corners />
          <span className="text-[rgb(var(--gilt-rgb))]/70 text-xl" aria-hidden="true">❖</span>
          <h2 className="mt-1 font-display text-2xl font-bold text-heading uppercase tracking-widest">Sobre o Compêndio</h2>
          <p className="mt-4 mx-auto max-w-[70ch] text-amber-950/90 text-lg leading-relaxed">
            Este tomo contém o conhecimento acumulado sobre o mundo de Tormenta. O conteúdo ainda está sendo transcrito pelos escribas. Sugestões são bem-vindas na taverna mais próxima.
          </p>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}