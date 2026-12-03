/**
 * Dados do compêndio para a ficha (public/fichas-t20.html).
 * A ficha é um HTML estático; ela busca aqui as classes, poderes, magias,
 * origens e equipamentos para o jogador escolher em vez de digitar.
 * Tudo é gerado no build (estático) a partir dos mesmos arquivos de /data.
 */
import { NextResponse } from "next/server";
import { classes } from "@/data/classes";
import { spells } from "@/data/spells";
import { origins } from "@/data/origins";
import { weapons } from "@/data/weapons";
import { armors } from "@/data/armors";
import { races } from "@/data/races";
import { gods } from "@/data/gods";
import { getStatusLabel } from "@/types/god";
import { accessories } from "@/data/acessorios";
import { food } from "@/data/food";
import { alchemy } from "@/data/alchemys";
import { enchantments as cursedEnchantments } from "@/data/curseds";
import { animals } from "@/data/animals";
import { aparatos } from "@/data/aparatos";
import { enchantments as armorEnchantments, specificWeapons as specificArmors } from "@/data/magicarmor";
import { artifacts } from "@/data/artifacts";
import { gear } from "@/data/gear";
import { aharadak } from "@/data/dadivas-aharadak";
import { esoteric } from "@/data/esoterics";
import { enchantments as esotericEnchantments, specificWeapons as specificEsoterics } from "@/data/magicesoterics";
import { tool } from "@/data/tools";
import { liturgico } from "@/data/liturgical";
import { music } from "@/data/music";
import { services } from "@/data/services";
import { improvements } from "@/data/superior_items";
import { vehicles } from "@/data/vehicles";
import { clothing } from "@/data/clothing";
import { complications } from "@/data/complicacoes";
import { ageComplications, ageGroups } from "@/data/rules";
import { enchantments as weaponEnchantments, specificWeapons } from "@/data/magics";
import { enchantments as accessoryEnchantments } from "@/data/acessorios";
import type { GameClass, ClassAbility } from "@/types/class";
import type { Power } from "@/types/power";

import { powersArcanista } from "@/data/powers-arcanista";
import { powersBarbaro } from "@/data/powers-barbaro";
import { powersBardo } from "@/data/powers-bardo";
import { powersBucaneiro } from "@/data/powers-bucaneiro";
import { powersCacador } from "@/data/powers-cacador";
import { powersCavaleiro } from "@/data/powers-cavaleiro";
import { powersClerigo } from "@/data/powers-clerigo";
import { powersDruida } from "@/data/powers-druida";
import { powersFrade } from "@/data/powers-frade";
import { powersGuerreiro } from "@/data/powers-guerreiro";
import { powersInventor } from "@/data/powers-inventor";
import { powersLadino } from "@/data/powers-ladino";
import { powersLutador } from "@/data/powers-lutador";
import { powersMistico } from "@/data/powers-mistico";
import { powersNobre } from "@/data/powers-nobre";
import { powersPaladino } from "@/data/powers-paladino";
import { powersSamurai } from "@/data/powers-samurai";
import { powersTreinador } from "@/data/powers-treinador";
import { powersVampiro } from "@/data/powers-vampiro";
import { powersGerais } from "@/data/powers-gerais";
import { powersGeraisConcedido } from "@/data/powers-gerais-concedido";
import { powersGeraisDestino } from "@/data/powers-gerais-destino";
import { powersGeraisGrupo } from "@/data/powers-gerais-grupo";
import { powersGeraisMagia } from "@/data/powers-gerais-magia";
import { powersGeraisRaca } from "@/data/powers-gerais-raca";
import { powersGeraisTormenta } from "@/data/powers-gerais-tormenta";

export const dynamic = "force-static";

const PARTES = ["classes", "poderes", "magias", "origens", "racas", "deuses", "itens", "complicacoes"] as const;
type Parte = (typeof PARTES)[number];

export function generateStaticParams() {
  return PARTES.map((parte) => ({ parte }));
}

/* ---------- Classes: números, habilidades por nível, poderes e magias ---------- */

const firstInt = (s: string) => {
  const m = String(s ?? "").match(/-?\d+/);
  return m ? Number(m[0]) : 0;
};

