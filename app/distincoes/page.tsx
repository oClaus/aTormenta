"use client";

import { useState, useMemo, useRef, type ReactNode } from "react";
import { distinctions } from "@/data/distinctions";
import { Distinction } from "@/types/distinction";
import ThemeToggle from "@/components/ThemeToggle";
import {
  FOCUS,
  READING_TEXT,
  OpenBookGlyph,
  PageTitle,
  CatalogToolbar,
  ResultsHeading,
  EmptyResults,
  RichText,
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

/* ---------- Glifos ---------- */

function MedalGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <circle cx="12" cy="15" r="6" />
      <path d="M8.5 3.5l1.5 5M15.5 3.5l-1.5 5M7 3.5h10" />
      <circle cx="12" cy="15" r="2.5" />
    </svg>
  );
}

function KeyGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <circle cx="8" cy="15" r="4" />
      <path d="M11 12l9-9M16 7l3 3M14 9l2 2" />
    </svg>
  );
}

function SealGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M12 2.5l2.2 2 3-.4.8 2.9 2.6 1.5-1 2.8 1 2.8-2.6 1.5-.8 2.9-3-.4-2.2 2-2.2-2-3 .4-.8-2.9-2.6-1.5 1-2.8-1-2.8 2.6-1.5.8-2.9 3 .4z" />
      <circle cx="12" cy="12" r="3.2" />
    </svg>
  );
}

function BoltGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
    </svg>
  );
}

/* ---------- Capítulos das regras (texto preservado) ---------- */

