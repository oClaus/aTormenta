"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Minus, Plus, RotateCcw, Sword, Swords } from "lucide-react";
import { powersGuerreiro } from "@/data/powers-guerreiro";
import ClassPowersPage, { type ClassTheme } from "@/components/ClassPowers";
import { FOCUS } from "@/components/Grimorio";

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const hrefOf = (id: string) => `#${encodeURIComponent(id)}`;
const GOLPE = powersGuerreiro.find((p) => p.name.trim() === "Golpe Pessoal");

/* Identidade do Guerreiro: índigo de estandarte, escudo redondo e espadas cruzadas */
const THEME: ClassTheme = {
  slug: "guerreiro",
  name: "Guerreiro",
  title: "Poderes do Guerreiro",
  icon: Sword,
  accent: { dark: "140,150,246", light: "54,60,170" },
  motif: (
    <g strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round">
      {/* escudo redondo com rebites */}
      <circle cx="100" cy="100" r="62" />
      <circle cx="100" cy="100" r="54" strokeDasharray="4 3" />
      <circle cx="100" cy="100" r="16" />
      <circle cx="100" cy="100" r="9" />
      {Array.from({ length: 12 }).map((_, i) => (
        <circle key={i} cx="100" cy="42" r="2" transform={`rotate(${i * 30} 100 100)`} />
      ))}
      {/* espadas cruzadas */}
      <path d="M18 182 150 50l14-4-4 14L28 192zM182 182 50 50l-14-4 4 14 132 132z" />
      <path d="M30 156l14 14M170 156l-14 14" strokeWidth="2.4" />
      <path d="M16 184l-6 6M184 184l6 6" strokeWidth="2" />
    </g>
  ),
  facts: [
    { label: "PV", value: "20 + Constituição" },
    { label: "PM", value: "3 PM por nível" },
  ],
  classLink: "/classes?classe=guerreiro",
};

/* ------------------------------------------------------------------ */
/* Efeitos do Golpe Pessoal (texto e custos preservados)               */
/* ------------------------------------------------------------------ */

const EFFECTS_INTRO = "Seu Golpe Pessoal é único e moldado por você. Abaixo estão os efeitos que podem ser aplicados ao seu ataque:";

