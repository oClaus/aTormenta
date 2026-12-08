import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import { PageTitle, Corners, SectionTitle, SiteFooter } from "@/components/Grimorio";

/*
  Conteúdos de história, cenário e crossover ligados a Arton.
  Para adicionar uma página nova, inclua um item em SECTIONS com o grupo
  em que ela deve aparecer. Os grupos são exibidos na ordem de GROUPS.
*/

type GroupId = "cenario" | "mestre" | "crossover";

const GROUPS: { id: GroupId; title: string; intro: string }[] = [
  {
    id: "cenario",
    title: "Crônicas de Arton",
    intro: "Terras, ordens e respostas oficiais sobre o mundo.",
  },
  {
    id: "mestre",
    title: "Ferramentas do Mestre",
    intro: "Regras e material pronto para levar à mesa.",
  },
  {
    id: "crossover",
    title: "Outras Lendas",
    intro: "Personagens de outras obras trazidos para Arton.",
  },
];

const SECTIONS: { id: string; title: string; description: string; icon: string; href: string; group: GroupId }[] = [
  {
    id: "regioes",
    title: "Regiões",
    description: "Os reinos do Reinado, as terras além dele e os lugares além de Arton.",
    icon: "/temas/regioes.png",
    href: "/mundo-de-arton/regioes",
    group: "cenario",
  },
  {
    id: "organizacoes",
    title: "Organizações",
    description: "Ordens, guildas, exércitos e mercenários reunidos de várias fontes.",
    icon: "/temas/organizacoes.png",
    href: "/mundo-de-arton/organizacoes",
    group: "cenario",
  },
  {
    id: "regreiro",
    title: "Supremo Tribunal Regreiro",
    description: "Dúvidas de regras enviadas por leitores e respondidas na Dragão Brasil.",
    icon: "/temas/regreiro.png",
    href: "/mundo-de-arton/tribunal-regreiro",
    group: "cenario",
  },
  {
    id: "dominio",
    title: "Domínios",
    description: "Regras para governar terras: construções, tropas, impostos e eventos.",
    icon: "/temas/dominio.png",
    href: "/mundo-de-arton/dominio",
    group: "mestre",
  },
  {
    id: "chefes-finais",
    title: "Chefes Finais",
    description: "Transforme qualquer criatura em um chefe final digno do último combate.",
    icon: "/temas/finais.png",
    href: "/mundo-de-arton/chefes-finais",
    group: "mestre",
  },
  {
    id: "pequenas-aventuras",
    title: "Pequenas Aventuras",
    description: "Histórias épicas e desafios emocionantes prontos para jogar.",
    icon: "/temas/pequenas_aventuras.png",
    href: "/pequenas-aventuras",
    group: "mestre",
  },
  {
    id: "chefes",
    title: "Chefes",
    description: "Inimigos de outras obras prontos para adaptação em Tormenta20.",
    icon: "/temas/chefes.png",
    href: "/chefes",
    group: "crossover",
  },
  {
    id: "destino",
    title: "Ligados pelo Destino",
    description: "Os vinte mundos dos deuses e os destinados que fortalecem o grupo.",
    icon: "/temas/destino.png",
    href: "/mundo-de-arton/destino",
    group: "mestre",
  },
];

/* Placa de capítulo: arte em moldura dourada, estandarte com o nome e uma linha do que há dentro */
function ChapterPlate({ section }: { section: (typeof SECTIONS)[number] }) {
  return (
    <Link
      href={section.href}
      className="group block h-full rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgb(var(--accent-rgb))]"
    >
      <article className="rpg-frame card-grain relative h-full rounded-sm bg-[rgb(var(--bg-card-rgb))] p-2 sm:p-2.5 flex flex-col transition-all duration-300 sm:group-hover:-translate-y-1 group-hover:shadow-[0_10px_34px_rgba(var(--accent-rgb),0.25)]">
        <Corners className="opacity-70 group-hover:opacity-100 transition-opacity" />

        <div className="relative aspect-[16/10] overflow-hidden rounded-[2px] border border-[rgb(var(--gilt-rgb))]/40">
          <img
            src={section.icon}
            alt=""
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 shadow-[inset_0_0_30px_rgba(0,0,0,0.45)]" aria-hidden="true" />
        </div>

        <div className="relative z-10 -mt-4 px-3">
          <h3 className="rpg-ribbon font-display text-center">
            <span className="text-sm sm:text-base font-bold leading-tight tracking-wide">{section.title}</span>
          </h3>
        </div>

        <p className="relative z-[2] px-3 pt-3 pb-2 text-center text-[1.02rem] leading-snug text-amber-950/80">
          {section.description}
        </p>
      </article>
    </Link>
  );
}

export default function MundoDeArtonPage() {
  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">

      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      {/* Cabeçalho */}
      <header className="relative z-10 w-full px-4 py-4 sm:p-6 border-b-4 border-double border-[rgb(var(--gilt-rgb))]/40 bg-[rgb(var(--bg-card-rgb))]/90 backdrop-blur-md shadow-sm font-serif">
        <div className="w-full sm:px-4 flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4">
          <Link href="/" className="inline-block group">
            <span
              className="block font-display text-3xl sm:text-4xl font-bold tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-b from-red-700 via-red-800 to-red-950 drop-shadow-sm transition-all group-hover:brightness-125"
              style={{ textShadow: "0 1px 2px rgba(var(--bg-rgb),0.1)" }}
            >
              a-Tormenta
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <nav aria-label="Navegação" className="font-display flex items-center gap-3 text-sm font-bold tracking-widest uppercase">
              <Link href="/" className="text-amber-950/70 hover:text-amber-950 transition-colors">Início</Link>
              <span className="text-[rgb(var(--gilt-rgb))]/60" aria-hidden="true">/</span>
              <span className="text-heading" aria-current="page">Mundo de Arton</span>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Mundo de Arton</PageTitle>
        <p className="-mt-4 mb-10 max-w-[60ch] italic text-amber-950/80 text-[1.0625rem] sm:text-lg leading-[1.7]">
          &quot;Outras lendas, outros heróis, outros monstros — todos encontram seu lugar sob os céus de Arton.&quot;
        </p>

        <div className="space-y-14">
          {GROUPS.map((group) => {
            const items = SECTIONS.filter((s) => s.group === group.id);
            if (items.length === 0) return null;
            return (
              <section key={group.id} aria-labelledby={`grupo-${group.id}`}>
                <SectionTitle id={`grupo-${group.id}`} className="text-2xl sm:text-3xl mb-1">
                  {group.title}
                </SectionTitle>
                <p className="mb-6 pl-[1.4rem] text-amber-950/70 text-[1.02rem]">{group.intro}</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                  {items.map((section) => (
                    <li key={section.id}>
                      <ChapterPlate section={section} />
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        {/* Sobre a seção */}
        <aside className="mt-16 rpg-frame relative rounded-sm bg-[rgb(var(--bg-inset-rgb))] px-6 py-7 sm:px-10 text-center">
          <Corners />
          <h2 className="relative z-[2] font-display text-xl sm:text-2xl font-bold text-heading tracking-wide mb-3">
            Sobre o Mundo de Arton
          </h2>
          <p className="relative z-[2] mx-auto max-w-[68ch] text-amber-950/85 text-[1.0625rem] leading-[1.7]">
            Esta seção reúne conteúdos adaptados de outras fontes para o cenário de Arton: chefes, aventuras curtas e mais material por vir.
            Os escribas continuam trabalhando para trazer novas lendas a este tomo.
          </p>
        </aside>
      </main>

      <SiteFooter />
    </div>
  );
}