const CHAPTERS: RuleChapter[] = [
  {
    id: "distincoes",
    chip: "Introdução",
    title: "Distinções",
    content: () => (
      <div className="distincoes-regras space-y-4">
            <p>
              Arton é um mundo de aventureiros que perseguem os mais diversos caminhos. Entretanto, há aqueles para os quais o trivial não é suficiente — não importa quanto poder venha disso. O sinistro e implacável Cavaleiro do Corvo. O orgulhoso e melancólico arqueiro de Lenórienn. São exemplos de aventureiros que desejam pertencer a algo maior. Eles buscam uma distinção.
            </p>
            <p>
              Distinções são um novo conjunto de regras para Tormenta20. São ligadas a algum elemento específico, como uma organização militar, um grupo de estudiosos, os adeptos de uma filosofia e assim por diante. Os bruxos da Tormenta, os mutagenistas e os médicos de Salistick são ótimos exemplos. Distinções também podem representar o resultado de eventos ou escolhas específicas na história de um personagem. Isso inclui, por exemplo, o chapéu-preto e o gigante furioso.
            </p>
            <p>
              Conquistar uma distinção transforma o personagem, aproxima-o de Arton — de suas organizações, ideologias, divindades... Mais do que cumprir requisitos mecânicos e receber bônus, obter uma distinção é parte da história do aventureiro.
            </p>
      </div>
    ),
  },
  {
    id: "distincoes-em-jogo",
    chip: "Distinções em jogo",
    title: "Distinções em jogo",
    content: () => (
      <div className="distincoes-regras space-y-4">
            <p className="mb-4">
              Em termos de regras, uma distinção é um conjunto de poderes exclusivos, disponíveis apenas para personagens que sejam admitidos entre seus membros. Cada distinção é formada por três elementos: admissão, marca da distinção e poderes da distinção. Algumas oferecem um benefício adicional para personagens que obtenham uma certa quantidade de poderes da distinção.
            </p>
            <p>
              O caminho de uma distinção é árduo — apenas aventureiros com certa bagagem conseguem dominar este tipo de conhecimento. Assim, embora qualquer personagem possa tentar realizar os passos necessários para cumprir os critérios de admissão de uma distinção, apenas aqueles de patamar veterano (ou seja, a partir do 5º nível) ou acima podem obter seus poderes.
            </p>
      </div>
    ),
  },
  {
    id: "admissao",
    chip: "Admissão",
    title: "Admissão",
    content: () => (
      <div className="distincoes-regras space-y-4">
            <p className="mb-4">
              Admissão é o conjunto de tarefas e requisitos necessários para conquistar uma distinção. De forma geral, envolve ações dentro da história e não critérios puramente mecânicos. Assim, para se tornar um dracomante real é preciso, em jogo, ter contato com um Dragão-Real. A capacidade mecânica de lançar magias não basta.
            </p>
            <p className="mb-4">
              Uma admissão não acontece no passado do personagem. Começar o jogo com um personagem em nível avançado não dá direito a distinções automáticas. Da mesma forma, admissões nunca acontecem "fora de cena", nos intervalos entre as sessões. Ocorrem estritamente na mesa de jogo.
            </p>
            <p className="mb-4">
              Escolher e ingressar em uma distinção deve ser algo especial, um momento-chave na vida de cada personagem. Por isso, cada admissão é descrita de forma a permitir que o mestre a transforme em parte de sua história, como uma aventura para o grupo ou um interlúdio individual. O mestre tem a palavra final sobre como aplicar os critérios de admissão.
            </p>
            <p>
              Cumpridos os critérios de admissão, o candidato passa a fazer parte da distinção. Como isso ocorre varia, mas o personagem recebe sempre a marca da distinção correspondente e ganha acesso a seus poderes.
            </p>
      </div>
    ),
  },
  {
    id: "marca-da-distincao",
    chip: "Marca da Distinção",
    title: "Marca da Distinção",
    content: () => (
      <div className="distincoes-regras space-y-4">
            <p>
              Uma habilidade especial recebida automaticamente quando o personagem conquista a distinção.
            </p>
      </div>
    ),
  },
  {
    id: "poderes-de-distincao",
    chip: "Poderes de distinção",
    title: "Poderes de distinção",
    content: () => (
      <div className="distincoes-regras space-y-4">
            <p className="mb-4">
              Uma lista de poderes exclusivos que podem ser escolhidos como poderes gerais e, assim como esses, podem possuir outros pré-requisitos mecânicos. Poderes de distinção seguem todas as regras para poderes.
            </p>
            <p>
              Muitas distinções têm poderes ou habilidades com efeitos que variam de acordo com o número de "poderes da distinção" que você possui. Quando isso acontece, refere-se apenas aos poderes da distinção específica que fornece esse poder ou habilidade. Mesmo que você tenha mais de uma distinção, esses efeitos nunca contam os poderes das outras. Algumas distinções possuem poderes que podem ser escolhidos mais de uma vez. A cada vez que o poder é escolhido, conta como um poder separado para efeitos baseados na quantidade de poderes da distinção que você possui.
            </p>
      </div>
    ),
  },
  {
    id: "usando-distincoes",
    chip: "Usando distinções",
    title: "Usando distinções",
    content: () => (
      <div className="distincoes-regras space-y-4">
            <p className="mb-4">
              Além de oferecer novas opções para personagens, as distinções criam novas oportunidades narrativas para mestres e jogadores. Isso é o principal ao usar distinções em uma campanha: a história!
            </p>
            <p className="mb-4">
              A disponibilidade de cada distinção depende do tema da campanha e de como a história transcorre. Uma jornada ambientada em Halak-Tûr dificilmente oferecerá uma chance de visitar o Ninho do Corvo, tornando praticamente impossível conquistar a distinção Cavaleiro do Corvo. Por outro lado, os jogadores são encorajados a conversar com o mestre e apresentar seus objetivos de antemão.
            </p>
            <p>
              O que nos leva a outro ponto. Diferente de muitos outros recursos de regras, distinções não são garantidas. Uma distinção não é um direito do personagem, é algo a ser conquistado. E esse processo de conquista ocorre essencialmente através de ideias e ações dentro da narrativa. Uma distinção deve ser a recompensa por esforço, criatividade e construção da história.
            </p>
      </div>
    ),
  },
  {
    id: "aplicando-admissoes",
    chip: "Aplicando admissões",
    title: "Aplicando admissões",
    content: () => (
      <div className="distincoes-regras space-y-4">
            <p className="mb-4">
              Os critérios de admissão são propositalmente descritos em termos narrativos, não exclusivamente sob a forma de requisitos mecânicos (como ter ou não determinada perícia ou poder). O mestre tem liberdade para aplicá-los da forma que melhor funcionar para seu grupo e campanha.
            </p>
            <p className="mb-4">
              <strong className="text-red-800 uppercase tracking-widest text-sm">Aventuras de admissão.</strong> Certas admissões podem ser resolvidas como uma aventura completa, ou parte de uma aventura. O navio que um capitão do Conclave Pirata deve obter, por exemplo, pode ser conquistado após uma luta contra uma tripulação purista que assolava a costa. Assim, ainda que o teste seja o objetivo de um personagem, o grupo todo poderá participar. Diversas distinções indicarão que há partes da admissão possíveis de serem realizadas pelo grupo todo. O objetivo é facilitar a inclusão desses requisitos sem que os outros jogadores fiquem de lado. Desse modo, todos podem colaborar com o objetivo de um de seus membros.
            </p>
            <p className="mb-4">
              <strong className="text-red-800 uppercase tracking-widest text-sm">Tempo entre aventuras e testes estendidos.</strong> Sempre que possível, as etapas de uma admissão devem ser resolvidas como parte de uma aventura. Entretanto, em alguns casos, a tarefa pode ser exclusiva do candidato, ou pode ser algo em que só alguém com conhecimento apropriado poderia ajudar (como construir a máquina voadora de um aeronauta goblin). Nesses casos, usar uma ação de tempo entre aventuras pode funcionar, mas com moderação. Não resolva toda a admissão usando essa ferramenta. Guarde esse recurso para pequenas partes da admissão ou tarefas bastante objetivas e específicas.
            </p>
            <p className="mb-4">
              Testes estendidos podem ser usados em casos semelhantes, como para resolver desafios propostos por um mentor ou examinador, tal como um teste estendido de Misticismo para demonstrar domínio sobre magia. Funcionam muito bem para representar tarefas complexas dentro de uma etapa maior da admissão.
            </p>
            <p className="mb-4">
              <strong className="text-red-800 uppercase tracking-widest text-sm">História e ideias.</strong> Como já dissemos, o processo de admissão deve ser resolvido dentro da história. Isso inclui a boa e velha interpretação. Nenhuma das mecânicas anteriores permitirá encontrar um mentor automaticamente, por exemplo, a menos que o personagem esteja empenhado nessa tarefa. É preciso visitar locais ligados à distinção, investigar boatos... Como principal interessado em conquistar uma distinção, o jogador é o responsável por dedicar todo o esforço necessário.
            </p>
            <p>
              <strong className="text-red-800 uppercase tracking-widest text-sm">Mentores de distinções.</strong> Algumas distinções exigem a orientação de um mentor. Alguém que conhece os mais variados aspectos da distinção e, sobretudo, que tem vontade, tempo, disposição e paciência para ensinar outras pessoas. Em termos de regras, um mentor deve ser um NPC de pelo menos patamar veterano e possuir no mínimo três poderes da distinção. Distinções que representam organizações formais podem possuir critérios adicionais para que alguém seja considerado um mentor. Em todos os casos, o mestre tem a palavra final.
            </p>
      </div>
    ),
  },
  {
    id: "e-agora",
    chip: "E agora?",
    title: "E agora?",
    content: () => (
      <div className="distincoes-regras space-y-4">
            <p className="mb-4">
              Conquistar uma distinção sempre será um marco na história do personagem. Em alguns casos, isso será acompanhado de uma cerimônia formal (como a iniciação de um Cavaleiro do Corvo), enquanto em outros será simplesmente um sentimento de realização profunda. Por fim, algumas distinções promovem verdadeiras transformações físicas no candidato, como o processo de se tornar um gigante furioso.
            </p>
            <p className="mb-4">
              Tornar-se um Cavaleiro do Corvo, por exemplo, significa aceitar o estigma de fora da lei ou mesmo vilão, dedicar sua vida ao combate à Tormenta e perder grande parte de sua individualidade. Mesmo assim, as mudanças promovidas por uma distinção não são obrigações cumpridas a contragosto, mas escolhas conscientes do personagem.
            </p>
            <p>
              Em suma, conquistar uma distinção não significa apenas ter acesso a um novo conjunto de poderes. Ao receber uma distinção, o personagem se torna algo diferente e especial.
            </p>
      </div>
    ),
  },
];
const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

