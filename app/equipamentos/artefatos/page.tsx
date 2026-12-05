"use client";

import Link from "next/link";
import { useState, useMemo, useEffect, useRef } from "react";
import { artifacts } from "@/data/artifacts";
import { Artifact } from "@/types/artifact";
import { getOriginGroup } from "@/types/power";
import ThemeToggle from "@/components/ThemeToggle";
import {
  FOCUS,
  READING_TEXT,
  Corners,
  RichText,
  EndFlourish,
  PageTitle,
  CatalogToolbar,
  ResultsHeading,
  EmptyResults,
  ModalShell,
  ModalTitle,
  RulesModal,
  useRulesModal,
  useItemLink,
  SiteFooter,
  type RuleChapter,
} from "@/components/Grimorio";

/* ------------------------------------------------------------------ */
/* Constantes                                                          */
/* ------------------------------------------------------------------ */

const ORIGINS = Array.from(new Set(artifacts.map((a) => getOriginGroup(a.origin)))).sort((a, b) => a.localeCompare(b, "pt-BR"));

/* Texto corrido para a prévia do card (sem marcações) */
const plain = (text: string) =>
  text
    .replace(/\\n|\r?\n/g, " ")
    .replace(/^>\s*/gm, "")
    .replace(/\s-\s/g, " ")
    .replace(/\*+/g, "")
    .replace(/\s+/g, " ")
    .trim();

/* Inicial para o relicário, sem o artigo ("A Joia da Alma" → J) */
const initialOf = (name: string) => name.replace(/^(?:As?|Os?)\s+/i, "").charAt(0).toUpperCase();

/* ------------------------------------------------------------------ */
/* Glifos                                                              */
/* ------------------------------------------------------------------ */

/* Relicário: gema lapidada com raios */
function RelicGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M16 14h16l6 8-14 18L10 22z" />
      <path d="M10 22h28M16 14l4 8 4-8 4 8 4-8M20 22l4 18 4-18" />
      <path d="M24 3v5M9 8l3.5 3.5M39 8l-3.5 3.5M4 18h4M40 18h4" strokeLinecap="round" />
    </svg>
  );
}

function ImageGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <path d="M21 15l-5-5L5 21" />
    </svg>
  );
}

function ZoomGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M20 20l-4.8-4.8M10.5 7.5v6M7.5 10.5h6" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Regras de Artefatos (texto preservado)                              */
/* ------------------------------------------------------------------ */

const CHAPTERS: RuleChapter[] = [
  {
    id: "o-que-e-um-artefato",
    chip: "Artefatos",
    title: "Relíquias Lendárias",
    content: () => (
      <>
        <p>
          Um artefato é um item mágico único extremamente poderoso. Normalmente, apenas divindades maiores têm poder para criar estas peças, e elas sempre são forjadas com um propósito específico. Os deuses cuidam para que artefatos caiam nas mãos de seus servos mais poderosos, mas às vezes o destino leva essas peças até aventureiros menores.
        </p>
        <p>
          Artefatos não são simplesmente “outro tipo de item mágico”. São relíquias fabulosas, lendárias. A busca para recuperar ou destruir um deles pode ser a base para uma campanha inteira. Não há tabelas para geração aleatória de artefatos, nem custo para fabricá-los. Esses itens devem entrar em uma campanha apenas por decisão deliberada do mestre.
        </p>
      </>
    ),
  },
];

const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

/* ------------------------------------------------------------------ */
/* Card do artefato                                                    */
/* ------------------------------------------------------------------ */

