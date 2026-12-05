"use client";

import { BookMarked, Cog, FlaskConical, Hammer, Shield, Ruler, Wrench, type LucideIcon } from "lucide-react";
import { powersInventor } from "@/data/powers-inventor";
import ClassPowersPage, { type ClassTheme } from "@/components/ClassPowers";
import { FOCUS } from "@/components/Grimorio";

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const hrefOf = (id: string) => `#${encodeURIComponent(id)}`;
const findPower = (name: string) => powersInventor.find((p) => p.name.trim() === name);
/* mesmo formato de âncora da página de magias */
const spellHref = (name: string) => `/magias#${name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "-")}`;

/* Identidade do Inventor: cobre polido, engrenagens entrelaçadas e régua de projeto */
const THEME: ClassTheme = {
  slug: "inventor",
  name: "Inventor",
  title: "Poderes do Inventor",
  icon: Cog,
  accent: { dark: "228,152,98", light: "140,72,24" },
  motif: (
    <g strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round">
      {/* engrenagem grande */}
      {Array.from({ length: 16 }).map((_, i) => (
        <path key={i} d="M94 30h12l2 12h-16z" transform={`rotate(${i * 22.5} 100 100)`} />
      ))}
      <circle cx="100" cy="100" r="58" />
      <circle cx="100" cy="100" r="40" strokeDasharray="3 3" />
      <circle cx="100" cy="100" r="12" />
      <path d="M100 60v28M100 112v28M60 100h28M112 100h28" />
      {/* engrenagem pequena */}
      <g transform="translate(160 160)">
        {Array.from({ length: 10 }).map((_, i) => (
          <path key={i} d="M-4 -26h8l1 8h-10z" transform={`rotate(${i * 36})`} />
        ))}
        <circle r="18" />
        <circle r="5" />
      </g>
      {/* régua */}
      <path d="M6 30 30 6M10 34l4-4M16 40l6-6M22 46l4-4" />
    </g>
  ),
  facts: [
    { label: "PV", value: "12 + Constituição" },
    { label: "PM", value: "4 PM por nível" },
  ],
  classLink: "/classes?classe=inventor",
  badges: [
    { label: "Autômato", test: (p) => /autômato/i.test(p.name) },
    { label: "Alquimia", test: (p) => /alquimi/i.test(p.name) },
  ],
};

/* ------------------------------------------------------------------ */
/* Livro de Fórmulas (texto preservado)                                */
/* ------------------------------------------------------------------ */

const FORMULA_TEXT = "Quando adquire o poder Alquimista Iniciado, você recebe um livro de fórmulas. Uma “fórmula” é uma magia divina ou arcana (atributo-chave Inteligência) que serve para cumprir os pré-requisitos de fabricação de poções. Você começa com três fórmulas de 1º círculo. A cada nível além do 1º, aprende uma fórmula adicional. A partir do 6º nível, pode aprender fórmulas de 2º círculo e, se possuir o poder Mestre Alquimista, a cada quatro níveis (10º, 14º e 18º) pode aprender fórmulas de um círculo maior. Se não tiver seu livro de fórmulas, você não pode fabricar poções. Se perder seu livro, você pode preparar outro com uma semana de trabalho e o gasto de T$ 100.";

