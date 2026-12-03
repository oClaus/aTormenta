"use client";

import Link from "next/link";
import { useState, useMemo, useRef, useEffect } from "react";
import { Boss } from "@/types/boss";
import { bosses } from "@/data/bosses";
import ThemeToggle from "@/components/ThemeToggle";
import {
  FOCUS,
  READING_TEXT,
  SectionTitle,
  RichText,
  EndFlourish,
  PageTitle,
  ResultsHeading,
  EmptyResults,
  ModalShell,
  CloseButton,
  ShareButton,
  SectionTabs,
  useScrollSpy,
  useCenterInStrip,
  useItemLink,
  SiteFooter,
  SearchGlyph,
} from "@/components/Grimorio";
import {
  NdSeal,
  Labeled,
  StatPanel,
  AttackList,
  AbilityEntry,
  groupAbilities,
  LoreText,
  formatNd,
} from "@/components/Bestiario";

/* ------------------------------------------------------------------ */
/* Nome e obra: "Lynel - The Legend of Zelda" → Lynel / The Legend…    */
/* ------------------------------------------------------------------ */

function splitName(name: string): { title: string; work: string } {
  const i = name.indexOf(" - ");
  if (i < 0) return { title: name, work: "" };
  return { title: name.slice(0, i).trim(), work: name.slice(i + 3).trim() };
}

const workKey = (work: string) => work.trim().toLowerCase();

/* Alguns tipos já trazem o tamanho ("Monstro Enorme"): não repete */
const kindLine = (tipo: string, tamanho: string) =>
  tamanho && !tipo.toLowerCase().includes(tamanho.toLowerCase()) ? `${tipo}, ${tamanho}` : tipo;

type SortId = "nome" | "nd-asc" | "nd-desc";
type SectionId = "ficha" | "arton" | "acoes" | "pericias" | "tesouro" | "historia";

const selectClass =
  "font-display text-sm font-semibold tracking-wide px-4 py-3 rounded border bg-[rgb(var(--bg-card-rgb))] border-[rgb(var(--gilt-rgb))]/35 text-amber-950/85 hover:border-[rgb(var(--gilt-rgb))]/70 focus:outline-none focus:border-[rgb(var(--gilt-rgb))] transition-colors cursor-pointer";