type Effect = { name: string; cost: string; value: number; text: string; source?: string; max?: number; spell?: boolean };
const EFFECTS: Effect[] = [
  { name: "Amplo", cost: "+3 PM", value: 3, text: "Seu ataque atinge todas as criaturas em alcance curto (incluindo aliados, mas não você mesmo). Faça um único teste de ataque e compare com a Defesa de cada criatura." },
  { name: "Atordoante", cost: "+2 PM", value: 2, text: "Uma criatura que sofra dano do ataque fica atordoada por uma rodada (apenas uma vez por cena; Fortitude CD For anula)." },
  { name: "Brutal", cost: "+1 PM", value: 1, text: "Fornece um dado extra de dano do mesmo tipo." },
  { name: "Conjurador", cost: "Magia +1 PM", value: 1, text: "Escolha uma magia de 1º ou 2º círculos que tenha como alvo uma criatura ou que afete uma área. Se acertar seu golpe, você lança a magia como uma ação livre, tendo como alvo a criatura atingida ou como centro de sua área o ponto atingido (atributo-chave é um mental à sua escolha). Considere que a mão da arma está livre.", spell: true },
  { name: "Destruidor", cost: "+2 PM", value: 2, text: "Aumenta o multiplicador de crítico em +1." },
  { name: "Distante", cost: "+1 PM", value: 1, text: "Aumenta o alcance em um passo (de corpo a corpo para curto, médio e longo). Outras características não mudam (um ataque corpo a corpo com alcance curto continua usando Luta e somando sua Força no dano)." },
  { name: "Elemental", cost: "+2 PM", value: 2, text: "Causa +2d6 pontos de dano de ácido, eletricidade, fogo ou frio. Você pode escolher este efeito mais vezes para aumentar o dano em +2d6 (do mesmo tipo ou de outro), por +2 PM a cada vez.", max: 10 },
  { name: "Impactante", cost: "+1 PM", value: 1, text: "Empurra o alvo 1,5m para cada 10 pontos de dano causado (arredondado para baixo). Por exemplo, 3m para 22 pontos de dano." },
  { name: "Letal", cost: "+2 PM", value: 2, text: "Aumenta a margem de ameaça em +2. Você pode escolher este efeito duas vezes para aumentar a margem de ameaça em +5.", max: 2 },
  { name: "Penetrante", cost: "+1 PM", value: 1, text: "Ignora 10 pontos de RD do alvo." },
  { name: "Preciso", cost: "+1 PM", value: 1, text: "Quando faz o teste de ataque, você rola dois dados e usa o melhor resultado." },
  { name: "Qualquer Arma", cost: "+1 PM", value: 1, text: "Você pode usar seu Golpe Pessoal com qualquer tipo de arma." },
  { name: "Ricocheteante", cost: "+1 PM", value: 1, text: "A arma volta pra você após o ataque. Só pode ser usado com armas de arremesso." },
  { name: "Teleguiado", cost: "+1 PM", value: 1, text: "Ignora penalidades por camuflagem ou cobertura leves." },
  { name: "Lento", cost: "–2 PM", value: -2, text: "Seu ataque exige uma ação completa para ser usado." },
  { name: "Perto da Morte", cost: "–2 PM", value: -2, text: "O ataque só pode ser usado se você estiver com um quarto de seus PV ou menos." },
  { name: "Sacrifício", cost: "–2 PM", value: -2, text: "Sempre que usa seu Golpe Pessoal, você perde 10 PV." },
  { name: "Anunciado", cost: "–1 PM", value: -1, text: "Você precisa gastar uma ação de movimento gritando o nome de seu golpe para usá-lo. Isso significa que não pode usá-lo furtivamente ou impedido de falar. Uma vez que grite, deve usar o golpe até o fim de seu próximo turno.", source: "Dragão Brasil" },
  { name: "Desconcertante", cost: "+1 PM", value: 1, text: "Uma criatura que sofra dano do ataque fica Vulnerável por uma rodada.", source: "Dragão Brasil" },
  { name: "Desgastante", cost: "–1 PM", value: -1, text: "Você fica fatigado após usar o golpe.", source: "Dragão Brasil" },
  { name: "Paralisante", cost: "+2 PM", value: 2, text: "Uma criatura que sofra dano do ataque fica Paralisada por uma rodada (Fortitude CD For anula).", source: "Dragão Brasil" },
  { name: "Avanço", cost: "+1 PM", value: 1, text: "Você pode percorrer até o seu deslocamento em linha reta antes de desferir o golpe." },
  { name: "Brando", cost: "+0 PM", value: 0, text: "Seu golpe causa dano não letal." },
  { name: "Carregado", cost: "+1 PM", value: 1, text: "Você pode gastar uma ação padrão para energizar seu ataque. Se você fizer isso e atacar até a próxima rodada, seu ataque causa +2d8 pontos de dano." },
  { name: "Sequencial", cost: "+2 PM", value: 2, text: "Seu golpe causa +1d6 pontos de dano. A cada vez que você acerta o golpe na mesma cena, esse bônus aumenta em um passo." },
  { name: "Sifão", cost: "+2 PM", value: 2, text: "Você recebe 1 PM temporário para cada 10 pontos da rolagem de dano. Você pode receber um máximo de PM temporários por cena igual ao seu nível e eles desaparecem no fim da cena." },
  { name: "Golpe de Abertura", cost: "–2 PM", value: -2, text: "Seu golpe só pode ser usado em seu primeiro turno do combate." },
  { name: "Truque Secreto", cost: "–2 PM", value: -2, text: "Seu golpe só pode ser usado uma vez contra cada alvo por cena." },
];

/* Conjurador custa o PM da magia +1: 1º círculo = 1 PM, 2º círculo = 3 PM */
const SPELL_COST = { 1: 1, 2: 3 } as const;

const fmt = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `–${Math.abs(n)}` : "+0");

