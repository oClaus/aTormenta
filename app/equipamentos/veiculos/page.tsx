"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import { vehicles } from "@/data/vehicles";
import { Gear } from "@/types/gear";
import { getOriginGroup } from "@/types/power";
import ThemeToggle from "@/components/ThemeToggle";
import {
  FOCUS,
  RichText,
  PageTitle,
  CatalogToolbar,
  ResultsHeading,
  EmptyResults,
  RulesModal,
  useRulesModal,
  SiteFooter,
  type RuleChapter,
} from "@/components/Grimorio";

/* ------------------------------------------------------------------ */
/* Constantes                                                          */
/* ------------------------------------------------------------------ */

const ORIGINS = Array.from(new Set(vehicles.map((i) => getOriginGroup(i.origin)))).sort((a, b) => a.localeCompare(b, "pt-BR"));

/* Valor vazio ou só um traço: mostra "—" sem etiqueta */
const has = (v?: string) => !!v && !["-", "—", "–"].includes(v.trim());

/* ------------------------------------------------------------------ */
/* Glifo                                                               */
/* ------------------------------------------------------------------ */

type Medium = "Terrestre" | "Aquático" | "Aéreo";

/* Meio de deslocamento, tirado do texto: "voo" → aéreo, "natação" → aquático */
const mediumOf = (g: Gear): Medium => (/\bvoo\b/i.test(g.description) ? "Aéreo" : /nata[çc][ãa]o/i.test(g.description) ? "Aquático" : "Terrestre");

const MEDIUMS: Medium[] = ["Terrestre", "Aquático", "Aéreo"];

function MediumGlyph({ medium, className = "" }: { medium: Medium; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {medium === "Terrestre" && (
        <>
          <circle cx="7" cy="17" r="3" />
          <circle cx="17" cy="17" r="3" />
          <path d="M7 17h10M4 11h16l-2 6M7 11V8h7l2 3" />
        </>
      )}
      {medium === "Aquático" && (
        <>
          <path d="M12 3v11M12 3l6 9h-6" />
          <path d="M4 15h16l-2.5 3.5h-11z" />
          <path d="M3 21c1.5-1 3-1 4.5 0s3 1 4.5 0 3-1 4.5 0 3 1 4.5 0" />
        </>
      )}
      {medium === "Aéreo" && (
        <>
          <path d="M12 2.5a6.5 6.5 0 0 0-6.5 6.5c0 3 2.5 5 4 6h5c1.5-1 4-3 4-6A6.5 6.5 0 0 0 12 2.5z" />
          <path d="M9.5 15l.5 3.5M14.5 15l-.5 3.5M9.5 18.5h5v3h-5z" />
        </>
      )}
    </svg>
  );
}

/* Ícone padrão (cabeçalho do card e da tabela): segue o meio do veículo */
function ItemGlyph({ className = "", item }: { className?: string; item?: Gear }) {
  return <MediumGlyph medium={item ? mediumOf(item) : "Terrestre"} className={className} />;
}

/* ------------------------------------------------------------------ */
/* Regras (texto preservado)                                           */
/* ------------------------------------------------------------------ */

