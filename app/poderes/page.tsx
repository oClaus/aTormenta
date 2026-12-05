"use client";

import Link from "next/link";
import { useState, useMemo, useEffect, type ReactNode } from "react";
import { powerCategories } from "@/data/power-categories";
import { Power, PowerCategory, formatOrigin, getOriginGroup } from "@/types/power";
import ThemeToggle from "@/components/ThemeToggle";
import {
  Anchor,
  Axe,
  Clover,
  Cog,
  Cross,
  Crosshair,
  Crown,
  Dna,
  Droplets,
  Flame,
  Footprints,
  Guitar,
  HandFist,
  HandHeart,
  Leaf,
  Orbit,
  PawPrint,
  ShieldHalf,
  ShieldPlus,
  Sparkles,
  Sun,
  Sword,
  Swords,
  UsersRound,
  VenetianMask,
  WandSparkles,
  type LucideIcon,
} from "lucide-react";
import {
  FOCUS,
  Corners,
  RichText,
  PageTitle,
  CatalogToolbar,
  EmptyResults,
  RulesModal,
  useRulesModal,
  SiteHeader,
  SiteFooter,
  type RuleChapter,
} from "@/components/Grimorio";

/* ------------------------------------------------------------------ */
/* Dados                                                               */
/* ------------------------------------------------------------------ */

/* Poderes de cada categoria, carregados só depois que a página abre (não pesam no carregamento inicial) */
const LOADERS: Record<string, () => Promise<Power[]>> = {
  arcanista: () => import("@/data/powers-arcanista").then((m) => m.powersArcanista),
  barbaro: () => import("@/data/powers-barbaro").then((m) => m.powersBarbaro),
  bardo: () => import("@/data/powers-bardo").then((m) => m.powersBardo),
  bucaneiro: () => import("@/data/powers-bucaneiro").then((m) => m.powersBucaneiro),
  cacador: () => import("@/data/powers-cacador").then((m) => m.powersCacador),
  cavaleiro: () => import("@/data/powers-cavaleiro").then((m) => m.powersCavaleiro),
  clerigo: () => import("@/data/powers-clerigo").then((m) => m.powersClerigo),
  druida: () => import("@/data/powers-druida").then((m) => m.powersDruida),
  frade: () => import("@/data/powers-frade").then((m) => m.powersFrade),
  guerreiro: () => import("@/data/powers-guerreiro").then((m) => m.powersGuerreiro),
  inventor: () => import("@/data/powers-inventor").then((m) => m.powersInventor),
  ladino: () => import("@/data/powers-ladino").then((m) => m.powersLadino),
  lutador: () => import("@/data/powers-lutador").then((m) => m.powersLutador),
  mistico: () => import("@/data/powers-mistico").then((m) => m.powersMistico),
  nobre: () => import("@/data/powers-nobre").then((m) => m.powersNobre),
  paladino: () => import("@/data/powers-paladino").then((m) => m.powersPaladino),
  samurai: () => import("@/data/powers-samurai").then((m) => m.powersSamurai),
  treinador: () => import("@/data/powers-treinador").then((m) => m.powersTreinador),
  vampiro: () => import("@/data/powers-vampiro").then((m) => m.powersVampiro),
  "poderes-gerais": () => import("@/data/powers-gerais").then((m) => m.powersGerais),
  "poderes-gerais-concedidos": () => import("@/data/powers-gerais-concedido").then((m) => m.powersGeraisConcedido),
  "poderes-gerais-destino": () => import("@/data/powers-gerais-destino").then((m) => m.powersGeraisDestino),
  "poderes-gerais-grupo": () => import("@/data/powers-gerais-grupo").then((m) => m.powersGeraisGrupo),
  "poderes-gerais-magia": () => import("@/data/powers-gerais-magia").then((m) => m.powersGeraisMagia),
  "poderes-gerais-raca": () => import("@/data/powers-gerais-raca").then((m) => m.powersGeraisRaca),
  "poderes-gerais-tormenta": () => import("@/data/powers-gerais-tormenta").then((m) => m.powersGeraisTormenta),
  "poderes-gerais-escola": () => import("@/data/powers-gerais-escola-de-combate").then((m) => m.powersGeraisEscola),
};