// Divide "Magias (1º círculo), poder de mago" respeitando os parênteses
function splitAbilityList(text: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === "(") depth++;
    else if (ch === ")") depth = Math.max(0, depth - 1);
    else if (ch === "," && depth === 0) {
      parts.push(text.slice(start, i).trim());
      start = i + 1;
    }
  }
  parts.push(text.slice(start).trim());
  return parts.filter(Boolean);
}

function normalizeName(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/\([^)]*\)/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => (word.length > 3 ? word.replace(/s$/, "") : word))
    .join(" ");
}

function findAbilityIndex(token: string, abilities: ClassAbility[]): number {
  const t = normalizeName(token);
  if (!t) return -1;
  const exact = abilities.findIndex((a) => normalizeName(a.name) === t);
  if (exact >= 0) return exact;
  return abilities.findIndex((a) => {
    const n = normalizeName(a.name);
    return n.length >= 5 && t.startsWith(n + " ");
  });
}

const abilityText = (a: ClassAbility) =>
  [a.description ?? "", ...(a.subAbilities ?? []).map((s) => `${s.name}: ${s.description}`)]
    .map((t) => t.trim())
    .filter(Boolean)
    .join("\n\n");

function spellTypeOf(cls: GameClass): "Arcana" | "Divina" | "Ambas" | null {
  const mag = cls.abilities.find((a) => /^magias/i.test(a.name));
  if (!mag) return null;
  const t = abilityText(mag);
  const arc = /arcan/i.test(t);
  const div = /divin/i.test(t);
  if (arc && div) return "Ambas";
  if (arc) return "Arcana";
  if (div) return "Divina";
  return null;
}

function buildClass(cls: GameClass) {
  const firstLevel: Record<number, number> = {};
  const powerLevels: number[] = [];
  const circles: { level: number; circle: number }[] = [];

  for (const row of cls.levelProgression) {
    for (const token of splitAbilityList(row.abilities)) {
      if (/^poder(es)? d/i.test(token)) powerLevels.push(row.level);
      const circle = token.match(/(\d)º\s*círculo/);
      if (circle) circles.push({ level: row.level, circle: Number(circle[1]) });
      const idx = findAbilityIndex(token, cls.abilities);
      if (idx >= 0 && firstLevel[idx] === undefined) firstLevel[idx] = row.level;
    }
  }

  return {
    id: cls.id,
    name: cls.name,
    origin: cls.origin,
    image: cls.image,
    pvIni: firstInt(cls.characteristics.pvBase),
    pvNivel: firstInt(cls.characteristics.pvPerLevel),
    pmNivel: firstInt(cls.characteristics.pmPerLevel),
    pvTexto: cls.characteristics.pvBase,
    pvNivelTexto: cls.characteristics.pvPerLevel,
    pmTexto: cls.characteristics.pmPerLevel,
    skills: cls.skills,
    proficiency: cls.proficiency,
    powersSlug: (cls.powersUrl ?? "").split("/").filter(Boolean).pop() ?? "",
    spellType: spellTypeOf(cls),
    circles,
    powerLevels,
    abilities: cls.abilities.map((a, i) => ({
      name: a.name,
      text: abilityText(a),
      level: firstLevel[i] ?? null,
    })),
    progression: cls.levelProgression,
  };
}

/* ---------- Poderes: listas de classe e gerais ---------- */

const slim = (list: Power[]) =>
  list.map((p) => ({ name: p.name, description: p.description, prerequisite: p.prerequisite ?? "", origin: p.origin }));