/* ---------- Texto vindo dos dados ---------- */

/* RichText do Grimório + títulos "### Assim" dentro do texto (o texto não muda) */
function Lore({ text, className = "" }: { text: string; className?: string }) {
  const parts: { title?: string; body: string }[] = [{ body: "" }];
  text.replace(/[ \t]*###\s+/g, "\n### ").split(/\r?\n|\\n/).forEach((line) => {
    const m = line.trim().match(/^###\s+(.*)$/);
    if (m) parts.push({ title: m[1], body: "" });
    else parts[parts.length - 1].body += line + "\n";
  });
  return (
    <div className="space-y-6">
      {parts
        .filter((p) => p.title || p.body.trim())
        .map((p, i) => (
          <div key={i} className="space-y-3">
            {p.title && (
              <h4 className="font-display text-lg sm:text-xl font-bold text-amber-950 tracking-wide border-b border-[rgb(var(--gilt-rgb))]/25 pb-1.5">{p.title}</h4>
            )}
            {p.body.trim() && <RichText text={p.body.trim()} className={className} />}
          </div>
        ))}
    </div>
  );
}

const firstTitle = (text?: string) => text?.match(/(?:^|\n|\\n)\s*###\s+([^\n\\]+)/)?.[1]?.trim();

/* ---------- Página ---------- */

type SectionId = "intro" | "admissao" | "marca" | "poderes" | "extras";

function Block({ id, title, glyph, children }: { id: string; title: string; glyph?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-4">
      <h3 className="font-display text-xl sm:text-2xl font-bold text-heading tracking-wide mb-4 flex items-center gap-3">
        {glyph ? <span className="text-[rgb(var(--gilt-rgb))] shrink-0">{glyph}</span> : <span className="w-2 h-2 rotate-45 bg-[rgb(var(--gilt-rgb))] shrink-0" aria-hidden="true" />}
        {title}
        <span className="h-px flex-1 bg-gradient-to-r from-[rgb(var(--gilt-rgb))]/40 to-transparent" aria-hidden="true" />
      </h3>
      {children}
    </section>
  );
}

export default function DistincoesPage() {
  const [search, setSearch] = useState("");
  const [originFilter, setOriginFilter] = useState("todos");
  const [selected, setSelected] = useState<Distinction | null>(null);
  const rules = useRulesModal(CHAPTER_IDS);
  const bodyRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  useItemLink("distincao", distinctions, selected, setSelected);

  // Todas as edições da Dragão Brasil viram uma opção só no filtro
  const groupOf = (origin: string) => (origin.startsWith("Dragão Brasil") ? "Dragão Brasil" : origin);
  const origins = useMemo(() => Array.from(new Set(distinctions.map((d) => groupOf(d.origin)))).sort((a, b) => a.localeCompare(b, "pt-BR")), []);
  const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const term = norm(search.trim());
  const list = useMemo(
    () =>
      distinctions
        .filter(
          (d) =>
            (originFilter === "todos" || groupOf(d.origin) === originFilter) &&
            (!term || norm(d.name).includes(term) || d.powers.some((p) => norm(p.name).includes(term)) || norm(d.introduction).includes(term))
        )
        .sort((a, b) => a.name.localeCompare(b.name, "pt-BR")),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [term, originFilter]
  );

  const sections: { id: SectionId; label: string; short: string }[] = selected
    ? ([
        { id: "intro", label: "Introdução", short: "Intro" },
        selected.admission ? { id: "admissao", label: "Admissão", short: "Admissão" } : null,
        selected.mark ? { id: "marca", label: "Marca", short: "Marca" } : null,
        selected.powers.length ? { id: "poderes", label: `Poderes (${selected.powers.length})`, short: "Poderes" } : null,
        selected.extras ? { id: "extras", label: firstTitle(selected.extras) ?? "Extras", short: "Extras" } : null,
      ].filter(Boolean) as { id: SectionId; label: string; short: string }[])
    : [];
  const spy = useScrollSpy(bodyRef, sections.map((s) => s.id), "sec-", !!selected);
  useCenterInStrip(stripRef, `tab-${spy.current}`);
  const close = () => setSelected(null);

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      <SiteHeader current="Distinções" themeToggle={<ThemeToggle />} />

      <main className="relative z-10 w-full px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Distinções</PageTitle>
        <p className="-mt-4 mb-8 text-amber-950/80 text-lg leading-relaxed max-w-[70ch]">
          Ordens, escolas e destinos que transformam o aventureiro. Cada distinção é conquistada na história e abre poderes exclusivos.
        </p>

        <CatalogToolbar
          searchId="busca-distincoes"
          searchLabel="Buscar distinção"
          placeholder="Buscar por nome, poder ou descrição..."
          searchTerm={search}
          onSearch={setSearch}
          origins={origins}
          originFilter={originFilter}
          onOrigin={setOriginFilter}
          onOpenRules={rules.openRules}
        />

        <ResultsHeading>
          {list.length} {list.length === 1 ? "distinção" : "distinções"}
        </ResultsHeading>

        {list.length === 0 ? (
          <EmptyResults>Nenhuma distinção encontrada nos registros.</EmptyResults>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-x-3 gap-y-1 sm:gap-x-5">
            {list.map((d) => (
              <RpgCard key={d.id} name={d.name} image={d.image} fallback={<MedalGlyph className="text-[rgb(60,55,50)]/35" />} onOpen={() => setSelected(d)}>
                <p className="mt-2.5 text-center font-display text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-amber-950/65">
                  {d.powers.length} {d.powers.length === 1 ? "poder" : "poderes"}
                </p>
                <OriginSeal>{d.origin}</OriginSeal>
              </RpgCard>
            ))}
          </div>
        )}
      </main>

      {/* ================= Modal da distinção ================= */}
      {selected && (
        <ModalShell
          labelledBy="distincao-titulo"
          onClose={close}
          wide
          bodyRef={bodyRef}
          header={
            <>
              <ModalTitle id="distincao-titulo" name={selected.name} origin={selected.origin} onClose={close} />
              <SectionTabs items={sections} current={spy.current} onSelect={(id) => spy.goTo(id)} idPrefix="tab-" stripRef={stripRef} label="Seções da distinção" />
            </>
          }
        >
          <div className="px-4 py-7 sm:px-6 md:px-10 md:py-9 space-y-14">
            <section id="sec-intro" className="flow-root">
              {selected.image && (
                <figure className="rpg-arch mx-auto mb-6 w-44 sm:w-52 md:float-right md:ml-8 md:mb-4 md:w-60 bg-[rgb(var(--portrait-rgb))] overflow-hidden">
                  <img src={selected.image} alt={selected.name} className="w-full h-auto px-3 pt-6 pb-3 mix-blend-multiply" />
                </figure>
              )}
              <Lore text={selected.introduction} className={`text-amber-950/90 ${READING_TEXT}`} />
            </section>

            {selected.admission && (
              <Block id="sec-admissao" title="Admissão" glyph={<KeyGlyph />}>
                <div className="rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-card-rgb))]/50 px-4 py-4 sm:px-6">
                  <Lore text={selected.admission} className={`text-amber-950/90 ${READING_TEXT}`} />
                </div>
              </Block>
            )}

            {selected.mark && (
              <Block id="sec-marca" title="Marca da Distinção" glyph={<SealGlyph />}>
                <div className="relative rounded-sm border border-[rgb(var(--gilt-rgb))]/55 bg-[rgb(var(--gilt-rgb))]/[0.07] px-4 py-4 sm:px-6 shadow-[inset_3px_0_0_rgb(var(--gilt-rgb))]">
                  <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[rgb(var(--gilt-rgb))] mb-2">Recebida ao conquistar a distinção</p>
                  <Lore text={selected.mark} className={`text-amber-950/90 ${READING_TEXT}`} />
                </div>
              </Block>
            )}

            {selected.powers.length > 0 && (
              <Block id="sec-poderes" title="Poderes de distinção" glyph={<BoltGlyph />}>
                <div className="grid gap-3 lg:grid-cols-2 items-start">
                  {selected.powers.map((p) => (
                    <article key={p.name} className="rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/60 px-4 py-3">
                      <h4 className="font-display text-base sm:text-lg font-bold text-heading tracking-wide mb-1.5">{p.name}</h4>
                      <Lore text={p.description} className="text-amber-950/85 text-[1.0rem] leading-[1.6]" />
                    </article>
                  ))}
                </div>
              </Block>
            )}

            {selected.extras && (
              <section id="sec-extras" className="scroll-mt-4">
                <Lore text={selected.extras} className={`text-amber-950/90 ${READING_TEXT}`} />
              </section>
            )}
          </div>
        </ModalShell>
      )}

      {rules.open && (
        <RulesModal title="Regras de Distinção" chapters={CHAPTERS} initialChapter={rules.initialChapter} onChapter={rules.onChapter} onClose={rules.closeRules} />
      )}

      <SiteFooter />
    </div>
  );
}