const isGeneral = (c: PowerCategory) => c.slug.startsWith("poderes-gerais");

/* "Poderes Gerais de Combate " → "Combate"; "Poderes Gerais Concedidos" → "Concedidos" */
const shortName = (c: PowerCategory) =>
  c.name
    .trim()
    .replace(/^Poderes Gerais\s+(de\s+|da\s+|do\s+)?/i, "")
    .replace(/^Escolas de Combate$/i, "Escolas de Combate");

const byName = (a: PowerCategory, b: PowerCategory) => shortName(a).localeCompare(shortName(b), "pt-BR");
const CLASSES = powerCategories.filter((c) => !isGeneral(c)).sort(byName);
const GENERALS = powerCategories.filter(isGeneral).sort(byName);
const SOURCES = Array.from(new Set(powerCategories.map((c) => getOriginGroup(c.origin)))).sort((a, b) => a.localeCompare(b, "pt-BR"));

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

type IndexedPower = Power & { cat: PowerCategory };

/* ------------------------------------------------------------------ */
/* Regras (texto preservado)                                           */
/* ------------------------------------------------------------------ */

/* Descrição de cada grupo de poderes gerais, igual à das regras */
const GROUP_RULES: { label: string; text: string; slug: string }[] = [
  { label: "Combate:", text: "Poderes que melhoram características relacionadas a combate.", slug: "poderes-gerais" },
  { label: "Destino:", text: "Poderes que melhoram características não relacionadas a combate.", slug: "poderes-gerais-destino" },
  { label: "Magia:", text: "Poderes ligados a magias e itens mágicos.", slug: "poderes-gerais-magia" },
  { label: "Concedidos:", text: "Poderes recebidos por devotos.", slug: "poderes-gerais-concedidos" },
  { label: "Tormenta:", text: "Poderes ligados à tempestade rubra.", slug: "poderes-gerais-tormenta" },
  { label: "Raça:", text: "São caracterizados por possuírem como pré-requisito pertencer a uma raça específica.", slug: "poderes-gerais-raca" },
  {
    label: "Grupo:",
    text: "Poderes de grupo fornecem bônus maiores que outros poderes; contudo, só funcionam se houver outro personagem com o mesmo poder na cena.",
    slug: "poderes-gerais-grupo",
  },
];

const CHAPTERS: RuleChapter[] = [
  {
    id: "escolhendo-poderes-gerais",
    chip: "Poderes gerais",
    title: "Escolhendo Poderes Gerais",
    content: () => (
      <p>
        Poderes gerais podem ser escolhidos por qualquer personagem, independentemente de sua classe. Eles seguem todas as regras de habilidades. Poderes gerais fornecem mais opções, ao custo de um pouco de complexidade. Usá-los ou não é uma decisão de cada jogador. Algumas raças e origens fornecem poderes gerais. Além disso, sempre que você recebe um poder de classe, pode trocá-lo por um poder geral.
      </p>
    ),
  },
  {
    id: "grupos-de-poderes",
    chip: "Grupos",
    title: "Grupos de Poderes",
    content: () => (
      <ul className="space-y-3">
        {GROUP_RULES.map((g) => (
          <li key={g.label} className="flex items-start gap-2.5">
            <span className="text-[rgb(var(--gilt-rgb))] text-[10px] mt-[0.65em] shrink-0" aria-hidden="true">◆</span>
            <span>
              <strong className="font-display text-heading tracking-wide">{g.label}</strong> {g.text}
            </span>
          </li>
        ))}
      </ul>
    ),
  },
];
const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

/* ------------------------------------------------------------------ */
/* Glifos dos poderes gerais                                           */
/* ------------------------------------------------------------------ */