const CLASS_POWERS: Record<string, { nome: string; lista: Power[] }> = {
  arcanista: { nome: "Arcanista", lista: powersArcanista },
  barbaro: { nome: "Bárbaro", lista: powersBarbaro },
  bardo: { nome: "Bardo", lista: powersBardo },
  bucaneiro: { nome: "Bucaneiro", lista: powersBucaneiro },
  cacador: { nome: "Caçador", lista: powersCacador },
  cavaleiro: { nome: "Cavaleiro", lista: powersCavaleiro },
  clerigo: { nome: "Clérigo", lista: powersClerigo },
  druida: { nome: "Druida", lista: powersDruida },
  frade: { nome: "Frade", lista: powersFrade },
  guerreiro: { nome: "Guerreiro", lista: powersGuerreiro },
  inventor: { nome: "Inventor", lista: powersInventor },
  ladino: { nome: "Ladino", lista: powersLadino },
  lutador: { nome: "Lutador", lista: powersLutador },
  mistico: { nome: "Místico", lista: powersMistico },
  nobre: { nome: "Nobre", lista: powersNobre },
  paladino: { nome: "Paladino", lista: powersPaladino },
  samurai: { nome: "Samurai", lista: powersSamurai },
  treinador: { nome: "Treinador", lista: powersTreinador },
};

// cat = categoria da ficha onde o poder entra ao ser adicionado
const GENERAL_POWERS: { id: string; nome: string; cat: string; lista: Power[] }[] = [
  { id: "gerais", nome: "Gerais de combate", cat: "Gerais", lista: powersGerais },
  { id: "destino", nome: "Gerais de destino", cat: "Gerais", lista: powersGeraisDestino },
  { id: "magia", nome: "Gerais de magia", cat: "Gerais", lista: powersGeraisMagia },
  { id: "concedidos", nome: "Concedidos (divindade)", cat: "Divindade", lista: powersGeraisConcedido },
  { id: "tormenta", nome: "Da Tormenta", cat: "Gerais", lista: powersGeraisTormenta },
  { id: "raca", nome: "Gerais de raça", cat: "Raça", lista: powersGeraisRaca },
  { id: "grupo", nome: "Gerais de grupo", cat: "Gerais", lista: powersGeraisGrupo },
  { id: "vampiro", nome: "Vampiro", cat: "Gerais", lista: powersVampiro },
];

function buildPowers() {
  return {
    classes: Object.entries(CLASS_POWERS).map(([id, v]) => ({
      id,
      nome: v.nome,
      cat: "Poderes de classe",
      url: `/poderes/${id}`,
      poderes: slim(v.lista),
    })),
    gerais: GENERAL_POWERS.map((g) => ({
      id: g.id,
      nome: g.nome,
      cat: g.cat,
      url: g.id === "vampiro" ? "/poderes/vampiro" : `/poderes/poderes-gerais${g.id === "gerais" ? "" : "-" + (g.id === "concedidos" ? "concedidos" : g.id)}`,
      poderes: slim(g.lista),
    })),
  };
}

/* ---------- Itens: as mesmas categorias da página Equipamentos ---------- */
/*
  Cada categoria aponta para um arquivo de /data. Itens novos nesses arquivos
  aparecem sozinhos na ficha. Para uma categoria nova, basta uma linha aqui.
  cat = categoria da ficha onde o item entra.
*/
type Loose = { id?: string; name: string; description?: string; price?: string | number; spaces?: number | string; size?: string; origin?: string; type?: string; effect?: string; category?: string; image?: string };

const item = (x: Loose, extra?: string) => ({
  name: x.name,
  price: x.price != null && x.price !== "" ? String(x.price) : "",
  spaces: x.spaces != null && x.spaces !== "" ? Number(x.spaces) || 0 : null,
  description: x.description ?? "",
  extra: extra ?? [x.type, x.size, x.category].filter(Boolean).join(", "),
  origin: x.origin ?? "",
  image: x.image ?? "",
});

const magicPrice = (p: unknown) => {
  const v = String(p ?? "").trim();
  return !v || v === "-" || v === "—" ? "" : v.startsWith("T$") ? v : `T$ ${v}`;
};

