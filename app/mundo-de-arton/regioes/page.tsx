"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Globe2, MapPin, Crown, Landmark, Castle, Mountain, Sparkles, type LucideIcon } from "lucide-react";
import { regioes, regiaoTags } from "@/data/regioes";
import { Region, RegionTag, RegionSection, REGION_TAGS } from "@/types/regiao";
import ThemeToggle from "@/components/ThemeToggle";
import {
  FOCUS,
  RichText,
  PageTitle,
  ResultsHeading,
  EmptyResults,
  SearchGlyph,
  OpenBookGlyph,
  Corners,
  ModalShell,
  ModalTitle,
  EndFlourish,
  SectionTabs,
  useScrollSpy,
  useCenterInStrip,
  useEntryModal,
  RulesModal,
  useRulesModal,
  SiteFooter,
  type RuleChapter,
} from "@/components/Grimorio";

/* ------------------------------------------------------------------ */
/* Utilidades                                                          */
/* ------------------------------------------------------------------ */

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const READ = "text-amber-950/90 text-[1.0625rem] leading-[1.75]";

const TAG_ICON: Record<RegionTag, LucideIcon> = {
  Reinado: Crown,
  "Além do Reinado": Mountain,
  "Além de Arton": Sparkles,
};

/* Texto com "### subtítulo" além do que o RichText já entende (**, *, >, -) */
function RegionText({ text }: { text?: string }) {
  if (!text) return null;
  const chunks: { title?: string; body: string[] }[] = [{ body: [] }];
  text.split(/\r\n|\n|\\n/).forEach((line) => {
    const t = line.trim();
    if (t.startsWith("### ")) chunks.push({ title: t.slice(4), body: [] });
    else chunks[chunks.length - 1].body.push(line);
  });
  return (
    <div className="space-y-4">
      {chunks.map((c, i) => (
        <div key={i}>
          {c.title && <h5 className="mb-2 font-display text-lg font-bold text-heading tracking-wide">{c.title}</h5>}
          {c.body.join("\n").trim() && <RichText text={c.body.join("\n")} className={READ} />}
        </div>
      ))}
    </div>
  );
}

/* Imagem que some sem quebrar a página se o arquivo não existir */
function SafeImage({ src, alt, className = "", fallback = null }: { src?: string; alt: string; className?: string; fallback?: ReactNode }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return <>{fallback}</>;
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={className} />;
}

const factOf = (r: Region, label: string) => r.facts?.find((f) => norm(f.label) === norm(label))?.value;