const GENERAL_ICON: Record<string, LucideIcon> = {
  "poderes-gerais": Swords,
  "poderes-gerais-destino": Clover,
  "poderes-gerais-magia": Sparkles,
  "poderes-gerais-concedidos": Sun,
  "poderes-gerais-tormenta": Flame,
  "poderes-gerais-raca": Dna,
  "poderes-gerais-grupo": UsersRound,
  "poderes-gerais-escola": Footprints,
};

function GeneralGlyph({ slug, className = "", size = 22 }: { slug: string; className?: string; size?: number }) {
  const Icon = GENERAL_ICON[slug] ?? Sparkles;
  return <Icon size={size} strokeWidth={1.5} aria-hidden="true" className={className} />;
}

/* ------------------------------------------------------------------ */
/* Por categoria                                                       */
/* ------------------------------------------------------------------ */

/* Símbolo de cada classe (mesma biblioteca de ícones da página de Equipamentos: lucide-react) */
const EMBLEM: Record<string, LucideIcon> = {
  arcanista: WandSparkles,
  barbaro: Axe,
  bardo: Guitar,
  bucaneiro: Anchor,
  cacador: Crosshair,
  cavaleiro: ShieldHalf,
  clerigo: Cross,
  druida: Leaf,
  frade: HandHeart,
  guerreiro: Sword,
  inventor: Cog,
  ladino: VenetianMask,
  lutador: HandFist,
  mistico: Orbit,
  nobre: Crown,
  paladino: ShieldPlus,
  treinador: PawPrint,
  vampiro: Droplets,
};

/* Shuriken do Samurai (o lucide não tem katana nem shuriken), no mesmo traço dos outros ícones */
function Shuriken({ size = 40, className = "" }: { size?: number; className?: string }) {
  /* quatro lâminas em cata-vento + furo central */
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {[0, 90, 180, 270].map((r) => (
        <path key={r} d="M9.8 10.2C10.6 6.6 13 3.9 17.4 2.6 15.6 5.4 14.9 8 14.2 10.6Z" transform={`rotate(${r} 12 12)`} fill="currentColor" fillOpacity="0.18" />
      ))}
      <circle cx="12" cy="12" r="2.1" fill="rgb(var(--bg-inset-rgb))" />
    </svg>
  );
}

function Emblem({ slug, size = 40, className = "" }: { slug: string; size?: number; className?: string }) {
  if (slug === "samurai") return <Shuriken size={size} className={className} />;
  const Icon = EMBLEM[slug] ?? Sparkles;
  return <Icon size={size} strokeWidth={1.5} aria-hidden="true" className={className} />;
}

/* Classe: estandarte pendurado numa haste, com o emblema bordado (balança de leve ao passar o mouse) */
const PENNANT = "polygon(0 0, 100% 0, 100% 88%, 50% 100%, 0 88%)";