function buildItems() {
  const cats: { id: string; titulo: string; cat: string; url: string; itens: ReturnType<typeof item>[] }[] = [
    {
      id: "armas", titulo: "Armas", cat: "Armas", url: "/equipamentos/armas",
      itens: weapons.map((w) => ({
        ...item({ ...w, spaces: w.spaces }, `${w.proficiency}, ${w.grip}, ${w.purpose}`),
        arma: { purpose: w.purpose, damage: w.damage, critical: w.critical, range: w.range, type: w.type },
      })),
    },
    {
      id: "armaduras", titulo: "Armaduras e escudos", cat: "Armaduras e escudos", url: "/equipamentos/armaduras",
      itens: armors.map((a) => ({
        ...item(a, `${a.type}, Defesa +${a.defenseBonus}, penalidade ${a.armorPenalty}`),
        armadura: { type: a.type, defenseBonus: a.defenseBonus, armorPenalty: a.armorPenalty },
      })),
    },
    { id: "aventura", titulo: "Equipamentos de aventura", cat: "Equipamento de aventura", url: "/equipamentos/aventura", itens: gear.map((x) => item(x)) },
    { id: "ferramentas", titulo: "Ferramentas", cat: "Ferramentas", url: "/equipamentos/ferramentas", itens: tool.map((x) => item(x)) },
    { id: "vestuario", titulo: "Vestuário", cat: "Vestuário", url: "/equipamentos/vestuario", itens: clothing.map((x) => item(x)) },
    { id: "musicais", titulo: "Instrumentos musicais", cat: "Instrumentos musicais", url: "/equipamentos/musicais", itens: music.map((x) => item(x)) },
    { id: "esotericos", titulo: "Esotéricos", cat: "Esotéricos", url: "/equipamentos/esotericos", itens: esoteric.map((x) => item(x)) },
    { id: "alquimicos", titulo: "Alquímicos", cat: "Alquímicos", url: "/equipamentos/alquimicos", itens: alchemy.map((x) => item(x)) },
    { id: "alimentos", titulo: "Alimentação", cat: "Alimentação", url: "/equipamentos/alimentos", itens: food.map((x) => item(x)) },
    { id: "animais", titulo: "Animais", cat: "Animais", url: "/equipamentos/animais", itens: animals.map((x) => item(x)) },
    { id: "veiculos", titulo: "Veículos", cat: "Veículos", url: "/equipamentos/veiculos", itens: vehicles.map((x) => item(x)) },
    { id: "aparatos", titulo: "Aparatos", cat: "Aparatos", url: "/equipamentos/aparatos", itens: aparatos.map((x) => item(x)) },
    { id: "liturgicos", titulo: "Litúrgicos", cat: "Litúrgicos", url: "/equipamentos/liturgicos", itens: liturgico.map((x) => item(x)) },
    { id: "acessorios", titulo: "Acessórios mágicos", cat: "Itens mágicos", url: "/equipamentos/acessorios", itens: accessories.map((x) => item(x)) },
    { id: "armas-magicas", titulo: "Armas mágicas", cat: "Itens mágicos", url: "/equipamentos/armas#especificas", itens: specificWeapons.map((x) => item({ ...x, price: magicPrice(x.price) })) },
    { id: "armaduras-magicas", titulo: "Armaduras mágicas", cat: "Itens mágicos", url: "/equipamentos/armaduras", itens: specificArmors.map((x) => item({ ...x, price: magicPrice(x.price) })) },
    { id: "esotericos-magicos", titulo: "Esotéricos mágicos", cat: "Itens mágicos", url: "/equipamentos/esotericos", itens: specificEsoterics.map((x) => item({ ...x, price: magicPrice(x.price) })) },
    { id: "artefatos", titulo: "Artefatos", cat: "Itens mágicos", url: "/equipamentos/artefatos", itens: artifacts.map((x) => item(x)) },
    { id: "melhorias", titulo: "Melhorias (itens superiores)", cat: "Melhorias e encantos", url: "/equipamentos/superiores", itens: improvements.map((x) => item({ name: x.name, origin: x.origin, description: [x.effect, x.description].filter(Boolean).join("\n\n") }, [x.category].flat().join(", "))) },
    { id: "encantos-armas", titulo: "Encantos de armas", cat: "Melhorias e encantos", url: "/equipamentos/armas#encantos", itens: weaponEnchantments.map((x) => item(x)) },
    { id: "encantos-armaduras", titulo: "Encantos de armaduras", cat: "Melhorias e encantos", url: "/equipamentos/armaduras", itens: armorEnchantments.map((x) => item(x)) },
    { id: "encantos-esotericos", titulo: "Encantos de esotéricos", cat: "Melhorias e encantos", url: "/equipamentos/esotericos", itens: esotericEnchantments.map((x) => item(x)) },
    { id: "encantos-acessorios", titulo: "Encantos de acessórios", cat: "Melhorias e encantos", url: "/equipamentos/acessorios", itens: accessoryEnchantments.map((x) => item(x)) },
    { id: "amaldicoados", titulo: "Itens amaldiçoados", cat: "Melhorias e encantos", url: "/equipamentos/amaldicoados", itens: cursedEnchantments.map((x) => item(x)) },
    { id: "aharadak", titulo: "Dádivas de Aharadak", cat: "Dádivas de Aharadak", url: "/equipamentos/dadivas-aharadak", itens: aharadak.map((x) => item(x)) },
    { id: "servicos", titulo: "Serviços", cat: "Serviços", url: "/equipamentos/servicos", itens: services.map((x) => item(x)) },
  ];
  return cats;
}