function FormulaNotice() {
  const links = ["Alquimista Iniciado", "Mestre Alquimista", "Conhecimento de Fórmulas"].map(findPower).filter(Boolean);
  return (
    <aside className="relative overflow-hidden rounded-sm border border-[rgb(var(--cls-rgb))]/40 bg-[rgb(var(--bg-card-rgb))]/70 px-4 sm:px-6 py-5">
      <div className="flex items-start gap-4">
        <span className="hidden sm:grid place-items-center shrink-0 w-12 h-12 rounded-full border border-[rgb(var(--cls-rgb))]/60 bg-[rgb(var(--bg-inset-rgb))] text-[rgb(var(--cls-rgb))] shadow-[0_0_18px_rgba(var(--cls-rgb),0.3)]">
          <BookMarked size={22} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1 text-amber-950/90 text-[1.0625rem] leading-[1.6]">
          <h2 className="font-display text-lg sm:text-xl font-bold text-heading tracking-wide">Livro de Fórmulas</h2>
          <p className="mt-0.5 text-amber-950/80">{FORMULA_TEXT}</p>
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[rgb(var(--gilt-rgb))]/20 pt-3">
            {links.map((p) => (
              <a
                key={p!.id}
                href={hrefOf(String(p!.id))}
                className={`inline-flex items-center gap-1.5 rounded-sm border border-[rgb(var(--cls-rgb))]/45 bg-[rgb(var(--cls-rgb))]/10 px-2 py-0.5 font-display text-sm font-bold text-amber-950/90 hover:bg-[rgb(var(--cls-rgb))]/20 transition-colors ${FOCUS}`}
              >
                <FlaskConical size={13} className="text-[rgb(var(--cls-rgb))]" aria-hidden="true" />
                {p!.name.trim()}
              </a>
            ))}
            <a href="#engenhocas" className={`ml-1 font-display text-sm font-bold text-[rgb(var(--cls-rgb))] hover:underline ${FOCUS}`}>
              Ver as regras de Engenhocas ›
            </a>
          </div>
        </div>
      </div>
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/* Engenhocas: uma prancha de projeto                                  */
/* ------------------------------------------------------------------ */

const GADGET_TEXT = [
  "Uma engenhoca é uma invenção que simula o efeito de uma magia. Exemplos incluem um canhão (simula o efeito da magia Bola de Fogo), uma arma de raios (Relâmpago), um casaco blindado (Armadura Arcana), um emplastro curativo (Curar Ferimentos), um guarda-costas mecânico (Conjurar Monstro), um projetor de imagens (Criar Ilusão), um veículo a vapor (Montaria Arcana) etc.",
  "Uma engenhoca é um item mundano Minúsculo que ocupa 1 espaço e possui Defesa 15, pontos de vida iguais à metade dos PV de seu fabricante e RD 5. Quando é fabricada, escolha se ela será empunhada (precisa estar na sua mão para ser ativada) ou vestida (precisa estar vestida para ser ativada, conta para seu limite de itens vestidos). Ao ser ativada, uma engenhoca pode assumir outra forma. Por exemplo, uma engenhoca que simula Montaria Arcana pode ser uma caixinha de engrenagens que se desdobra na forma de uma moto de madeira. Suas estatísticas não mudam.",
];

const GADGET_RULES = [
  { title: "Fabricação:", text: "Para fabricar uma engenhoca, escolha uma magia arcana ou divina de 1º círculo. Essa será a magia que a engenhoca irá simular. A partir do 6º nível, você pode criar engenhocas com magias de 2º círculo e, a cada quatro níveis, pode criar engenhocas de um círculo maior. O custo de fabricação da engenhoca é T$ 100 × o custo em PM da magia que ela simula e a CD do teste é 20 + o custo em PM da magia. Assim, para fabricar uma engenhoca que simula o efeito de uma magia de 2º círculo (3 PM) você precisa gastar T$ 300 e passar em um teste de Ofício (engenhoqueiro) contra CD 23. O tempo de fabricação é uma semana." },
  { title: "Limite de Engenhocas:", text: "Engenhocas são itens complexos e delicados, que exigem manutenção constante. O máximo de engenhocas que você pode ter ao mesmo tempo é igual à sua Inteligência." },
  { title: "Ativação:", text: "Apenas o fabricante de uma engenhoca pode ativá-la. Ativar uma engenhoca exige uma ação padrão (ou a execução da magia, o que for maior) e um teste de Ofício (engenhoqueiro) contra CD 15 + custo em PM da magia. Se você passar, a engenhoca gera o efeito da magia (atributo-chave Int). Se falhar, ela enguiça e não pode ser utilizada até ser consertada, o que exige uma hora de trabalho. Cada nova ativação da engenhoca no mesmo dia aumenta a CD do teste de Ofício em +5. Quando ativa uma engenhoca, você pode usar quaisquer aprimoramentos da magia que ela simula, até um custo igual à sua Inteligência. A CD para ativar a engenhoca aumenta em +1 por PM e você paga o custo em PM dos aprimoramentos. Se a engenhoca simula o efeito de uma magia com custo especial, esse custo deve ser pago a cada ativação. Para outros custos e limitações, o efeito gerado pela engenhoca funciona como uma magia. Por exemplo, para manter um efeito com duração sustentada gerado por uma engenhoca, o inventor deve pagar 1 PM no início de cada um de seus turnos. Da mesma forma, só pode manter um efeito sustentado de engenhoca por vez. Se a magia simulada exigir um teste de Misticismo, use Ofício (engenhoqueiro) em seu lugar." },
  { title: "Efeito Mundano:", text: "O efeito de uma engenhoca não é mágico. Isso significa que ele não pode ser dissipado, funciona em áreas de antimagia etc." },
  { title: "Penalidade de Armadura:", text: "A ativação de uma engenhoca exige movimentos rápidos e precisos. Por isso, o teste de Ofício (engenhoqueiro) para ativar engenhocas sofre penalidade de armadura. Porém, você pode ativar engenhocas que geram magias arcanas enquanto usa armadura sem precisar fazer testes de Misticismo." },
  { title: "Efeitos que Impedem Conjuração:", text: "Um efeito que especificamente impeça um personagem de lançar magias (como a Fúria de um bárbaro ou a magia Transformação de Guerra) também impede um inventor de ativar engenhocas." },
];

/* exemplos citados no primeiro parágrafo, com link para a magia */
const EXAMPLES = [
  { gadget: "canhão", spell: "Bola de Fogo" },
  { gadget: "arma de raios", spell: "Relâmpago" },
  { gadget: "casaco blindado", spell: "Armadura Arcana" },
  { gadget: "emplastro curativo", spell: "Curar Ferimentos" },
  { gadget: "guarda-costas mecânico", spell: "Conjurar Monstro" },
  { gadget: "projetor de imagens", spell: "Criar Ilusão" },
  { gadget: "veículo a vapor", spell: "Montaria Arcana" },
];

/* ficha técnica (resumo do segundo parágrafo) */
const SPECS: { label: string; value: string; icon: LucideIcon }[] = [
  { label: "Tamanho", value: "Minúsculo · 1 espaço", icon: Ruler },
  { label: "Defesa", value: "15", icon: Shield },
  { label: "PV", value: "metade dos PV do fabricante", icon: Wrench },
  { label: "RD", value: "5", icon: Hammer },
];

const BLUEPRINT = {
  backgroundImage:
    "linear-gradient(rgba(var(--cls-rgb),0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(var(--cls-rgb),0.09) 1px, transparent 1px)",
  backgroundSize: "22px 22px",
};

function Engenhocas({ term }: { term: string }) {
  const has = (t: string) => !term || norm(t).includes(term);
  const textVisible = has(GADGET_TEXT.join(" "));
  const rules = GADGET_RULES.filter((r) => has(`${r.title} ${r.text}`));
  const gadgetPower = findPower("Engenhoqueiro");

  if (!textVisible && !rules.length) return <p className="py-16 text-center italic text-amber-950/60">Nada encontrado.</p>;

  return (
    <div className="mb-16 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-heading tracking-wide">Engenhocas</h2>
        {gadgetPower && (
          <a
            href={hrefOf(String(gadgetPower.id))}
            className={`rounded-sm border border-[rgb(var(--cls-rgb))]/45 bg-[rgb(var(--cls-rgb))]/10 px-3 py-1.5 font-display text-sm font-bold text-amber-950/90 hover:bg-[rgb(var(--cls-rgb))]/20 transition-colors ${FOCUS}`}
          >
            Ler o poder Engenhoqueiro ›
          </a>
        )}
      </div>

      {textVisible && (
        <section className="relative rounded-sm border border-[rgb(var(--cls-rgb))]/40 bg-[rgb(var(--bg-inset-rgb))] p-4 sm:p-6" style={BLUEPRINT}>
          {/* cantoneiras de prancha */}
          {["left-2 top-2 border-l border-t", "right-2 top-2 border-r border-t", "left-2 bottom-2 border-l border-b", "right-2 bottom-2 border-r border-b"].map((c) => (
            <span key={c} className={`absolute w-4 h-4 border-[rgb(var(--cls-rgb))]/60 ${c}`} aria-hidden="true" />
          ))}
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_17rem]">
            <div className="space-y-3 text-amber-950/85 text-[1.0625rem] leading-[1.7]">
              {GADGET_TEXT.map((t) => (
                <p key={t}>{t}</p>
              ))}
              <div className="flex flex-wrap gap-2 pt-1">
                {EXAMPLES.map((e) => (
                  <a
                    key={e.spell}
                    href={spellHref(e.spell)}
                    className={`group inline-flex items-center gap-1.5 rounded-sm border border-[rgb(var(--cls-rgb))]/40 bg-[rgb(var(--bg-card-rgb))] px-2 py-1 text-sm hover:border-[rgb(var(--cls-rgb))] transition-colors ${FOCUS}`}
                  >
                    <Cog size={13} className="text-[rgb(var(--cls-rgb))] group-hover:rotate-90 transition-transform" aria-hidden="true" />
                    <span className="text-amber-950/80">{e.gadget}</span>
                    <span className="text-amber-950/40">→</span>
                    <span className="font-display font-bold text-amber-950/90">{e.spell}</span>
                  </a>
                ))}
              </div>
            </div>
            {/* ficha técnica */}
            <aside className="self-start rounded-sm border border-[rgb(var(--cls-rgb))]/50 bg-[rgb(var(--bg-card-rgb))]/90">
              <div className="border-b border-dashed border-[rgb(var(--cls-rgb))]/50 px-4 py-2 font-display text-[11px] font-bold uppercase tracking-[0.3em] text-[rgb(var(--cls-rgb))]">
                Ficha técnica
              </div>
              <dl className="divide-y divide-dashed divide-[rgb(var(--cls-rgb))]/25">
                {SPECS.map(({ label, value, icon: Icon }) => (
                  <div key={label} className="flex items-center gap-3 px-4 py-2.5">
                    <Icon size={16} className="shrink-0 text-[rgb(var(--cls-rgb))]" aria-hidden="true" />
                    <dt className="w-16 shrink-0 font-display text-[11px] font-bold uppercase tracking-widest text-amber-950/55">{label}</dt>
                    <dd className="font-display text-sm font-bold text-amber-950/90">{value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </section>
      )}

      {rules.length > 0 && (
        <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {rules.map((r) => {
            const n = GADGET_RULES.indexOf(r) + 1;
            return (
              <li key={r.title} className="card-grain relative rounded-sm border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-card-rgb))] p-4 pt-5" style={BLUEPRINT}>
                <span className="absolute -top-3 left-4 rounded-sm border border-[rgb(var(--cls-rgb))]/60 bg-[rgb(var(--bg-rgb))] px-2 font-display text-xs font-bold tracking-widest text-[rgb(var(--cls-rgb))]">
                  FIG. {String(n).padStart(2, "0")}
                </span>
                <h3 className="font-display text-base font-bold uppercase tracking-wide text-heading">{r.title.replace(/:$/, "")}</h3>
                <p className="mt-1 text-amber-950/85 text-[1rem] leading-[1.6]">{r.text}</p>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}

export default function InventorPoderesPage() {
  return (
    <ClassPowersPage
      theme={THEME}
      powers={powersInventor}
      notice={<FormulaNotice />}
      extraTab={{ id: "engenhocas", label: "Engenhocas", count: GADGET_RULES.length, render: (term) => <Engenhocas term={term} /> }}
    />
  );
}