function RelicCard({ artifact, onOpen }: { artifact: Artifact; onOpen: () => void }) {
  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`Abrir ${artifact.name}`}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      className={`group relative cursor-pointer rounded-sm ${FOCUS}`}
    >
      <article className="rpg-frame card-grain relative h-full flex flex-col rounded-sm bg-[rgb(var(--bg-card-rgb))] p-4 transition-all duration-300 sm:group-hover:-translate-y-1 group-hover:shadow-[0_10px_30px_rgba(var(--accent-rgb),0.22)]">
        <Corners className="opacity-50 group-hover:opacity-100 transition-opacity" />

        <div className="relative z-[2] flex items-start gap-4">
          {/* Relicário: arte (quando existe) ou a gema */}
          <div
            className={`rpg-arch relative shrink-0 w-20 h-24 sm:w-24 sm:h-28 overflow-hidden flex items-center justify-center ${
              artifact.image ? "bg-[rgb(var(--portrait-rgb))]" : "bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/30"
            }`}
          >
            {artifact.image ? (
              <img
                src={artifact.image}
                alt=""
                loading="lazy"
                className="w-full h-full object-contain px-1.5 pt-3 pb-1.5 mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
              />
            ) : (
              <>
                <RelicGlyph className="absolute w-16 h-16 text-[rgb(var(--gilt-rgb))] opacity-20" />
                <span className="relative font-display text-3xl font-bold text-[rgb(var(--gilt-rgb))]">{initialOf(artifact.name)}</span>
              </>
            )}
          </div>

          <div className="min-w-0 flex-1 pt-1">
            <h3 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide leading-snug group-hover:brightness-110">{artifact.name}</h3>
            <p className="mt-1 font-display text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-[rgb(var(--gilt-rgb))]">{artifact.origin}</p>
            {artifact.image && (
              <p className="mt-1.5 inline-flex items-center gap-1 text-xs text-amber-950/55">
                <ImageGlyph />
                Ilustrado
              </p>
            )}
          </div>
        </div>

        <p className="relative z-[2] mt-3 text-[1rem] leading-[1.6] text-amber-950/80 line-clamp-4 flex-1">{plain(artifact.description)}</p>

        <footer className="relative z-[2] mt-3 pt-2 border-t border-[rgb(var(--gilt-rgb))]/15 flex justify-end">
          <span className="font-display text-sm font-bold text-amber-950/60 group-hover:text-heading transition-colors">Ler artefato ›</span>
        </footer>
      </article>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Arte ampliada                                                       */
/* ------------------------------------------------------------------ */

