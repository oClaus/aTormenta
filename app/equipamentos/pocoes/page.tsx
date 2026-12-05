"use client";

import Link from "next/link";
import { useState, useMemo } from "react";
import { spells } from "@/data/spells";
import { Spell } from "@/types/speel";
import ThemeToggle from "@/components/ThemeToggle";
import {
  FOCUS,
  PageTitle,
  ResultsHeading,
  EmptyResults,
  SearchGlyph,
  OpenBookGlyph,
  RulesModal,
  useRulesModal,
  SiteFooter,
  type RuleChapter,
} from "@/components/Grimorio";

/* ------------------------------------------------------------------ */
/* Dados da tabela (mantidos intocados)                                */
/* ------------------------------------------------------------------ */

type PotionRow = {
  item: string;
  price: string;
};

const potionsData: PotionRow[] = [
  { item: "Abençoar Alimentos (óleo)", price: "T$ 30" },
  { item: "Área Escorregadia (granada)", price: "T$ 30" },
  { item: "Arma Mágica (óleo)", price: "T$ 30" },
  { item: "Compreensão", price: "T$ 30" },
  { item: "Curar Ferimentos (2d8+2 PV)", price: "T$ 30" },
  { item: "Disfarce Ilusório", price: "T$ 30" },
  { item: "Escuridão (óleo)", price: "T$ 30" },
  { item: "Luz (óleo)", price: "T$ 30" },
  { item: "Névoa (granada)", price: "T$ 30" },
  { item: "Primor Atlético", price: "T$ 30" },
  { item: "Proteção Divina", price: "T$ 30" },
  { item: "Resistência a Energia", price: "T$ 30" },
  { item: "Sono", price: "T$ 30" },
  { item: "Suporte Ambiental", price: "T$ 30" },
  { item: "Tranca Arcana (óleo)", price: "T$ 30" },
  { item: "Visão Mística", price: "T$ 30" },
  { item: "Vitalidade Fantasma", price: "T$ 30" },
  { item: "Escudo da Fé (aprimoramento para duração cena)", price: "T$ 120" },
  { item: "Alterar Tamanho", price: "T$ 270" },
  { item: "Aparência Perfeita", price: "T$ 270" },
  { item: "Armamento da Natureza (óleo)", price: "T$ 270" },
  { item: "Bola de Fogo (granada)", price: "T$ 270" },
  { item: "Camuflagem Ilusória", price: "T$ 270" },
  { item: "Concentração de Combate (aprimoramento para duração cena)", price: "T$ 270" },
  { item: "Curar Ferimentos (4d8+4 PV)", price: "T$ 270" },
  { item: "Físico Divino", price: "T$ 270" },
  { item: "Mente Divina", price: "T$ 270" },
  { item: "Metamorfose", price: "T$ 270" },
  { item: "Purificação", price: "T$ 270" },
  { item: "Velocidade", price: "T$ 270" },
  { item: "Vestimenta da Fé (óleo)", price: "T$ 270" },
  { item: "Voz Divina", price: "T$ 270" },
  { item: "Arma Mágica (óleo; aprimoramento para bônus +3)", price: "T$ 750" },
  { item: "Curar Ferimentos (7d8+7 PV)", price: "T$ 1.080" },
  { item: "Físico Divino (aprimoramento para três atributos)", price: "T$ 1.080" },
  { item: "Invisibilidade (aprimoramento para duração cena)", price: "T$ 1.080" },
  { item: "Bola de Fogo (granada; aprimoramento para 10d6 de dano)", price: "T$ 1.470" },
  { item: "Curar Ferimentos (11d8+11 PV)", price: "T$ 3.000" },
];

/* ------------------------------------------------------------------ */
/* Dados derivados                                                     */
/* ------------------------------------------------------------------ */

type Form = "Poção" | "Óleo" | "Granada";

type Potion = PotionRow & {
  spellName: string; // "Bola de Fogo (granada; ...)" → "Bola de Fogo"
  form: Form;
  note: string | null; // o que sobra nos parênteses, sem a forma
  spell: Spell | null; // magia correspondente, quando existe no A-Tormenta
};

/* Mesmo formato de link da página de Magias: /magias#bola-de-fogo */
const spellHash = (id: string) =>
  id
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/\s+/g, "-");

const SPELL_BY_NAME = new Map(spells.map((s) => [s.name.toLowerCase(), s]));