/* Seções de uma região (ou do texto de uma categoria) */
function Sections({ sections, idPrefix }: { sections: RegionSection[]; idPrefix?: string }) {
  return (
    <>
      {sections.map((s, i) => (
        <section key={`${s.title}-${i}`} id={idPrefix ? `${idPrefix}${i}` : undefined} className="scroll-mt-4 pt-2">
          <h3 className="mb-3 flex items-center gap-3 font-display text-2xl font-bold text-heading tracking-wide">
            {s.title}
            <span className="h-px flex-1 bg-gradient-to-r from-[rgb(var(--gilt-rgb))]/50 to-transparent" aria-hidden="true" />
          </h3>
          <RegionText text={s.content} />

          {s.places && s.places.length > 0 && (
            <div className="mt-5 space-y-5">
              {s.places.map((p) => (
                <div key={p.name} className="border-l-2 border-[rgb(var(--gilt-rgb))]/45 pl-4">
                  <h4 className="mb-1.5 flex items-center gap-2 font-display text-lg font-bold uppercase tracking-wide text-heading">
                    <MapPin size={15} className="text-[rgb(var(--gilt-rgb))]" aria-hidden="true" />
                    {p.name}
                  </h4>
                  <RegionText text={p.content} />
                </div>
              ))}
            </div>
          )}

          {s.sidebars?.map((sb) => (
            <aside key={sb.title} className="my-6 rounded-sm border border-[rgb(var(--gilt-rgb))]/35 bg-[rgb(var(--bg-card-rgb))]/70 p-4 sm:p-5 shadow-[inset_4px_0_0_rgba(var(--gilt-rgb),0.5)]">
              <h4 className="mb-2 font-display text-lg font-bold text-heading tracking-wide">{sb.title}</h4>
              <RegionText text={sb.content} />
            </aside>
          ))}
        </section>
      ))}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Carta de região: a pintura inteira, com brasão e nome sobre ela     */
/* ------------------------------------------------------------------ */

function RegionCard({ region, onOpen }: { region: Region; onOpen: () => void }) {
  const capital = factOf(region, "Capital");
  const Icon = TAG_ICON[region.tag];
  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`Abrir ${region.name}`}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      className={`group relative cursor-pointer rounded-sm ${FOCUS}`}
    >
      <div className="rpg-frame card-grain relative overflow-hidden rounded-sm bg-[rgb(var(--bg-card-rgb))] p-1.5 sm:p-2 transition-all duration-300 sm:group-hover:-translate-y-1.5 group-hover:shadow-[0_10px_34px_rgba(var(--accent-rgb),0.25)]">
        <Corners className="z-20 opacity-70 group-hover:opacity-100 transition-opacity" />
        <div className="relative aspect-[3/4] overflow-hidden rounded-[2px] bg-[rgb(var(--bg-inset-rgb))]">
          <SafeImage
            src={region.image}
            alt=""
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            fallback={
              <div className="grid h-full w-full place-items-center text-[rgb(var(--gilt-rgb))]/40">
                <Globe2 size={48} strokeWidth={1.2} />
              </div>
            }
          />
          {/* véu para o texto */}
          <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/90 via-black/45 to-transparent" aria-hidden="true" />
          {/* brasão */}
          {region.coatOfArms && (
            <SafeImage
              src={region.coatOfArms}
              alt=""
              className="absolute right-2 top-2 w-10 sm:w-14 drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)] transition-transform duration-500 group-hover:scale-110"
            />
          )}
          <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 text-white">
            <p className="flex items-center gap-1.5 font-display text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] text-white/70">
              <Icon size={11} aria-hidden="true" /> {region.tag}
            </p>
            <h3 className="mt-0.5 font-display text-lg sm:text-2xl font-bold leading-tight tracking-wide drop-shadow">{region.name}</h3>
            {region.subtitle && <p className="mt-0.5 font-display text-[10px] sm:text-xs font-semibold uppercase tracking-[0.15em] text-white/80">{region.subtitle}</p>}
            {capital && (
              <p className="mt-1.5 hidden sm:flex items-center gap-1 text-xs text-white/75">
                <Castle size={12} aria-hidden="true" /> {capital}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Dados da página                                                     */
/* ------------------------------------------------------------------ */

const ALL = [...regioes].sort((a, b) => REGION_TAGS.indexOf(a.tag) - REGION_TAGS.indexOf(b.tag) || a.name.localeCompare(b.name, "pt-BR"));
const COUNT = Object.fromEntries(REGION_TAGS.map((t) => [t, ALL.filter((r) => r.tag === t).length])) as Record<RegionTag, number>;
const INDEX = new Map(
  ALL.map((r) => [
    r,
    norm(
      [
        r.name,
        r.subtitle ?? "",
        r.tag,
        r.intro ?? "",
        ...(r.facts ?? []).flatMap((f) => [f.label, f.value]),
        ...(r.sections ?? []).flatMap((s) => [s.title, s.content ?? "", ...(s.places ?? []).flatMap((p) => [p.name, p.content]), ...(s.sidebars ?? []).flatMap((x) => [x.title, x.content])]),
      ].join(" ")
    ),
  ])
);
const CHAPTER_IDS = regiaoTags.map((t) => `categoria-${norm(t.tag).replace(/\s+/g, "-")}`);

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export default function RegioesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [tag, setTag] = useState<RegionTag | "todas">("todas");
  const rules = useRulesModal(CHAPTER_IDS);

  const filtered = useMemo(() => {
    const term = norm(searchTerm.trim());
    return ALL.filter((r) => (tag === "todas" || r.tag === tag) && (!term || INDEX.get(r)!.includes(term)));
  }, [searchTerm, tag]);
  const groups = REGION_TAGS.map((t) => ({ tag: t, list: filtered.filter((r) => r.tag === t) })).filter((g) => g.list.length);

  const entry = useEntryModal("regiao", ALL, filtered);
  const sel = entry.selected;

  /* abas do verbete: introdução + cada seção */
  const tabs = useMemo(() => {
    if (!sel) return [];
    const items: { id: string; label: string }[] = [];
    if (sel.intro || sel.map) items.push({ id: "intro", label: "Visão geral" });
    (sel.sections ?? []).forEach((s, i) => items.push({ id: `s${i}`, label: s.title }));
    return items;
  }, [sel]);
  const spy = useScrollSpy(entry.bodyRef, tabs.map((t) => t.id), "regiao-sec-", !!sel);
  const stripRef = useRef<HTMLDivElement>(null);
  useCenterInStrip(stripRef, `regiao-tab-${spy.current}`);

  /* setas do teclado: região anterior / próxima */
  useEffect(() => {
    if (!sel) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" && entry.prev) entry.open(entry.prev);
      if (e.key === "ArrowRight" && entry.next) entry.open(entry.next);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  /* capítulos de "Ler regras": o texto de cada categoria, com atalho para filtrar */
  const chapters: RuleChapter[] = regiaoTags.map((info, i) => ({
    id: CHAPTER_IDS[i],
    chip: info.tag,
    title: info.tag,
    content: () => (
      <div className="space-y-6">
        {info.image && <SafeImage src={info.image} alt="" className="mx-auto max-h-64 rounded-sm object-contain" />}
        <RegionText text={info.description} />
        {info.sections && <Sections sections={info.sections} />}
        <div className="pt-2">
          <button
            type="button"
            onClick={() => {
              setTag(info.tag);
              setSearchTerm("");
              rules.closeRules();
              setTimeout(() => document.getElementById("lista-regioes")?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
            }}
            className={`rpg-btn px-4 py-2.5 text-sm ${FOCUS}`}
          >
            Ver as {COUNT[info.tag]} regiões de {info.tag} ›
          </button>
        </div>
      </div>
    ),
  }));

  const facts = sel?.facts ?? [];
  const hasAside = !!sel && (facts.length > 0 || !!sel.coatOfArms);

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      {/* Cabeçalho: Início / Mundo de Arton / Regiões */}
      <header className="relative z-10 w-full px-4 py-4 sm:p-6 border-b-4 border-double border-[rgb(var(--gilt-rgb))]/40 bg-[rgb(var(--bg-card-rgb))]/90 backdrop-blur-md shadow-sm font-serif">
        <div className="w-full sm:px-4 flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4">
          <Link href="/" className="inline-block group">
            <span className="block font-display text-3xl sm:text-4xl font-bold tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-b from-red-700 via-red-800 to-red-950 drop-shadow-sm transition-all group-hover:brightness-125">
              a-Tormenta
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <nav aria-label="Navegação" className="font-display flex items-center flex-wrap justify-center gap-x-3 gap-y-1 text-sm font-bold tracking-widest uppercase">
              <Link href="/" className="text-amber-950/70 hover:text-amber-950 transition-colors">Início</Link>
              <span className="text-[rgb(var(--gilt-rgb))]/60" aria-hidden="true">/</span>
              <Link href="/mundo-de-arton" className="text-amber-950/70 hover:text-amber-950 transition-colors">Mundo de Arton</Link>
              <span className="text-[rgb(var(--gilt-rgb))]/60" aria-hidden="true">/</span>
              <span className="text-heading" aria-current="page">Regiões</span>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Regiões</PageTitle>

        {/* Busca + regras (o texto de cada categoria) */}
        <div className="mb-4 flex flex-col md:flex-row gap-3 w-full">
          <div className="relative flex-1">
            <label htmlFor="busca-regioes" className="sr-only">Buscar região</label>
            <input
              id="busca-regioes"
              type="text"
              placeholder="Buscar por nome, lugar, personagem ou tema..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-5 pr-12 py-3 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/35 rounded text-base text-amber-950/90 placeholder-amber-900/45 focus:outline-none focus:border-[rgb(var(--gilt-rgb))] focus:ring-1 focus:ring-[rgb(var(--accent-rgb))]/50 transition-colors"
            />
            <SearchGlyph className="absolute right-4 top-1/2 -translate-y-1/2 text-[rgb(var(--gilt-rgb))]/70" />
          </div>
          <button type="button" onClick={rules.openRules} className={`rpg-btn shrink-0 px-4 py-3 text-sm ${FOCUS}`}>
            <OpenBookGlyph className="text-[rgb(var(--gilt-rgb))]" />
            Ler regras
          </button>
        </div>

        {/* Categorias */}
        <div className="mb-8 flex flex-wrap items-center gap-2" role="group" aria-label="Categoria">
          {(["todas", ...REGION_TAGS] as const).map((t) => {
            const on = tag === t;
            const Icon = t === "todas" ? Globe2 : TAG_ICON[t];
            return (
              <button
                key={t}
                type="button"
                aria-pressed={on}
                onClick={() => setTag(t)}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-display text-sm font-semibold transition-colors ${FOCUS} ${
                  on ? "border-[rgb(var(--accent-rgb))] bg-[rgb(var(--accent-rgb))]/15 text-amber-950" : "border-[rgb(var(--gilt-rgb))]/35 text-amber-950/75 hover:border-[rgb(var(--gilt-rgb))]/70"
                }`}
              >
                <Icon size={15} className="text-[rgb(var(--gilt-rgb))]" aria-hidden="true" />
                {t === "todas" ? "Todas" : t}
                <span className="text-xs font-normal text-amber-950/50">{t === "todas" ? ALL.length : COUNT[t]}</span>
              </button>
            );
          })}
        </div>

        <div id="lista-regioes" className="scroll-mt-6">
          <ResultsHeading>
            {filtered.length} {filtered.length === 1 ? "Região Encontrada" : "Regiões Encontradas"}
          </ResultsHeading>
        </div>

        {filtered.length === 0 ? (
          <EmptyResults>Nenhuma região encontrada no atlas.</EmptyResults>
        ) : (
          <div className="space-y-10">
            {groups.map((g) => {
              const Icon = TAG_ICON[g.tag];
              return (
                <section key={g.tag} aria-labelledby={`grupo-${norm(g.tag).replace(/\s+/g, "-")}`}>
                  <div className="mb-4 flex items-center gap-3">
                    <Icon size={20} className="text-[rgb(var(--gilt-rgb))]" aria-hidden="true" />
                    <h3 id={`grupo-${norm(g.tag).replace(/\s+/g, "-")}`} className="font-display text-xl sm:text-2xl font-bold text-heading tracking-wide whitespace-nowrap">
                      {g.tag}
                    </h3>
                    <span className="font-display text-sm text-amber-950/50">{g.list.length}</span>
                    <span className="h-px flex-1 bg-gradient-to-r from-[rgb(var(--gilt-rgb))]/40 to-transparent" aria-hidden="true" />
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-5">
                    {g.list.map((r) => (
                      <RegionCard key={r.id} region={r} onOpen={() => entry.open(r)} />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </main>

      {/* ================= Verbete da região ================= */}
      {sel && (
        <ModalShell
          labelledBy="regiao-titulo"
          onClose={entry.close}
          wide
          bodyRef={entry.bodyRef}
          header={
            <>
              <ModalTitle id="regiao-titulo" name={sel.name} origin={[sel.tag, sel.subtitle].filter(Boolean).join(" · ")} onClose={entry.close} />
              {tabs.length > 1 && (
                <SectionTabs
                  items={tabs}
                  current={spy.current}
                  onSelect={(id) => spy.goTo(id)}
                  idPrefix="regiao-tab-"
                  stripRef={stripRef}
                  label="Seções da região"
                  className="border-t border-[rgb(var(--gilt-rgb))]/20"
                />
              )}
            </>
          }
        >
          {/* pintura da região */}
          <div className="relative h-44 sm:h-64 overflow-hidden bg-[rgb(var(--bg-inset-rgb))]">
            <SafeImage src={sel.image} alt={sel.name} className="h-full w-full object-cover object-[center_30%]" />
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[rgb(var(--bg-inset-rgb))] to-transparent" aria-hidden="true" />
          </div>

          <div className="px-4 pb-6 md:px-8">
            <div className={hasAside ? "md:grid md:grid-cols-[minmax(0,1fr)_16rem] md:gap-8 md:items-start" : ""}>
              {/* ficha da região (no celular vem primeiro) */}
              {hasAside && (
                <aside className="mb-6 md:mb-0 md:order-2 md:sticky md:top-4 -mt-10 relative z-10">
                  <div className="rounded-sm border border-[rgb(var(--gilt-rgb))]/40 bg-[rgb(var(--bg-card-rgb))] p-4 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.6)]">
                    {sel.coatOfArms && (
                      <div className="mb-3 flex justify-center">
                        <SafeImage src={sel.coatOfArms} alt={`Brasão de ${sel.name}`} className="max-h-36 object-contain drop-shadow" />
                      </div>
                    )}
                    {facts.length > 0 && (
                      <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5 md:grid-cols-1">
                        {facts.map((f) => (
                          <div key={f.label}>
                            <dt className="font-display text-[10px] font-bold uppercase tracking-[0.2em] text-amber-950/55">{f.label}</dt>
                            <dd className="text-[0.95rem] leading-snug text-amber-950/90">{f.value}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>
                </aside>
              )}

              <div className="md:order-1 space-y-8 pt-2">
                {(sel.intro || sel.map) && (
                  <section id="regiao-sec-intro" className="scroll-mt-4 space-y-6">
                    {sel.intro && (
                      <div className="[&>div>div:first-child>div>p:first-child]:first-letter:float-left [&>div>div:first-child>div>p:first-child]:first-letter:mr-2 [&>div>div:first-child>div>p:first-child]:first-letter:font-display [&>div>div:first-child>div>p:first-child]:first-letter:text-5xl [&>div>div:first-child>div>p:first-child]:first-letter:font-bold [&>div>div:first-child>div>p:first-child]:first-letter:leading-[0.9] [&>div>div:first-child>div>p:first-child]:first-letter:text-heading">
                        <RegionText text={sel.intro} />
                      </div>
                    )}
                    {sel.map && (
                      <figure className="rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-card-rgb))] p-2">
                        <a href={sel.map} target="_blank" rel="noreferrer" className={`block rounded-sm ${FOCUS}`} title="Abrir o mapa em tamanho real">
                          <SafeImage src={sel.map} alt={`Mapa de ${sel.name}`} className="w-full rounded-[2px]" />
                        </a>
                        <figcaption className="mt-1.5 flex items-center justify-center gap-1.5 font-display text-xs text-amber-950/60">
                          <Landmark size={12} aria-hidden="true" /> Mapa de {sel.name} · clique para ampliar
                        </figcaption>
                      </figure>
                    )}
                  </section>
                )}
                {sel.sections && <Sections sections={sel.sections} idPrefix="regiao-sec-s" />}
              </div>
            </div>

            {/* anterior / próximo */}
            {(entry.prev || entry.next) && (
              <div className="mt-8 grid grid-cols-2 gap-3 pt-5 border-t border-[rgb(var(--gilt-rgb))]/25 font-display">
                <div>
                  {entry.prev && (
                    <button type="button" onClick={() => entry.open(entry.prev!)} className={`group text-left rounded-sm p-2 -m-2 ${FOCUS}`}>
                      <span className="block text-xs text-amber-950/55 tracking-wide">‹ Anterior</span>
                      <span className="block text-sm sm:text-base font-bold text-amber-950/85 group-hover:text-heading transition-colors">{entry.prev.name}</span>
                    </button>
                  )}
                </div>
                <div className="text-right">
                  {entry.next && (
                    <button type="button" onClick={() => entry.open(entry.next!)} className={`group text-right rounded-sm p-2 -m-2 ${FOCUS}`}>
                      <span className="block text-xs text-amber-950/55 tracking-wide">Próximo ›</span>
                      <span className="block text-sm sm:text-base font-bold text-amber-950/85 group-hover:text-heading transition-colors">{entry.next.name}</span>
                    </button>
                  )}
                </div>
              </div>
            )}
            <div className="mt-6">
              <EndFlourish />
            </div>
          </div>
        </ModalShell>
      )}

      {rules.open && (
        <RulesModal
          title="Regiões de Arton"
          chapters={chapters}
          initialChapter={rules.initialChapter}
          onChapter={rules.onChapter}
          onClose={rules.closeRules}
        />
      )}

      <SiteFooter />
    </div>
  );
}