/* Estandarte de uma categoria: classe (tecido vermelho) ou poderes gerais (tecido azul, com a faixa "Geral") */
function ClassBanner({ cat, count }: { cat: PowerCategory; count?: number }) {
  const general = isGeneral(cat);
  return (
    <Link href={`/poderes/${cat.slug}`} aria-label={general ? `Poderes gerais: ${shortName(cat)}` : `Poderes de ${shortName(cat)}`} className={`group relative block pt-3 rounded-sm ${FOCUS}`}
      style={{ ["--ban-rgb" as string]: general ? "var(--geral-rgb)" : "var(--gilt-rgb)" } as React.CSSProperties}
    >
      {/* haste com pontas */}
      <span className="absolute top-0 inset-x-1 h-2 rounded-full bg-gradient-to-b from-[rgb(var(--ban-rgb))] to-[rgb(var(--ban-rgb))]/50 shadow-[0_2px_4px_rgba(0,0,0,0.4)]" aria-hidden="true">
        <span className="absolute -left-1 top-1/2 -translate-y-1/2 w-3 h-3 rotate-45 bg-[rgb(var(--ban-rgb))]" />
        <span className="absolute -right-1 top-1/2 -translate-y-1/2 w-3 h-3 rotate-45 bg-[rgb(var(--ban-rgb))]" />
      </span>
      <span className="block origin-top transition-transform duration-500 ease-out group-hover:[transform:rotate(-1.5deg)] group-focus-visible:[transform:rotate(-1.5deg)]">
        {/* moldura dourada (recortada) + tecido */}
        <span className="block mx-2 p-px bg-[rgb(var(--ban-rgb))]/70 group-hover:bg-[rgb(var(--ban-rgb))] transition-colors" style={{ clipPath: PENNANT }}>
          <span
            className="card-grain relative flex flex-col items-center px-3 pt-5 pb-10 text-center"
            style={{
              clipPath: PENNANT,
              background:
                general
                  ? "linear-gradient(180deg, rgba(var(--geral-rgb),0.3), transparent 45%), radial-gradient(ellipse at 50% 30%, rgba(var(--geral-rgb),0.16), transparent 60%), rgb(var(--bg-card-rgb))"
                  : "linear-gradient(180deg, rgba(var(--blood-hi-rgb),0.22), transparent 38%), radial-gradient(ellipse at 50% 30%, rgba(var(--ban-rgb),0.12), transparent 60%), rgb(var(--bg-card-rgb))",
            }}
          >
            {/* faixas bordadas */}
            <span className="absolute inset-x-3 top-2 h-px bg-[rgb(var(--ban-rgb))]/35" aria-hidden="true" />
            <span className="absolute inset-y-6 left-2 w-px bg-[rgb(var(--ban-rgb))]/20" aria-hidden="true" />
            <span className="absolute inset-y-6 right-2 w-px bg-[rgb(var(--ban-rgb))]/20" aria-hidden="true" />

            <span className="relative grid place-items-center w-[4.5rem] h-[4.5rem] sm:w-20 sm:h-20 rounded-full border border-[rgb(var(--ban-rgb))]/60 bg-[rgb(var(--bg-inset-rgb))] text-[rgb(var(--ban-rgb))] shadow-[inset_0_0_0_3px_rgb(var(--bg-inset-rgb)),inset_0_0_0_4px_rgba(var(--ban-rgb),0.3)] transition-shadow group-hover:shadow-[inset_0_0_0_3px_rgb(var(--bg-inset-rgb)),inset_0_0_0_4px_rgba(var(--ban-rgb),0.6),0_0_20px_rgba(var(--ban-rgb),0.4)]">
              {general ? <GeneralGlyph slug={cat.slug} size={36} /> : <Emblem slug={cat.slug} size={36} />}
            </span>
            <span className="mt-3 font-display text-base sm:text-lg font-bold text-heading tracking-wide leading-tight">{shortName(cat)}</span>
            {general && (
              <span className="mt-1 rounded-sm border border-[rgb(var(--ban-rgb))]/50 bg-[rgb(var(--ban-rgb))]/10 px-1.5 py-px font-display text-[9px] font-bold uppercase tracking-[0.2em] text-[rgb(var(--ban-rgb))]">
                Geral
              </span>
            )}
            <span className="mt-1.5 h-px w-10 bg-gradient-to-r from-transparent via-[rgb(var(--ban-rgb))]/70 to-transparent" aria-hidden="true" />
            <span className="mt-1.5 font-display text-xs font-bold text-amber-950/80 tabular-nums">
              {count === undefined ? <span className="inline-block w-14 h-3 rounded-sm bg-[rgb(var(--ban-rgb))]/15 animate-pulse align-middle" /> : `${count} poderes`}
            </span>
            <span className="mt-1 font-display text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-amber-950/45 leading-tight">{formatOrigin(cat.origin)}</span>
          </span>
        </span>
      </span>
    </Link>
  );
}