const parse = (row: PotionRow): Potion => {
  const m = row.item.match(/^(.*?)\s*\((.*)\)\s*$/);
  const spellName = m ? m[1] : row.item;
  const parts = m ? m[2].split(";").map((p) => p.trim()) : [];
  const form: Form = parts.includes("granada") ? "Granada" : parts.includes("óleo") ? "Óleo" : "Poção";
  const rest = parts.filter((p) => p !== "granada" && p !== "óleo").join("; ");
  return { ...row, spellName, form, note: rest || null, spell: SPELL_BY_NAME.get(spellName.toLowerCase()) ?? null };
};

const POTIONS: Potion[] = potionsData.map(parse);

/* "T$ 1.080" → 1080, para ordenar as faixas de preço */
const priceValue = (p: string) => Number(p.replace(/[^\d]/g, "")) || 0;

const FORMS: Form[] = ["Poção", "Óleo", "Granada"];

/* Cada forma tem um tom: poção dourada, óleo lilás, granada vermelha */
const FORM_TONE: Record<Form, string> = {
  Poção: "--gilt-rgb",
  Óleo: "--accent-rgb",
  Granada: "--heading-rgb",
};

/* Tom de cada tipo de magia, igual à página de Magias */
const TYPE_TONE: Record<string, string> = {
  Arcana: "--accent-rgb",
  Divina: "--gilt-rgb",
  Universal: "--uni-rgb",
};

/* ------------------------------------------------------------------ */
/* Glifos                                                              */
/* ------------------------------------------------------------------ */

function FormGlyph({ form, className = "" }: { form: Form; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {form === "Poção" && (
        <>
          <path d="M10 3h4M10.5 3v5.2a6.5 6.5 0 1 0 3 0V3" />
          <path d="M6.6 14.5h10.8" />
        </>
      )}
      {form === "Óleo" && (
        <>
          <path d="M9.5 3h5M10 3v3l-3 3v10a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9l-3-3V3" />
          <path d="M12 11.5s-2 2.3-2 3.6a2 2 0 0 0 4 0c0-1.3-2-3.6-2-3.6z" />
        </>
      )}
      {form === "Granada" && (
        <>
          <circle cx="11" cy="14" r="6.5" />
          <path d="M13.5 8 15 5.5h2.5M17.5 5.5 19.5 3.5M18.5 6.5l2 .5M17 3l.5-1.5" />
        </>
      )}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Regras de Poções e Pergaminhos (texto preservado)                   */
/* ------------------------------------------------------------------ */

const B = ({ children }: { children: React.ReactNode }) => <strong className="text-heading font-semibold">{children}</strong>;

function Activation({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-card-rgb))]/50 px-4 py-4 sm:px-5 space-y-3">
      <h4 className="font-display text-lg font-bold text-amber-950 tracking-wide border-b border-[rgb(var(--gilt-rgb))]/25 pb-1.5">Ativação</h4>
      {children}
    </div>
  );
}

const CHAPTERS: RuleChapter[] = [
  {
    id: "classificacao",
    chip: "Classificação",
    title: "Classificação",
    content: () => (
      <p className="border-l-2 border-[rgb(var(--gilt-rgb))]/50 pl-4">
        <B>Nota:</B> Poções e pergaminhos são classificados conforme o círculo da magia que contêm: 1º ou 2º (item mágico menor), 3º ou 4º (médio) e 5º (maior).
      </p>
    ),
  },
  {
    id: "pocoes",
    chip: "Poções",
    title: "Poções",
    content: () => (
      <>
        <p>
          Uma poção é um líquido mágico armazenado em um frasco de vidro ou cerâmica. Poções que afetam objetos também são chamadas de <B>óleos</B> e poções que geram efeito em área também são chamadas de <B>granadas</B>.
        </p>
        <Activation>
          <p>
            <B>Beber:</B> Para ativar uma poção você deve bebê-la (a poção afeta quem ingeri-la). Isso exige uma <B>ação padrão</B>.
          </p>
          <p>
            <B>Outros:</B> Também é possível dar uma poção a uma criatura inconsciente como uma <B>ação completa</B> ou forçar uma criatura a beber uma poção fazendo a manobra agarrar e então vencendo mais um teste de manobra.
          </p>
          <p>
            <B>Óleos:</B> Ativar um óleo exige uma <B>ação padrão</B> para aplicá-lo no objeto que será afetado.
          </p>
          <p>
            <B>Granadas:</B> Ativar uma granada exige uma <B>ação padrão</B> para arremessá-la em qualquer ponto em alcance curto (o centro do efeito da magia é o ponto onde a granada foi arremessada).
          </p>
        </Activation>
      </>
    ),
  },
  {
    id: "pergaminhos",
    chip: "Pergaminhos",
    title: "Pergaminhos",
    content: () => (
      <>
        <p>
          Um pergaminho mágico é uma folha grossa feita de papel, papiro, couro ou outros materiais. Pergaminhos podem conter qualquer magia. Quando as palavras escritas nele são pronunciadas, a magia é ativada e o pergaminho se desfaz em cinzas.
        </p>
        <Activation>
          <p>
            Para ativar um pergaminho você deve lê-lo em voz alta. Isso exige uma <B>ação padrão</B> ou a ação necessária para lançar a magia, o que for maior.
          </p>
          <p className="rounded-sm border border-[rgb(var(--blood-hi-rgb))]/40 bg-[rgb(var(--blood-hi-rgb))]/[0.07] px-3 py-2.5 italic">
            ⚠️ Para ler um pergaminho, você deve conhecer a magia escrita nele <strong className="not-italic">ou</strong> passar em um teste de <strong className="text-heading not-italic">Misticismo (CD 20 + custo em PM da magia)</strong>.
          </p>
          <p>
            Quando ativa um pergaminho, você toma quaisquer decisões exigidas pela magia, como se a tivesse lançado, e aplica efeitos que se aplicariam às suas próprias magias. Caso conheça a magia, pode aplicar aprimoramentos nela, pagando o custo em pontos de mana deles (você paga apenas o custo dos aprimoramentos, não o custo básico da magia).
          </p>
        </Activation>
      </>
    ),
  },
];