export default function ChefesPage() {
  const [selectedBoss, setSelectedBoss] = useState<Boss | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [workFilter, setWorkFilter] = useState("todas");
  const [sortBy, setSortBy] = useState<SortId>("nome");
  useItemLink("chefe", bosses, selectedBoss, setSelectedBoss);

  const bodyRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);

  /* Obras: junta grafias diferentes ("Shin megami Tensei V" = "Shin Megami Tensei V") */
  const works = useMemo(() => {
    const map = new Map<string, { label: string; count: number }>();
    bosses.forEach((b) => {
      const { work } = splitName(b.name);
      if (!work) return;
      const key = workKey(work);
      const entry = map.get(key);
      if (entry) entry.count += 1;
      else map.set(key, { label: work, count: 1 });
    });
    return Array.from(map.entries())
      .map(([key, v]) => ({ key, ...v }))
      .sort((a, b) => a.label.localeCompare(b.label, "pt-BR"));
  }, []);

  const filteredBosses = useMemo(() => {
    const term = searchTerm.trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    const list = bosses.filter((b) => {
      const { work } = splitName(b.name);
      if (workFilter !== "todas" && workKey(work) !== workFilter) return false;
      if (!term) return true;
      const hay = `${b.name} ${b.tipo}`.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
      return hay.includes(term);
    });
    const byName = (a: Boss, b: Boss) => a.name.localeCompare(b.name, "pt-BR");
    if (sortBy === "nd-asc") return list.sort((a, b) => a.nd - b.nd || byName(a, b));
    if (sortBy === "nd-desc") return list.sort((a, b) => b.nd - a.nd || byName(a, b));
    return list.sort(byName);
  }, [searchTerm, workFilter, sortBy]);

  /* ----- Navegação dentro do modal ----- */
  const index = selectedBoss ? filteredBosses.findIndex((b) => b.id === selectedBoss.id) : -1;
  const prevBoss = index > 0 ? filteredBosses[index - 1] : null;
  const nextBoss = index >= 0 && index < filteredBosses.length - 1 ? filteredBosses[index + 1] : null;

  const openBoss = (boss: Boss) => {
    setSelectedBoss(boss);
    bodyRef.current?.scrollTo({ top: 0 });
  };

  useEffect(() => {
    if (!selectedBoss) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" && prevBoss) openBoss(prevBoss);
      if (e.key === "ArrowRight" && nextBoss) openBoss(nextBoss);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const sections: { id: SectionId; label: string; short?: string }[] = selectedBoss
    ? [
        { id: "ficha", label: "Ficha" },
        ...(selectedBoss.dicas ? [{ id: "arton" as SectionId, label: "Em Arton" }] : []),
        { id: "acoes", label: "Ações" },
        ...(selectedBoss.pericias.length > 0 || selectedBoss.equipamentos.length > 0
          ? [{ id: "pericias" as SectionId, label: "Perícias e equipamento", short: "Perícias" }]
          : []),
        { id: "tesouro", label: "Tesouro" },
        ...(selectedBoss.historia ? [{ id: "historia" as SectionId, label: "História" }] : []),
      ]
    : [];

  const spy = useScrollSpy(bodyRef, sections.map((s) => s.id), "sec-", !!selectedBoss);
  useCenterInStrip(stripRef, `tab-${spy.current}`);

  const b = selectedBoss;
  const bName = b ? splitName(b.name) : null;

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
            <nav aria-label="Navegação" className="font-display flex items-center flex-wrap gap-x-3 gap-y-1 text-sm font-bold tracking-widest uppercase">
              <Link href="/" className="text-amber-950/70 hover:text-amber-950 transition-colors">Início</Link>
              <span className="text-[rgb(var(--gilt-rgb))]/60" aria-hidden="true">/</span>
              <Link href="/mundo-de-arton" className="text-amber-950/70 hover:text-amber-950 transition-colors">Mundo de Arton</Link>
              <span className="text-[rgb(var(--gilt-rgb))]/60" aria-hidden="true">/</span>
              <span className="text-heading" aria-current="page">Chefes</span>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="relative z-10 w-full px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Chefes adaptados</PageTitle>
        <p className={`-mt-4 mb-8 max-w-[68ch] italic text-amber-950/80 ${READING_TEXT}`}>
          Inimigos de outras obras prontos para adaptação em sua mesa de Tormenta20.
        </p>

        {/* Barra: busca, obra e ordem */}
        <div className="mb-8 flex flex-col md:flex-row gap-3 w-full">
          <div className="relative flex-1">
            <label htmlFor="busca-chefes" className="sr-only">Buscar chefe</label>
            <input
              id="busca-chefes"
              type="text"
              placeholder="Buscar por nome, obra ou tipo de criatura..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-5 pr-12 py-3 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/35 rounded text-base text-amber-950/90 placeholder-amber-900/45 focus:outline-none focus:border-[rgb(var(--gilt-rgb))] focus:ring-1 focus:ring-[rgb(var(--accent-rgb))]/50 transition-colors"
            />
            <SearchGlyph className="absolute right-4 top-1/2 -translate-y-1/2 text-[rgb(var(--gilt-rgb))]/70" />
          </div>
          <div className="flex gap-3">
            <label htmlFor="filtro-obra" className="sr-only">Obra de origem</label>
            <select id="filtro-obra" value={workFilter} onChange={(e) => setWorkFilter(e.target.value)} className={`${selectClass} flex-1 md:flex-none md:w-64`}>
              <option value="todas">Todas as obras</option>
              {works.map((w) => (
                <option key={w.key} value={w.key}>{w.label} ({w.count})</option>
              ))}
            </select>
            <label htmlFor="ordem-chefes" className="sr-only">Ordem</label>
            <select id="ordem-chefes" value={sortBy} onChange={(e) => setSortBy(e.target.value as SortId)} className={`${selectClass} shrink-0`}>
              <option value="nome">Nome</option>
              <option value="nd-asc">ND, do menor</option>
              <option value="nd-desc">ND, do maior</option>
            </select>
          </div>
        </div>

        <ResultsHeading>
          {filteredBosses.length} {filteredBosses.length === 1 ? "Chefe Encontrado" : "Chefes Encontrados"}
        </ResultsHeading>

        {filteredBosses.length === 0 ? (
          <EmptyResults>Nenhum chefe encontrado nos registros antigos.</EmptyResults>
        ) : (
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-4 sm:gap-6 mb-16">
            {filteredBosses.map((boss) => {
              const { title, work } = splitName(boss.name);
              return (
                <li key={boss.id}>
                  <button
                    type="button"
                    onClick={() => openBoss(boss)}
                    className={`group rpg-frame card-grain relative w-full h-full text-left rounded-sm bg-[rgb(var(--bg-card-rgb))] p-2 flex flex-col transition-all hover:shadow-[0_10px_34px_rgba(var(--accent-rgb),0.25)] sm:hover:-translate-y-1 ${FOCUS}`}
                  >
                    {/* Arte em moldura, com o selo de ND */}
                    <span className="relative block aspect-[16/10] overflow-hidden rounded-[2px] border border-[rgb(var(--gilt-rgb))]/40">
                      <img
                        src={boss.image}
                        alt=""
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent" aria-hidden="true" />
                      <span className="absolute top-2 right-2">
                        <NdSeal nd={formatNd(boss.nd)} />
                      </span>
                      {work && (
                        <span className="absolute left-3 bottom-2 right-3 font-display text-[11px] font-bold uppercase tracking-[0.14em] text-[rgb(var(--parchment-ink-rgb))]/90 truncate [text-shadow:0_1px_2px_rgba(0,0,0,0.8)]">
                          {work}
                        </span>
                      )}
                    </span>

                    <span className="relative z-[2] flex items-end justify-between gap-3 px-2 pt-3 pb-1.5">
                      <span className="min-w-0">
                        <span className="block font-display text-lg font-bold leading-snug text-amber-950 group-hover:text-heading transition-colors">
                          {title}
                        </span>
                        <span className="block text-sm text-amber-950/65 truncate">{kindLine(boss.tipo, boss.tamanho)}</span>
                      </span>
                      <span className="shrink-0 flex items-end gap-2.5">
                        <Labeled label="Defesa">
                          <span className="rpg-shield"><span>{boss.defesa}</span></span>
                        </Labeled>
                        <Labeled label="PV">
                          <span className="rpg-gem !w-auto min-w-[2.25rem] px-1.5">{boss.pv}</span>
                        </Labeled>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </main>

      {/* ================= Modal: Ficha do chefe ================= */}
      {b && bName && (
        <ModalShell
          labelledBy="chefe-titulo"
          onClose={() => setSelectedBoss(null)}
          wide
          bodyRef={bodyRef}
          header={
            <>
              <div className="flex items-start gap-3 sm:gap-4 px-4 pt-4 pb-2 md:px-8 md:pt-6">
                <NdSeal nd={formatNd(b.nd)} size="lg" />
                <div className="min-w-0 flex-1">
                  <h2
                    id="chefe-titulo"
                    className="font-display text-xl sm:text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-amber-700 via-red-800 to-amber-950 tracking-wider uppercase leading-tight"
                  >
                    {bName.title}
                  </h2>
                  <p className="mt-1 font-serif text-sm sm:text-base text-amber-950/80">
                    {kindLine(b.tipo, b.tamanho)}
                  </p>
                  {bName.work && (
                    <p className="font-display mt-0.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[rgb(var(--gilt-rgb))]">
                      {bName.work}
                    </p>
                  )}
                </div>
                <ShareButton title={b.name} />
                <CloseButton onClick={() => setSelectedBoss(null)} />
              </div>
              <SectionTabs
                items={sections}
                current={spy.current}
                onSelect={(id) => spy.goTo(id)}
                idPrefix="tab-"
                stripRef={stripRef}
                label="Seções da ficha"
              />
            </>
          }
        >
          <div className="px-4 py-6 sm:px-6 md:px-8 md:py-8 lg:grid lg:grid-cols-[21rem_minmax(0,1fr)] lg:gap-8 lg:items-start">
            {/* ---------- Ficha (fixa ao lado no computador) ---------- */}
            <section id="sec-ficha" className="lg:sticky lg:top-0 mb-10 lg:mb-0 space-y-5">
              {b.image && (
                <figure className="overflow-hidden rounded-sm border border-[rgb(var(--gilt-rgb))]/55 shadow-[inset_0_0_0_3px_rgba(var(--gilt-rgb),0.12)]">
                  <img src={b.image} alt={bName.title} className="w-full h-auto object-cover" />
                </figure>
              )}
              <StatPanel
                defesa={b.defesa}
                pv={b.pv}
                pm={b.pm > 0 ? b.pm : null}
                iniciativa={b.iniciativa}
                percepcao={b.percepcao}
                fort={b.fort}
                refl={b.ref}
                von={b.von}
                atributos={[b.for, b.des, b.con, b.int, b.sab, b.car]}
                deslocamento={b.deslocamento}
                resistencias={b.resistenciaDano}
              />
            </section>

            {/* ---------- Texto da ficha ---------- */}
            <div className="min-w-0 space-y-12">
              {b.dicas && (
                <section id="sec-arton" className="rpg-frame relative rounded-sm bg-[rgb(var(--bg-card-rgb))] px-5 py-5 sm:px-6">
                  <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide mb-3">Como usar em Arton</h3>
                  <LoreText text={b.dicas} className={`text-amber-950/90 ${READING_TEXT}`} />
                </section>
              )}

              <section id="sec-acoes">
                <SectionTitle className="text-xl md:text-2xl mb-4">Ataques</SectionTitle>
                <AttackList melee={b.ataqueCorpoACorpo} ranged={b.ataqueDistancia} />

                {b.habilidades.length > 0 && (
                  <>
                    <SectionTitle className="text-xl md:text-2xl mt-10 mb-4">Habilidades</SectionTitle>
                    <div>
                      {groupAbilities(b.habilidades).map((hab, i) => (
                        <AbilityEntry key={i} text={hab} />
                      ))}
                    </div>
                  </>
                )}
              </section>

              {(b.pericias.length > 0 || b.equipamentos.length > 0) && (
                <section id="sec-pericias">
                  <SectionTitle className="text-xl md:text-2xl mb-4">Perícias e Equipamento</SectionTitle>
                  {b.pericias.length > 0 && (
                    <ul className="flex flex-wrap gap-1.5 mb-4">
                      {b.pericias.map((pericia, i) => (
                        <li key={i} className="rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-inset-rgb))]/60 px-2.5 py-1 text-[0.98rem] text-amber-950/90">
                          {pericia}
                        </li>
                      ))}
                    </ul>
                  )}
                  {b.equipamentos.length > 0 && (
                    <ul className="space-y-1.5">
                      {b.equipamentos.map((equip, i) => (
                        <li key={i} className={`flex items-start gap-2.5 text-amber-950/85 ${READING_TEXT}`}>
                          <span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span>
                          <span>{equip}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              )}

              <section id="sec-tesouro">
                <SectionTitle className="text-xl md:text-2xl mb-4">Tesouro</SectionTitle>
                <RichText text={b.tesouro} className={`text-amber-950/90 ${READING_TEXT}`} />
              </section>

              {b.historia && (
                <section id="sec-historia">
                  <SectionTitle className="text-xl md:text-2xl mb-4">História e Descrição</SectionTitle>
                  <LoreText text={b.historia} className={`text-amber-950/85 ${READING_TEXT}`} />
                </section>
              )}

              {/* Navegação entre chefes da lista atual */}
              {(prevBoss || nextBoss) && (
                <div className="grid grid-cols-2 gap-3 pt-5 border-t border-[rgb(var(--gilt-rgb))]/25 font-display">
                  <div>
                    {prevBoss && (
                      <button type="button" onClick={() => openBoss(prevBoss)} className={`group text-left rounded-sm p-2 -m-2 ${FOCUS}`}>
                        <span className="block text-xs text-amber-950/55 tracking-wide">‹ Anterior</span>
                        <span className="block text-sm sm:text-base font-bold text-amber-950/85 group-hover:text-heading transition-colors">{splitName(prevBoss.name).title}</span>
                      </button>
                    )}
                  </div>
                  <div className="text-right">
                    {nextBoss && (
                      <button type="button" onClick={() => openBoss(nextBoss)} className={`group text-right rounded-sm p-2 -m-2 ${FOCUS}`}>
                        <span className="block text-xs text-amber-950/55 tracking-wide">Próximo ›</span>
                        <span className="block text-sm sm:text-base font-bold text-amber-950/85 group-hover:text-heading transition-colors">{splitName(nextBoss.name).title}</span>
                      </button>
                    )}
                  </div>
                </div>
              )}

              <EndFlourish />
            </div>
          </div>
        </ModalShell>
      )}

      <SiteFooter />
    </div>
  );
}