/* ------------------------------------------------------------------ */
/* Índice de todos os poderes                                          */
/* ------------------------------------------------------------------ */

function PowerRow({ p, open, onToggle }: { p: IndexedPower; open: boolean; onToggle: () => void }) {
  const pre = p.prerequisite && p.prerequisite.trim() && p.prerequisite.trim() !== "-" ? p.prerequisite.trim() : "";
  return (
    <li className={`border-b border-[rgb(var(--gilt-rgb))]/10 last:border-b-0 ${open ? "bg-[rgb(var(--bg-inset-rgb))]/60" : ""}`}>
      <button
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        className={`w-full grid grid-cols-[1fr_auto] sm:grid-cols-[minmax(0,15rem)_1fr_auto] items-baseline gap-x-4 gap-y-0.5 px-3 sm:px-4 py-2 text-left hover:bg-[rgb(var(--gilt-rgb))]/[0.06] transition-colors ${FOCUS}`}
      >
        <span className="font-display text-[0.95rem] sm:text-base font-bold text-heading tracking-wide leading-snug">{p.name}</span>
        <span className="hidden sm:block min-w-0 truncate text-[0.9rem] text-amber-950/60">{pre && <>Pré-requisito: {pre}</>}</span>
        <span className="justify-self-end rounded-sm border border-[rgb(var(--gilt-rgb))]/35 px-1.5 py-0.5 font-display text-[10px] font-bold tracking-wide text-[rgb(var(--gilt-rgb))] whitespace-nowrap">
          {isGeneral(p.cat) ? shortName(p.cat) : shortName(p.cat)}
        </span>
        {pre && <span className="sm:hidden col-span-2 text-[0.85rem] text-amber-950/60 leading-snug">Pré-requisito: {pre}</span>}
      </button>
      {open && (
        <div className="px-3 sm:px-4 pb-3 sm:pl-4">
          <RichText text={p.description} className="text-amber-950/90 text-[1.0625rem] leading-[1.65]" />
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
            <span className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/50">
              {isGeneral(p.cat) ? `Poder geral · ${shortName(p.cat)}` : `Poder de ${shortName(p.cat)}`} · {formatOrigin(p.origin)}
            </span>
            <Link href={`/poderes/${p.cat.slug}#${p.id}`} className={`font-display text-xs font-bold text-heading hover:underline underline-offset-4 rounded-sm ${FOCUS}`}>
              Abrir em {shortName(p.cat)} ›
            </Link>
          </div>
        </div>
      )}
    </li>
  );
}

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

type View = "categorias" | "todos";
type Kind = "todos" | "classe" | "geral";