const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

/* ------------------------------------------------------------------ */
/* Card do frasco                                                      */
/* ------------------------------------------------------------------ */

function PotionCard({ potion }: { potion: Potion }) {
  const tone = FORM_TONE[potion.form];
  const spell = potion.spell;
  return (
    <article
      className="relative flex flex-col rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-card-rgb))]/60 px-4 pt-4 pb-3 overflow-hidden"
      style={{ backgroundImage: `radial-gradient(ellipse at 0% 0%, rgba(var(${tone}),0.10), transparent 60%)` }}
    >
      <div className="flex items-start gap-3">
        {/* Frasco */}
        <span
          className="grid place-items-center shrink-0 w-11 h-11 rounded-full border bg-[rgb(var(--bg-inset-rgb))]"
          style={{ borderColor: `rgba(var(${tone}),0.55)`, color: `rgb(var(${tone}))` }}
        >
          <FormGlyph form={potion.form} />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-lg font-bold text-heading tracking-wide leading-snug">{potion.spellName}</h3>
          <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-sm">
            <span className="font-display font-bold" style={{ color: `rgb(var(${tone}))` }}>{potion.form}</span>
            {spell && (
              <>
                <span className="text-[rgb(var(--gilt-rgb))]/50" aria-hidden="true">·</span>
                <span className="text-amber-950/70">
                  <span className="font-semibold" style={{ color: `rgb(var(${TYPE_TONE[spell.type] ?? "--gilt-rgb"}))` }}>{spell.type}</span> {spell.circle}º círculo
                </span>
              </>
            )}
          </p>
        </div>
      </div>

      {potion.note && (
        <p className="mt-3 rounded-sm border border-[rgb(var(--gilt-rgb))]/20 bg-[rgb(var(--bg-inset-rgb))]/60 px-2.5 py-1.5 text-[0.95rem] italic text-amber-950/85">{potion.note}</p>
      )}

      <footer className="mt-3 pt-2 border-t border-[rgb(var(--gilt-rgb))]/15 flex items-center justify-between gap-3">
        {spell ? (
          <Link href={`/magias#${spellHash(spell.id)}`} className={`font-display text-sm font-bold text-amber-950/65 hover:text-heading transition-colors rounded-sm ${FOCUS}`}>
            Ler a magia ›
          </Link>
        ) : (
          <span />
        )}
        <span className="font-display text-base font-bold text-[rgb(var(--gilt-rgb))] whitespace-nowrap">{potion.price}</span>
      </footer>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export default function PocoesPergaminhosPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [forms, setForms] = useState<Form[]>([]);
  const rules = useRulesModal(CHAPTER_IDS);

  const filtered = useMemo(() => {
    const term = searchTerm.toLowerCase();
    return POTIONS.filter((p) => (!term || p.item.toLowerCase().includes(term)) && (forms.length === 0 || forms.includes(p.form)));
  }, [searchTerm, forms]);

  /* Faixas de preço, da mais barata à mais cara; dentro de cada faixa, ordem alfabética */
  const groups = useMemo(() => {
    const map = new Map<string, Potion[]>();
    filtered.forEach((p) => map.set(p.price, [...(map.get(p.price) ?? []), p]));
    return Array.from(map.entries())
      .sort((a, b) => priceValue(a[0]) - priceValue(b[0]))
      .map(([price, items]) => ({ price, items: items.sort((a, b) => a.item.localeCompare(b.item, "pt-BR")) }));
  }, [filtered]);

  const toggleForm = (f: Form) => setForms((prev) => (prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f]));

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-clip bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">
      <style>{`:root{--uni-rgb:110,176,242}[data-theme="light"]{--uni-rgb:30,96,170}`}</style>

      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      {/* Cabeçalho com o caminho Início / Equipamentos / Poções */}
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
              <span className="text-heading" aria-current="page">Poções</span>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <PageTitle>Poções & Pergaminhos</PageTitle>

        {/* Busca, forma e regras na mesma barra */}
        <div className="mb-8 flex flex-col lg:flex-row gap-3">
          <div className="relative flex-1">
            <label htmlFor="busca-pocoes" className="sr-only">Buscar poção</label>
            <input
              id="busca-pocoes"
              type="text"
              placeholder="Buscar pela magia ou efeito..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-5 pr-12 py-3 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/35 rounded text-base text-amber-950/90 placeholder-amber-900/45 focus:outline-none focus:border-[rgb(var(--gilt-rgb))] focus:ring-1 focus:ring-[rgb(var(--accent-rgb))]/50 transition-colors"
            />
            <SearchGlyph className="absolute right-4 top-1/2 -translate-y-1/2 text-[rgb(var(--gilt-rgb))]/70 pointer-events-none" />
          </div>
          <div role="group" aria-label="Filtrar por forma" className="flex flex-wrap items-center gap-1.5">
            {FORMS.map((f) => {
              const active = forms.includes(f);
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleForm(f)}
                  className={`flex items-center gap-1.5 py-2.5 rounded border px-3 text-[0.95rem] transition-colors ${FOCUS} ${
                    active
                      ? "border-[rgb(var(--gilt-rgb))] bg-[rgb(var(--gilt-rgb))]/20 text-amber-950 font-semibold"
                      : "border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-inset-rgb))]/60 text-amber-950/80 hover:border-[rgb(var(--gilt-rgb))]/60 hover:text-amber-950"
                  }`}
                >
                  <span style={{ color: `rgb(var(${FORM_TONE[f]}))` }}>
                    <FormGlyph form={f} className="w-5 h-5" />
                  </span>
                  {f === "Poção" ? "Poções" : f === "Óleo" ? "Óleos" : "Granadas"}
                </button>
              );
            })}
            <button type="button" onClick={rules.openRules} className={`rpg-btn shrink-0 px-4 py-3 text-sm ${FOCUS}`}>
              <OpenBookGlyph className="text-[rgb(var(--gilt-rgb))]" />
              Ler regras
            </button>
          </div>
        </div>

        <ResultsHeading>
          {filtered.length} {filtered.length === 1 ? "Poção Encontrada" : "Poções Encontradas"}
        </ResultsHeading>

        {filtered.length === 0 ? (
          <EmptyResults>Nenhuma poção encontrada com os filtros aplicados.</EmptyResults>
        ) : (
          <div className="space-y-10 mb-16">
            {groups.map((g) => (
              <section key={g.price} aria-labelledby={`faixa-${priceValue(g.price)}`}>
                <div className="flex items-center gap-3 mb-4">
                  <h2 id={`faixa-${priceValue(g.price)}`} className="font-display text-xl sm:text-2xl font-bold text-[rgb(var(--gilt-rgb))] tracking-wide whitespace-nowrap">
                    {g.price}
                  </h2>
                  <span className="text-sm text-amber-950/55 whitespace-nowrap">
                    {g.items.length} {g.items.length === 1 ? "item" : "itens"}
                  </span>
                  <div className="h-px flex-1 bg-gradient-to-r from-[rgb(var(--gilt-rgb))]/45 to-transparent" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 items-stretch">
                  {g.items.map((p) => (
                    <PotionCard key={p.item} potion={p} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </main>

      {/* ================= Modal: Regras ================= */}
      {rules.open && (
        <RulesModal
          title="Regras de Uso e Ativação"
          intro={<p>Poções e pergaminhos contêm o efeito de uma magia. Quando são ativados, geram o efeito dessa magia e então desaparecem.</p>}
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