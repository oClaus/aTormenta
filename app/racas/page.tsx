"use client";

import { useState, useMemo, useRef } from "react";
import { getOriginGroup } from "@/types/power";
import { Race, isFixedModifier, isFlexibleModifier, type AttributeModifier } from "@/types/race";
import { races } from "@/data/races";
import ThemeToggle from "@/components/ThemeToggle";
import {
  READING_TEXT,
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

function RaceGlyph({ className = "" }: { className?: string }) {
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
      <path d="M12 3c2.5 2 4 5 4 8.5C16 16 14.5 19 12 21c-2.5-2-4-5-4-9.5C8 8 9.5 5 12 3z" />
      <path d="M9 10.5c1 .8 2 1.2 3 1.2s2-.4 3-1.2" />
      <circle cx="12" cy="8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/* ---------- Atributos ---------- */

const ATTRIBUTES: { key: AttributeModifier["attribute"]; abbr: string; name: string }[] = [
  { key: "for", abbr: "FOR", name: "Força" },
  { key: "des", abbr: "DES", name: "Destreza" },
  { key: "con", abbr: "CON", name: "Constituição" },
  { key: "int", abbr: "INT", name: "Inteligência" },
  { key: "sab", abbr: "SAB", name: "Sabedoria" },
  { key: "car", abbr: "CAR", name: "Carisma" },
];

const abbrOf = (key: string) => ATTRIBUTES.find((a) => a.key === key)?.abbr ?? key.toUpperCase();

const formatModifier = (modifier: number) => (modifier > 0 ? `+${modifier}` : `${modifier}`.replace("-", "−"));

// Verde para bônus, vermelho para penalidade; legíveis nos dois temas
const modifierColor = (modifier: number) => {
  if (modifier > 0) return "text-emerald-700 [[data-theme=dark]_&]:text-emerald-400";
  if (modifier < 0) return "text-heading";
  return "text-amber-950/40";
};

/* ---------- Capítulos das Regras das Raças (texto preservado) ---------- */

const CHAPTERS: RuleChapter[] = [
  {
    id: "racas",
    chip: "Raças",
    title: "Raças",
    content: () => (
      <>
        <p>As raças de Arton são muito variadas entre si. Na maior parte do mundo civilizado um personagem não será hostilizado por pertencer a qualquer raça. Contudo, alguns antros de vilania podem nutrir verdadeiro ódio por determinadas raças — a Supremacia Purista, por exemplo, despreza não humanos. A exceção a isso são os lefou. Tocados pela Tormenta, a maior ameaça deste mundo, os lefou atraem medo em todos os reinos.</p>
        <p>Algumas raças são mais numerosas ou têm papel predominante na história de Arton — humanos, anões, dahllan, elfos, goblins, lefou, minotauros e qareen. O povo do continente está acostumado a ver membros dessas raças. Uma vila humana pode ter um ferreiro anão, por exemplo, e ninguém ficará surpreso.</p>
        <p>Mas essas não são as únicas raças de Arton. Dentre toda a variedade dos seres deste mundo, há um grupo de raças mais raras: golens, hynne, kliren, medusas, osteon, sereias, sílfides, suraggel e trogs. A maioria das pessoas nunca viu um membro dessas raças. Pode considerar que são míticas, que foram extintas ou que jamais pisaram no continente. Um membro dessas raças pode atrair curiosidade, espanto ou até medo por onde passar. Em termos de jogo, essas raças possuem mecânicas mais avançadas e são indicadas para jogadores veteranos.</p>
        <p>Quase todas as grandes sagas artonianas são sobre grupos de diferentes raças. Aventureiros aprendem a ver o melhor em cada indivíduo e, ao longo de uma vida de viagens e batalhas, acostumam-se até mesmo ao mais exótico companheiro.</p>
      </>
    ),
  },
  {
    id: "escolhendo-sua-raca",
    chip: "Escolhendo",
    title: "Escolhendo sua Raça",
    content: () => (
      <>
        <p>Após definir seus atributos, é hora de escolher sua raça. Você pode escolher qualquer raça, mas dependendo do seu conceito de personagem, algumas são mais indicadas que outras.</p>
        <p>Se você quiser um personagem bom de briga, por exemplo, minotauro é uma boa escolha. Se gosta de lançar magias, vá de elfo. Já se prefere resolver seus problemas na lábia, escolha qareen. Da mesma forma, algumas raças não são indicadas para certos conceitos. Um trog estudioso provavelmente não será muito competente, assim como um hynne brigão. Humanos são um caso especial — são a raça mais versátil, capazes de se destacar em qualquer carreira. Se estiver em dúvida, vá de humano.</p>
        <p>Como dito acima, todas as raças funcionam para todos os tipos de personagem, e fazer combinações inusitadas pode ser muito divertido. Mas, se você for um jogador iniciante, prefira uma raça que forneça um bônus no atributo principal de sua classe.</p>
      </>
    ),
  },
  {
    id: "caracteristicas-das-racas",
    chip: "Características",
    title: "Características das Raças",
    content: () => (
      <ul className="list-none space-y-3">
        <li className="flex items-start gap-2">
          <span className="text-[rgb(var(--gilt-rgb))] mt-2 text-[10px]" aria-hidden="true">◆</span>
          <span>Sua raça modifica seus atributos, podendo aumentá-los acima de 4 ou diminuí-los abaixo de –2.</span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-[rgb(var(--gilt-rgb))] mt-2 text-[10px]" aria-hidden="true">◆</span>
          <span>Você possui todas as habilidades de sua raça.</span>
        </li>
      </ul>
    ),
  },
  {
    id: "variantes-e-crossovers",
    chip: "Variantes",
    title: "Raças Variantes e Crossovers",
    content: () => (
      <>
        <p>Será apresentado ideias que podem não se encaixar muito bem no cenário canônico de Arton, mas que seriam interessantes de acontecer em outras versões do universo de Tormenta20. Para representar as raças que só funcionam em versões diferentes de Arton, o ícone <strong className="font-sans text-heading font-bold">Ω</strong> aparecerá ao lado do nome de cada uma.</p>
        <p>Da mesma forma que fazemos com as classes variantes, o nome da raça apresentada ao lado do nome da variante representa a raça original na qual a variante se baseia.</p>
      </>
    ),
  },
];

const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

type SectionId = "geral" | "atributos" | "habilidades" | "extra";

export default function RacasPage() {
  const [selectedRace, setSelectedRace] = useState<Race | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [originFilter, setOriginFilter] = useState<string>("todos");
  const rules = useRulesModal(CHAPTER_IDS);
  useItemLink("raca", races, selectedRace, setSelectedRace);

  const bodyRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);

  const availableOrigins = useMemo(() => {
  const origins = new Set<string>();
  races.forEach((race) => origins.add(getOriginGroup(race.origin)));
  return Array.from(origins).sort((a, b) => a.localeCompare(b, "pt-BR"));
  }, []);

  const filteredRaces = races
    .filter((race) => {
    const matchesSearch =
      race.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      race.origin.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesOrigin =
      originFilter === "todos" || getOriginGroup(race.origin) === originFilter;

    return matchesSearch && matchesOrigin;
  })
  .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));

  const sections: { id: SectionId; label: string; short: string }[] = selectedRace
    ? [
        { id: "geral", label: "Visão geral", short: "Geral" },
        { id: "atributos", label: "Atributos", short: "Atributos" },
        { id: "habilidades", label: "Habilidades", short: "Habilidades" },
        ...(selectedRace.extra ? [{ id: "extra" as SectionId, label: "Conteúdo extra", short: "Extra" }] : []),
      ]
    : [];

  const spy = useScrollSpy(bodyRef, sections.map((s) => s.id), "sec-", !!selectedRace);
  useCenterInStrip(stripRef, `tab-${spy.current}`);

  const closeRace = () => setSelectedRace(null);

  const fixedMods = selectedRace ? selectedRace.attributeModifiers.filter(isFixedModifier) : [];
  const flexibleMods = selectedRace ? selectedRace.attributeModifiers.filter(isFlexibleModifier) : [];

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">

      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      <SiteHeader current="Raças" themeToggle={<ThemeToggle />} />

      <main className="relative z-10 w-full px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Raças</PageTitle>

        <CatalogToolbar
          searchId="busca-racas"
          searchLabel="Buscar raça"
          searchTerm={searchTerm}
          onSearch={setSearchTerm}
          origins={availableOrigins}
          originFilter={originFilter}
          onOrigin={setOriginFilter}
          onOpenRules={rules.openRules}
        />

        <ResultsHeading>{filteredRaces.length} Raças Encontradas</ResultsHeading>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-x-3 gap-y-3 sm:gap-x-6 sm:gap-y-8 w-full mb-16">
          {filteredRaces.map((race) => {
            const fixed = race.attributeModifiers.filter(isFixedModifier);
            const flexible = race.attributeModifiers.filter(isFlexibleModifier);
            return (
              <RpgCard
                key={race.id}
                name={race.name}
                image={race.image}
                fallback={<RaceGlyph className="text-[rgb(60,55,50)]/35" />}
                onOpen={() => setSelectedRace(race)}
              >
                {/* Modificadores de atributo: o que o jogador compara ao escolher */}
                <div className="mt-3 min-h-[1.75rem] flex flex-wrap items-center justify-center gap-1">
                  {fixed.map((mod, i) => (
                    <span
                      key={i}
                      className="inline-flex items-baseline gap-1 rounded-sm border border-[rgb(var(--gilt-rgb))]/35 bg-[rgb(var(--bg-inset-rgb))]/70 px-1.5 py-0.5 font-display text-[11px] sm:text-xs font-bold"
                    >
                      <span className="text-amber-950/75">{abbrOf(mod.attribute)}</span>
                      <span className={modifierColor(mod.modifier)}>{formatModifier(mod.modifier)}</span>
                    </span>
                  ))}
                  {fixed.length > 0 && flexible.length > 0 && (
                    <span
                      title={flexible.map((f) => f.description).join(" / ")}
                      className="inline-flex items-center rounded-sm border border-[rgb(var(--gilt-rgb))]/35 px-1.5 py-0.5 font-display text-[11px] sm:text-xs font-bold text-[rgb(var(--gilt-rgb))]"
                    >
                      ✦<span className="sr-only">{flexible.map((f) => f.description).join(" / ")}</span>
                    </span>
                  )}
                  {fixed.length === 0 && flexible.length > 0 && (
                    <p className="text-center text-xs sm:text-sm italic leading-snug text-amber-950/75 line-clamp-2">
                      {flexible.map((f) => f.description).join(" / ")}
                    </p>
                  )}
                </div>
                <OriginSeal>{race.origin}</OriginSeal>
              </RpgCard>
            );
          })}
        </div>

        {filteredRaces.length === 0 && <EmptyResults>Nenhuma Raça encontrada nos registros.</EmptyResults>}
      </main>

      {/* ================= Modal: Regras das Raças ================= */}
      {rules.open && (
        <RulesModal
          title="Regras das Raças"
          chapters={CHAPTERS}
          initialChapter={rules.initialChapter}
          onChapter={rules.onChapter}
          onClose={rules.closeRules}
        />
      )}

      {/* ================= Modal: Raça ================= */}
      {selectedRace && (
        <ModalShell
          labelledBy="raca-titulo"
          onClose={closeRace}
          bodyRef={bodyRef}
          header={
            <>
              <ModalTitle id="raca-titulo" name={selectedRace.name} origin={selectedRace.origin} onClose={closeRace} />
              <SectionTabs
                items={sections}
                current={spy.current}
                onSelect={(id) => spy.goTo(id)}
                idPrefix="tab-"
                stripRef={stripRef}
                label="Seções da raça"
              />
            </>
          }
        >
          <div className="px-4 py-7 sm:px-6 md:px-10 md:py-9 space-y-14">
            {/* ---------- Visão geral ---------- */}
            <section id="sec-geral" className="flow-root">
              {selectedRace.image && (
                <figure className="rpg-arch mx-auto mb-6 w-44 sm:w-52 md:float-right md:ml-8 md:mb-4 md:w-60 bg-[rgb(var(--portrait-rgb))] overflow-hidden">
                  <img
                    src={selectedRace.image}
                    alt={selectedRace.name}
                    className="w-full h-auto px-3 pt-6 pb-3 mix-blend-multiply"
                  />
                </figure>
              )}
              <Paragraphs text={selectedRace.description} className={`text-amber-950/90 ${READING_TEXT}`} />

              {(selectedRace.longevidade || selectedRace.devotos) && (
                <dl className="mt-8 md:clear-both grid sm:grid-cols-2 gap-x-6 gap-y-3 border-y border-[rgb(var(--gilt-rgb))]/30 py-4">
                  {selectedRace.longevidade && (
                    <div>
                      <dt className="font-display text-sm font-bold text-[rgb(var(--gilt-rgb))] tracking-wide">Longevidade</dt>
                      <dd className="text-amber-950 text-[1.0625rem] sm:text-lg">{selectedRace.longevidade}</dd>
                    </div>
                  )}
                  {selectedRace.devotos && (
                    <div>
                      <dt className="font-display text-sm font-bold text-[rgb(var(--gilt-rgb))] tracking-wide">Devoção a</dt>
                      <dd className="text-amber-950 text-[1.0625rem] sm:text-lg">{selectedRace.devotos}</dd>
                    </div>
                  )}
                </dl>
              )}
            </section>

            {/* ---------- Atributos ---------- */}
            <section id="sec-atributos">
              <SectionTitle className="text-xl md:text-2xl mb-5">Modificadores de Atributos</SectionTitle>

              <div className="rpg-frame card-grain relative rounded-sm bg-[rgb(var(--bg-card-rgb))]">
                <Corners />
                <div className="relative z-[2]">
                  {fixedMods.length > 0 && (
                    <div className="grid grid-cols-3 sm:grid-cols-6 divide-x divide-[rgb(var(--gilt-rgb))]/20">
                      {ATTRIBUTES.map((attr) => {
                        const mod = fixedMods.find((m) => m.attribute === attr.key);
                        return (
                          <div
                            key={attr.key}
                            className={`py-4 px-1 text-center border-b sm:border-b-0 border-[rgb(var(--gilt-rgb))]/20 ${mod ? "" : "opacity-55"}`}
                          >
                            <p className="font-display text-sm sm:text-base font-bold text-amber-950 tracking-wide">{attr.abbr}</p>
                            <p className="text-[11px] text-amber-950/60 mb-1.5">{attr.name}</p>
                            <p className={`font-display text-2xl sm:text-3xl font-bold leading-none ${mod ? modifierColor(mod.modifier) : "text-amber-950/40"}`}>
                              {mod ? formatModifier(mod.modifier) : "—"}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {flexibleMods.length > 0 && (
                    <ul className={`px-5 sm:px-6 py-4 space-y-2 ${fixedMods.length > 0 ? "sm:border-t border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-inset-rgb))]/40" : ""}`}>
                      {flexibleMods.map((mod, index) => (
                        <li key={index} className={`flex items-start gap-2.5 text-amber-950/90 ${READING_TEXT}`}>
                          <span className="text-[rgb(var(--gilt-rgb))] mt-0.5" aria-hidden="true">✦</span>
                          <span>{mod.description}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </section>

            {/* ---------- Habilidades ---------- */}
            <section id="sec-habilidades">
              <SectionTitle className="text-xl md:text-2xl mb-5">Habilidades Raciais</SectionTitle>
              <div className="space-y-5">
                {selectedRace.abilities.map((ability, index) => (
                  <article
                    key={index}
                    className="rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/55 px-4 sm:px-5 pt-4 pb-5"
                  >
                    <h4 className="font-display text-lg md:text-xl font-bold text-heading tracking-wide leading-snug mb-2">
                      {ability.name}
                    </h4>

                    {ability.description && (
                      <p className={`text-amber-950/85 whitespace-pre-line ${READING_TEXT}`}>
                        {ability.description}
                      </p>
                    )}

                    {ability.subAbilities && ability.subAbilities.length > 0 && (
                      <div className="space-y-5 mt-5">
                        {ability.subAbilities.map((sub, subIndex) => (
                          <div key={subIndex} className="pl-4 border-l-2 border-[rgb(var(--gilt-rgb))]/35">
                            <h5 className="font-display text-base md:text-lg font-bold text-amber-950 mb-1.5">
                              {sub.name}
                            </h5>
                            <p className={`text-amber-950/80 whitespace-pre-line ${READING_TEXT}`}>
                              {sub.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </section>

            {/* ---------- Extra ---------- */}
            {selectedRace.extra && (
              <section id="sec-extra">
                <SectionTitle className="text-xl md:text-2xl mb-5">Conteúdo Extra</SectionTitle>
                <Paragraphs text={selectedRace.extra} className={`text-amber-950/85 ${READING_TEXT}`} />
              </section>
            )}

            <EndFlourish />
          </div>
        </ModalShell>
      )}

      <SiteFooter />
    </div>
  );
}