export default function PoderesPage() {
  const [view, setView] = useState<View>("categorias");
  const [searchTerm, setSearchTerm] = useState("");
  const [sourceFilter, setSourceFilter] = useState("todos");
  const [kind, setKind] = useState<Kind>("todos");
  const [catFilter, setCatFilter] = useState("todas");
  const [openRow, setOpenRow] = useState<string | null>(null);
  const [all, setAll] = useState<Record<string, Power[]>>({});
  const rules = useRulesModal(CHAPTER_IDS);

  /* Aba pelo endereço: /poderes#todos abre o índice */
  useEffect(() => {
    const read = () => setView(window.location.hash === "#todos" ? "todos" : "categorias");
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  const changeView = (v: View) => {
    setView(v);
    setOpenRow(null);
    window.history.replaceState(null, "", v === "todos" ? "#todos" : window.location.pathname + window.location.search);
  };

  /* Poderes de todas as categorias em segundo plano: contagens nas cartas e o índice completo */
  useEffect(() => {
    let alive = true;
    powerCategories.forEach((c) => {
      const load = LOADERS[c.slug];
      if (!load) return;
      load()
        .then((list) => alive && setAll((p) => ({ ...p, [c.slug]: list })))
        .catch(() => {});
    });
    return () => {
      alive = false;
    };
  }, []);

  const term = norm(searchTerm.trim());
  const bySource = (c: PowerCategory) => sourceFilter === "todos" || getOriginGroup(c.origin) === sourceFilter;
  const catMatch = (c: PowerCategory) => !term || norm(c.name).includes(term) || norm(c.description).includes(term);
  const classes = CLASSES.filter((c) => bySource(c) && catMatch(c));
  const generals = GENERALS.filter((c) => bySource(c) && catMatch(c));

  const loading = Object.keys(all).length < Object.keys(LOADERS).length;
  const total = Object.values(all).reduce((n, l) => n + l.length, 0);

  const everything = useMemo(() => {
    const out: IndexedPower[] = [];
    powerCategories.forEach((cat) => (all[cat.slug] ?? []).forEach((p) => out.push({ ...p, cat })));
    return out.sort((a, b) => a.name.trim().localeCompare(b.name.trim(), "pt-BR"));
  }, [all]);

  const matchPower = (p: IndexedPower) => !term || norm(p.name).includes(term) || norm(p.description).includes(term) || norm(p.prerequisite ?? "").includes(term);

  const listed = useMemo(
    () =>
      everything.filter(
        (p) =>
          bySource(p.cat) &&
          (kind === "todos" || (kind === "geral") === isGeneral(p.cat)) &&
          (catFilter === "todas" || p.cat.slug === catFilter) &&
          matchPower(p)
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [everything, term, sourceFilter, kind, catFilter]
  );

  /* Na vista por categoria, a busca só filtra categorias; se achar poderes, oferece o índice */
  const powerMatches = useMemo(() => (term.length >= 2 ? everything.filter((p) => bySource(p.cat) && matchPower(p)).length : 0), [everything, term, sourceFilter]); // eslint-disable-line react-hooks/exhaustive-deps

  const letters = useMemo(() => {
    const m = new Map<string, IndexedPower[]>();
    listed.forEach((p) => {
      const l = norm(p.name.trim().charAt(0)).toUpperCase();
      const k = /[A-Z]/.test(l) ? l : "#";
      if (!m.has(k)) m.set(k, []);
      m.get(k)!.push(p);
    });
    return Array.from(m.entries());
  }, [listed]);

  const catOptions = (kind === "todos" ? [...CLASSES, ...GENERALS] : kind === "classe" ? CLASSES : GENERALS).filter(bySource);

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">

      <style>{`:root{--geral-rgb:110,165,235}[data-theme="light"]{--geral-rgb:37,92,170}`}</style>

      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      <SiteHeader current="Poderes" themeToggle={<ThemeToggle />} />

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Poderes</PageTitle>

        <CatalogToolbar
          searchId="busca-poderes"
          searchLabel={view === "todos" ? "Buscar poder" : "Buscar categoria"}
          placeholder={view === "todos" ? "Buscar poder por nome, pré-requisito ou texto..." : "Buscar classe ou grupo de poderes..."}
          searchTerm={searchTerm}
          onSearch={setSearchTerm}
          origins={SOURCES}
          originFilter={sourceFilter}
          onOrigin={setSourceFilter}
          onOpenRules={rules.openRules}
        />

        {/* Duas formas de navegar: escolher uma categoria ou consultar o índice completo */}
        <div role="tablist" aria-label="Como navegar" className="mb-8 grid grid-cols-2 gap-2 sm:gap-3 max-w-xl">
          {(
            [
              { id: "categorias", title: "Por categoria", sub: `${CLASSES.length} classes · ${GENERALS.length} grupos gerais` },
              { id: "todos", title: "Índice de poderes", sub: loading ? "carregando…" : `${total} poderes de A a Z` },
            ] as { id: View; title: string; sub: string }[]
          ).map((t) => {
            const on = view === t.id;
            return (
              <button
                key={t.id}
                role="tab"
                aria-selected={on}
                onClick={() => changeView(t.id)}
                className={`relative rounded-sm border px-3 sm:px-4 py-2.5 text-left transition-colors ${FOCUS} ${
                  on
                    ? "border-[rgb(var(--gilt-rgb))] bg-[rgb(var(--gilt-rgb))]/15 shadow-[inset_0_-3px_0_rgb(var(--gilt-rgb))]"
                    : "border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/60 hover:border-[rgb(var(--gilt-rgb))]/60"
                }`}
              >
                <span className={`block font-display text-sm sm:text-base font-bold tracking-wide ${on ? "text-heading" : "text-amber-950/80"}`}>{t.title}</span>
                <span className="block text-xs sm:text-[0.85rem] text-amber-950/55">{t.sub}</span>
              </button>
            );
          })}
        </div>

        {view === "categorias" ? (
          <div className="space-y-14 mb-16">
            {term.length >= 2 && powerMatches > 0 && (
              <button
                type="button"
                onClick={() => changeView("todos")}
                className={`w-full rounded-sm border border-dashed border-[rgb(var(--gilt-rgb))]/50 bg-[rgb(var(--gilt-rgb))]/[0.06] px-4 py-3 text-left text-[0.95rem] text-amber-950/85 hover:border-solid transition-colors ${FOCUS}`}
              >
                Há <b className="text-heading">{powerMatches}</b> {powerMatches === 1 ? "poder" : "poderes"} com “{searchTerm.trim()}” no nome ou no texto.{" "}
                <span className="font-display font-bold text-heading">Ver no índice ›</span>
              </button>
            )}

            {classes.length === 0 && generals.length === 0 && <EmptyResults>Nenhuma classe ou grupo encontrado.</EmptyResults>}

            {/* Poderes gerais (azuis) → linha decorada → classes */}
            {generals.length > 0 && (
              <section aria-label="Poderes gerais">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-3 sm:gap-x-5 gap-y-6">
                  {generals.map((c) => (
                    <ClassBanner key={c.id} cat={c} count={all[c.slug]?.length} />
                  ))}
                </div>
              </section>
            )}

            {generals.length > 0 && classes.length > 0 && (
              <div className="flex items-center gap-4" aria-hidden="true">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[rgb(var(--geral-rgb))]/50 to-[rgb(var(--gilt-rgb))]/60" />
                <span className="flex items-center gap-2 text-[rgb(var(--gilt-rgb))]">
                  <span className="w-1.5 h-1.5 rotate-45 bg-[rgb(var(--geral-rgb))]/70" />
                  <span className="grid place-items-center w-7 h-7 rotate-45 border border-[rgb(var(--gilt-rgb))]/60">
                    <span className="w-2.5 h-2.5 bg-[rgb(var(--gilt-rgb))]/80" />
                  </span>
                  <span className="w-1.5 h-1.5 rotate-45 bg-[rgb(var(--blood-hi-rgb))]/70" />
                </span>
                <span className="h-px flex-1 bg-gradient-to-r from-[rgb(var(--gilt-rgb))]/60 via-[rgb(var(--blood-hi-rgb))]/40 to-transparent" />
              </div>
            )}

            {classes.length > 0 && (
              <section aria-label="Poderes de classe">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-3 sm:gap-x-5 gap-y-6">
                  {classes.map((c) => (
                    <ClassBanner key={c.id} cat={c} count={all[c.slug]?.length} />
                  ))}
                </div>
              </section>
            )}
          </div>
        ) : (
          <div className="mb-16">
            {/* Filtros do índice */}
            <div className="mb-4 rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/50 px-4 py-3 flex flex-col md:flex-row md:items-center gap-3">
              <div role="group" aria-label="Tipo de poder" className="flex flex-wrap gap-1.5">
                {(
                  [
                    ["todos", "Todos"],
                    ["classe", "De classe"],
                    ["geral", "Gerais"],
                  ] as [Kind, string][]
                ).map(([k, label]) => (
                  <button
                    key={k}
                    type="button"
                    aria-pressed={kind === k}
                    onClick={() => {
                      setKind(k);
                      setCatFilter("todas");
                    }}
                    className={`rounded-sm border px-2.5 py-1 text-[0.95rem] transition-colors ${FOCUS} ${
                      kind === k
                        ? "border-[rgb(var(--gilt-rgb))] bg-[rgb(var(--gilt-rgb))]/20 text-amber-950 font-semibold"
                        : "border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-inset-rgb))]/60 text-amber-950/80 hover:border-[rgb(var(--gilt-rgb))]/60"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <label htmlFor="indice-categoria" className="sr-only">Categoria</label>
              <select
                id="indice-categoria"
                value={catFilter}
                onChange={(e) => setCatFilter(e.target.value)}
                className="md:min-w-56 font-display text-sm font-semibold tracking-wide px-3 py-2 rounded border bg-[rgb(var(--bg-card-rgb))] border-[rgb(var(--gilt-rgb))]/35 text-amber-950/85 focus:outline-none focus:border-[rgb(var(--gilt-rgb))] cursor-pointer"
              >
                <option value="todas">Todas as categorias</option>
                {catOptions.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {isGeneral(c) ? `Gerais · ${shortName(c)}` : shortName(c)}
                  </option>
                ))}
              </select>
              <span className="md:ml-auto font-display text-sm font-bold text-heading">
                {loading ? "Carregando…" : `${listed.length} ${listed.length === 1 ? "poder" : "poderes"}`}
              </span>
            </div>

            {/* Letras para pular */}
            {letters.length > 1 && (
              <nav aria-label="Pular para a letra" className="sticky top-0 z-20 -mx-4 sm:mx-0 mb-4 px-4 sm:px-2 py-2 bg-[rgb(var(--bg-rgb))]/90 backdrop-blur border-b border-[rgb(var(--gilt-rgb))]/20 flex flex-nowrap sm:flex-wrap overflow-x-auto [scrollbar-width:none] gap-1">
                {letters.map(([l]) => (
                  <a
                    key={l}
                    href={`#letra-${l}`}
                    className={`shrink-0 grid place-items-center w-7 h-7 rounded-sm border border-[rgb(var(--gilt-rgb))]/30 font-display text-xs font-bold text-amber-950/80 hover:border-[rgb(var(--gilt-rgb))] hover:text-heading transition-colors ${FOCUS}`}
                  >
                    {l}
                  </a>
                ))}
              </nav>
            )}

            {!loading && listed.length === 0 ? (
              <EmptyResults>Nenhum poder encontrado com esses filtros.</EmptyResults>
            ) : (
              <div className="space-y-6">
                {letters.map(([l, list]) => (
                  <section key={l} id={`letra-${l}`} className="scroll-mt-16" aria-label={`Letra ${l}`}>
                    <div className="flex items-center gap-3 mb-1.5">
                      <span className="grid place-items-center w-9 h-9 rotate-45 border border-[rgb(var(--gilt-rgb))]/60 bg-[rgb(var(--bg-card-rgb))]" aria-hidden="true">
                        <span className="-rotate-45 font-display font-bold text-heading">{l}</span>
                      </span>
                      <span className="text-sm text-amber-950/50">{list.length}</span>
                      <div className="h-px flex-1 bg-gradient-to-r from-[rgb(var(--gilt-rgb))]/35 to-transparent" />
                    </div>
                    <ul className="rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/70">
                      {list.map((p) => {
                        const key = `${p.cat.slug}-${p.id}`;
                        return <PowerRow key={key} p={p} open={openRow === key} onToggle={() => setOpenRow((o) => (o === key ? null : key))} />;
                      })}
                    </ul>
                  </section>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* ================= Modal: Regras ================= */}
      {rules.open && (
        <RulesModal
          title="Regras de Poderes"
          intro={<p>Explore poderes e habilidades especiais para suas classes. Cada categoria oferece poderes únicos que melhoram suas capacidades em combate.</p>}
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