const CHAPTERS: RuleChapter[] = [
  {
    id: "caracteristicas",
    chip: "Características",
    title: "Características de Veículos",
    content: () => (
      <ul className="space-y-4">
                  <li className="flex items-start gap-2.5">
<span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span>
<span><strong className="text-heading font-semibold">Tamanho.</strong> O tamanho de um veículo determina o espaço que ele ocupa, bem como seus modificadores de Furtividade e manobras (Tormenta20, p. 107). Além disso, o veículo aplica seu modificador de Furtividade por tamanho nos testes de Pilotagem do piloto.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
<span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span>
<span><strong className="text-heading font-semibold">Deslocamento.</strong> Veículos seguem as regras normais para seus tipos de deslocamento, exceto que um veículo com deslocamento de natação se move apenas sobre a água, a menos que sua descrição especifica que ele podem submergir.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
<span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span>
<span><strong className="text-heading font-semibold">Defesa.</strong> Indica a dureza dos materiais que compõem o veículo. Se o veículo adiciona um atributo (ou outra característica) do piloto à sua Defesa, ele só recebe esse benefício se estiver em movimento.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
<span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span>
<span><strong className="text-heading font-semibold">Pontos de Vida.</strong> Representam a resistência dos materiais que compõem o veículo. Um veículo reduzido a 0 PV ou menos para de funcionar e, se for reduzido a um total de PV negativos igual à metade de seus pontos de vida máximos, é destruído além de qualquer conserto.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
<span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span>
<span><strong className="text-heading font-semibold">Consertando Veículos.</strong> Para consertar um veículo, você gasta 1 hora de trabalho e faz um teste de Ofício (artesão ou outro apropriado) com CD 15. Se passar, recupera 1d8 PV do veículo, +1d8 para cada 5 pontos pelos quais o teste superar a CD. Para cada d8 recuperado, você precisa gastar T$ 10 em materiais. A critério do mestre, várias pessoas podem reparar um veículo ao mesmo tempo, sobretudo se ele for Grande ou maior. Ao contrário de outros objetos, pontos de vida de veículos também podem ser recuperados com habilidades que recuperem PV de construtos, como a magia Transmutar Objetos.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
<span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span>
<div>
                      <strong className="text-heading font-semibold">Tripulação.</strong> Cada veículo exige um ou mais tripulantes, conforme seu tamanho e complexidade.
                      <ul className="space-y-2 mt-3 ml-1 border-l-2 border-[rgb(var(--gilt-rgb))]/40 pl-4">
                        <li>
<span><strong className="text-amber-950 font-semibold">Piloto.</strong> Responsável por conduzir o veículo. Todo veículo tripulado precisa de pelo menos um piloto.</span>
                        </li>
                        <li>
<span><strong className="text-amber-950 font-semibold">Copiloto.</strong> Pode fazer testes de Pilotagem para ajudar o piloto, e pode substituí-lo se necessário.</span>
                        </li>
                        <li>
<span><strong className="text-amber-950 font-semibold">Capitão.</strong> Veículos maiores, como navios, geralmente possuem um capitão. Ele desempenha diversas tarefas adequadas ao veículo e pode fazer testes para ajudar os demais tripulantes.</span>
                        </li>
                      </ul>
                      <p className="mt-3 italic text-amber-950/75">Certos veículos podem ter outros tripulantes especializados, como navegadores, artesãos, canhoneiros, remadores etc. Se a tripulação de um veículo for menor que o necessário, o piloto sofre –2 em testes de Pilotagem. Se for menor que a metade do necessário, a penalidade aumenta para –5.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
<span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span>
<span><strong className="text-heading font-semibold">Passageiros e Carga.</strong> Indica quantos passageiros ou espaços de carga o veículo pode transportar. Como regra geral, um passageiro Pequeno ou Médio que não esteja sobrecarregado equivale a 20 espaços de carga de um veículo. Qualquer sobrecarga do passageiro conta no limite de espaços do veículo.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
<span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span>
<span><strong className="text-heading font-semibold">Cobertura.</strong> Alguns veículos fornecem cobertura, leve ou total, para seus ocupantes (indicado em sua descrição).</span>
                  </li>
                </ul>
    ),
  },
  {
    id: "jogando",
    chip: "Jogando com veículos",
    title: "Jogando com Veículos",
    content: () => (
      <ul className="space-y-4">
                  <li className="flex items-start gap-2.5">
<span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span>
<span><strong className="text-heading font-semibold">Embarcando.</strong> Embarcar em um veículo geralmente é uma ação de movimento. No caso de veículos maiores, como navios, alcançar posições específicas pode demorar mais tempo.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
<span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span>
<div>
                      <strong className="text-heading font-semibold">Pilotagem.</strong> Para conduzir um veículo em combate ou outras situações ruins (por exemplo, uma estrada esburacada para um veículo terrestre, ou um dia de ventania para um veículo voador) você precisa gastar uma ação de movimento e fazer um teste de Pilotagem contra CD 15. Em situações muito ruins (um bosque embarrado para um veículo terrestre, uma tempestade para um veículo voador), a CD aumenta para 25. Se passar, você avança seu deslocamento. Se falhar, avança metade desse deslocamento. Por fim, se falhar por 5 ou mais, sofre um contratempo.
                      <p className="mt-3 pl-4 border-l-2 border-[rgb(var(--gilt-rgb))]/50 text-amber-950/85">Um contratempo pode ser perda de vida (2d6 para veículos Médios ou menores, +2d6 por categoria de tamanho acima), uma colisão ou um problema que desabilite uma roda ou incapacite uma das criaturas que puxa o veículo (veja a seguir).</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
<span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span>
<span><strong className="text-heading font-semibold">Pilotagem Cuidadosa.</strong> No início de cada rodada, você pode pilotar cuidadosamente. Se fizer isso, nessa rodada o deslocamento do veículo diminui pela metade e você recebe +2 em Pilotagem.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
<span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span>
<span><strong className="text-heading font-semibold">Colisões.</strong> Veículos em movimento podem colidir com obstáculos, como paredes, árvores e outros veículos. Quando uma colisão ocorre, o veículo e seus ocupantes sofrem 1d6 pontos de dano de impacto para cada 3m de deslocamento do veículo (mínimo 1d6). Os ocupantes do veículo podem fazer um teste de Reflexos (CD 20 + o total de dados de dano) para reduzir esse dano à metade. A critério do mestre, obstáculos muito pequenos (três ou mais categorias de tamanho menores que o veículo) ou frágeis (como uma pilha de feno) não causam dano de colisão. Já obstáculos muito grandes (duas ou mais categorias de tamanho maiores que o veículo) podem, além do dano, forçar o veículo a parar completamente ou capotar.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
<span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span>
<span><strong className="text-heading font-semibold">Quebrando Rodas.</strong> É possível quebrar ou sabotar as rodas de um veículo ou outras partes necessárias para seu deslocamento, como remos ou velas (veja Ladinagem em Tormenta20, p. 120). Se uma dessas partes for desabilitada, o piloto sofre uma penalidade de –2 em testes de Pilotagem. Se mais da metade dessas partes for desabilitada, o piloto sofre –5 em testes de Pilotagem e o deslocamento do veículo é reduzido à metade. O mestre tem a palavra final sobre quais partes de um veículo interferem em seu deslocamento.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
<span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span>
<span><strong className="text-heading font-semibold">Animais de Tração.</strong> Para veículos puxados por criaturas, a descrição indica quantas delas são necessárias. Se a quantidade de criaturas presentes for menor que o indicado, o piloto sofre –2 em testes de Pilotagem. Se for menor que a metade, a penalidade em Pilotagem aumenta para –5 e o deslocamento do veículo é reduzido à metade.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
<span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span>
<span><strong className="text-heading font-semibold">Atacar em um Veículo.</strong> O balanço de um veículo em movimento torna mais difícil atacar à distância (–2 em testes de ataque) e conta como condição ruim para lançar magias. A critério do mestre, poderes relacionados a combater em veículos, como Pernas do Mar (Tormenta20, p. 48), podem eliminar essas penalidades.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
<span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span>
<span><strong className="text-heading font-semibold">Atropelamento.</strong> Você pode usar uma ação completa para atropelar criaturas. Faça um teste de Pilotagem para conduzir como normal. Se você passar, o veículo percorre até o dobro de seu deslocamento (mínimo 6m) em linha reta, podendo passar pelo espaço ocupado por criaturas menores que ele. Criaturas atropeladas sofrem 1d6 pontos de dano de impacto para cada 1,5m de deslocamento do veículo e ficam caídas (Ref CD igual ao resultado do teste de Pilotagem reduz à metade e evita a condição). Se encontrar uma criatura de tamanho igual ou maior que o seu, em vez de atropelá-la o veículo colide com ela (veja “Colisões”). Veículos Enormes e Colossais são ainda mais perigosos; seus dados de dano mudam respectivamente para d8 e d12.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
<span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span>
<span><strong className="text-heading font-semibold">Aeronaves.</strong> Alguns veículos voadores, como balões, podem ficar parados em pleno ar sem perder sustentação. Já outros (indicados em sua descrição) precisam percorrer pelo menos metade do seu deslocamento a cada rodada para se manter voando. Caso contrário, começam a cair e perder controle; o mestre determina quantas rodadas uma aeronave leva para chegar ao solo (como regra geral, uma queda totalmente livre percorre 150m por rodada). Ao fim disso, a aeronave atinge o chão e sofre dano de queda como normal. Da mesma forma, uma aeronave reduzida a 0 PV ou menos perde a capacidade de voar e cai. Em ambos os casos, o piloto pode fazer um teste de Pilotagem para amortecer queda (veja a perícia Acrobacia).</span>
                  </li>
                </ul>
    ),
  },
];