/* ---------- Montagem ---------- */

function build(parte: Parte) {
  switch (parte) {
    case "classes":
      return classes.map(buildClass);
    case "poderes":
      return buildPowers();
    case "magias":
      return spells.map((s) => ({
        name: s.name,
        type: s.type,
        school: s.school,
        circle: s.circle,
        execution: s.execution,
        range: s.range,
        target: s.target,
        duration: s.duration,
        resistance: s.resistance,
        description: s.description,
        origin: s.origin,
        enhancements: s.enhancements ?? [],
      }));
    case "origens":
      return origins;
    case "racas":
      return races.map((r) => ({
        id: r.id,
        name: r.name,
        origin: r.origin,
        image: r.image,
        description: r.description,
        attributeModifiers: r.attributeModifiers,
        abilities: r.abilities.map((a) => ({
          name: a.name,
          text: [a.description ?? "", ...(a.subAbilities ?? []).map((s) => `${s.name}: ${s.description}`)].map((t) => t.trim()).filter(Boolean).join("\n\n"),
        })),
        longevidade: r.longevidade ?? "",
        devotos: r.devotos ?? "",
      }));
    case "deuses":
      return gods.map((g) => ({
        id: g.id,
        name: g.name,
        subtitle: g.subtitle ?? "",
        image: Array.isArray(g.image) ? g.image[0] ?? "" : g.image,
        status: getStatusLabel(g.status) || "Panteão",
        obligations: (g.obligationsRestrictions ?? "").trim(),
        grantedPowers: g.grantedPowers ?? [],
        weapon: g.preferredWeapon ?? "",
        energy: g.channelEnergy ?? "",
        devotees: g.devotees ?? "",
        beliefs: g.beliefs ?? "",
      }));
    case "itens":
      return buildItems();
    case "complicacoes": {
      // Mesmo slug da página /complicacoes?complicacao=...
      const slug = (v: string) =>
        v.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      const one = (c: { name: string; description: string; origin: string }, classe = "") => ({
        name: c.name,
        description: c.description,
        origin: c.origin,
        classe,
        comportamental: c.description.includes("†"),
        url: `/complicacoes?complicacao=${slug(c.name)}`,
      });
      return {
        gerais: complications.filter((c) => !c.efeito || c.efeito === "Geral").map((c) => one(c)),
        classe: complications.filter((c) => c.efeito && c.efeito !== "Geral").map((c) => one(c, c.efeito as string)),
        idade: ageComplications.map((c) => ({ name: c.name, description: c.effect, origin: "Heróis de Arton", url: `/complicacoes?complicacao=${slug(c.name)}` })),
        faixas: ageGroups.map((g) => ({ name: g.name, age: g.age, modifiers: g.modifiers })),
      };
    }
  }
}

export async function GET(_req: Request, { params }: { params: Promise<{ parte: string }> }) {
  const { parte } = await params;
  if (!PARTES.includes(parte as Parte)) {
    return NextResponse.json({ erro: "Parte desconhecida", partes: PARTES }, { status: 404 });
  }
  return NextResponse.json(build(parte as Parte), {
    headers: { "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400" },
  });
}