function ImageZoom({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopImmediatePropagation();
        onClose();
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Arte de ${alt}`}
      className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm cursor-zoom-out"
      onClick={onClose}
    >
      <img src={src} alt={alt} className="max-w-full max-h-[90vh] object-contain rounded-sm border-2 border-[rgb(var(--gilt-rgb))]/50 bg-[rgb(var(--portrait-rgb))] shadow-[0_0_40px_rgba(0,0,0,0.5)]" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export default function ArtefatosPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [originFilter, setOriginFilter] = useState("todos");
  const [selected, setSelected] = useState<Artifact | null>(null);
  const [zoom, setZoom] = useState(false);
  const rules = useRulesModal(CHAPTER_IDS);
  const bodyRef = useRef<HTMLDivElement>(null);

  /* Link direto: /equipamentos/artefatos?artefato=nome-do-artefato */
  useItemLink("artefato", artifacts, selected, setSelected);

  const filtered = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return artifacts
      .filter(
        (a) =>
          (!term || a.name.toLowerCase().includes(term) || a.origin.toLowerCase().includes(term) || a.description.toLowerCase().includes(term)) &&
          (originFilter === "todos" || getOriginGroup(a.origin) === originFilter)
      )
      .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  }, [searchTerm, originFilter]);

  const open = (a: Artifact) => {
    setZoom(false);
    setSelected(a);
    bodyRef.current?.scrollTo({ top: 0 });
  };
  const close = () => {
    setZoom(false);
    setSelected(null);
  };

  // Anterior / próximo seguem a ordem da tela
  const idx = selected ? filtered.findIndex((a) => a.id === selected.id) : -1;
  const prev = idx > 0 ? filtered[idx - 1] : null;
  const next = idx >= 0 && idx < filtered.length - 1 ? filtered[idx + 1] : null;

  useEffect(() => {
    if (!selected || zoom) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" && prev) open(prev);
      if (e.key === "ArrowRight" && next) open(next);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">

      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      {/* Cabeçalho com o caminho Início / Equipamentos / Artefatos */}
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
              <span className="text-heading" aria-current="page">Artefatos</span>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Artefatos</PageTitle>

        <CatalogToolbar
          searchId="busca-artefatos"
          searchLabel="Buscar artefato"
          placeholder="Buscar por nome, poder ou origem..."
          searchTerm={searchTerm}
          onSearch={setSearchTerm}
          origins={ORIGINS}
          originFilter={originFilter}
          onOrigin={setOriginFilter}
          onOpenRules={rules.openRules}
        />

        <ResultsHeading>
          {filtered.length} {filtered.length === 1 ? "Artefato Encontrado" : "Artefatos Encontrados"}
        </ResultsHeading>

        {filtered.length === 0 ? (
          <EmptyResults>Nenhum artefato encontrado com os filtros aplicados.</EmptyResults>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 items-stretch mb-16">
            {filtered.map((a) => (
              <RelicCard key={a.id} artifact={a} onOpen={() => open(a)} />
            ))}
          </div>
        )}
      </main>

      {/* ================= Modal do artefato ================= */}
      {selected && (
        <ModalShell
          labelledBy="artefato-titulo"
          onClose={close}
          wide
          bodyRef={bodyRef}
          header={<ModalTitle id="artefato-titulo" name={selected.name} origin={selected.origin} onClose={close} />}
        >
          <div className="px-4 py-7 sm:px-6 md:px-10 md:py-9 space-y-10">
            <section className="flow-root">
              {selected.image && (
                <figure className="mx-auto mb-6 w-48 sm:w-56 md:float-right md:ml-8 md:mb-4 md:w-64">
                  <button
                    type="button"
                    onClick={() => setZoom(true)}
                    aria-label={`Ampliar a arte de ${selected.name}`}
                    className={`group/art relative block w-full rpg-arch overflow-hidden bg-[rgb(var(--portrait-rgb))] cursor-zoom-in ${FOCUS}`}
                  >
                    <img src={selected.image} alt={selected.name} className="w-full h-auto px-3 pt-6 pb-3 mix-blend-multiply transition-transform duration-500 group-hover/art:scale-105" />
                    <span className="absolute bottom-2 right-2 grid place-items-center w-8 h-8 rounded-full bg-[rgb(var(--bg-inset-rgb))]/90 border border-[rgb(var(--gilt-rgb))]/50 text-amber-950/80">
                      <ZoomGlyph />
                    </span>
                  </button>
                  <figcaption className="mt-2 text-center text-xs text-amber-950/55">Toque para ampliar</figcaption>
                </figure>
              )}
              <RichText text={selected.description} className={`text-amber-950/90 ${READING_TEXT}`} />
            </section>

            {/* Navegação entre artefatos da lista atual */}
            {(prev || next) && (
              <div className="grid grid-cols-2 gap-3 pt-5 border-t border-[rgb(var(--gilt-rgb))]/25 font-display">
                <div>
                  {prev && (
                    <button type="button" onClick={() => open(prev)} className={`group text-left rounded-sm p-2 -m-2 ${FOCUS}`}>
                      <span className="block text-xs text-amber-950/55 tracking-wide">‹ Anterior</span>
                      <span className="block text-sm sm:text-base font-bold text-amber-950/85 group-hover:text-heading transition-colors">{prev.name}</span>
                    </button>
                  )}
                </div>
                <div className="text-right">
                  {next && (
                    <button type="button" onClick={() => open(next)} className={`group text-right rounded-sm p-2 -m-2 ${FOCUS}`}>
                      <span className="block text-xs text-amber-950/55 tracking-wide">Próximo ›</span>
                      <span className="block text-sm sm:text-base font-bold text-amber-950/85 group-hover:text-heading transition-colors">{next.name}</span>
                    </button>
                  )}
                </div>
              </div>
            )}

            <EndFlourish />
          </div>
        </ModalShell>
      )}

      {selected?.image && zoom && <ImageZoom src={selected.image} alt={selected.name} onClose={() => setZoom(false)} />}

      {/* ================= Modal: Regras de Artefatos ================= */}
      {rules.open && (
        <RulesModal
          title="Regras de Artefatos"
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