const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export default function VeiculosPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [originFilter, setOriginFilter] = useState("todos");
  const [medium, setMedium] = useState<Medium | "Todos">("Todos");
  const rules = useRulesModal(CHAPTER_IDS);

  const filtered = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return vehicles
      .filter(
        (item) =>
          (!term ||
            item.name.toLowerCase().includes(term) ||
            item.origin.toLowerCase().includes(term) ||
            item.description.toLowerCase().includes(term)) &&
          (originFilter === "todos" || getOriginGroup(item.origin) === originFilter) &&
          (medium === "Todos" || mediumOf(item) === medium)
      )
      .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  }, [searchTerm, originFilter, medium]);

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">

      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      {/* Cabeçalho com o caminho Início / Equipamentos / Veículos */}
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
            <nav aria-label="Navegação" className="font-display flex items-center flex-wrap gap-x-3 gap-y-1 text-sm font-bold tracking-widest uppercase">
              <Link href="/" className="text-amber-950/70 hover:text-amber-950 transition-colors">Início</Link>
              <span className="text-[rgb(var(--gilt-rgb))]/60" aria-hidden="true">/</span>
              <Link href="/equipamentos" className="text-amber-950/70 hover:text-amber-950 transition-colors">Equipamentos</Link>
              <span className="text-[rgb(var(--gilt-rgb))]/60" aria-hidden="true">/</span>
              <span className="text-heading" aria-current="page">Veículos</span>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Veículos</PageTitle>

        <CatalogToolbar
          searchId="busca-veiculos"
          searchLabel="Buscar veículo"
          placeholder="Buscar por nome, descrição ou origem..."
          searchTerm={searchTerm}
          onSearch={setSearchTerm}
          origins={ORIGINS}
          originFilter={originFilter}
          onOrigin={setOriginFilter}
          onOpenRules={rules.openRules}
        />

        {/* Meio de deslocamento */}
        <div role="group" aria-label="Filtrar por meio" className="mb-8 flex flex-wrap items-center gap-2">
          <span className="font-display text-sm font-bold text-[rgb(var(--gilt-rgb))] tracking-wide mr-1">Meio</span>
          {(["Todos", ...MEDIUMS] as const).map((m) => {
            const active = medium === m;
            const count = m === "Todos" ? vehicles.length : vehicles.filter((v) => mediumOf(v) === m).length;
            return (
              <button
                key={m}
                type="button"
                aria-pressed={active}
                onClick={() => setMedium(m)}
                className={`flex items-center gap-2 rounded-sm border px-3 py-1.5 text-[0.95rem] transition-colors ${FOCUS} ${
                  active
                    ? "border-[rgb(var(--gilt-rgb))] bg-[rgb(var(--gilt-rgb))]/20 text-amber-950 font-semibold"
                    : "border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-inset-rgb))]/60 text-amber-950/80 hover:border-[rgb(var(--gilt-rgb))]/60 hover:text-amber-950"
                }`}
              >
                {m !== "Todos" && <MediumGlyph medium={m} className="w-4 h-4 text-[rgb(var(--gilt-rgb))]" />}
                {m}
                <span className="text-xs text-amber-950/50">{count}</span>
              </button>
            );
          })}
        </div>

        <ResultsHeading>
          {filtered.length} {filtered.length === 1 ? "Veículo Encontrado" : "Veículos Encontrados"}
        </ResultsHeading>

        {filtered.length === 0 ? (
          <EmptyResults>Nenhum veículo encontrado com os filtros aplicados.</EmptyResults>
        ) : (
          <>
            {/* Celular: verbetes */}
            <div className="md:hidden space-y-3 mb-16">
              {filtered.map((item) => (
                <GearEntry key={item.id} item={item} />
              ))}
            </div>

            {/* Computador: tabela de referência */}
            <div className="hidden md:block rpg-frame rounded-sm overflow-x-auto mb-16">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[rgb(var(--bg-card-rgb))] border-b-2 border-[rgb(var(--gilt-rgb))]/40 font-display text-sm text-amber-950/75">
                    <th scope="col" className="py-3 px-4 font-bold tracking-wide">Veículo</th>
                    <th scope="col" className="py-3 px-3 font-bold tracking-wide">Meio</th>
                    <th scope="col" className="py-3 px-4 font-bold tracking-wide text-right">Preço</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((item, i) => (
                    <tr
                      key={item.id}
                      className={`border-b border-[rgb(var(--gilt-rgb))]/10 last:border-b-0 transition-colors hover:bg-[rgb(var(--accent-rgb))]/[0.07] ${i % 2 === 0 ? "bg-[rgb(var(--bg-inset-rgb))]" : "bg-[rgb(var(--bg-card-rgb))]/60"}`}
                    >
                      <td className="py-3 px-4 align-top">
                        <p className="font-display text-base lg:text-lg font-bold text-heading leading-snug flex items-center gap-2">
                          <ItemGlyph item={item} className="text-[rgb(var(--gilt-rgb))] w-4 h-4 shrink-0" />
                          {item.name}
                        </p>
                        <div className="mt-1">
                          <RichText text={item.description} className="text-amber-950/85 text-[1rem] leading-[1.6]" />
                        </div>
                        <p className="mt-1.5 font-display text-[10px] font-bold uppercase tracking-widest text-amber-950/45">{item.origin}</p>
                      </td>
                      <td className="py-3 px-3 align-top whitespace-nowrap text-amber-950/85">
                        <span className="inline-flex items-center gap-1.5">
                          <MediumGlyph medium={mediumOf(item)} className="w-4 h-4 text-[rgb(var(--gilt-rgb))]" />
                          {mediumOf(item)}
                        </span>
                      </td>
                      <td className="py-3 px-4 align-top text-right font-semibold text-[rgb(var(--gilt-rgb))] whitespace-nowrap">{has(item.price) ? item.price : "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </main>

      {/* ================= Modal: Regras ================= */}
      {rules.open && (
        <RulesModal
          title="Regras de Veículos"
          intro={<p className="italic">Carroças carregando repolhos e carruagens carregando princesas. Grandes veleiros singrando os mares e ágeis ornitópteros voando pelos céus. Arton possui diversos veículos, e cada vez mais eles são parte da vida — e das aventuras — dos heróis. Esta seção apresenta regras detalhadas para uso de veículos.</p>}
          chapters={CHAPTERS}
          initialChapter={rules.initialChapter}
          onChapter={rules.onChapter}
          onClose={rules.closeRules}
        />
      )}

      <SiteFooter />
    </div>
  );
}

/* Verbete do veículo (celular): texto inteiro, preço e meio */
function GearEntry({ item }: { item: Gear }) {
  return (
    <article className="rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/60 px-4 pt-4 pb-3">
      <header className="flex items-start justify-between gap-3 mb-2">
        <h3 className="font-display text-lg font-bold text-heading tracking-wide leading-snug flex items-start gap-2">
          <ItemGlyph item={item} className="text-[rgb(var(--gilt-rgb))] w-4 h-4 shrink-0 mt-1" />
          {item.name}
        </h3>
        {has(item.price) && (
          <span className="shrink-0 mt-0.5 rounded-sm border border-[rgb(var(--gilt-rgb))]/40 bg-[rgb(var(--bg-inset-rgb))]/70 px-2 py-0.5 font-display text-xs font-bold text-[rgb(var(--gilt-rgb))] whitespace-nowrap">
            {item.price}
          </span>
        )}
      </header>
      <RichText text={item.description} className="text-amber-950/85 text-[1.0625rem] leading-[1.65]" />
      <footer className="mt-3 pt-2 border-t border-[rgb(var(--gilt-rgb))]/15 flex items-center justify-between gap-3">
        <span className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/50">{item.origin}</span>
        <span className="shrink-0 inline-flex items-center gap-1.5 text-sm text-amber-950/70">
          <MediumGlyph medium={mediumOf(item)} className="w-4 h-4 text-[rgb(var(--gilt-rgb))]" />
          {mediumOf(item)}
        </span>
      </footer>
    </article>
  );
}