function GolpeNotice() {
  return (
    <aside className="relative overflow-hidden rounded-sm border border-[rgb(var(--cls-rgb))]/40 bg-[rgb(var(--bg-card-rgb))]/70 px-4 sm:px-6 py-4 shadow-[inset_4px_0_0_rgb(var(--cls-rgb))]">
      <div className="flex flex-wrap items-center gap-4">
        <span className="grid place-items-center shrink-0 w-12 h-12 rounded-full border border-[rgb(var(--cls-rgb))]/60 bg-[rgb(var(--bg-inset-rgb))] text-[rgb(var(--cls-rgb))] shadow-[0_0_18px_rgba(var(--cls-rgb),0.3)]">
          <Swords size={22} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide">Efeitos do Golpe Pessoal</h2>
          <p className="text-amber-950/80 text-[1.0625rem] leading-[1.6]">{EFFECTS_INTRO}</p>
        </div>
        <a
          href="#golpe-pessoal"
          className={`shrink-0 rounded-sm border border-[rgb(var(--cls-rgb))]/50 bg-[rgb(var(--cls-rgb))]/15 px-4 py-2 font-display text-sm font-bold text-amber-950/95 hover:bg-[rgb(var(--cls-rgb))]/25 transition-colors ${FOCUS}`}
        >
          Forjar seu Golpe Pessoal ›
        </a>
      </div>
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/* Aba: a forja — escolha efeitos e veja o custo final                 */
/* ------------------------------------------------------------------ */

function Forja({ term }: { term: string }) {
  const [picks, setPicks] = useState<Record<string, number>>({});
  const [circle, setCircle] = useState<1 | 2>(1);
  const [title, setTitle] = useState("");
  const [copied, setCopied] = useState(false);

  const costOf = (e: Effect) => (e.spell ? SPELL_COST[circle] + 1 : e.value);
  const chosen = EFFECTS.filter((e) => picks[e.name]);
  const sum = chosen.reduce((acc, e) => acc + costOf(e) * picks[e.name], 0);
  const total = Math.max(1, sum);

  const set = (e: Effect, n: number) =>
    setPicks((p) => {
      const next = { ...p };
      const v = Math.max(0, Math.min(e.max ?? 1, n));
      if (v) next[e.name] = v;
      else delete next[e.name];
      return next;
    });

  const groups = useMemo(() => {
    const list = EFFECTS.filter((e) => !term || norm(`${e.name} ${e.text} ${e.cost}`).includes(term));
    return [
      { id: "mais", title: "Efeitos", hint: "aumentam o custo", items: list.filter((e) => e.value > 0 || e.spell) },
      { id: "zero", title: "Sem custo", hint: "não mudam o custo", items: list.filter((e) => e.value === 0 && !e.spell) },
      { id: "menos", title: "Limitações", hint: "reduzem o custo", items: list.filter((e) => e.value < 0) },
    ].filter((g) => g.items.length);
  }, [term]);

  const summary = `${title.trim() || "Golpe Pessoal"}: ${chosen
    .map((e) => (picks[e.name] > 1 ? `${e.name} ×${picks[e.name]}` : e.spell ? `${e.name} (${circle}º círculo)` : e.name))
    .join(", ") || "sem efeitos"} — ${total} PM`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* sem permissão de área de transferência: nada a fazer */
    }
  };

  const Summary = (
    <div className="card-grain rounded-sm border border-[rgb(var(--cls-rgb))]/45 bg-[rgb(var(--bg-card-rgb))] p-4 shadow-[inset_0_3px_0_rgb(var(--cls-rgb))]">
      <label className="block">
        <span className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/55">Nome do golpe</span>
        <input
          value={title}
          onChange={(ev) => setTitle(ev.target.value)}
          placeholder="Ex.: Corte do Dragão Celeste"
          className={`mt-1 w-full rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-inset-rgb))] px-3 py-2 font-display text-base text-amber-950 placeholder:text-amber-950/35 ${FOCUS}`}
        />
      </label>

      <div className="mt-4 flex items-end justify-between gap-3">
        <span className="font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/55">Custo do golpe</span>
        <span className="font-display text-4xl font-bold text-[rgb(var(--cls-rgb))] leading-none" aria-live="polite">
          {total} <span className="text-lg">PM</span>
        </span>
      </div>
      {sum < 1 && chosen.length > 0 && (
        <p className="mt-1 text-right text-xs italic text-amber-950/60">soma {fmt(sum)} PM — o mínimo é 1 PM</p>
      )}

      <ul className="mt-3 space-y-1 border-t border-[rgb(var(--gilt-rgb))]/20 pt-3 text-[0.95rem]">
        {chosen.length === 0 && <li className="italic text-amber-950/55">Escolha efeitos ao lado para montar o golpe.</li>}
        {chosen.map((e) => (
          <li key={e.name} className="flex items-baseline justify-between gap-2">
            <span className="text-amber-950/90">
              {e.name}
              {picks[e.name] > 1 && <span className="text-amber-950/55"> ×{picks[e.name]}</span>}
              {e.spell && <span className="text-amber-950/55"> ({circle}º círculo)</span>}
            </span>
            <span className="font-display text-sm font-bold tabular-nums text-amber-950/70">{fmt(costOf(e) * picks[e.name])}</span>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={copy}
          disabled={!chosen.length}
          className={`flex-1 inline-flex items-center justify-center gap-2 rounded-sm border border-[rgb(var(--cls-rgb))]/50 bg-[rgb(var(--cls-rgb))]/15 px-3 py-2 font-display text-sm font-bold text-amber-950/95 hover:bg-[rgb(var(--cls-rgb))]/25 disabled:opacity-40 transition-colors ${FOCUS}`}
        >
          {copied ? <Check size={15} /> : <Copy size={15} />}
          {copied ? "Copiado" : "Copiar resumo"}
        </button>
        <button
          type="button"
          onClick={() => setPicks({})}
          disabled={!chosen.length}
          aria-label="Limpar efeitos"
          className={`inline-flex items-center justify-center rounded-sm border border-[rgb(var(--gilt-rgb))]/30 px-3 py-2 text-amber-950/70 hover:text-amber-950 disabled:opacity-40 ${FOCUS}`}
        >
          <RotateCcw size={15} />
        </button>
      </div>
      {GOLPE && (
        <a href={hrefOf(String(GOLPE.id))} className={`mt-3 block text-center font-display text-xs font-bold text-[rgb(var(--cls-rgb))] hover:underline ${FOCUS}`}>
          Ler o poder Golpe Pessoal ›
        </a>
      )}
    </div>
  );

  return (
    <div className="mb-16">
      <div className="mb-6">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-heading tracking-wide">Efeitos do Golpe Pessoal</h2>
        <p className="mt-1 max-w-[90ch] text-amber-950/85 text-[1.0625rem] leading-[1.7]">{EFFECTS_INTRO}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] items-start">
        <div className="space-y-10">
          {groups.length === 0 && <p className="py-12 text-center italic text-amber-950/60">Nenhum efeito encontrado.</p>}
          {groups.map((g) => (
            <section key={g.id}>
              <h3 className="mb-3 flex items-baseline gap-3 font-display text-xl font-bold text-heading tracking-wide">
                {g.title}
                <span className="text-sm font-normal italic text-amber-950/55">{g.hint}</span>
              </h3>
              <ul className="grid gap-3 sm:grid-cols-2">
                {g.items.map((e) => {
                  const n = picks[e.name] ?? 0;
                  const on = n > 0;
                  const multi = (e.max ?? 1) > 1;
                  return (
                    <li key={e.name}>
                      <div
                        className={`card-grain relative flex h-full flex-col rounded-sm border bg-[rgb(var(--bg-card-rgb))] transition-colors ${
                          on ? "border-[rgb(var(--cls-rgb))] shadow-[0_0_0_1px_rgb(var(--cls-rgb)),0_0_22px_-6px_rgba(var(--cls-rgb),0.6)]" : "border-[rgb(var(--gilt-rgb))]/30"
                        }`}
                      >
                        <button
                          type="button"
                          aria-pressed={on}
                          onClick={() => set(e, on && !multi ? 0 : n + 1)}
                          className={`flex flex-1 flex-col justify-start text-left px-4 pt-3 pb-3 rounded-sm ${FOCUS}`}
                        >
                          <span className="flex items-start justify-between gap-2">
                            <span className="flex items-center gap-2">
                              <span
                                className={`grid place-items-center w-5 h-5 rounded-sm border transition-colors ${
                                  on ? "border-[rgb(var(--cls-rgb))] bg-[rgb(var(--cls-rgb))] text-[rgb(var(--bg-rgb))]" : "border-amber-900/35"
                                }`}
                                aria-hidden="true"
                              >
                                {on && (multi ? <span className="text-[11px] font-bold">{n}</span> : <Check size={13} strokeWidth={3} />)}
                              </span>
                              <span className="font-display text-base font-bold text-heading tracking-wide uppercase">{e.name}</span>
                            </span>
                            <span
                              className={`shrink-0 rounded-sm px-1.5 py-0.5 font-display text-xs font-bold ${
                                e.value < 0 ? "bg-emerald-600/15 text-emerald-700" : "bg-[rgb(var(--cls-rgb))]/15 text-amber-950/85"
                              }`}
                            >
                              ({e.cost})
                            </span>
                          </span>
                          <span className="mt-1.5 block text-amber-950/85 text-[0.98rem] leading-[1.55]">{e.text}</span>
                        </button>
                        {(e.source || multi || (e.spell && on)) && (
                          <div className="flex flex-wrap items-center gap-2 border-t border-[rgb(var(--gilt-rgb))]/20 px-4 py-2">
                            {e.spell && on && (
                              <span className="flex items-center gap-1 text-xs text-amber-950/70">
                                Magia:
                                {([1, 2] as const).map((c) => (
                                  <button
                                    key={c}
                                    type="button"
                                    onClick={() => setCircle(c)}
                                    aria-pressed={circle === c}
                                    className={`rounded-sm border px-1.5 py-0.5 font-display font-bold ${FOCUS} ${
                                      circle === c ? "border-[rgb(var(--cls-rgb))] bg-[rgb(var(--cls-rgb))]/20" : "border-amber-900/25"
                                    }`}
                                  >
                                    {c}º círculo ({SPELL_COST[c]} PM)
                                  </button>
                                ))}
                              </span>
                            )}
                            {multi && (
                              <span className="flex items-center gap-1">
                                <button type="button" onClick={() => set(e, n - 1)} disabled={!n} aria-label={`Menos ${e.name}`} className={`grid place-items-center w-6 h-6 rounded-sm border border-amber-900/25 disabled:opacity-30 ${FOCUS}`}>
                                  <Minus size={12} />
                                </button>
                                <span className="w-5 text-center font-display text-sm font-bold tabular-nums">{n}</span>
                                <button type="button" onClick={() => set(e, n + 1)} disabled={n >= (e.max ?? 1)} aria-label={`Mais ${e.name}`} className={`grid place-items-center w-6 h-6 rounded-sm border border-amber-900/25 disabled:opacity-30 ${FOCUS}`}>
                                  <Plus size={12} />
                                </button>
                                <span className="ml-1 text-xs text-amber-950/55">{e.max === 2 ? "até 2 vezes" : "várias vezes"}</span>
                              </span>
                            )}
                            {e.source && (
                              <span className="ml-auto rounded bg-amber-900/15 px-1.5 py-0.5 font-display text-[10px] font-bold uppercase tracking-wider text-amber-950/60">{e.source}</span>
                            )}
                          </div>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>

        {/* resumo: fixo ao lado no computador */}
        <div className="hidden lg:block sticky top-6">{Summary}</div>
        {/* no celular, logo abaixo da lista */}
        <div className="lg:hidden">{Summary}</div>
      </div>

      {/* barra do custo no celular enquanto escolhe */}
      {chosen.length > 0 && (
        <div className="lg:hidden fixed inset-x-3 bottom-3 z-30 flex items-center justify-between rounded-sm border border-[rgb(var(--cls-rgb))]/60 bg-[rgb(var(--bg-card-rgb))]/95 px-4 py-2.5 shadow-lg backdrop-blur">
          <span className="text-sm text-amber-950/80">
            {chosen.length} {chosen.length === 1 ? "efeito" : "efeitos"}
          </span>
          <span className="font-display text-xl font-bold text-[rgb(var(--cls-rgb))]">{total} PM</span>
        </div>
      )}
    </div>
  );
}

export default function GuerreiroPoderesPage() {
  return (
    <ClassPowersPage
      theme={THEME}
      powers={powersGuerreiro}
      notice={<GolpeNotice />}
      extraTab={{ id: "golpe-pessoal", label: "Golpe Pessoal", count: EFFECTS.length, render: (term) => <Forja term={term} /> }}
    />
  );
}