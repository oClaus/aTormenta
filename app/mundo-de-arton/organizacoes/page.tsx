"use client";

import Link from "next/link";
import { useMemo, useState, type ReactNode } from "react";
import { BookOpen, Gem, Lightbulb, Package, ScrollText, Shield, Sparkles, Users, type LucideIcon } from "lucide-react";
import { Organization, OrgSection } from "@/types/organization";
import { organizations } from "@/data/organizations";
import { organizationSources } from "@/data/organization-sources";
import ThemeToggle from "@/components/ThemeToggle";
import {
  FOCUS,
  RichText,
  PageTitle,
  ResultsHeading,
  EmptyResults,
  SearchGlyph,
  OpenBookGlyph,
  RpgCard,
  OriginSeal,
  EntryModal,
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
const byName = (a: Organization, b: Organization) => a.name.localeCompare(b.name, "pt-BR");

/* O que a organização traz para a mesa, lido dos títulos das seções de regra */
type Offer = { id: string; label: string; icon: LucideIcon; test: (s: OrgSection) => boolean };
const OFFERS: Offer[] = [
  { id: "item-magico", label: "Item mágico", icon: Gem, test: (s) => /item m[áa]gico/i.test(s.title) },
  { id: "item-geral", label: "Item geral", icon: Package, test: (s) => /item geral/i.test(s.title) },
  { id: "parceiro", label: "Parceiro", icon: Users, test: (s) => /parceiro/i.test(s.title) },
  { id: "poder", label: "Poder", icon: Sparkles, test: (s) => /poder/i.test(s.title) },
  { id: "magia", label: "Magia", icon: ScrollText, test: (s) => /magia/i.test(s.title) && !/item m[áa]gico/i.test(s.title) },
];
const offersOf = (o: Organization) => {
  const sections = o.sections ?? [];
  return OFFERS.filter((f) => sections.some((s) => s.variant === "regra" && f.test(s)));
};

/* Ícone de cada tipo de seção (mantém a lógica da página original) */
function sectionIcon(s: OrgSection): LucideIcon {
  const t = norm(s.title);
  if (s.variant === "regra") return OFFERS.find((f) => f.test(s))?.icon ?? Shield;
  if (t.includes("membro")) return Users;
  if (t.includes("como usar") || t.includes("gancho")) return Lightbulb;
  if (t.includes("lore") || t.includes("descri") || t.includes("historia") || t.includes("origem")) return BookOpen;
  return ScrollText;
}

/* Texto com "### subtítulo" além do que o RichText já entende (**, *, >, -) */
function OrgText({ text, className = "" }: { text?: string; className?: string }) {
  if (!text) return null;
  const chunks: { title?: string; body: string[] }[] = [{ body: [] }];
  text.split(/\r\n|\n|\\n/).forEach((line) => {
    if (line.startsWith("### ")) chunks.push({ title: line.slice(4), body: [] });
    else chunks[chunks.length - 1].body.push(line);
  });
  return (
    <div className="space-y-4">
      {chunks.map((c, i) => (
        <div key={i}>
          {c.title && <h5 className="mb-2 font-display text-base sm:text-lg font-bold text-heading tracking-wide">{c.title}</h5>}
          {c.body.join("\n").trim() && <RichText text={c.body.join("\n")} className={className} />}
        </div>
      ))}
    </div>
  );
}

const READ = "text-amber-950/90 text-[1.0625rem] leading-[1.7]";

/* ------------------------------------------------------------------ */
/* Seções do verbete                                                   */
/* ------------------------------------------------------------------ */

function Subsections({ section }: { section: OrgSection }) {
  if (!section.subsections?.length) return null;
  return (
    <div className="mt-5 space-y-5">
      {section.subsections.map((sub) => (
        <div key={sub.title} className="border-l-2 border-[rgb(var(--gilt-rgb))]/40 pl-4">
          <h5 className="mb-1.5 font-display text-base sm:text-lg font-bold uppercase tracking-wide text-heading">{sub.title}</h5>
          <OrgText text={sub.content} className={READ} />
        </div>
      ))}
    </div>
  );
}

function SectionBlock({ section, id, first }: { section: OrgSection; id: string; first: boolean }) {
  const variant = section.variant ?? "texto";
  const Icon = sectionIcon(section);

  if (variant === "destaque") {
    return (
      <section id={id} className="scroll-mt-4 relative rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-card-rgb))]/70 p-4 sm:p-6 shadow-[inset_4px_0_0_rgba(var(--gilt-rgb),0.45)]">
        <h3 className="mb-3 flex items-center gap-2 font-display text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-amber-950/60">
          <Icon size={16} className="text-[rgb(var(--gilt-rgb))]" aria-hidden="true" /> {section.title}
        </h3>
        <div className={first ? "[&>div>div:first-child>div>p:first-child]:first-letter:float-left [&>div>div:first-child>div>p:first-child]:first-letter:mr-2 [&>div>div:first-child>div>p:first-child]:first-letter:font-display [&>div>div:first-child>div>p:first-child]:first-letter:text-5xl [&>div>div:first-child>div>p:first-child]:first-letter:font-bold [&>div>div:first-child>div>p:first-child]:first-letter:leading-[0.9] [&>div>div:first-child>div>p:first-child]:first-letter:text-heading" : ""}>
          <OrgText text={section.content} className={READ} />
        </div>
        <Subsections section={section} />
      </section>
    );
  }

  if (variant === "regra") {
    return (
      <section id={id} className="scroll-mt-4 relative overflow-hidden rounded-sm border border-[rgb(var(--accent-rgb))]/40 bg-[rgb(var(--accent-rgb))]/[0.05] p-4 sm:p-6">
        <div className="mb-3 flex items-center gap-3">
          <span className="grid place-items-center shrink-0 w-11 h-11 rounded-full border border-[rgb(var(--accent-rgb))]/60 bg-[rgb(var(--bg-inset-rgb))] text-[rgb(var(--accent-rgb))] shadow-[0_0_16px_rgba(var(--accent-rgb),0.25)]">
            <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h3 className="font-display text-[11px] font-bold uppercase tracking-[0.25em] text-[rgb(var(--accent-rgb))]">{section.title}</h3>
            {section.subtitle && <p className="font-display text-xl sm:text-2xl font-bold leading-tight text-heading">{section.subtitle}</p>}
          </div>
        </div>
        <OrgText text={section.content} className={READ} />
        <Subsections section={section} />
      </section>
    );
  }

  return (
    <section id={id} className="scroll-mt-4">
      <h3 className="mb-2 flex items-center gap-2 border-b border-[rgb(var(--gilt-rgb))]/25 pb-1.5 font-display text-lg sm:text-xl font-bold text-heading tracking-wide">
        <Icon size={18} className="text-[rgb(var(--gilt-rgb))]" aria-hidden="true" /> {section.title}
      </h3>
      {section.subtitle && <p className="mb-2 font-display text-base font-bold text-heading">{section.subtitle}</p>}
      <OrgText text={section.content} className={READ} />
      <Subsections section={section} />
    </section>
  );
}

/* Brasão gerado para quem não tem imagem: escudo com a inicial */
function OrgCrest({ name, size = "lg" }: { name: string; size?: "lg" | "sm" }) {
  const big = size === "lg";
  return (
    <span className="relative grid place-items-center text-[rgb(var(--gilt-rgb))]" aria-hidden="true">
      <svg viewBox="0 0 100 120" className={big ? "w-24 sm:w-28 h-auto opacity-60" : "w-12 h-auto opacity-70"} fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M50 6c14 7 28 9 42 7v44c0 30-20 48-42 58C28 105 8 87 8 57V13c14 2 28 0 42-7z" fill="currentColor" fillOpacity="0.08" />
        <path d="M50 16c11 5 22 7 33 6v35c0 24-16 38-33 46-17-8-33-22-33-46V22c11 1 22-1 33-6z" strokeDasharray="3 3" strokeWidth="1.2" />
      </svg>
      <span className={`absolute font-display font-bold text-heading ${big ? "text-4xl sm:text-5xl -mt-2" : "text-xl -mt-1"}`}>{name.charAt(0)}</span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Fontes (vira "Ler regras" quando houver texto cadastrado)           */
/* ------------------------------------------------------------------ */

const SOURCES = organizationSources.filter((s) => s.description || s.sections?.length);
const CHAPTERS: RuleChapter[] = SOURCES.map((s, i) => ({
  id: `fonte-${i + 1}`,
  chip: s.name,
  title: s.name,
  content: () => (
    <div className="space-y-6">
      {s.description && <p className="italic text-amber-950/75">{s.description}</p>}
      {s.sections?.map((sec, k) => (
        <SectionBlock key={`${sec.title}-${k}`} section={sec} id={`fonte-${i + 1}-${k}`} first={false} />
      ))}
    </div>
  ),
}));
const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

/* ------------------------------------------------------------------ */
/* Dados da página                                                     */
/* ------------------------------------------------------------------ */

const ALL = [...organizations].sort(byName);
const ORIGINS = [...new Set(ALL.map((o) => o.origem))].sort((a, b) => a.localeCompare(b, "pt-BR", { numeric: true }));
const CATEGORIES = [...new Set(ALL.map((o) => o.categoria).filter((c): c is string => !!c))].sort((a, b) => a.localeCompare(b, "pt-BR"));
const OFFER_COUNTS = Object.fromEntries(OFFERS.map((f) => [f.id, ALL.filter((o) => offersOf(o).includes(f)).length]));
const OFFERS_USED = OFFERS.filter((f) => OFFER_COUNTS[f.id] > 0);

const INDEX = new Map(
  ALL.map((o) => [
    o,
    norm(
      [
        o.name,
        o.summary,
        o.origem,
        o.categoria ?? "",
        ...(o.facts ?? []).flatMap((f) => [f.label, f.value]),
        ...(o.sections ?? []).flatMap((s) => [s.title, s.subtitle ?? "", s.content ?? "", ...(s.subsections ?? []).flatMap((x) => [x.title, x.content])]),
      ].join(" ")
    ),
  ])
);

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-display text-sm font-semibold transition-colors ${FOCUS} ${
        active
          ? "border-[rgb(var(--accent-rgb))] bg-[rgb(var(--accent-rgb))]/15 text-amber-950"
          : "border-[rgb(var(--gilt-rgb))]/35 text-amber-950/75 hover:border-[rgb(var(--gilt-rgb))]/70"
      }`}
    >
      {children}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export default function OrganizacoesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [origin, setOrigin] = useState("todos");
  const [category, setCategory] = useState("todos");
  const [offer, setOffer] = useState("todos");
  const rules = useRulesModal(CHAPTER_IDS);

  const filtered = useMemo(() => {
    const term = norm(searchTerm.trim());
    return ALL.filter(
      (o) =>
        (!term || INDEX.get(o)!.includes(term)) &&
        (origin === "todos" || o.origem === origin) &&
        (category === "todos" || o.categoria === category) &&
        (offer === "todos" || offersOf(o).some((f) => f.id === offer))
    );
  }, [searchTerm, origin, category, offer]);

  const entry = useEntryModal("organizacao", ALL, filtered);
  const sel = entry.selected;
  const selSections = sel?.sections ?? [];
  const anyFilter = origin !== "todos" || category !== "todos" || offer !== "todos";

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      {/* Cabeçalho: Início / Mundo de Arton / Organizações */}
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
              <span className="text-heading" aria-current="page">Organizações</span>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Organizações</PageTitle>

        {/* Busca + fonte (+ regras, quando houver apresentação de fontes) */}
        <div className="mb-4 flex flex-col md:flex-row gap-3 w-full">
          <div className="relative flex-1">
            <label htmlFor="busca-organizacoes" className="sr-only">Buscar organização</label>
            <input
              id="busca-organizacoes"
              type="text"
              placeholder="Buscar por nome, lugar, líder ou tema..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-5 pr-12 py-3 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/35 rounded text-base text-amber-950/90 placeholder-amber-900/45 focus:outline-none focus:border-[rgb(var(--gilt-rgb))] focus:ring-1 focus:ring-[rgb(var(--accent-rgb))]/50 transition-colors"
            />
            <SearchGlyph className="absolute right-4 top-1/2 -translate-y-1/2 text-[rgb(var(--gilt-rgb))]/70" />
          </div>
          <div className="flex gap-3">
            <label htmlFor="busca-organizacoes-origem" className="sr-only">Filtrar por fonte</label>
            <select
              id="busca-organizacoes-origem"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              className="flex-1 md:flex-none md:min-w-52 font-display text-sm font-semibold tracking-wide px-4 py-3 rounded border bg-[rgb(var(--bg-card-rgb))] border-[rgb(var(--gilt-rgb))]/35 text-amber-950/85 hover:border-[rgb(var(--gilt-rgb))]/70 focus:outline-none focus:border-[rgb(var(--gilt-rgb))] transition-colors cursor-pointer"
            >
              <option value="todos">Todas as fontes</option>
              {ORIGINS.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
            {CHAPTERS.length > 0 && (
              <button type="button" onClick={rules.openRules} className={`rpg-btn shrink-0 px-4 py-3 text-sm ${FOCUS}`}>
                <OpenBookGlyph className="text-[rgb(var(--gilt-rgb))]" />
                Ler regras
              </button>
            )}
          </div>
        </div>

        {/* O que a organização traz + categoria */}
        {(OFFERS_USED.length > 0 || CATEGORIES.length > 1) && (
          <div className="mb-8 space-y-2.5 rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/50 p-4">
            {OFFERS_USED.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="w-20 font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/55">Traz</span>
                <Chip active={offer === "todos"} onClick={() => setOffer("todos")}>Tudo</Chip>
                {OFFERS_USED.map((f) => (
                  <Chip key={f.id} active={offer === f.id} onClick={() => setOffer(offer === f.id ? "todos" : f.id)}>
                    <f.icon size={14} className="text-[rgb(var(--gilt-rgb))]" aria-hidden="true" />
                    {f.label}
                    <span className="text-xs font-normal text-amber-950/50">{OFFER_COUNTS[f.id]}</span>
                  </Chip>
                ))}
              </div>
            )}
            {CATEGORIES.length > 1 && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="w-20 font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/55">Categoria</span>
                <Chip active={category === "todos"} onClick={() => setCategory("todos")}>Todas</Chip>
                {CATEGORIES.map((c) => (
                  <Chip key={c} active={category === c} onClick={() => setCategory(category === c ? "todos" : c)}>
                    {c}
                  </Chip>
                ))}
              </div>
            )}
            {anyFilter && (
              <button
                type="button"
                onClick={() => {
                  setOrigin("todos");
                  setCategory("todos");
                  setOffer("todos");
                }}
                className={`font-display text-sm font-bold text-amber-950/70 hover:text-amber-950 underline decoration-dotted underline-offset-4 ${FOCUS}`}
              >
                Limpar filtros
              </button>
            )}
          </div>
        )}

        <ResultsHeading>
          {filtered.length} {filtered.length === 1 ? "Organização Encontrada" : "Organizações Encontradas"}
        </ResultsHeading>

        {filtered.length === 0 ? (
          <EmptyResults>Nenhuma organização encontrada nos registros.</EmptyResults>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-3 sm:gap-x-5 gap-y-4">
            {filtered.map((o) => {
              const offers = offersOf(o);
              return (
                <RpgCard key={o.id} name={o.name} image={o.image} fallback={<OrgCrest name={o.name} />} onOpen={() => entry.open(o)}>
                  <div className="mt-2.5 px-1 text-center">
                    <p className="text-[0.85rem] sm:text-[0.92rem] italic leading-snug text-amber-950/75">{o.summary}</p>
                    {offers.length > 0 && (
                      <div className="mt-2 flex flex-wrap justify-center gap-1">
                        {offers.map((f) => (
                          <span
                            key={f.id}
                            title={`Traz: ${f.label}`}
                            className="inline-flex items-center gap-1 rounded-sm border border-[rgb(var(--accent-rgb))]/35 bg-[rgb(var(--accent-rgb))]/[0.08] px-1.5 py-0.5 font-display text-[10px] sm:text-[11px] font-bold text-amber-950/80"
                          >
                            <f.icon size={11} className="text-[rgb(var(--accent-rgb))]" aria-hidden="true" />
                            {f.label}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <OriginSeal>{o.categoria ? `${o.categoria} · ${o.origem}` : o.origem}</OriginSeal>
                </RpgCard>
              );
            })}
          </div>
        )}
      </main>

      {/* ================= Verbete ================= */}
      {sel && (
        <EntryModal id="organizacao-titulo" entry={entry} origin={sel.categoria ? `${sel.categoria} · ${sel.origem}` : sel.origem} wide>
          {/* atalhos para as seções */}
          {selSections.length > 2 && (
            <nav aria-label="Seções" className="-mt-1 flex flex-wrap gap-1.5">
              {selSections.map((s, i) => {
                const Icon = sectionIcon(s);
                return (
                  <button
                    key={`${s.title}-${i}`}
                    type="button"
                    onClick={() => document.getElementById(`org-sec-${i}`)?.scrollIntoView({ behavior: "smooth", block: "start" })}
                    className={`inline-flex items-center gap-1.5 rounded-full border border-[rgb(var(--gilt-rgb))]/35 px-2.5 py-0.5 font-display text-xs font-bold text-amber-950/80 hover:border-[rgb(var(--gilt-rgb))] transition-colors ${FOCUS}`}
                  >
                    <Icon size={12} className="text-[rgb(var(--gilt-rgb))]" aria-hidden="true" />
                    {s.variant === "regra" && s.subtitle ? s.subtitle : s.title}
                  </button>
                );
              })}
            </nav>
          )}

          {/* resumo + imagem/brasão */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
            <div className="shrink-0 grid place-items-center w-32 sm:w-40">
              {sel.image ? (
                <figure>
                  <img src={sel.image} alt={sel.name} className="max-h-48 mx-auto object-contain" />
                  {sel.imageCaption && <figcaption className="mt-1 text-center text-xs italic text-amber-950/60">{sel.imageCaption}</figcaption>}
                </figure>
              ) : (
                <OrgCrest name={sel.name} />
              )}
            </div>
            <div className="min-w-0 flex-1 space-y-3">
              <p className="font-display text-lg sm:text-xl italic leading-snug text-amber-950/85">{sel.summary}</p>
              {sel.facts && sel.facts.length > 0 && (
                <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-2 rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/60 p-3">
                  {sel.facts.map((f) => (
                    <div key={f.label}>
                      <dt className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/55">{f.label}</dt>
                      <dd className="text-[1rem] text-amber-950/90">{f.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </div>

          {selSections.map((s, i) => (
            <SectionBlock key={`${s.title}-${i}`} section={s} id={`org-sec-${i}`} first={i === 0} />
          ))}
        </EntryModal>
      )}

      {rules.open && (
        <RulesModal
          title="Fontes das Organizações"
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