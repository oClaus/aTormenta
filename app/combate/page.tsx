"use client";

import { useState, useEffect, useRef } from "react";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import Link from "next/link";
import { Threat } from "@/types/threat";
import { Condition } from "@/types/condition";
import { threats as allThreats } from "@/data/threats";
import { conditions as allConditions } from "@/data/conditions";
import CreatureWizard from "./creature-wizard";
import EncounterGeneratorModal from "./encounter-generator-modal";
import { GeneratedEncounterEntry } from "./encounter-generator";
import TreasureModal from "./treasure-modal";
import ThemeToggle from "@/components/ThemeToggle";
import { Dices, FileDown, FileSpreadsheet, FileText, ClipboardList, Skull, Swords, Upload, WandSparkles } from "lucide-react";
import { FOCUS, PageTitle, OpenBookGlyph, RulesModal, useRulesModal, SiteFooter, type RuleChapter } from "@/components/Grimorio";
import { ruleSections } from "@/data/rules";
import { complications as allComplications } from "@/data/complicacoes";
import { ageComplications } from "@/data/rules";

// ─── Types ────────────────────────────────────────────────────────────────────

interface PlayerParticipant {
  id: string;
  name: string;
  type: "player";
  initiativeRoll: number;
  conditions: string[];
  pvMax?: number;
  pvCurrent?: number;
  pmMax?: number;
  pmCurrent?: number;
  complicacao?: string;          // id da complicação geral (máx. 1)
  complicacoesIdade?: string[];  // nomes das complicações de idade
}

interface MonsterParticipant {
  id: string;
  name: string;
  type: "monster";
  initiativeRoll: number;
  threat: Threat;
  pvMax: number;
  pvCurrent: number;
  pmMax: number;
  pmCurrent: number;
  conditions: string[];
}

type Participant = PlayerParticipant | MonsterParticipant;
type CombatPhase = "setup" | "rolling" | "combat";

// ─── Helpers ─────────────────────────────────────────────────────────────────

const uid = () => Math.random().toString(36).slice(2, 9);

const extractPmCost = (text: string): number | null => {
  const patterns = [
    /\(\s*(\d+)\s*PM\s*\)/i,
    /\[\s*(\d+)\s*PM\s*\]/i,
    /custo?\s*[:\s]\s*(\d+)\s*PM/i,
    /gasta?\s+(\d+)\s*PM/i,
    /(\d+)\s*PM\b/i,
  ];
  for (const re of patterns) {
    const m = text.match(re);
    if (m) return parseInt(m[1]);
  }
  return null;
};

const getHabilityTitle = (hab: string): string => {
  const match = hab.match(/^(.+?)(?:\s*[:(]|\.[\s]|\.$)/);
  if (match) return match[1].trim();
  return hab.split(/[.(]/)[0].trim();
};

const conditionById = (id: string): Condition | undefined =>
  allConditions.find((c) => c.id === id);

const POSITIVE_CONDITIONS = new Set([
  "abencoado", "absorvendo", "alentado", "audacioso", "disposto",
  "fortalecido", "intrepido", "leve", "poderoso", "prevenido",
  "relaxado", "restaurando", "veloz", "vigoroso",
]);

const ND_ORDER_MAP: Record<string, number> = {
  "1/4": 0.25, "1/2": 0.5, "1": 1, "2": 2, "3": 3, "4": 4, "5": 5, "6": 6, "7": 7,
  "8": 8, "9": 9, "10": 10, "11": 11, "12": 12, "13": 13, "14": 14, "15": 15,
  "16": 16, "17": 17, "18": 18, "19": 19, "20": 20, "S": 21, "S+": 22,
};
const ndOrderValue = (nd: string): number => ND_ORDER_MAP[nd] ?? (parseFloat(nd) || 1);

// ─── Log estruturado, estatísticas e exportação ──────────────────────────────

type LogKind = "damage" | "heal" | "condition" | "turn" | "info";

interface LogMeta {
  kind: LogKind;
  sourceId?: string;
  sourceName?: string;
  targetId?: string;
  targetName?: string;
  amount?: number;
  ko?: boolean;
  conditionName?: string;
}

interface LogEntry {
  id: string;
  text: string;
  round: number;
  turnOwner: string;
  meta?: LogMeta;
}

interface SourceOption { id: string; name: string; }
type LogFn = (msg: string, meta?: LogMeta) => void;

interface ActorStats {
  key: string;
  name: string;
  damage: number;
  healing: number;
  kos: string[];
  conditions: { condition: string; target: string }[];
}

const AMBIENT_KEY = "__ambiente__";

// Quando há várias criaturas com o mesmo nome (ex.: 3 goblins), numera para diferenciar
const numberDuplicateNames = (list: Participant[]): Participant[] => {
  const total = new Map<string, number>();
  list.forEach((x) => total.set(x.name, (total.get(x.name) ?? 0) + 1));
  const seen = new Map<string, number>();
  return list.map((x) => {
    if (x.type !== "monster" || (total.get(x.name) ?? 0) <= 1) return x;
    const n = (seen.get(x.name) ?? 0) + 1;
    seen.set(x.name, n);
    return { ...x, name: `${x.name} ${n}` };
  });
};

const computeCombatStats = (entries: LogEntry[]): ActorStats[] => {
  const map = new Map<string, ActorStats>();
  const get = (key: string, name: string) => {
    let s = map.get(key);
    if (!s) {
      s = { key, name, damage: 0, healing: 0, kos: [], conditions: [] };
      map.set(key, s);
    }
    return s;
  };
  entries.forEach((e) => {
    const meta = e.meta;
    if (!meta) return;
    const key = meta.sourceId ?? AMBIENT_KEY;
    const name = meta.sourceName ?? "Ambiente / outro";
    if (meta.kind === "damage") {
      const s = get(key, name);
      s.damage += meta.amount ?? 0;
      if (meta.ko && meta.targetName) s.kos.push(meta.targetName);
    } else if (meta.kind === "heal") {
      get(key, name).healing += meta.amount ?? 0;
    } else if (meta.kind === "condition" && meta.conditionName) {
      get(key, name).conditions.push({ condition: meta.conditionName, target: meta.targetName ?? "?" });
    }
  });
  return Array.from(map.values());
};

interface TurnGroup { round: number; owner: string; entries: LogEntry[]; }

// O log é guardado do mais novo para o mais antigo; aqui recebemos já em ordem cronológica
const groupByTurn = (chrono: LogEntry[]): TurnGroup[] => {
  const groups: TurnGroup[] = [];
  chrono.forEach((e) => {
    const last = groups[groups.length - 1];
    if (e.meta?.kind === "turn") {
      if (!last || last.round !== e.round || last.owner !== e.turnOwner || last.entries.length > 0) {
        groups.push({ round: e.round, owner: e.turnOwner, entries: [] });
      }
      return;
    }
    if (last && last.round === e.round && last.owner === e.turnOwner) last.entries.push(e);
    else groups.push({ round: e.round, owner: e.turnOwner, entries: [e] });
  });
  return groups;
};

interface SummarySection { title: string; lines: string[]; }

const buildSummarySections = (entries: LogEntry[]): SummarySection[] => {
  // o log guarda o mais novo primeiro; as listas do resumo devem sair em ordem cronológica
  const stats = computeCombatStats([...entries].reverse());
  const sections: SummarySection[] = [];

  const byDamage = stats.filter((s) => s.damage > 0).sort((a, b) => b.damage - a.damage);
  sections.push({
    title: "Dano causado",
    lines: byDamage.length
      ? byDamage.map((s, i) => `${i + 1}. ${s.name} — ${s.damage} de dano`)
      : ["Nenhum dano registrado."],
  });

  const byHeal = stats.filter((s) => s.healing > 0).sort((a, b) => b.healing - a.healing);
  sections.push({
    title: "Cura realizada",
    lines: byHeal.length
      ? byHeal.map((s, i) => `${i + 1}. ${s.name} — ${s.healing} PV curados`)
      : ["Nenhuma cura registrada."],
  });

  const byKo = stats.filter((s) => s.kos.length > 0).sort((a, b) => b.kos.length - a.kos.length);
  sections.push({
    title: "Derrubados (PV chegou a 0)",
    lines: byKo.length
      ? byKo.map((s, i) => `${i + 1}. ${s.name} — ${s.kos.length} (${s.kos.join(", ")})`)
      : ["Ninguém foi derrubado."],
  });

  const byCond = stats.filter((s) => s.conditions.length > 0).sort((a, b) => b.conditions.length - a.conditions.length);
  sections.push({
    title: "Condições aplicadas",
    lines: byCond.length
      ? byCond.map((s, i) => {
          const counts = new Map<string, number>();
          s.conditions.forEach((c) => counts.set(c.condition, (counts.get(c.condition) ?? 0) + 1));
          const detail = Array.from(counts.entries()).map(([c, n]) => (n > 1 ? `${c} ×${n}` : c)).join(", ");
          return `${i + 1}. ${s.name} — ${s.conditions.length}: ${detail}`;
        })
      : ["Nenhuma condição aplicada."],
  });

  return sections;
};

const buildLogTxt = (entries: LogEntry[]): string => {
  const groups = groupByTurn([...entries].reverse());
  const out: string[] = [
    "LOG DE COMBATE — a-Tormenta",
    `Gerado em ${new Date().toLocaleString("pt-BR")}`,
  ];
  let currentRound = 0;
  groups.forEach((g) => {
    if (g.round !== currentRound) {
      currentRound = g.round;
      out.push("", `===== RODADA ${g.round} =====`);
    }
    out.push("", `-- Turno de ${g.owner || "—"} --`);
    if (!g.entries.length) out.push("  (sem eventos registrados)");
    g.entries.forEach((e) => out.push(`  ${e.text}`));
  });
  out.push("", "===== RESUMO FINAL =====");
  buildSummarySections(entries).forEach((sec) => {
    out.push("", sec.title.toUpperCase());
    sec.lines.forEach((l) => out.push(`  ${l}`));
  });
  return out.join("\n");
};

// jsPDF (fonte Helvetica) não desenha emojis/setas, então limpamos o texto para o PDF
const sanitizeForPdf = (s: string) =>
  s
    .replace(/→/g, "->")
    .replace(/−/g, "-")
    .replace(/[^\u0020-\u007E\u00A0-\u00FF\u2013\u2014\u2018\u2019\u201C\u201D\u2022]/g, "")
    .replace(/\s+/g, " ")
    .trim();

const downloadBlob = (blob: Blob, filename: string) => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
};

const logFileDate = () => new Date().toISOString().slice(0, 10);

const downloadLogTxt = (entries: LogEntry[]) => {
  downloadBlob(new Blob([buildLogTxt(entries)], { type: "text/plain;charset=utf-8" }), `log_combate_${logFileDate()}.txt`);
};

const downloadLogPdf = (entries: LogEntry[]) => {
  type RGB = [number, number, number];
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 15;
  const contentWidth = pageWidth - margin * 2;
  const RED: RGB = [153, 27, 27];
  const DARK: RGB = [35, 25, 15];
  const GRAY: RGB = [95, 85, 75];
  let y = margin;

  const ensureSpace = (needed: number) => {
    if (y + needed > pageHeight - margin) {
      doc.addPage();
      y = margin;
    }
  };

  const write = (text: string, opts: { size?: number; bold?: boolean; color?: RGB; indent?: number; gap?: number } = {}) => {
    const size = opts.size ?? 10;
    const color = opts.color ?? DARK;
    const indent = opts.indent ?? 0;
    doc.setFont("helvetica", opts.bold ? "bold" : "normal");
    doc.setFontSize(size);
    doc.setTextColor(color[0], color[1], color[2]);
    const wrapped: string[] = doc.splitTextToSize(sanitizeForPdf(text), contentWidth - indent);
    const lineH = size * 0.45;
    wrapped.forEach((line) => {
      ensureSpace(lineH + 1);
      doc.text(line, margin + indent, y);
      y += lineH;
    });
    y += opts.gap ?? 1;
  };

  const rounds = entries.reduce((max, e) => Math.max(max, e.round), 1);
  write("Log de Combate", { size: 22, bold: true, color: RED, gap: 2 });
  write(`Tormenta 20  ·  ${rounds} rodada${rounds > 1 ? "s" : ""}  ·  Gerado em ${new Date().toLocaleString("pt-BR")}`, { size: 9.5, color: GRAY, gap: 5 });

  const groups = groupByTurn([...entries].reverse());
  let currentRound = 0;
  groups.forEach((g) => {
    if (g.round !== currentRound) {
      currentRound = g.round;
      ensureSpace(14);
      y += 3;
      write(`Rodada ${g.round}`, { size: 14, bold: true, color: RED, gap: 2 });
    }
    ensureSpace(10);
    write(`Turno de ${g.owner || "—"}`, { size: 11, bold: true, gap: 1.5 });
    if (!g.entries.length) write("(sem eventos registrados)", { size: 9, color: GRAY, indent: 4, gap: 0.8 });
    g.entries.forEach((e) => write(`• ${e.text}`, { size: 9.5, indent: 4, gap: 0.8 }));
    y += 2;
  });

  ensureSpace(20);
  y += 4;
  write("Resumo Final", { size: 16, bold: true, color: RED, gap: 3 });
  buildSummarySections(entries).forEach((sec) => {
    ensureSpace(14);
    write(sec.title, { size: 11.5, bold: true, gap: 1.5 });
    sec.lines.forEach((l) => write(l, { size: 10, indent: 4, gap: 0.8 }));
    y += 3;
  });

  doc.save(`log_combate_${logFileDate()}.pdf`);
};

const blankThreat = (): Threat => ({
  id: uid(), name: "", tipo: "Monstro", tamanho: "Médio", papel: "", nd: "1",
  description: "", iniciativa: 0, percepcao: 0, defesa: 10, pv: 10, pm: 0,
  deslocamento: "9m", fort: 0, ref: 0, von: 0,
  for: "10", des: "10", con: "10", int: "10", sab: "10", car: "10",
  habilidades: [], pericias: [], equipamentos: [], tesouro: "Nenhum",
});

// ─── Importar XLSX ────────────────────────────────────────────────────────────

const parseXlsxThreats = (file: File): Promise<{ threats: Threat[]; quantities: Map<string, number> }> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const wb = XLSX.read(e.target?.result, { type: "binary" });
        const ws = wb.Sheets[wb.SheetNames[0]];
        const rows: any[] = XLSX.utils.sheet_to_json(ws, { range: 3, defval: "" });
        const splitPipe = (v: any) =>
          String(v || "").split("|").map((s: string) => s.trim()).filter(Boolean);
        const quantities = new Map<string, number>();
        const threats: Threat[] = rows
          .filter((r) => (r["name *"] || r["name"] || "").toString().trim())
          .map((r) => {
            const id = String(r["id"] || uid()).trim() || uid();
            const qtyRaw = r["quantidade"];
            if (qtyRaw !== undefined && qtyRaw !== "") {
              const qty = Math.max(1, parseInt(qtyRaw) || 1);
              quantities.set(id, qty);
            }
            return {
            id,
            name: String(r["name *"] || r["name"] || "").trim(),
            tipo: String(r["tipo"] || "Monstro").trim(),
            tamanho: String(r["tamanho"] || "Médio").trim(),
            papel: String(r["papel"] || "").trim(),
            nd: String(r["nd"] || "1").trim(),
            description: String(r["description"] || "").trim(),
            iniciativa: Number(r["iniciativa"]) || 0,
            percepcao: Number(r["percepcao"]) || 0,
            defesa: Number(r["defesa *"] ?? r["defesa"]) || 10,
            pv: Number(r["pv *"] ?? r["pv"]) || 1,
            pm: Number(r["pm"]) || 0,
            deslocamento: String(r["deslocamento"] || "9m").trim(),
            fort: Number(r["fort *"] ?? r["fort"]) || 0,
            ref: Number(r["ref *"] ?? r["ref"]) || 0,
            von: Number(r["von *"] ?? r["von"]) || 0,
            resistenciaDano: String(r["resistenciaDano"] || "").trim() || undefined,
            for: String(r["FOR"] || "10"),
            des: String(r["DES"] || "10"),
            con: String(r["CON"] || "10"),
            int: String(r["INT"] || "10"),
            sab: String(r["SAB"] || "10"),
            car: String(r["CAR"] || "10"),
            ataqueCorpoACorpo: String(r["ataqueCorpoACorpo"] || "").trim() || undefined,
            ataqueDistancia: String(r["ataqueDistancia"] || "").trim() || undefined,
            habilidades: splitPipe(r["habilidades"]),
            pericias: splitPipe(r["pericias"]),
            equipamentos: splitPipe(r["equipamentos"]),
            tesouro: String(r["tesouro"] || "Nenhum").trim(),
            origin: String(r["origin"] || "Planilha").trim(),
            };
          });
        resolve({ threats, quantities });
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = reject;
    reader.readAsBinaryString(file);
  });

// ─── Tooltip de Condição (tags nos cards) ────────────────────────────────────

function ConditionTag({ conditionId, onRemove }: { conditionId: string; onRemove: () => void }) {
  const [open, setOpen] = useState(false);
  const cond = conditionById(conditionId);
  if (!cond) return null;
  const isPositive = POSITIVE_CONDITIONS.has(conditionId);
  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        onClick={onRemove}
        title="Clique para remover"
        className={`px-2.5 py-1 rounded-md text-[11px] font-bold border transition-all select-none shadow-sm flex items-center gap-1 ${
          isPositive
            ? "bg-emerald-700/15 border-emerald-700/30 text-emerald-500 hover:bg-emerald-700/30 hover:border-emerald-700/50"
            : "bg-[rgb(var(--accent-rgb))]/15 border-[rgb(var(--accent-rgb))]/40 text-heading hover:bg-[rgb(var(--accent-rgb))]/30 hover:border-[rgb(var(--accent-rgb))]/60"
        }`}
      >
        {cond.name} <span className="opacity-60 hover:opacity-100 ml-1">✕</span>
      </button>
      {open && (
        <div className="absolute bottom-full left-0 mb-2 z-[60] w-64 bg-[rgb(var(--bg-inset-rgb))] text-amber-950 text-xs rounded p-4 shadow-2xl border border-[rgb(var(--gilt-rgb))]/50 pointer-events-none font-serif">
          <p className="font-bold text-heading mb-1.5 text-sm">{cond.name}</p>
          {cond.efeito && <p className="text-amber-400/70 text-[10px] mb-2 uppercase tracking-widest font-bold">{cond.efeito}</p>}
          <p className="leading-relaxed text-amber-950/100 whitespace-pre-line">{cond.description}</p>
        </div>
      )}
    </div>
  );
}

// ─── Seletor de Condições Inline ─────────────────────────────────────────────

function ConditionSelector({ active, onToggle }: { active: string[]; onToggle: (id: string) => void }) {
  const [search, setSearch] = useState("");
  const filtered = allConditions.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div className="mt-3 bg-[rgb(var(--bg-card-rgb))]/70 border border-[rgb(var(--gilt-rgb))]/30 rounded p-4 shadow-inner">
      <input
        autoFocus
        type="text"
        placeholder="Buscar condição..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full px-3 py-2 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/30 rounded-lg text-amber-950 placeholder-amber-900/40 font-serif text-xs focus:outline-none focus:border-[rgb(var(--gilt-rgb))] focus:ring-1 focus:ring-[rgb(var(--accent-rgb))]/50 transition-all mb-3 shadow-sm"
      />
      <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto custom-scrollbar pr-2">
        {filtered.map((c) => {
          const isActive = active.includes(c.id);
          const isPos = POSITIVE_CONDITIONS.has(c.id);
          return (
            <button
              key={c.id}
              onClick={() => onToggle(c.id)}
              className={`px-3 py-1.5 rounded-md text-[11px] font-bold border transition-all shadow-sm flex items-center gap-1 ${
                isActive
                  ? isPos
                    ? "bg-emerald-700/25 border-emerald-700/50 text-emerald-500"
                    : "bg-[rgb(var(--accent-rgb))]/25 border-[rgb(var(--accent-rgb))]/60 text-heading"
                  : "bg-[rgb(var(--bg-inset-rgb))] border-[rgb(var(--gilt-rgb))]/30 text-amber-950/70 hover:border-[rgb(var(--gilt-rgb))]/60 hover:text-amber-950"
              }`}
            >
              {isActive ? "✓ " : ""}{c.name}
            </button>
          );
        })}
        {!filtered.length && <p className="text-xs text-amber-950/50 italic py-2 w-full text-center">Nenhuma encontrada.</p>}
      </div>
    </div>
  );
}

// ─── Modal de Edição de Monstro ───────────────────────────────────────────────

function EditMonsterModal({ monster, onSave, onClose }: {
  monster: MonsterParticipant;
  onSave: (updated: MonsterParticipant) => void;
  onClose: () => void;
}) {
  const [draft, setDraft] = useState({ ...monster.threat });
  const [pvMax, setPvMax] = useState(monster.pvMax);
  const [pmMax, setPmMax] = useState(monster.pmMax);

  const fc = "w-full bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/30 rounded-lg px-4 py-2.5 text-amber-950 font-serif focus:outline-none focus:border-[rgb(var(--gilt-rgb))] focus:ring-1 focus:ring-[rgb(var(--accent-rgb))]/50 transition-all text-sm shadow-sm";
  const lc = "text-[10px] uppercase tracking-widest text-amber-950/60 font-bold font-serif mb-1 block";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[rgb(var(--void-rgb))]/60 backdrop-blur-sm">
      <div className="bg-[rgb(var(--bg-card-rgb))] border border-[rgb(var(--gilt-rgb))]/50 rounded-sm shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col font-serif">
        <div className="p-6 border-b border-[rgb(var(--gilt-rgb))]/30 flex items-center justify-between bg-[rgb(var(--bg-inset-rgb))] rounded-t-sm">
          <h2 className="font-display text-xl md:text-2xl font-bold text-heading tracking-wide">Editar: {monster.threat.name}</h2>
          <button onClick={onClose} className="text-amber-950/40 hover:text-heading text-2xl leading-none transition-colors">✕</button>
        </div>
        <div className="overflow-y-auto p-6 flex flex-col gap-5 custom-scrollbar bg-[rgb(var(--bg-card-rgb))]/50">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div><label className={lc}>Nome</label><input className={fc} value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} /></div>
            <div><label className={lc}>ND</label><input className={fc} value={draft.nd} onChange={(e) => setDraft({ ...draft, nd: e.target.value })} /></div>
          </div>
          <div className="grid grid-cols-3 gap-5">
            <div><label className={lc}>PV Máximo</label><input type="number" className={fc} value={pvMax} onChange={(e) => setPvMax(Number(e.target.value))} /></div>
            <div><label className={lc}>PM Máximo</label><input type="number" className={fc} value={pmMax} onChange={(e) => setPmMax(Number(e.target.value))} /></div>
            <div><label className={lc}>Defesa</label><input type="number" className={fc} value={draft.defesa} onChange={(e) => setDraft({ ...draft, defesa: Number(e.target.value) })} /></div>
          </div>
          <div className="grid grid-cols-3 gap-5">
            <div><label className={lc}>Fort</label><input type="number" className={fc} value={draft.fort} onChange={(e) => setDraft({ ...draft, fort: Number(e.target.value) })} /></div>
            <div><label className={lc}>Ref</label><input type="number" className={fc} value={draft.ref} onChange={(e) => setDraft({ ...draft, ref: Number(e.target.value) })} /></div>
            <div><label className={lc}>Von</label><input type="number" className={fc} value={draft.von} onChange={(e) => setDraft({ ...draft, von: Number(e.target.value) })} /></div>
          </div>
          <div className="grid grid-cols-2 gap-5">
            <div><label className={lc}>Percepção</label><input type="number" className={fc} value={draft.percepcao} onChange={(e) => setDraft({ ...draft, percepcao: Number(e.target.value) })} /></div>
            <div><label className={lc}>Deslocamento</label><input className={fc} value={draft.deslocamento} onChange={(e) => setDraft({ ...draft, deslocamento: e.target.value })} /></div>
          </div>
          <div><label className={lc}>Resistência a Dano</label><input className={fc} placeholder="Ex: RD 5/Corte" value={draft.resistenciaDano ?? ""} onChange={(e) => setDraft({ ...draft, resistenciaDano: e.target.value || undefined })} /></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div><label className={lc}>Ataque Corpo a Corpo</label><input className={fc} value={draft.ataqueCorpoACorpo ?? ""} onChange={(e) => setDraft({ ...draft, ataqueCorpoACorpo: e.target.value })} /></div>
            <div><label className={lc}>Ataque à Distância</label><input className={fc} value={draft.ataqueDistancia ?? ""} onChange={(e) => setDraft({ ...draft, ataqueDistancia: e.target.value })} /></div>
          </div>
          <div>
            <label className={lc}>Habilidades (uma por linha)</label>
            <textarea className={`${fc} min-h-[120px] resize-y`} value={draft.habilidades.join("\n")} onChange={(e) => setDraft({ ...draft, habilidades: e.target.value.split("\n") })} />
          </div>
        </div>
        <div className="p-6 border-t border-[rgb(var(--gilt-rgb))]/30 flex gap-4 justify-end bg-[rgb(var(--bg-inset-rgb))] rounded-b-sm">
          <button onClick={onClose} className="px-6 py-2.5 rounded border border-[rgb(var(--gilt-rgb))]/40 text-amber-950/70 font-serif font-bold hover:border-[rgb(var(--accent-rgb))] hover:text-heading hover:bg-[rgb(var(--accent-rgb))]/5 transition-all">Cancelar</button>
          <button
            onClick={() => { onSave({ ...monster, name: (draft as Threat).name, threat: draft as Threat, pvMax, pvCurrent: Math.min(monster.pvCurrent, pvMax), pmMax, pmCurrent: Math.min(monster.pmCurrent, pmMax) }); onClose(); }}
            className="px-8 py-2.5 rounded rpg-btn-blood font-serif font-bold transition-all shadow-md"
          >Salvar Alterações</button>
        </div>
      </div>
    </div>
  );
}

// ─── Tag de Complicação (jogadores) ──────────────────────────────────────────

function ComplicationTag({ name, description, category }: { name: string; description: string; category?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <span className="px-2.5 py-1 rounded-md text-[11px] font-bold border bg-amber-700/15 border-[rgb(var(--gilt-rgb))]/40 text-amber-700 select-none shadow-sm inline-flex items-center gap-1 cursor-help">
        {name}
      </span>
      {open && (
        <div className="absolute bottom-full left-0 mb-2 z-[60] w-72 bg-[rgb(var(--bg-inset-rgb))] text-amber-950 text-xs rounded p-4 shadow-2xl border border-[rgb(var(--gilt-rgb))]/50 pointer-events-none font-serif">
          <p className="font-bold text-amber-400 mb-1.5 text-sm">{name}</p>
          {category && <p className="text-amber-400/70 text-[10px] mb-2 uppercase tracking-widest font-bold">{category}</p>}
          <p className="leading-relaxed text-amber-950/100 whitespace-pre-line">{description}</p>
        </div>
      )}
    </div>
  );
}

// ─── Seletor de Complicações do Jogador (1 geral + complicações de idade) ────

function ComplicationPicker({ general, ages, older, onGeneral, onAges, onOlder }: {
  general: string;
  ages: string[];
  older: boolean;
  onGeneral: (id: string) => void;
  onAges: (names: string[]) => void;
  onOlder: (v: boolean) => void;
}) {
  const [search, setSearch] = useState("");
  const maxAges = older ? 2 : 1;

  const term = search.trim().toLowerCase();
  const filtered = [...allComplications]
    .filter((c) => !term || c.name.toLowerCase().includes(term) || (c.efeito ?? "").toLowerCase().includes(term))
    .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  const selectedGeneral = allComplications.find((c) => c.id === general);

  const toggleAge = (name: string) => {
    if (ages.includes(name)) onAges(ages.filter((a) => a !== name));
    else if (ages.length < maxAges) onAges([...ages, name]);
  };

  const changeOlder = (v: boolean) => {
    onOlder(v);
    if (!v && ages.length > 1) onAges(ages.slice(0, 1));
  };

  return (
    <div className="mt-4 space-y-5 bg-[rgb(var(--bg-card-rgb))]/70 border border-[rgb(var(--gilt-rgb))]/30 rounded p-4">
      {/* Complicação geral */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <p className="text-[10px] uppercase tracking-widest text-[rgb(var(--gilt-rgb))] font-bold">Complicação (no máximo 1)</p>
          {general && (
            <button onClick={() => onGeneral("")} className="text-[10px] font-bold uppercase tracking-widest text-amber-950/50 hover:text-heading transition-colors">Limpar</button>
          )}
        </div>
        <input
          type="text"
          placeholder="Buscar complicação ou classe..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-3 py-2 mb-2 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/30 rounded-lg text-amber-950 placeholder-amber-900/40 font-serif text-xs focus:outline-none focus:border-[rgb(var(--gilt-rgb))] focus:ring-1 focus:ring-[rgb(var(--accent-rgb))]/50 transition-all shadow-sm"
        />
        <div className="max-h-44 overflow-y-auto custom-scrollbar space-y-1.5 pr-1">
          {filtered.map((c) => {
            const sel = c.id === general;
            return (
              <button
                key={c.id}
                onClick={() => onGeneral(sel ? "" : c.id)}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg border text-left text-xs font-bold transition-all ${
                  sel
                    ? "bg-[rgb(var(--accent-rgb))]/10 border-[rgb(var(--accent-rgb))]/50 text-heading"
                    : "bg-[rgb(var(--bg-inset-rgb))] border-[rgb(var(--gilt-rgb))]/20 text-amber-950/80 hover:border-[rgb(var(--gilt-rgb))]/40"
                }`}
              >
                <span className="truncate">{sel ? "✓ " : ""}{c.name}</span>
                {c.efeito && (
                  <span className="shrink-0 text-[9px] uppercase tracking-widest text-amber-950/50 bg-[rgb(var(--bg-card-rgb))] px-1.5 py-0.5 rounded">{c.efeito}</span>
                )}
              </button>
            );
          })}
          {!filtered.length && <p className="text-xs text-amber-950/50 italic text-center py-3">Nenhuma encontrada.</p>}
        </div>
        {selectedGeneral && (
          <p className="mt-3 text-xs leading-relaxed text-amber-950/75 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/20 rounded-lg px-3 py-2">
            <span className="font-bold text-heading">{selectedGeneral.name}:</span> {selectedGeneral.description}
          </p>
        )}
      </div>

      {/* Complicações de idade */}
      <div className="border-t border-[rgb(var(--gilt-rgb))]/20 pt-4">
        <div className="flex items-center justify-between mb-2">
          <p className="text-[10px] uppercase tracking-widest text-[rgb(var(--gilt-rgb))] font-bold">Complicação de Idade ({ages.length}/{maxAges})</p>
          {ages.length > 0 && (
            <button onClick={() => onAges([])} className="text-[10px] font-bold uppercase tracking-widest text-amber-950/50 hover:text-heading transition-colors">Limpar</button>
          )}
        </div>
        <button
          onClick={() => changeOlder(!older)}
          className={`w-full flex items-center gap-2 px-3 py-2 mb-3 rounded-lg border text-left text-xs font-bold transition-all ${
            older ? "bg-[rgb(var(--accent-rgb))]/10 border-[rgb(var(--accent-rgb))]/50 text-heading" : "bg-[rgb(var(--bg-inset-rgb))] border-[rgb(var(--gilt-rgb))]/25 text-amber-950/70 hover:border-[rgb(var(--gilt-rgb))]/40"
          }`}
        >
          <span className={`w-4 h-4 rounded border flex items-center justify-center text-[10px] shrink-0 ${older ? "bg-[rgb(var(--accent-rgb))] border-[rgb(var(--accent-rgb))] text-white" : "border-[rgb(var(--gilt-rgb))]/40"}`}>{older ? "✓" : ""}</span>
          Personagem Maduro (40 a 59 anos) — libera uma segunda complicação de idade
        </button>
        <div className="grid sm:grid-cols-2 gap-1.5">
          {ageComplications.map((a) => {
            const sel = ages.includes(a.name);
            const blocked = !sel && ages.length >= maxAges;
            return (
              <button
                key={a.name}
                onClick={() => toggleAge(a.name)}
                disabled={blocked}
                title={a.effect}
                className={`px-3 py-2 rounded-lg border text-left text-xs font-bold transition-all ${
                  sel
                    ? "bg-[rgb(var(--accent-rgb))]/10 border-[rgb(var(--accent-rgb))]/50 text-heading"
                    : blocked
                    ? "bg-[rgb(var(--bg-card-rgb))] border-[rgb(var(--gilt-rgb))]/20 text-amber-950/30 cursor-not-allowed"
                    : "bg-[rgb(var(--bg-inset-rgb))] border-[rgb(var(--gilt-rgb))]/20 text-amber-950/80 hover:border-[rgb(var(--gilt-rgb))]/40"
                }`}
              >
                {sel ? "✓ " : ""}{a.name}
              </button>
            );
          })}
        </div>
        {ages.map((n) => {
          const a = ageComplications.find((x) => x.name === n);
          return a ? (
            <p key={n} className="mt-3 text-xs leading-relaxed text-amber-950/75 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/20 rounded-lg px-3 py-2">
              <span className="font-bold text-heading">{a.name}:</span> {a.effect}
            </p>
          ) : null;
        })}
      </div>
    </div>
  );
}

// ─── Resumo do Combate (estatísticas + download do log) ──────────────────────

function CombatSummaryModal({ entries, final, onClose }: { entries: LogEntry[]; final: boolean; onClose: () => void }) {
  const sections = buildSummarySections(entries);
  const rounds = entries.reduce((max, e) => Math.max(max, e.round), 1);
  const turns = groupByTurn([...entries].reverse()).length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[rgb(var(--void-rgb))]/70 backdrop-blur-sm">
      <div className="bg-[rgb(var(--bg-rgb))] border border-[rgb(var(--gilt-rgb))]/50 rounded-sm shadow-2xl w-full max-w-2xl max-h-[92vh] flex flex-col font-serif">
        <div className="p-6 border-b border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-card-rgb))] rounded-t-2xl flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-heading tracking-wide">{final ? "Resumo do Combate" : "Resumo até agora"}</h2>
            <p className="text-xs text-amber-950/60 font-bold uppercase tracking-widest mt-1">
              {rounds} rodada{rounds > 1 ? "s" : ""} · {turns} turno{turns !== 1 ? "s" : ""} registrado{turns !== 1 ? "s" : ""}
            </p>
          </div>
          <button onClick={onClose} className="text-amber-950/40 hover:text-heading text-2xl leading-none transition-colors">✕</button>
        </div>

        <div className="overflow-y-auto p-6 flex-1 custom-scrollbar space-y-4">
          {sections.map((sec) => (
            <div key={sec.title} className="bg-[rgb(var(--bg-card-rgb))]/60 border border-[rgb(var(--gilt-rgb))]/25 rounded p-4">
              <p className="text-[10px] uppercase tracking-widest text-[rgb(var(--gilt-rgb))] font-bold mb-2">{sec.title}</p>
              <div className="space-y-1">
                {sec.lines.map((l, i) => (
                  <p key={i} className="text-sm text-amber-950/85 font-medium leading-relaxed">{l}</p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="p-5 border-t border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-card-rgb))] rounded-b-2xl flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          <div className="flex gap-2">
            <button onClick={() => downloadLogPdf(entries)} className="px-4 py-2.5 border border-[rgb(var(--gilt-rgb))]/50 text-amber-700 bg-amber-700/10 rounded text-xs font-black uppercase tracking-widest hover:bg-amber-700/20 transition-all">Baixar PDF</button>
            <button onClick={() => downloadLogTxt(entries)} className="px-4 py-2.5 border border-[rgb(var(--gilt-rgb))]/35 text-amber-950/70 bg-[rgb(var(--bg-inset-rgb))] rounded text-xs font-black uppercase tracking-widest hover:border-[rgb(var(--gilt-rgb))]/60 transition-all">Baixar TXT</button>
          </div>
          <button onClick={onClose} className="px-6 py-2.5 rpg-btn-blood rounded font-bold text-sm uppercase tracking-widest transition-all shadow-md">
            {final ? "Continuar" : "Fechar"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Card de Participante ─────────────────────────────────────────────────────

function ParticipantCard({ participant, isActive, onUpdate, onEdit, onRemove, onLog, sourceOptions, currentTurnId }: {
  participant: Participant;
  isActive: boolean;
  onUpdate: (p: Participant) => void;
  onEdit?: () => void;
  onRemove: () => void;
  onLog: LogFn;
  sourceOptions: SourceOption[];
  currentTurnId?: string;
}) {
  const [sourceId, setSourceId] = useState<string>("auto");
  const [dmgInput, setDmgInput] = useState("");
  const [healInput, setHealInput] = useState("");
  const [pmInput, setPmInput] = useState("");
  const [showCondSelector, setShowCondSelector] = useState(false);

  const isMonster = participant.type === "monster";
  const m = isMonster ? (participant as MonsterParticipant) : null;
  const p = !isMonster ? (participant as PlayerParticipant) : null;
  const playerHasHp = p !== null && p.pvMax !== undefined && p.pvMax > 0;
  const playerHasMp = p !== null && p.pmMax !== undefined && p.pmMax > 0;

  const pvPct = m ? Math.round((m.pvCurrent / m.pvMax) * 100) : (playerHasHp ? Math.round(((p!.pvCurrent ?? 0) / p!.pvMax!) * 100) : 100);
  const pvColor = pvPct > 60 ? "bg-emerald-700" : pvPct > 30 ? "bg-amber-600" : "bg-red-700";
  const pmPct = m && m.pmMax > 0
    ? Math.round((m.pmCurrent / m.pmMax) * 100)
    : (playerHasMp ? Math.round(((p!.pmCurrent ?? 0) / p!.pmMax!) * 100) : 0);

  // Quem causou o dano / cura / condição (padrão: quem está com o turno)
  const resolveSource = (): SourceOption | undefined => {
    if (sourceId === "none") return undefined;
    const id = sourceId === "auto" ? currentTurnId : sourceId;
    return sourceOptions.find((o) => o.id === id);
  };
  const currentTurnName = sourceOptions.find((o) => o.id === currentTurnId)?.name;

  const sourceSelect = (
    <div className="flex items-center gap-2">
      <span className="text-[10px] uppercase tracking-widest text-amber-950/50 font-bold whitespace-nowrap">Causado por</span>
      <select
        value={sourceId}
        onChange={(e) => setSourceId(e.target.value)}
        className="max-w-[200px] px-2 py-2 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/30 rounded-lg text-amber-950 font-serif text-xs font-bold focus:outline-none focus:border-[rgb(var(--gilt-rgb))] focus:ring-1 focus:ring-[rgb(var(--accent-rgb))]/50 shadow-sm transition-all"
      >
        <option value="auto">{currentTurnName ? `Turno atual (${currentTurnName})` : "Turno atual"}</option>
        <option value="none">Ambiente / outro</option>
        {sourceOptions.map((o) => (
          <option key={o.id} value={o.id}>{o.name}</option>
        ))}
      </select>
    </div>
  );

  const applyDamage = () => {
    const v = parseInt(dmgInput);
    if (!v || v <= 0) return;
    const src = resolveSource();
    const from = src ? ` de ${src.name}` : "";
    if (m) {
      const newPv = Math.max(0, m.pvCurrent - v);
      const ko = newPv === 0 && m.pvCurrent > 0;
      onLog(`💥 ${m.name} sofreu ${v} de dano${from} → ${newPv}/${m.pvMax} PV${newPv === 0 ? " — INCAPACITADO!" : ""}`,
        { kind: "damage", sourceId: src?.id, sourceName: src?.name, targetId: m.id, targetName: m.name, amount: v, ko });
      onUpdate({ ...m, pvCurrent: newPv });
    } else if (playerHasHp && p) {
      const prevPv = p.pvCurrent ?? 0;
      const newPv = Math.max(0, prevPv - v);
      const ko = newPv === 0 && prevPv > 0;
      onLog(`💥 ${p.name} sofreu ${v} de dano${from} → ${newPv}/${p.pvMax} PV${newPv === 0 ? " — INCAPACITADO!" : ""}`,
        { kind: "damage", sourceId: src?.id, sourceName: src?.name, targetId: p.id, targetName: p.name, amount: v, ko });
      onUpdate({ ...p, pvCurrent: newPv });
    }
    setDmgInput("");
  };

  const applyHeal = () => {
    const v = parseInt(healInput);
    if (!v || v <= 0) return;
    const src = resolveSource();
    const by = src ? ` por ${src.name}` : "";
    if (m) {
      const newPv = Math.min(m.pvMax, m.pvCurrent + v);
      const healed = newPv - m.pvCurrent;
      onLog(`💚 ${m.name} curou ${healed} PV${by} → ${newPv}/${m.pvMax} PV`,
        { kind: "heal", sourceId: src?.id, sourceName: src?.name, targetId: m.id, targetName: m.name, amount: healed });
      onUpdate({ ...m, pvCurrent: newPv });
    } else if (playerHasHp && p) {
      const prevPv = p.pvCurrent ?? 0;
      const newPv = Math.min(p.pvMax!, prevPv + v);
      const healed = newPv - prevPv;
      onLog(`💚 ${p.name} curou ${healed} PV${by} → ${newPv}/${p.pvMax} PV`,
        { kind: "heal", sourceId: src?.id, sourceName: src?.name, targetId: p.id, targetName: p.name, amount: healed });
      onUpdate({ ...p, pvCurrent: newPv });
    }
    setHealInput("");
  };

  const spendPm = () => {
    const v = parseInt(pmInput);
    if (!v || v <= 0) return;
    if (m) {
      const newPm = Math.max(0, m.pmCurrent - v);
      onLog(`🔵 ${m.name} gastou ${v} PM → ${newPm}/${m.pmMax} PM`);
      onUpdate({ ...m, pmCurrent: newPm });
    } else if (playerHasMp && p) {
      const newPm = Math.max(0, (p.pmCurrent ?? 0) - v);
      onLog(`🔵 ${p.name} gastou ${v} PM → ${newPm}/${p.pmMax} PM`);
      onUpdate({ ...p, pmCurrent: newPm });
    }
    setPmInput("");
  };

  const restorePm = () => {
    const v = parseInt(pmInput);
    if (!v || v <= 0) return;
    if (m) {
      const newPm = Math.min(m.pmMax, m.pmCurrent + v);
      onLog(`🔷 ${m.name} recuperou ${newPm - m.pmCurrent} PM → ${newPm}/${m.pmMax} PM`);
      onUpdate({ ...m, pmCurrent: newPm });
    } else if (playerHasMp && p) {
      const newPm = Math.min(p.pmMax!, (p.pmCurrent ?? 0) + v);
      onLog(`🔷 ${p.name} recuperou ${newPm - (p.pmCurrent ?? 0)} PM → ${newPm}/${p.pmMax} PM`);
      onUpdate({ ...p, pmCurrent: newPm });
    }
    setPmInput("");
  };

  const useAbility = (hab: string) => {
    if (!m) return;
    const cost = extractPmCost(hab);
    const title = getHabilityTitle(hab);
    if (cost !== null) {
      if (m.pmCurrent < cost) { onLog(`⚠ ${m.name} não tem PM para "${title}" (precisa ${cost}, tem ${m.pmCurrent})`); return; }
      const newPm = m.pmCurrent - cost;
      onLog(`🔵 ${m.name} usou "${title}" (−${cost} PM) → ${newPm}/${m.pmMax} PM`);
      onUpdate({ ...m, pmCurrent: newPm });
    } else {
      onLog(`⚡ ${m.name} usou "${title}"`);
    }
  };

  const toggleCondition = (condId: string) => {
    const has = participant.conditions.includes(condId);
    const cond = conditionById(condId);
    if (!cond) return;
    if (has) {
      onLog(`🔓 ${participant.name}: "${cond.name}" removida`);
    } else {
      const src = resolveSource();
      onLog(`🔒 ${participant.name}: "${cond.name}" aplicada${src ? ` por ${src.name}` : ""}`,
        { kind: "condition", sourceId: src?.id, sourceName: src?.name, targetId: participant.id, targetName: participant.name, conditionName: cond.name });
    }
    onUpdate({ ...participant, conditions: has ? participant.conditions.filter((c) => c !== condId) : [...participant.conditions, condId] });
  };

  const ic = "w-20 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/30 rounded-lg px-3 py-2 text-amber-950 font-serif text-sm font-bold focus:outline-none focus:border-[rgb(var(--gilt-rgb))] focus:ring-1 focus:ring-[rgb(var(--accent-rgb))]/50 text-center shadow-sm transition-all";

  return (
    <div className={`relative border rounded-sm transition-all duration-300 font-serif overflow-visible ${
      isActive
        ? "bg-[rgb(var(--bg-inset-rgb))] border-[rgb(var(--accent-rgb))] shadow-[0_0_0_1px_rgb(var(--accent-rgb)),0_0_28px_-6px_rgba(var(--accent-rgb),0.6)]"
        : "bg-[rgb(var(--bg-card-rgb))] border-[rgb(var(--gilt-rgb))]/35 shadow-sm hover:shadow-md hover:border-[rgb(var(--gilt-rgb))]/50"
    }`}>
      {isActive && <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[rgb(var(--gilt-rgb))] via-amber-600 to-[rgb(var(--blood-rgb))] rounded-t-sm" />}

      <div className="p-5 md:p-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-4 border-b border-[rgb(var(--gilt-rgb))]/20 pb-4">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <span className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-lg shadow-sm border ${
              isActive ? "bg-[rgb(var(--accent-rgb))] border-[rgb(var(--accent-rgb))] text-white" : "bg-[rgb(var(--bg-inset-rgb))] border-[rgb(var(--gilt-rgb))]/30 text-amber-950/50"
            }`}>{isMonster ? <Skull size={18} aria-hidden="true" /> : <Swords size={18} aria-hidden="true" />}</span>
            <div className="min-w-0">
              <h3 className={`font-display font-bold text-lg md:text-xl leading-tight truncate tracking-wide ${isActive ? "text-heading" : "text-amber-950"}`}>{participant.name}</h3>
              {m && <p className="text-xs text-amber-950/60 font-medium mt-0.5">{m.threat.tipo} <span className="mx-1">•</span> ND {m.threat.nd}</p>}
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[10px] md:text-xs text-amber-950/70 font-bold bg-[rgb(var(--bg-inset-rgb))] px-2.5 py-1.5 rounded-md border border-[rgb(var(--gilt-rgb))]/30 shadow-sm uppercase tracking-widest">INI {participant.initiativeRoll}</span>
            {isMonster && onEdit && (
              <button onClick={onEdit} title="Editar criatura" className="w-8 h-8 flex items-center justify-center rounded-md border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-inset-rgb))] text-amber-950/50 hover:text-heading hover:border-[rgb(var(--accent-rgb))]/50 hover:bg-[rgb(var(--accent-rgb))]/5 transition-all text-sm shadow-sm">✎</button>
            )}
            <button onClick={onRemove} title="Remover" className="w-8 h-8 flex items-center justify-center rounded-md border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-inset-rgb))] text-amber-950/50 hover:text-heading hover:border-[rgb(var(--accent-rgb))]/50 hover:bg-[rgb(var(--accent-rgb))]/5 transition-all text-sm shadow-sm">✕</button>
          </div>
        </div>

        {/* Stats */}
        {m && (
          <div className="flex flex-wrap gap-x-4 gap-y-1 mb-4 text-xs font-bold bg-[rgb(var(--bg-inset-rgb))]/50 p-3 rounded border border-[rgb(var(--gilt-rgb))]/20">
            <span className="text-amber-950/50 uppercase tracking-widest text-[10px]">DEF <span className="text-heading text-xs ml-0.5">{m.threat.defesa}</span></span>
            <span className="text-amber-950/50 uppercase tracking-widest text-[10px]">Fort <span className="text-heading text-xs ml-0.5">+{m.threat.fort}</span></span>
            <span className="text-amber-950/50 uppercase tracking-widest text-[10px]">Ref <span className="text-heading text-xs ml-0.5">+{m.threat.ref}</span></span>
            <span className="text-amber-950/50 uppercase tracking-widest text-[10px]">Von <span className="text-heading text-xs ml-0.5">+{m.threat.von}</span></span>
            {m.threat.percepcao > 0 && <span className="text-amber-950/50 uppercase tracking-widest text-[10px]">Percepção <span className="text-heading text-xs ml-0.5">+{m.threat.percepcao}</span></span>}
            <span className="text-amber-950/50 uppercase tracking-widest text-[10px]">Desl. <span className="text-heading text-xs ml-0.5">{m.threat.deslocamento}</span></span>
            {m.threat.resistenciaDano && <span className="text-amber-950/50 uppercase tracking-widest text-[10px]">Vantagens <span className="text-amber-950/80 text-xs ml-0.5 normal-case">{m.threat.resistenciaDano}</span></span>}
          </div>
        )}

        {/* Barras PV / PM */}
        {(m || playerHasHp || playerHasMp) && (
          <div className="space-y-3 mb-5">
            {(m || playerHasHp) && (
              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5 uppercase tracking-widest">
                  <span className="text-amber-950/50 text-[10px]">Pontos de Vida</span>
                  <span className={(m ? m.pvCurrent : p!.pvCurrent ?? 0) === 0 ? "text-heading font-black" : "text-amber-950/80"}>
                    {m ? `${m.pvCurrent} / ${m.pvMax}` : `${p!.pvCurrent ?? 0} / ${p!.pvMax}`}
                    {(m ? m.pvCurrent : p!.pvCurrent ?? 0) === 0 ? " — INCAPACITADO" : ""}
                  </span>
                </div>
                <div className="h-3 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/20 rounded-full overflow-hidden shadow-inner">
                  <div className={`h-full rounded-full transition-all duration-500 ${pvColor}`} style={{ width: `${pvPct}%` }} />
                </div>
              </div>
            )}
            {((m && m.pmMax > 0) || playerHasMp) && (
              <div>
                <div className="flex justify-between text-xs font-bold mb-1.5 uppercase tracking-widest">
                  <span className="text-blue-500/60 text-[10px]">Pontos de Mana</span>
                  <span className="text-blue-500/80">{m ? `${m.pmCurrent} / ${m.pmMax}` : `${p!.pmCurrent ?? 0} / ${p!.pmMax}`}</span>
                </div>
                <div className="h-2.5 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/20 rounded-full overflow-hidden shadow-inner">
                  <div className="h-full rounded-full bg-blue-700 transition-all duration-500" style={{ width: `${pmPct}%` }} />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Condições ativas */}
        {participant.conditions.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {participant.conditions.map((cid) => (
              <ConditionTag key={cid} conditionId={cid} onRemove={() => toggleCondition(cid)} />
            ))}
          </div>
        )}

        {/* Complicações do jogador */}
        {p && (p.complicacao || (p.complicacoesIdade && p.complicacoesIdade.length > 0)) && (
          <div className="mb-4">
            <p className="text-[10px] uppercase tracking-widest text-amber-950/40 font-bold mb-2 flex items-center gap-1"><span className="text-[8px] text-[rgb(var(--gilt-rgb))]">◆</span> Complicações</p>
            <div className="flex flex-wrap gap-2">
              {p.complicacao && (() => {
                const c = allComplications.find((x) => x.id === p.complicacao);
                return c ? <ComplicationTag name={c.name} description={c.description} category={c.efeito} /> : null;
              })()}
              {(p.complicacoesIdade ?? []).map((n) => {
                const a = ageComplications.find((x) => x.name === n);
                return a ? <ComplicationTag key={n} name={a.name} description={a.effect} category="Idade" /> : null;
              })}
            </div>
          </div>
        )}

        {/* Dano / Cura / Condição */}
        {(m || playerHasHp) && (
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <div className="flex items-center gap-2">
              <input type="number" min="0" placeholder="0" value={dmgInput}
                onChange={(e) => setDmgInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && applyDamage()}
                className={ic} />
              <button onClick={applyDamage} className="px-4 py-2 rpg-btn-blood rounded-lg text-xs uppercase tracking-widest font-black transition-all shadow-sm">Dano</button>
            </div>
            <div className="flex items-center gap-2">
              <input type="number" min="0" placeholder="0" value={healInput}
                onChange={(e) => setHealInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && applyHeal()}
                className={ic} />
              <button onClick={applyHeal} className="px-4 py-2 bg-emerald-700 text-white rounded-lg text-xs uppercase tracking-widest font-black hover:bg-emerald-800 transition-all shadow-sm">Curar</button>
            </div>
            <button
              onClick={() => setShowCondSelector((v) => !v)}
              className={`px-4 py-2 rounded-lg border text-xs uppercase tracking-widest font-bold transition-all shadow-sm ${
                showCondSelector ? "border-[rgb(var(--accent-rgb))]/50 bg-[rgb(var(--accent-rgb))]/10 text-heading" : "bg-[rgb(var(--bg-inset-rgb))] border-[rgb(var(--gilt-rgb))]/30 text-amber-950/60 hover:border-[rgb(var(--gilt-rgb))]/60 hover:text-amber-950"
              }`}
            >{showCondSelector ? "▲ Ocultar" : "+ Condição"}</button>
            {sourceSelect}
          </div>
        )}

        {/* Controles de PM (monstros com PM, ou jogadores com PM preenchido) */}
        {((m && m.pmMax > 0) || playerHasMp) && (
          <div className="flex items-center gap-3 mb-4">
            <span className="text-[10px] uppercase tracking-widest text-blue-500/60 font-bold">PM</span>
            <div className="flex items-center gap-1.5">
              <input type="number" min="0" placeholder="0" value={pmInput}
                onChange={(e) => setPmInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") spendPm(); }}
                className="w-16 bg-[rgb(var(--bg-inset-rgb))] border border-blue-800/20 rounded-lg px-2 py-1.5 text-amber-950 font-serif text-sm font-bold focus:outline-none focus:border-blue-700/50 text-center shadow-sm transition-all" />
              <button onClick={spendPm} className="px-3 py-1.5 bg-blue-800 text-white rounded-lg text-xs uppercase tracking-widest font-black hover:bg-blue-900 transition-all shadow-sm">−PM</button>
              <button onClick={restorePm} className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs uppercase tracking-widest font-black hover:bg-blue-700 transition-all shadow-sm">+PM</button>
            </div>
          </div>
        )}

        {!m && !playerHasHp && !playerHasMp && (
          <div className="mb-2">
            <button
              onClick={() => setShowCondSelector((v) => !v)}
              className={`px-4 py-2 rounded-lg border text-xs uppercase tracking-widest font-bold transition-all shadow-sm ${
                showCondSelector ? "border-[rgb(var(--accent-rgb))]/50 bg-[rgb(var(--accent-rgb))]/10 text-heading" : "bg-[rgb(var(--bg-inset-rgb))] border-[rgb(var(--gilt-rgb))]/30 text-amber-950/60 hover:border-[rgb(var(--gilt-rgb))]/60 hover:text-amber-950"
              }`}
            >{showCondSelector ? "▲ Ocultar" : "+ Condição"}</button>
          </div>
        )}

        {showCondSelector && (
          <>
            {!(m || playerHasHp) && <div className="mt-3">{sourceSelect}</div>}
            <ConditionSelector active={participant.conditions} onToggle={toggleCondition} />
          </>
        )}

        {/* Ataques */}
        {m && (m.threat.ataqueCorpoACorpo || m.threat.ataqueDistancia) && (
          <div className="border-t border-[rgb(var(--gilt-rgb))]/20 pt-4 mt-4">
            <p className="text-[10px] uppercase tracking-widest text-amber-950/40 font-bold mb-2 flex items-center gap-1"><span className="text-[8px] text-[rgb(var(--gilt-rgb))]">◆</span> Ataques</p>
            <div className="space-y-1.5">
              {m.threat.ataqueCorpoACorpo && <p className="text-sm text-amber-950/80 font-medium"><span className="text-heading font-bold text-xs uppercase tracking-widest">Corpo-a-corpo: </span>{m.threat.ataqueCorpoACorpo}</p>}
              {m.threat.ataqueDistancia && <p className="text-sm text-amber-950/80 font-medium"><span className="text-heading font-bold text-xs uppercase tracking-widest">Distância: </span>{m.threat.ataqueDistancia}</p>}
            </div>
          </div>
        )}

        {/* Habilidades */}
        {m && m.threat.habilidades.length > 0 && (
          <div className="border-t border-[rgb(var(--gilt-rgb))]/20 pt-4 mt-4">
            <p className="text-[10px] uppercase tracking-widest text-amber-950/40 font-bold mb-3 flex items-center gap-1"><span className="text-[8px] text-[rgb(var(--gilt-rgb))]">◆</span> Habilidades</p>
            <div className="space-y-3">
              {m.threat.habilidades.map((hab, i) => {
                const cost = extractPmCost(hab);
                const title = getHabilityTitle(hab);
                const canUse = cost === null || m.pmCurrent >= cost;
                const rest = hab.replace(title, "").replace(/^[\s:]+|^\.\s*/, "").trim();
                return (
                  <div key={i} className="flex items-start gap-3 group bg-[rgb(var(--bg-inset-rgb))]/50 p-2.5 rounded border border-[rgb(var(--gilt-rgb))]/15 hover:border-[rgb(var(--gilt-rgb))]/30 transition-colors">
                    <button
                      onClick={() => useAbility(hab)}
                      disabled={cost !== null && !canUse}
                      className={`shrink-0 mt-0.5 px-3 py-1.5 rounded-lg text-[10px] uppercase tracking-widest font-black border transition-all shadow-sm ${
                        cost !== null
                          ? canUse
                            ? "bg-blue-700/10 border-blue-700/30 text-blue-500 hover:bg-blue-700/20 hover:border-blue-700/50 cursor-pointer"
                            : "bg-[rgb(var(--bg-card-rgb))] border-[rgb(var(--gilt-rgb))]/20 text-amber-950/30 cursor-not-allowed"
                          : "bg-[rgb(var(--bg-inset-rgb))] border-[rgb(var(--gilt-rgb))]/30 text-amber-950/60 hover:border-[rgb(var(--accent-rgb))]/50 hover:text-heading cursor-pointer"
                      }`}
                    >{cost !== null ? `−${cost} PM` : "Usar"}</button>
                    <div className="flex-1 min-w-0 pt-0.5">
                      <p className="text-sm text-heading font-bold leading-snug">{title}</p>
                      {rest && <p className="text-xs text-amber-950/70 font-medium leading-relaxed mt-1">{rest}</p>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Perícias */}
        {m && m.threat.pericias.length > 0 && (
          <div className="border-t border-[rgb(var(--gilt-rgb))]/20 pt-4 mt-4">
            <p className="text-[10px] uppercase tracking-widest text-amber-950/40 font-bold mb-1.5 flex items-center gap-1"><span className="text-[8px] text-[rgb(var(--gilt-rgb))]">◆</span> Perícias</p>
            <p className="text-xs text-amber-950/70 font-bold leading-relaxed">{m.threat.pericias.join(" · ")}</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Formulário de Monstro Personalizado (manual, rápido) ────────────────────

function CustomMonsterForm({ onAdd, onOpenWizard }: { onAdd: (m: MonsterParticipant) => void; onOpenWizard: () => void }) {
  const [open, setOpen] = useState(false);
  const [t, setT] = useState<Threat>(blankThreat());
  const [ini, setIni] = useState(0);

  const fc = "w-full bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/30 rounded-lg px-3 py-2 text-amber-950 font-serif text-sm focus:outline-none focus:border-[rgb(var(--gilt-rgb))] focus:ring-1 focus:ring-[rgb(var(--accent-rgb))]/50 transition-all shadow-sm";
  const lc = "text-[10px] uppercase tracking-widest text-amber-950/60 font-bold mb-1 block";

  const handleAdd = () => {
    if (!t.name.trim()) return;
    onAdd({
      id: uid(), name: t.name.trim(), type: "monster", initiativeRoll: ini,
      threat: { ...t, id: uid() },
      pvMax: t.pv, pvCurrent: t.pv,
      pmMax: t.pm ?? 0, pmCurrent: t.pm ?? 0,
      conditions: [],
    });
    setT(blankThreat()); setIni(0); setOpen(false);
  };

  if (!open) {
    return (
      <div className="flex gap-2 mt-2">
        <button onClick={onOpenWizard}
          className="flex-1 py-3 border border-[rgb(var(--accent-rgb))]/40 text-heading bg-[rgb(var(--accent-rgb))]/5 rounded text-xs uppercase tracking-widest font-bold hover:border-[rgb(var(--accent-rgb))]/60 hover:bg-[rgb(var(--accent-rgb))]/10 transition-all flex items-center justify-center gap-2">
          <WandSparkles size={16} aria-hidden="true" /> Assistente Guiado
        </button>
        <button onClick={() => setOpen(true)}
          className="flex-1 py-3 border border-dashed border-[rgb(var(--gilt-rgb))]/40 text-amber-950/60 bg-[rgb(var(--bg-inset-rgb))]/50 rounded text-xs uppercase tracking-widest font-bold hover:border-[rgb(var(--gilt-rgb))]/60 hover:text-amber-950 hover:bg-[rgb(var(--bg-inset-rgb))] transition-all">
          + Manual Rápido
        </button>
      </div>
    );
  }

  return (
    <div className="mt-4 bg-[rgb(var(--bg-card-rgb))] border border-[rgb(var(--gilt-rgb))]/30 rounded p-5 shadow-sm space-y-4 font-serif">
      <div className="flex items-center justify-between border-b border-[rgb(var(--gilt-rgb))]/20 pb-3 mb-2">
        <p className="text-base font-bold text-heading tracking-wide flex items-center gap-2"><Skull size={16} aria-hidden="true" /> Novo Monstro (Manual)</p>
        <button onClick={() => setOpen(false)} className="text-amber-950/40 hover:text-heading text-xl leading-none transition-colors">✕</button>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="col-span-2"><label className={lc}>Nome *</label><input className={fc} placeholder="Nome do monstro" value={t.name} onChange={(e) => setT({ ...t, name: e.target.value })} /></div>
        <div><label className={lc}>Tipo</label><input className={fc} placeholder="Ex: Monstro" value={t.tipo} onChange={(e) => setT({ ...t, tipo: e.target.value })} /></div>
        <div><label className={lc}>ND</label><input className={fc} placeholder="1" value={t.nd} onChange={(e) => setT({ ...t, nd: e.target.value })} /></div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div><label className={lc}>PV</label><input type="number" className={fc} value={t.pv} onChange={(e) => setT({ ...t, pv: Number(e.target.value) })} /></div>
        <div><label className={lc}>PM</label><input type="number" className={fc} value={t.pm ?? 0} onChange={(e) => setT({ ...t, pm: Number(e.target.value) })} /></div>
        <div><label className={lc}>Defesa</label><input type="number" className={fc} value={t.defesa} onChange={(e) => setT({ ...t, defesa: Number(e.target.value) })} /></div>
      </div>
      <div className="grid grid-cols-4 gap-3">
        <div><label className={lc}>Inic.</label><input type="number" className={fc} value={t.iniciativa} onChange={(e) => setT({ ...t, iniciativa: Number(e.target.value) })} /></div>
        <div><label className={lc}>Fort</label><input type="number" className={fc} value={t.fort} onChange={(e) => setT({ ...t, fort: Number(e.target.value) })} /></div>
        <div><label className={lc}>Ref</label><input type="number" className={fc} value={t.ref} onChange={(e) => setT({ ...t, ref: Number(e.target.value) })} /></div>
        <div><label className={lc}>Von</label><input type="number" className={fc} value={t.von} onChange={(e) => setT({ ...t, von: Number(e.target.value) })} /></div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div><label className={lc}>Desloc.</label><input className={fc} placeholder="9m" value={t.deslocamento} onChange={(e) => setT({ ...t, deslocamento: e.target.value })} /></div>
        <div><label className={lc}>Inic. Rolada</label><input type="number" className={fc} value={ini} onChange={(e) => setIni(Number(e.target.value))} /></div>
      </div>
      <div><label className={lc}>Ataque Corpo a Corpo</label><input className={fc} placeholder="Ex: +5 (1d8+3 de dano)" value={t.ataqueCorpoACorpo ?? ""} onChange={(e) => setT({ ...t, ataqueCorpoACorpo: e.target.value })} /></div>
      <div><label className={lc}>Ataque à Distância</label><input className={fc} placeholder="Ex: +3 (1d6+1 de dano)" value={t.ataqueDistancia ?? ""} onChange={(e) => setT({ ...t, ataqueDistancia: e.target.value })} /></div>
      <div>
        <label className={lc}>Habilidades (uma por linha — use "(X PM)" para custo)</label>
        <textarea className={`${fc} min-h-[90px] resize-y`}
          placeholder={"Garras Venenosas. O alvo deve fazer Fort CD 15 ou fica envenenado.\nUivo Aterrorizante (2 PM). Todos a 9m ficam abalados."}
          value={t.habilidades.join("\n")}
          onChange={(e) => setT({ ...t, habilidades: e.target.value.split("\n") })}
        />
      </div>
      <button onClick={handleAdd} disabled={!t.name.trim()}
        className="w-full py-3 mt-2 rpg-btn-blood rounded font-bold uppercase tracking-widest text-xs transition-all shadow-md disabled:opacity-40 disabled:hover:translate-y-0 disabled:cursor-not-allowed">
        Adicionar ao Combate
      </button>
    </div>
  );
}

// ─── Seletor de Criaturas ─────────────────────────────────────────────────────

function CreatureSelector({ quantities, onChangeQuantity, extra = [], onAdjust }: {
  quantities: Map<string, number>;
  onChangeQuantity: (id: string, delta: number) => void;
  extra?: Threat[];
  onAdjust: (threat: Threat) => void;
}) {
  const [search, setSearch] = useState("");
  const allEntries = [...allThreats, ...extra];
  const filtered = allEntries
    .filter((t) => t.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));

  return (
    <div className="flex flex-col gap-3 font-serif mt-2">
      <input type="text" placeholder="Buscar criatura na biblioteca..." value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full px-4 py-2.5 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/30 rounded text-amber-950 placeholder-amber-900/40 focus:outline-none focus:border-[rgb(var(--gilt-rgb))] focus:ring-1 focus:ring-[rgb(var(--accent-rgb))]/50 text-sm transition-all shadow-sm"
      />
      <div className="h-72 overflow-y-auto space-y-1.5 pr-2 custom-scrollbar border border-[rgb(var(--gilt-rgb))]/20 p-2 rounded bg-[rgb(var(--bg-card-rgb))]/50">
        {filtered.map((t, i) => {
          const qty = quantities.get(t.id) ?? 0;
          return (
            <div key={`${t.id}-${i}`}
              className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg border transition-all text-sm shadow-sm ${
                qty > 0
                  ? "bg-[rgb(var(--accent-rgb))]/10 border-[rgb(var(--accent-rgb))]/50 text-heading"
                  : "bg-[rgb(var(--bg-inset-rgb))] border-[rgb(var(--gilt-rgb))]/20 text-amber-950/85 hover:border-[rgb(var(--gilt-rgb))]/40 hover:bg-[rgb(var(--bg-rgb))]"
              }`}
            >
              <span className="font-bold flex-1 truncate min-w-0">{t.name}</span>
              <div className="flex items-center gap-1.5 shrink-0">
                {extra.some((e) => e.id === t.id) && (
                  <span className="text-[9px] font-bold uppercase tracking-widest text-emerald-500 bg-emerald-700/15 border border-emerald-700/30 px-1.5 py-0.5 rounded">xlsx</span>
                )}
                <span className="text-[10px] font-bold uppercase tracking-widest text-amber-950/50 bg-[rgb(var(--bg-card-rgb))] px-2 py-0.5 rounded">ND {t.nd}</span>
                <button onClick={() => onAdjust(t)} title="Ajustar de forma guiada"
                  className="w-6 h-6 flex items-center justify-center rounded-md border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-inset-rgb))] text-amber-950/40 hover:text-heading hover:border-[rgb(var(--accent-rgb))]/50 transition-all text-xs">
                  <WandSparkles size={13} aria-hidden="true" />
                </button>
                <div className="flex items-center gap-1 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/30 rounded-md overflow-hidden">
                  <button onClick={() => onChangeQuantity(t.id, -1)} disabled={qty === 0}
                    className="w-6 h-6 flex items-center justify-center text-amber-950/60 hover:text-heading hover:bg-[rgb(var(--accent-rgb))]/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all text-sm font-bold">−</button>
                  <span className={`w-6 text-center text-xs font-black ${qty > 0 ? "text-heading" : "text-amber-950/30"}`}>{qty}</span>
                  <button onClick={() => onChangeQuantity(t.id, 1)}
                    className="w-6 h-6 flex items-center justify-center text-amber-950/60 hover:text-emerald-700 hover:bg-emerald-700/10 transition-all text-sm font-bold">+</button>
                </div>
              </div>
            </div>
          );
        })}
        {!filtered.length && <p className="text-center text-amber-950/50 italic py-8 text-sm">Nenhuma criatura encontrada.</p>}
      </div>
    </div>
  );
}

// ─── Regras de consulta (texto de data/rules e data/conditions) ─────────────

const COMBAT_RULE_IDS = ["combate-completo", "movimentacao", "situacoes-especiais", "quebrando-objetos"];
const CHAPTERS: RuleChapter[] = [
  ...ruleSections
    .filter((r) => COMBAT_RULE_IDS.includes(r.id))
    .map((r) => ({
      id: r.id,
      chip: r.title,
      title: r.title,
      content: () => <div className="space-y-4 text-[1.0625rem] leading-[1.7] text-amber-950/90 [&_h4]:!text-heading [&_h4]:!border-[rgb(var(--gilt-rgb))]/25">{r.content}</div>,
    })),
  {
    id: "condicoes",
    chip: "Condições",
    title: "Condições",
    content: () => (
      <dl className="grid gap-3 sm:grid-cols-2">
        {allConditions
          .slice()
          .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"))
          .map((c) => (
            <div key={c.id} className="rounded-sm border border-[rgb(var(--gilt-rgb))]/25 bg-[rgb(var(--bg-inset-rgb))]/50 px-4 py-3">
              <dt className="flex flex-wrap items-baseline gap-2">
                <span className={`font-display font-bold ${POSITIVE_CONDITIONS.has(c.id) ? "text-emerald-700 dark:text-emerald-400" : "text-heading"}`}>{c.name}</span>
                {c.efeito && <span className="font-display text-[10px] font-bold uppercase tracking-widest text-amber-950/50">{c.efeito}</span>}
              </dt>
              <dd className="mt-1 whitespace-pre-line text-[0.95rem] leading-[1.6] text-amber-950/85">{c.description}</dd>
            </div>
          ))}
      </dl>
    ),
  },
];
const CHAPTER_IDS = CHAPTERS.map((c) => c.id);

function RulesButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className={`rpg-btn shrink-0 px-4 py-3 text-sm ${FOCUS}`}>
      <OpenBookGlyph className="text-[rgb(var(--gilt-rgb))]" />
      Ler regras
    </button>
  );
}

// ─── Página Principal ─────────────────────────────────────────────────────────

export default function CombatePage() {
  const rules = useRulesModal(CHAPTER_IDS);
  const [phase, setPhase] = useState<CombatPhase>("setup");
  const [threatQuantities, setThreatQuantities] = useState<Map<string, number>>(new Map());
  const [customMonsters, setCustomMonsters] = useState<MonsterParticipant[]>([]);
  const [importedThreats, setImportedThreats] = useState<Threat[]>([]);
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [editingMonster, setEditingMonster] = useState<MonsterParticipant | null>(null);
  const [round, setRound] = useState(1);
  const [activeIndex, setActiveIndex] = useState(0);
  const [log, setLog] = useState<LogEntry[]>([]);
  const [rollValues, setRollValues] = useState<Record<string, number>>({});
  const [newPlayerName, setNewPlayerName] = useState("");
  const [newPlayerIni, setNewPlayerIni] = useState("");
  const [newPlayerPv, setNewPlayerPv] = useState("");
  const [newPlayerPm, setNewPlayerPm] = useState("");
  const [newPlayerComp, setNewPlayerComp] = useState("");
  const [newPlayerAges, setNewPlayerAges] = useState<string[]>([]);
  const [newPlayerOlder, setNewPlayerOlder] = useState(false);
  const [showCompPicker, setShowCompPicker] = useState(false);
  const [importError, setImportError] = useState("");

  const [wizardOpen, setWizardOpen] = useState(false);
  const [wizardMode, setWizardMode] = useState<"create" | "adjust">("create");
  const [wizardBaseThreat, setWizardBaseThreat] = useState<Threat | undefined>(undefined);
  const [encounterGenOpen, setEncounterGenOpen] = useState(false);
  const [treasureModalOpen, setTreasureModalOpen] = useState(false);
  const [treasureSuggestedNd, setTreasureSuggestedNd] = useState<string | undefined>(undefined);
  const [summary, setSummary] = useState<{ entries: LogEntry[]; final: boolean; treasureNd?: string } | null>(null);

  // Reordenação da iniciativa (arrastar)
  const [dragId, setDragId] = useState<string | null>(null);
  const [dragReadyId, setDragReadyId] = useState<string | null>(null);
  const [overId, setOverId] = useState<string | null>(null);

  const activeCardRef = useRef<HTMLDivElement>(null);
  const xlsxInputRef = useRef<HTMLInputElement>(null);

  // Rodada/turno atuais, usados para carimbar cada evento do log
  const stampRef = useRef<{ round: number; owner: string }>({ round: 1, owner: "" });
  stampRef.current = { round, owner: participants[activeIndex]?.name ?? "" };

  useEffect(() => {
    if (phase === "combat" && activeCardRef.current) {
      activeCardRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [activeIndex, phase]);

  const changeThreatQuantity = (id: string, delta: number) => {
    setThreatQuantities((prev) => {
      const next = new Map(prev);
      const current = next.get(id) ?? 0;
      const updated = Math.max(0, current + delta);
      if (updated === 0) next.delete(id);
      else next.set(id, updated);
      return next;
    });
  };

  const addPlayer = () => {
    if (!newPlayerName.trim()) return;
    const pv = newPlayerPv.trim() ? parseInt(newPlayerPv) : undefined;
    const pm = newPlayerPm.trim() ? parseInt(newPlayerPm) : undefined;
    setParticipants((prev) => [...prev, {
      id: uid(), name: newPlayerName.trim(), type: "player",
      initiativeRoll: parseInt(newPlayerIni) || 0, conditions: [],
      pvMax: pv, pvCurrent: pv,
      pmMax: pm, pmCurrent: pm,
      complicacao: newPlayerComp || undefined,
      complicacoesIdade: newPlayerAges.length ? newPlayerAges : undefined,
    }]);
    setNewPlayerName(""); setNewPlayerIni(""); setNewPlayerPv(""); setNewPlayerPm("");
    setNewPlayerComp(""); setNewPlayerAges([]); setNewPlayerOlder(false); setShowCompPicker(false);
  };

  const openCreateWizard = () => {
    setWizardMode("create");
    setWizardBaseThreat(undefined);
    setWizardOpen(true);
  };

  const openAdjustWizard = (threat: Threat) => {
    setWizardMode("adjust");
    setWizardBaseThreat(threat);
    setWizardOpen(true);
  };

  const handleEncounterAccept = (entries: GeneratedEncounterEntry[]) => {
    const newQuantities = new Map(threatQuantities);
    const newlyVisible: Threat[] = [];

    entries.forEach(({ threat, quantity }) => {
      const isFromLibrary = allThreats.some((t) => t.id === threat.id) || importedThreats.some((t) => t.id === threat.id);
      if (isFromLibrary) {
        newQuantities.set(threat.id, (newQuantities.get(threat.id) ?? 0) + quantity);
      } else {
        // Criatura sorteada que ainda não existe na lista (ex: personalizada gerada à parte):
        // torna ela visível na biblioteca como "importada" e já marca a quantidade sorteada.
        newlyVisible.push(threat);
        newQuantities.set(threat.id, (newQuantities.get(threat.id) ?? 0) + quantity);
      }
    });

    if (newlyVisible.length) {
      setImportedThreats((prev) => [...prev, ...newlyVisible]);
    }
    setThreatQuantities(newQuantities);
    setEncounterGenOpen(false);
  };

  const handleWizardComplete = (threat: Threat) => {
    const monster: MonsterParticipant = {
      id: uid(),
      name: threat.name,
      type: "monster",
      initiativeRoll: threat.iniciativa,
      threat,
      pvMax: threat.pv,
      pvCurrent: threat.pv,
      pmMax: threat.pm ?? 0,
      pmCurrent: threat.pm ?? 0,
      conditions: [],
    };
    setCustomMonsters((prev) => [...prev, monster]);
    setWizardOpen(false);
  };

  const exportXlsx = () => {
    const allEntries: Threat[] = [
      ...allThreats,
      ...importedThreats,
      ...customMonsters.map((m) => m.threat),
    ];

    const header = [
      "id","name *","tipo","tamanho","papel","nd",
      "pv *","pm","defesa *","iniciativa","percepcao","deslocamento","resistenciaDano","tesouro",
      "fort *","ref *","von *","description",
      "FOR","DES","CON","INT","SAB","CAR",
      "ataqueCorpoACorpo","ataqueDistancia",
      "habilidades","pericias","equipamentos","origin",
    ];

    const rows = allEntries.map((t) => ({
      "id": t.id,
      "name *": t.name,
      "tipo": t.tipo,
      "tamanho": t.tamanho,
      "papel": t.papel ?? "",
      "nd": t.nd,
      "pv *": t.pv,
      "pm": t.pm ?? 0,
      "defesa *": t.defesa,
      "iniciativa": t.iniciativa,
      "percepcao": t.percepcao,
      "deslocamento": t.deslocamento,
      "resistenciaDano": t.resistenciaDano ?? "",
      "tesouro": t.tesouro,
      "fort *": t.fort,
      "ref *": t.ref,
      "von *": t.von,
      "description": t.description,
      "FOR": String(t.for),
      "DES": String(t.des),
      "CON": String(t.con),
      "INT": String(t.int),
      "SAB": String(t.sab),
      "CAR": String(t.car),
      "ataqueCorpoACorpo": t.ataqueCorpoACorpo ?? "",
      "ataqueDistancia": t.ataqueDistancia ?? "",
      "habilidades": t.habilidades.join("|"),
      "pericias": t.pericias.join("|"),
      "equipamentos": t.equipamentos.join("|"),
      "origin": t.origin ?? "Compêndio",
    }));

    const decorRows = [
      ["\u2694  TORMENTA 20 — Compêndio de Criaturas  ☠"],
      ["Preencha os dados · Habilidades separadas por | (pipe) · PM 0 = sem magias"],
      [],
    ];
    const wsData = [
      ...decorRows,
      header,
      ...rows.map((r) => header.map((k) => (r as any)[k])),
    ];
    const ws = XLSX.utils.aoa_to_sheet(wsData);
    const colWidths = [14,22,18,12,14,8,8,8,8,8,8,14,16,16,8,8,8,30,8,8,8,8,8,8,24,24,40,28,24,16];
    ws["!cols"] = colWidths.map((w) => ({ wch: w }));

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Criaturas");
    XLSX.writeFile(wb, "criaturas_tormenta.xlsx");
  };

  // Consolida as criaturas atualmente montadas para o combate (biblioteca/importadas com
  // quantidade > 0 + personalizadas do assistente), uma entrada por ameaça com sua quantidade total.
  const getCombatListEntries = (): { threat: Threat; quantity: number }[] => {
    const fullLibrary = [...allThreats, ...importedThreats];
    const map = new Map<string, { threat: Threat; quantity: number }>();

    threatQuantities.forEach((qty, id) => {
      if (qty <= 0) return;
      const t = fullLibrary.find((x) => x.id === id);
      if (!t) return;
      map.set(id, { threat: t, quantity: qty });
    });

    customMonsters.forEach((cm) => {
      const existing = map.get(cm.threat.id);
      if (existing) existing.quantity += 1;
      else map.set(cm.threat.id, { threat: cm.threat, quantity: 1 });
    });

    return Array.from(map.values());
  };

  // ── Exportar o encontro atual (as criaturas já selecionadas para o combate) em Excel ──
  // Mesmo modelo usado na importação, com uma coluna extra "quantidade" — pode ser
  // reimportado depois em "Importar Planilha" para recarregar o encontro inteiro.
  const exportEncounterXlsx = () => {
    const entries = getCombatListEntries();
    if (!entries.length) return;

    const header = [
      "id", "name *", "tipo", "tamanho", "papel", "nd", "quantidade",
      "pv *", "pm", "defesa *", "iniciativa", "percepcao", "deslocamento", "resistenciaDano", "tesouro",
      "fort *", "ref *", "von *", "description",
      "FOR", "DES", "CON", "INT", "SAB", "CAR",
      "ataqueCorpoACorpo", "ataqueDistancia",
      "habilidades", "pericias", "equipamentos", "origin",
    ];

    const rows = entries.map(({ threat: t, quantity }) => ({
      "id": t.id,
      "name *": t.name,
      "tipo": t.tipo,
      "tamanho": t.tamanho,
      "papel": t.papel ?? "",
      "nd": t.nd,
      "quantidade": quantity,
      "pv *": t.pv,
      "pm": t.pm ?? 0,
      "defesa *": t.defesa,
      "iniciativa": t.iniciativa,
      "percepcao": t.percepcao,
      "deslocamento": t.deslocamento,
      "resistenciaDano": t.resistenciaDano ?? "",
      "tesouro": t.tesouro,
      "fort *": t.fort,
      "ref *": t.ref,
      "von *": t.von,
      "description": t.description,
      "FOR": String(t.for),
      "DES": String(t.des),
      "CON": String(t.con),
      "INT": String(t.int),
      "SAB": String(t.sab),
      "CAR": String(t.car),
      "ataqueCorpoACorpo": t.ataqueCorpoACorpo ?? "",
      "ataqueDistancia": t.ataqueDistancia ?? "",
      "habilidades": t.habilidades.join("|"),
      "pericias": t.pericias.join("|"),
      "equipamentos": t.equipamentos.join("|"),
      "origin": t.origin ?? "Compêndio",
    }));

    const decorRows = [
      ["\u2694  TORMENTA 20 — Encontro Salvo  ☠"],
      ["Reimporte este arquivo em \"Importar Planilha\" para recarregar o encontro, já com as quantidades."],
      [],
    ];
    const wsData = [
      ...decorRows,
      header,
      ...rows.map((r) => header.map((k) => (r as any)[k])),
    ];
    const ws = XLSX.utils.aoa_to_sheet(wsData);
    const colWidths = [14, 22, 18, 12, 14, 8, 10, 8, 8, 8, 8, 8, 8, 14, 16, 16, 8, 8, 8, 30, 8, 8, 8, 8, 8, 8, 24, 24, 40, 28, 24, 16];
    ws["!cols"] = colWidths.map((w) => ({ wch: w }));

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Encontro");
    const dateSuffix = new Date().toISOString().slice(0, 10);
    XLSX.writeFile(wb, `encontro_tormenta_${dateSuffix}.xlsx`);
  };

  // ── Exportar o encontro atual em PDF, como uma "ficha" com o bloco de estatísticas de cada criatura ──
  const exportEncounterPdf = () => {
    const entries = getCombatListEntries();
    if (!entries.length) return;

    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 15;
    const contentWidth = pageWidth - margin * 2;
    let y = margin;

    const RED: [number, number, number] = [153, 27, 27];
    const DARK: [number, number, number] = [35, 25, 15];
    const GRAY: [number, number, number] = [95, 85, 75];
    const LINE: [number, number, number] = [222, 200, 175];

    const ensureSpace = (needed: number) => {
      if (y + needed > pageHeight - margin) {
        doc.addPage();
        y = margin;
      }
    };

    const addWrapped = (text: string, x: number, maxWidth: number, size: number, color: [number, number, number], bold = false) => {
      doc.setFont("helvetica", bold ? "bold" : "normal");
      doc.setFontSize(size);
      doc.setTextColor(...color);
      const wrapped: string[] = doc.splitTextToSize(text, maxWidth);
      ensureSpace(wrapped.length * (size * 0.42) + 1);
      doc.text(wrapped, x, y);
      y += wrapped.length * (size * 0.42) + 1;
    };

    // ── Capa ──
    doc.setFont("helvetica", "bold");
    doc.setFontSize(24);
    doc.setTextColor(...RED);
    doc.text("Ficha de Encontro", margin, y + 3);
    y += 12;

    const totalQty = entries.reduce((sum, e) => sum + e.quantity, 0);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(...GRAY);
    doc.text(
      `Tormenta 20  ·  ${entries.length} tipo${entries.length > 1 ? "s" : ""} de criatura  ·  ${totalQty} criatura${totalQty > 1 ? "s" : ""} no total  ·  Gerado em ${new Date().toLocaleDateString("pt-BR")}`,
      margin, y
    );
    y += 8;
    doc.setDrawColor(...RED);
    doc.setLineWidth(0.7);
    doc.line(margin, y, pageWidth - margin, y);
    y += 10;

    // ── Um bloco por criatura ──
    entries.forEach(({ threat: t, quantity }) => {
      ensureSpace(26);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(15);
      doc.setTextColor(...RED);
      doc.text(`${t.name}${quantity > 1 ? `   ×${quantity}` : ""}`, margin, y);
      y += 5.5;

      doc.setFont("helvetica", "italic");
      doc.setFontSize(9.5);
      doc.setTextColor(...GRAY);
      doc.text(`${t.tipo} ${t.tamanho}  ·  ${t.papel || "—"}  ·  ND ${t.nd}`, margin, y);
      y += 6;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(...DARK);
      const statsLine = [
        `Defesa ${t.defesa}`,
        `PV ${t.pv}`,
        t.pm ? `PM ${t.pm}` : null,
        `Iniciativa ${t.iniciativa >= 0 ? "+" : ""}${t.iniciativa}`,
        `Percepção ${t.percepcao}`,
        `Desl. ${t.deslocamento}`,
      ].filter(Boolean).join("   ·   ");
      doc.text(statsLine, margin, y);
      y += 5;

      const savesLine = `Fort +${t.fort}   Ref +${t.ref}   Von +${t.von}` + (t.resistenciaDano ? `   ·   ${t.resistenciaDano}` : "");
      doc.text(savesLine, margin, y);
      y += 5;

      doc.text(`FOR ${t.for}   DES ${t.des}   CON ${t.con}   INT ${t.int}   SAB ${t.sab}   CAR ${t.car}`, margin, y);
      y += 6.5;

      if (t.ataqueCorpoACorpo) addWrapped(`Corpo a Corpo: ${t.ataqueCorpoACorpo}`, margin, contentWidth, 8.5, DARK);
      if (t.ataqueDistancia) addWrapped(`À Distância: ${t.ataqueDistancia}`, margin, contentWidth, 8.5, DARK);
      if (t.ataqueCorpoACorpo || t.ataqueDistancia) y += 1;

      if (t.habilidades.length) {
        ensureSpace(6);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(8.5);
        doc.setTextColor(...RED);
        doc.text("Habilidades", margin, y);
        y += 4.5;
        t.habilidades.forEach((h) => addWrapped(`•  ${h}`, margin + 1.5, contentWidth - 1.5, 8.5, DARK));
        y += 1;
      }

      if (t.pericias.length) addWrapped(`Perícias: ${t.pericias.join(", ")}`, margin, contentWidth, 8.5, DARK);
      if (t.equipamentos.length) addWrapped(`Equipamentos: ${t.equipamentos.join(", ")}`, margin, contentWidth, 8.5, DARK);
      if (t.tesouro && t.tesouro !== "Nenhum") addWrapped(`Tesouro: ${t.tesouro}`, margin, contentWidth, 8.5, DARK);
      if (t.description) addWrapped(t.description, margin, contentWidth, 8.5, GRAY);

      y += 3;
      ensureSpace(4);
      doc.setDrawColor(...LINE);
      doc.setLineWidth(0.3);
      doc.line(margin, y, pageWidth - margin, y);
      y += 8;
    });

    const dateSuffix = new Date().toISOString().slice(0, 10);
    doc.save(`ficha_encontro_${dateSuffix}.pdf`);
  };

  const handleXlsxImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError("");
    try {
      const { threats, quantities } = await parseXlsxThreats(file);
      if (!threats.length) { setImportError("Nenhuma criatura encontrada na planilha."); return; }
      setImportedThreats(threats);
      setThreatQuantities((prev) => {
        const next = new Map(prev);
        threats.forEach((t) => {
          if (quantities.has(t.id)) next.set(t.id, quantities.get(t.id)!);
          else if (!next.has(t.id)) next.set(t.id, 1);
        });
        return next;
      });
    } catch {
      setImportError("Erro ao ler o arquivo. Use o modelo oficial.");
    }
    e.target.value = "";
  };

  const goToRolling = () => {
    const fullLibrary = [...allThreats, ...importedThreats];
    const libraryMonsters: MonsterParticipant[] = [];
    threatQuantities.forEach((qty, id) => {
      const t = fullLibrary.find((x) => x.id === id);
      if (!t) return;
      for (let i = 0; i < qty; i++) {
        libraryMonsters.push({
          id: uid(), name: t.name, type: "monster", initiativeRoll: t.iniciativa,
          threat: t, pvMax: t.pv, pvCurrent: t.pv, pmMax: t.pm ?? 0, pmCurrent: t.pm ?? 0, conditions: [],
        });
      }
    });
    const all: Participant[] = numberDuplicateNames([...participants, ...libraryMonsters, ...customMonsters]);
    setParticipants(all);
    const rolls: Record<string, number> = {};
    all.forEach((p) => { rolls[p.id] = p.type === "monster" ? (p as MonsterParticipant).threat.iniciativa : (p as PlayerParticipant).initiativeRoll; });
    setRollValues(rolls);
    setPhase("rolling");
  };

  const startCombat = () => {
    const updated = participants.map((p) => ({ ...p, initiativeRoll: rollValues[p.id] ?? 0 }));
    const sorted = [...updated].sort((a, b) => b.initiativeRoll - a.initiativeRoll);
    setParticipants(sorted); setRound(1); setActiveIndex(0);
    setLog([{ id: uid(), text: `⚔ Combate iniciado — Rodada 1. Turno de ${sorted[0].name}.`, round: 1, turnOwner: sorted[0].name, meta: { kind: "info" } }]);
    setPhase("combat");
  };

  const nextTurn = () => {
    const next = (activeIndex + 1) % participants.length;
    const newRound = next === 0 ? round + 1 : round;
    const stamp = { round: newRound, owner: participants[next].name };
    if (next === 0) addLog(`━━━ Rodada ${newRound} ━━━`, { kind: "turn" }, stamp);
    addLog(`▶ Turno de ${participants[next].name}`, { kind: "turn" }, stamp);
    setActiveIndex(next); setRound(newRound);
  };

  const addLog = (msg: string, meta?: LogMeta, stamp?: { round: number; owner: string }) =>
    setLog((prev) => [
      { id: uid(), text: msg, round: stamp?.round ?? stampRef.current.round, turnOwner: stamp?.owner ?? stampRef.current.owner, meta },
      ...prev,
    ]);

  // Move um participante na ordem de iniciativa (arrastar ou setas)
  const reorderParticipant = (from: number, to: number) => {
    if (from === to || from < 0 || to < 0 || from >= participants.length || to >= participants.length) return;
    const moved = participants[from];
    const activeId = participants[activeIndex]?.id;
    const next = [...participants];
    next.splice(from, 1);
    next.splice(to, 0, moved);

    let newActive = activeIndex;
    if (moved.id !== activeId) {
      // outro participante mudou de lugar: o turno continua com quem estava agindo
      newActive = Math.max(0, next.findIndex((x) => x.id === activeId));
    } else if (to < from) {
      // quem está agindo foi adiantado: continua sendo o turno dele
      newActive = to;
    }
    // se quem está agindo foi atrasado, o turno passa para quem ocupa agora a posição atual

    const neighbor = to > from ? next[to - 1] : next[to + 1];
    addLog(`↕ ${moved.name} ${to > from ? "passou para depois de" : "passou para antes de"} ${neighbor?.name ?? "—"}`, { kind: "info" });
    setParticipants(next);
    setActiveIndex(newActive);
    if (moved.id === activeId && to > from) {
      addLog(`▶ Turno de ${next[newActive].name}`, { kind: "turn" }, { round, owner: next[newActive].name });
    }
  };

  const moveParticipantTo = (draggedId: string, targetId: string) => {
    const from = participants.findIndex((x) => x.id === draggedId);
    const to = participants.findIndex((x) => x.id === targetId);
    reorderParticipant(from, to);
  };
  const updateParticipant = (updated: Participant) => setParticipants((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));

  const removeParticipant = (id: string) => {
    const p = participants.find((x) => x.id === id);
    if (p) addLog(`🚫 ${p.name} removido do combate`);
    setParticipants((prev) => { const next = prev.filter((x) => x.id !== id); setActiveIndex((ai) => Math.min(ai, Math.max(0, next.length - 1))); return next; });
  };

  const saveEditedMonster = (updated: MonsterParticipant) => {
    // Só renomeia se o nome-base mudou; assim "Goblin 2" não volta a ser "Goblin" ao editar outros campos
    const prev = participants.find((x) => x.id === updated.id);
    const baseNameChanged = !prev || prev.type !== "monster" || prev.threat.name !== updated.threat.name;
    const synced: MonsterParticipant = { ...updated, name: baseNameChanged ? updated.threat.name : (prev as MonsterParticipant).name };
    setParticipants((prev) => prev.map((p) => (p.id === synced.id ? synced : p)));
    addLog(`✎ ${synced.name} editado`);
  };

  const endCombat = () => {
    if (!confirm("Encerrar o combate?")) return;

    // Determina o ND mais alto entre as criaturas do combate, para sugerir no tesouro
    const monsterThreats = participants
      .filter((p) => p.type === "monster")
      .map((p) => (p as MonsterParticipant).threat.nd);
    const highestNd = monsterThreats.length
      ? monsterThreats.reduce((max, nd) => (ndOrderValue(nd) > ndOrderValue(max) ? nd : max), monsterThreats[0])
      : undefined;

    const finalEntries = log;

    setParticipants([]); setCustomMonsters([]); setImportedThreats([]);
    setThreatQuantities(new Map()); setRound(1); setActiveIndex(0); setLog([]);
    setPhase("setup");

    if (finalEntries.length > 1) {
      // Mostra o resumo (e permite baixar o log); o tesouro abre ao fechar
      setSummary({ entries: finalEntries, final: true, treasureNd: highestNd });
    } else if (highestNd) {
      setTreasureSuggestedNd(highestNd);
      setTreasureModalOpen(true);
    }
  };

  const closeSummary = () => {
    const s = summary;
    setSummary(null);
    if (s?.final && s.treasureNd) {
      setTreasureSuggestedNd(s.treasureNd);
      setTreasureModalOpen(true);
    }
  };

  const playersAdded = participants.filter((p) => p.type === "player");
  const totalThreatQuantity = Array.from(threatQuantities.values()).reduce((sum, q) => sum + q, 0);

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-rgb))] text-amber-950 font-serif selection:bg-amber-800 selection:text-amber-50 relative overflow-x-hidden bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[rgb(var(--bg-rgb))] to-[rgb(var(--bg-edge-rgb))]">
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(var(--bg-rgb),0.15)_100%)]" />

      {/* Cabeçalho: Início / Ameaças / Combate */}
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
              <Link href="/ameacas" className="text-amber-950/70 hover:text-amber-950 transition-colors">Ameaças</Link>
              <span className="text-[rgb(var(--gilt-rgb))]/60" aria-hidden="true">/</span>
              <span className="text-heading" aria-current="page">Combate</span>
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="relative z-10 w-full max-w-screen-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12 pb-24">

        {/* ── SETUP ─────────────────────────────────────────────── */}
        {phase === "setup" && (
          <div className="max-w-7xl mx-auto">
            <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <PageTitle>Preparar Combate</PageTitle>
                <p className="-mt-4 text-amber-950/80 text-lg leading-relaxed max-w-3xl">Adicione os jogadores e selecione as criaturas. A lista à direita mostra tudo que já foi incluído.</p>
              </div>
              <RulesButton onClick={rules.openRules} />
            </div>

            <div className="grid lg:grid-cols-[1fr_380px] gap-8 items-start">

              {/* ── COLUNA ESQUERDA: formulários de adição ───────────────── */}
              <div className="space-y-8 min-w-0">

                {/* Jogadores */}
                <div className="card-grain bg-[rgb(var(--bg-card-rgb))] border border-[rgb(var(--gilt-rgb))]/30 rounded-sm p-5 md:p-7 shadow-sm">
                  <h3 className="font-display text-2xl font-bold text-heading mb-2 tracking-wide flex items-center gap-3">
                    <Swords size={22} className="text-[rgb(var(--gilt-rgb))]" aria-hidden="true" /> Jogadores
                  </h3>
                  <p className="text-sm text-amber-950/60 italic mb-6 border-b border-[rgb(var(--gilt-rgb))]/20 pb-4 font-medium">Nome e iniciativa obrigatórios. PV e PM são opcionais — preencha se quiser controlar dano/cura e mana dos jogadores também.</p>
                  <div className="grid sm:grid-cols-4 gap-3">
                    <div className="sm:col-span-1">
                      <label className="text-[10px] uppercase tracking-widest text-amber-950/60 font-bold mb-1 block">Nome</label>
                      <input type="text" placeholder="Ex: Khalmyr" value={newPlayerName}
                        onChange={(e) => setNewPlayerName(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && addPlayer()}
                        className="w-full px-4 py-2.5 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/30 rounded text-amber-950 placeholder-amber-900/40 font-serif text-sm focus:outline-none focus:border-[rgb(var(--gilt-rgb))] focus:ring-1 focus:ring-[rgb(var(--accent-rgb))]/50 transition-all shadow-sm"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-amber-950/60 font-bold mb-1 block">Iniciativa</label>
                      <input type="number" placeholder="d20 + Bônus" value={newPlayerIni}
                        onChange={(e) => setNewPlayerIni(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && addPlayer()}
                        className="w-full px-4 py-2.5 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/30 rounded text-amber-950 placeholder-amber-900/40 font-serif text-sm focus:outline-none focus:border-[rgb(var(--gilt-rgb))] focus:ring-1 focus:ring-[rgb(var(--accent-rgb))]/50 transition-all shadow-sm"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-amber-950/60 font-bold mb-1 block">PV (opcional)</label>
                      <input type="number" placeholder="Ex: 32" value={newPlayerPv}
                        onChange={(e) => setNewPlayerPv(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && addPlayer()}
                        className="w-full px-4 py-2.5 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/30 rounded text-amber-950 placeholder-amber-900/40 font-serif text-sm focus:outline-none focus:border-[rgb(var(--gilt-rgb))] focus:ring-1 focus:ring-[rgb(var(--accent-rgb))]/50 transition-all shadow-sm"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-amber-950/60 font-bold mb-1 block">PM (opcional)</label>
                      <input type="number" placeholder="Ex: 18" value={newPlayerPm}
                        onChange={(e) => setNewPlayerPm(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && addPlayer()}
                        className="w-full px-4 py-2.5 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/30 rounded text-amber-950 placeholder-amber-900/40 font-serif text-sm focus:outline-none focus:border-[rgb(var(--gilt-rgb))] focus:ring-1 focus:ring-[rgb(var(--accent-rgb))]/50 transition-all shadow-sm"
                      />
                    </div>
                  </div>
                  <div className="mt-4">
                    <button
                      onClick={() => setShowCompPicker((v) => !v)}
                      className={`px-4 py-2 rounded-lg border text-xs uppercase tracking-widest font-bold transition-all shadow-sm ${
                        showCompPicker ? "border-[rgb(var(--accent-rgb))]/50 bg-[rgb(var(--accent-rgb))]/10 text-heading" : "bg-[rgb(var(--bg-inset-rgb))] border-[rgb(var(--gilt-rgb))]/30 text-amber-950/60 hover:border-[rgb(var(--gilt-rgb))]/60 hover:text-amber-950"
                      }`}
                    >{showCompPicker ? "▲ Ocultar complicações" : "+ Complicações (opcional)"}</button>
                    {!showCompPicker && (newPlayerComp || newPlayerAges.length > 0) && (
                      <p className="mt-2 text-xs text-amber-950/70 font-medium">
                        {[allComplications.find((c) => c.id === newPlayerComp)?.name, ...newPlayerAges].filter(Boolean).join(" · ")}
                      </p>
                    )}
                    {showCompPicker && (
                      <ComplicationPicker
                        general={newPlayerComp}
                        ages={newPlayerAges}
                        older={newPlayerOlder}
                        onGeneral={setNewPlayerComp}
                        onAges={setNewPlayerAges}
                        onOlder={setNewPlayerOlder}
                      />
                    )}
                  </div>
                  <button onClick={addPlayer} className="w-full py-3 mt-4 bg-[rgb(var(--bg-inset-rgb))] text-amber-950/70 border border-[rgb(var(--gilt-rgb))]/30 rounded font-bold text-xs uppercase tracking-widest hover:border-[rgb(var(--accent-rgb))]/50 hover:text-heading hover:bg-[rgb(var(--bg-card-rgb))] transition-all shadow-sm">
                    + Adicionar Jogador
                  </button>
                </div>

                {/* Ameaças */}
                <div className="card-grain bg-[rgb(var(--bg-card-rgb))] border border-[rgb(var(--gilt-rgb))]/30 rounded-sm p-5 md:p-7 shadow-sm">
                  <h3 className="font-display text-2xl font-bold text-heading mb-2 tracking-wide flex items-center gap-3">
                    <Skull size={22} className="text-[rgb(var(--gilt-rgb))]" aria-hidden="true" /> Ameaças
                  </h3>
                  <p className="text-sm text-amber-950/60 italic mb-4 border-b border-[rgb(var(--gilt-rgb))]/20 pb-4 font-medium">Adicione do acervo, importe uma planilha, sorteie um encontro, ou crie do zero.</p>

                  {/* Gerador de encontros aleatórios */}
                  <button
                    onClick={() => setEncounterGenOpen(true)}
                    className="w-full py-3 mb-4 flex items-center justify-center gap-2 border border-[rgb(var(--accent-rgb))]/50 bg-[rgb(var(--accent-rgb))]/10 text-heading rounded text-sm font-black uppercase tracking-widest hover:border-[rgb(var(--accent-rgb))]/60 hover:bg-[rgb(var(--accent-rgb))]/15 transition-all shadow-sm"
                  >
                    <Dices size={18} aria-hidden="true" /> Gerar Encontro Aleatório
                  </button>

                  {/* Botões de planilha */}
                  <div className="flex gap-2 mb-4">
                    <input ref={xlsxInputRef} type="file" accept=".xlsx,.xls" onChange={handleXlsxImport} className="hidden" />
                    <button
                      onClick={() => xlsxInputRef.current?.click()}
                      className="flex-1 py-2.5 flex items-center justify-center gap-2 border border-dashed border-[rgb(var(--gilt-rgb))]/50 text-amber-950/60 bg-[rgb(var(--bg-inset-rgb))]/60 rounded text-xs font-bold uppercase tracking-widest hover:border-[rgb(var(--accent-rgb))]/60 hover:text-heading hover:bg-[rgb(var(--bg-inset-rgb))] transition-all shadow-sm"
                    >
                      <Upload size={15} aria-hidden="true" /> Importar Planilha
                    </button>
                    <a
                      href="/criaturas_tormenta.xlsx"
                      download
                      title="Baixar modelo de planilha"
                      className="py-2.5 px-4 flex items-center justify-center gap-1.5 border border-[rgb(var(--gilt-rgb))]/30 text-amber-950/50 bg-[rgb(var(--bg-inset-rgb))]/60 rounded text-xs font-bold uppercase tracking-widest hover:border-emerald-700/50 hover:text-emerald-500 hover:bg-[rgb(var(--bg-inset-rgb))] transition-all shadow-sm whitespace-nowrap"
                    >
                      <FileDown size={15} aria-hidden="true" /> Modelo
                    </a>
                  </div>

                  {/* Feedback importação */}
                  {importError && (
                    <p className="text-xs text-heading font-bold bg-[rgb(var(--accent-rgb))]/10 border border-[rgb(var(--accent-rgb))]/30 rounded-lg px-3 py-2 mb-3">{importError}</p>
                  )}
                  {importedThreats.length > 0 && (
                    <div className="flex items-center justify-between px-3 py-2 bg-emerald-700/10 border border-emerald-700/25 rounded mb-4">
                      <span className="text-emerald-500 text-xs font-bold">✓ {importedThreats.length} criatura{importedThreats.length > 1 ? "s" : ""} adicionada{importedThreats.length > 1 ? "s" : ""} à biblioteca</span>
                      <button onClick={() => { setImportedThreats([]); setThreatQuantities((prev) => { const next = new Map(prev); importedThreats.forEach((t) => next.delete(t.id)); return next; }); }} className="text-emerald-500/50 hover:text-heading text-xs font-bold ml-3">✕ Limpar</button>
                    </div>
                  )}

                  {/* Criação: Wizard ou Manual */}
                  <CustomMonsterForm onAdd={(m) => setCustomMonsters((prev) => [...prev, m])} onOpenWizard={openCreateWizard} />

                  {/* Biblioteca */}
                  <div className="mt-6 border-t border-[rgb(var(--gilt-rgb))]/20 pt-5">
                    <p className="text-[10px] uppercase tracking-widest text-[rgb(var(--gilt-rgb))] font-bold mb-2 flex items-center gap-1"><span className="text-[8px] text-[rgb(var(--gilt-rgb))]">◆</span> Acervo do Compêndio</p>
                    <p className="text-[10px] text-amber-950/40 italic mb-2">Use os botões − / + para escolher a quantidade de cada criatura. Clique na varinha para ajustar de forma guiada.</p>
                    <CreatureSelector quantities={threatQuantities} onChangeQuantity={changeThreatQuantity} extra={importedThreats} onAdjust={openAdjustWizard} />
                  </div>
                </div>
              </div>

              {/* ── COLUNA DIREITA: lista consolidada sempre visível ─────── */}
              <div className="lg:sticky lg:top-6 space-y-4">
                <div className="card-grain bg-[rgb(var(--bg-card-rgb))] rounded-sm shadow-xl border border-[rgb(var(--gilt-rgb))]/40 flex flex-col max-h-[calc(100vh-3rem)]">
                  <div className="p-5 border-b border-[rgb(var(--accent-rgb))]/40">
                    <h3 className="font-display text-sm font-bold uppercase tracking-widest text-heading flex items-center gap-2">
                      <ClipboardList size={16} className="text-[rgb(var(--gilt-rgb))]" aria-hidden="true" /> Participantes do Combate
                    </h3>
                    <p className="text-[11px] text-amber-950/60 mt-1">{playersAdded.length} jogador{playersAdded.length !== 1 ? "es" : ""} · {totalThreatQuantity + customMonsters.length} criatura{(totalThreatQuantity + customMonsters.length) !== 1 ? "s" : ""}</p>
                    {(totalThreatQuantity > 0 || customMonsters.length > 0) && (
                      <div className="flex gap-2 mt-3">
                        <button
                          onClick={exportEncounterXlsx}
                          title="Baixar as criaturas deste encontro em Excel (reimportável)"
                          className="flex-1 py-2 flex items-center justify-center gap-1.5 border border-emerald-700/40 text-emerald-500 bg-emerald-700/10 rounded-lg text-[11px] font-bold uppercase tracking-widest hover:bg-emerald-700/20 hover:border-emerald-700/60 transition-all"
                        >
                          <FileSpreadsheet size={14} aria-hidden="true" /> Excel
                        </button>
                        <button
                          onClick={exportEncounterPdf}
                          title="Baixar uma ficha em PDF com o bloco de estatísticas de cada criatura"
                          className="flex-1 py-2 flex items-center justify-center gap-1.5 border border-[rgb(var(--gilt-rgb))]/50 text-amber-400 bg-amber-700/10 rounded-lg text-[11px] font-bold uppercase tracking-widest hover:bg-amber-700/20 hover:border-[rgb(var(--gilt-rgb))]/60 transition-all"
                        >
                          <FileText size={14} aria-hidden="true" /> PDF
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="overflow-y-auto custom-scrollbar p-4 space-y-2 flex-1">
                    {/* Jogadores na lista */}
                    {playersAdded.map((pl) => (
                      <div key={pl.id} className="flex items-center justify-between gap-2 px-3 py-2.5 bg-[rgb(var(--bg-inset-rgb))] rounded-lg border border-[rgb(var(--gilt-rgb))]/30">
                        <div className="flex items-center gap-2 min-w-0">
                          <Swords size={16} className="shrink-0 text-[rgb(var(--gilt-rgb))]" aria-hidden="true" />
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-amber-950 truncate">{pl.name}</p>
                            <p className="text-[10px] text-amber-950/60">INI {pl.initiativeRoll}{pl.pvMax ? ` · ${pl.pvMax} PV` : ""}{pl.pmMax ? ` · ${pl.pmMax} PM` : ""}</p>
                            {(pl.complicacao || (pl.complicacoesIdade && pl.complicacoesIdade.length > 0)) && (
                              <p className="text-[10px] text-amber-400/70 truncate">
                                {[allComplications.find((c) => c.id === pl.complicacao)?.name, ...(pl.complicacoesIdade ?? [])].filter(Boolean).join(" · ")}
                              </p>
                            )}
                          </div>
                        </div>
                        <button onClick={() => setParticipants((prev) => prev.filter((x) => x.id !== pl.id))} className="text-amber-950/50 hover:text-heading text-sm w-6 h-6 flex items-center justify-center shrink-0">✕</button>
                      </div>
                    ))}

                    {/* Criaturas da biblioteca/importadas selecionadas, com quantidade */}
                    {Array.from(threatQuantities.entries()).map(([id, qty]) => {
                      if (qty <= 0) return null;
                      const t = [...allThreats, ...importedThreats].find((x) => x.id === id);
                      if (!t) return null;
                      return (
                        <div key={id} className="flex items-center justify-between gap-2 px-3 py-2.5 bg-[rgb(var(--bg-inset-rgb))] rounded-lg border border-[rgb(var(--gilt-rgb))]/30">
                          <div className="flex items-center gap-2 min-w-0">
                            <Skull size={16} className="shrink-0 text-[rgb(var(--gilt-rgb))]" aria-hidden="true" />
                            <div className="min-w-0">
                              <p className="text-sm font-bold text-amber-950 truncate">{t.name}</p>
                              <p className="text-[10px] text-amber-950/60">ND {t.nd} · {t.tipo}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <div className="flex items-center gap-1 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/30 rounded-md overflow-hidden">
                              <button onClick={() => changeThreatQuantity(id, -1)} className="w-5 h-5 flex items-center justify-center text-amber-950/70 hover:text-heading text-xs font-bold">−</button>
                              <span className="w-5 text-center text-xs font-black text-heading">{qty}</span>
                              <button onClick={() => changeThreatQuantity(id, 1)} className="w-5 h-5 flex items-center justify-center text-amber-950/70 hover:text-emerald-400 text-xs font-bold">+</button>
                            </div>
                          </div>
                        </div>
                      );
                    })}

                    {/* Monstros personalizados */}
                    {customMonsters.map((cm) => (
                      <div key={cm.id} className="flex items-center justify-between gap-2 px-3 py-2.5 bg-[rgb(var(--bg-inset-rgb))] rounded-lg border border-[rgb(var(--accent-rgb))]/40">
                        <div className="flex items-center gap-2 min-w-0">
                          <Skull size={16} className="shrink-0 text-[rgb(var(--gilt-rgb))]" aria-hidden="true" />
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-heading truncate">{cm.name}</p>
                            <p className="text-[10px] text-amber-950/60">{cm.pvMax} PV · ND {cm.threat.nd} · Personalizado</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button onClick={() => openAdjustWizard(cm.threat)} title="Ajustar" className="w-6 h-6 flex items-center justify-center rounded-md border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-inset-rgb))] text-amber-950/70 hover:text-heading transition-all text-xs"><WandSparkles size={13} aria-hidden="true" /></button>
                          <button onClick={() => setCustomMonsters((prev) => prev.filter((x) => x.id !== cm.id))} className="text-amber-950/50 hover:text-heading text-sm w-6 h-6 flex items-center justify-center">✕</button>
                        </div>
                      </div>
                    ))}

                    {!playersAdded.length && totalThreatQuantity === 0 && !customMonsters.length && (
                      <div className="text-center py-10">
                        <p className="text-amber-950/50 italic text-sm">Nada adicionado ainda.</p>
                      </div>
                    )}
                  </div>

                  <div className="p-4 border-t border-[rgb(var(--accent-rgb))]/40">
                    <button
                      onClick={goToRolling}
                      disabled={playersAdded.length === 0 && totalThreatQuantity === 0 && customMonsters.length === 0}
                      className="w-full py-3.5 rpg-btn-blood rounded font-black text-sm tracking-widest uppercase transition-all shadow-lg disabled:opacity-30 disabled:hover:translate-y-0 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      Rolar Iniciativas <span>→</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── ROLLING ───────────────────────────────────────────── */}
        {phase === "rolling" && (
          <div className="max-w-3xl mx-auto">
            <div className="mb-10 md:mb-14 text-center">
              <h2 className="font-display text-4xl sm:text-5xl font-bold text-heading mb-3 drop-shadow-sm tracking-wider">Iniciativas</h2>
              <div className="mx-auto w-32 h-1 mb-4 bg-gradient-to-r from-transparent via-[rgb(var(--gilt-rgb))] to-transparent rounded-full" />
              <p className="text-amber-950/85 font-medium text-lg">Confirme e ajuste o resultado final de cada participante.</p>
            </div>
            <div className="space-y-4 mb-10 bg-[rgb(var(--bg-card-rgb))]/50 p-6 md:p-8 rounded-sm border border-[rgb(var(--gilt-rgb))]/30 shadow-sm">
              {participants.map((p) => {
                const bonus = p.type === "monster" ? (p as MonsterParticipant).threat.iniciativa : null;
                return (
                  <div key={p.id} className="flex items-center gap-4 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/20 rounded p-4 md:p-5 shadow-sm hover:border-[rgb(var(--gilt-rgb))]/40 transition-colors">
                    <span className={`w-12 h-12 rounded-full flex items-center justify-center text-xl shrink-0 border shadow-sm ${p.type === "monster" ? "rpg-btn-blood border-[rgb(var(--accent-rgb))]" : "bg-[rgb(var(--bg-card-rgb))] text-amber-950/60 border-[rgb(var(--gilt-rgb))]/30"}`}>
                      {p.type === "monster" ? <Skull size={20} aria-hidden="true" /> : <Swords size={20} aria-hidden="true" />}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-amber-950 text-lg md:text-xl truncate tracking-wide">{p.name}</div>
                      {bonus !== null && <div className="text-[10px] md:text-xs text-amber-950/50 font-bold uppercase tracking-widest mt-1 bg-[rgb(var(--bg-card-rgb))] inline-block px-2 py-0.5 rounded border border-[rgb(var(--gilt-rgb))]/20">Bônus original: {bonus >= 0 ? "+" : ""}{bonus}</div>}
                    </div>
                    <div className="flex flex-col items-center gap-1 shrink-0 bg-[rgb(var(--bg-card-rgb))]/50 p-2 rounded-lg border border-[rgb(var(--gilt-rgb))]/20">
                      <span className="text-[10px] text-amber-950/60 font-bold uppercase tracking-widest">Total</span>
                      <input type="number"
                        value={rollValues[p.id] ?? 0}
                        onChange={(e) => setRollValues((prev) => ({ ...prev, [p.id]: parseInt(e.target.value) || 0 }))}
                        className="w-16 md:w-20 text-center px-2 py-1.5 bg-[rgb(var(--bg-inset-rgb))] border border-[rgb(var(--gilt-rgb))]/40 rounded-md font-black text-lg md:text-xl text-heading focus:outline-none focus:border-[rgb(var(--gilt-rgb))] focus:ring-1 focus:ring-[rgb(var(--accent-rgb))]/50 shadow-inner"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-center border-t border-[rgb(var(--gilt-rgb))]/20 pt-8">
              <button onClick={() => { setParticipants((prev) => prev.filter((p) => p.type === "player")); setPhase("setup"); }}
                className="w-full sm:w-auto px-8 py-3.5 border border-[rgb(var(--gilt-rgb))]/40 bg-[rgb(var(--bg-card-rgb))] rounded font-bold text-amber-950/70 hover:border-[rgb(var(--accent-rgb))]/60 hover:text-heading transition-all uppercase tracking-widest text-sm">
                ← Voltar
              </button>
              <button onClick={startCombat}
                className="w-full sm:w-auto px-10 py-3.5 rpg-btn-blood rounded font-black text-sm tracking-widest uppercase transition-all shadow-lg flex items-center justify-center gap-3">
                <Swords size={18} aria-hidden="true" /> Iniciar Combate
              </button>
            </div>
          </div>
        )}

        {/* ── COMBAT ────────────────────────────────────────────── */}
        {phase === "combat" && (
          <div className="flex flex-col gap-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 card-grain bg-[rgb(var(--bg-card-rgb))]/95 backdrop-blur-md text-amber-950 rounded-sm p-5 md:p-6 shadow-xl border border-[rgb(var(--gilt-rgb))]/40 border-b-4 border-b-[rgb(var(--blood-rgb))] sticky top-2 z-40">
              <div className="flex items-center gap-6 md:gap-10">
                <div className="flex flex-col items-center bg-[rgb(var(--bg-inset-rgb))] px-5 py-3 rounded border border-[rgb(var(--accent-rgb))]/40 shadow-inner">
                  <div className="text-[10px] uppercase tracking-widest text-heading font-bold mb-1">Rodada</div>
                  <div className="font-display text-4xl md:text-5xl font-black text-heading">{round}</div>
                </div>
                <div className="w-px h-16 bg-gradient-to-b from-transparent via-[rgb(var(--bg-inset-rgb))]/20 to-transparent hidden sm:block" />
                <div className="flex flex-col">
                  <div className="text-[10px] md:text-xs uppercase tracking-widest text-amber-950/70 font-bold mb-1">Turno Atual</div>
                  <div className="font-display text-2xl md:text-3xl font-bold text-heading tracking-wide">{participants[activeIndex]?.name ?? "—"}</div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row w-full md:w-auto gap-3">
                <button onClick={nextTurn} className="w-full sm:w-auto px-8 py-3.5 rpg-btn-blood font-display font-bold tracking-widest uppercase rounded transition-all text-xs md:text-sm flex items-center justify-center gap-2">
                  Encerrar Turno <span>→</span>
                </button>
                <RulesButton onClick={rules.openRules} />
                <button onClick={endCombat} className={`rpg-btn w-full sm:w-auto px-6 py-3.5 uppercase tracking-widest text-xs md:text-sm ${FOCUS}`}>
                  Encerrar Luta
                </button>
              </div>
            </div>

            <div className="grid xl:grid-cols-3 gap-8 items-start">
              <div className="xl:col-span-2 space-y-5 pb-24">
                {participants.map((p, i) => (
                  <div
                    key={p.id}
                    ref={i === activeIndex ? activeCardRef : null}
                    draggable={dragReadyId === p.id}
                    onDragStart={(e) => {
                      setDragId(p.id);
                      e.dataTransfer.effectAllowed = "move";
                      e.dataTransfer.setData("text/plain", p.id);
                    }}
                    onDragOver={(e) => {
                      if (!dragId) return;
                      e.preventDefault();
                      if (overId !== p.id) setOverId(p.id);
                    }}
                    onDrop={(e) => {
                      e.preventDefault();
                      if (dragId && dragId !== p.id) moveParticipantTo(dragId, p.id);
                      setDragId(null); setOverId(null); setDragReadyId(null);
                    }}
                    onDragEnd={() => { setDragId(null); setOverId(null); setDragReadyId(null); }}
                    className={`flex items-stretch gap-2 rounded-sm transition-all ${
                      dragId === p.id ? "opacity-40" : ""
                    } ${overId === p.id && dragId && dragId !== p.id ? "ring-2 ring-[rgb(var(--accent-rgb))]/70 ring-offset-2 ring-offset-transparent" : ""}`}
                  >
                    {/* Alça lateral: arraste ou use as setas para mudar a ordem */}
                    <div className="flex flex-col items-center justify-center gap-1 shrink-0 w-7">
                      <button
                        onClick={() => reorderParticipant(i, i - 1)}
                        disabled={i === 0}
                        title="Subir na iniciativa"
                        className="w-7 h-7 flex items-center justify-center rounded-md border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-inset-rgb))] text-amber-950/50 hover:text-heading hover:border-[rgb(var(--accent-rgb))]/50 disabled:opacity-25 disabled:cursor-not-allowed transition-all text-[10px]"
                      >▲</button>
                      <div
                        onMouseDown={() => setDragReadyId(p.id)}
                        onMouseUp={() => setDragReadyId(null)}
                        title="Arraste para reordenar"
                        className="w-7 h-9 flex items-center justify-center rounded-md border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-inset-rgb))] text-amber-950/40 hover:text-heading hover:border-[rgb(var(--accent-rgb))]/50 cursor-grab active:cursor-grabbing select-none transition-all text-base leading-none"
                      >⠿</div>
                      <button
                        onClick={() => reorderParticipant(i, i + 1)}
                        disabled={i === participants.length - 1}
                        title="Descer na iniciativa"
                        className="w-7 h-7 flex items-center justify-center rounded-md border border-[rgb(var(--gilt-rgb))]/30 bg-[rgb(var(--bg-inset-rgb))] text-amber-950/50 hover:text-heading hover:border-[rgb(var(--accent-rgb))]/50 disabled:opacity-25 disabled:cursor-not-allowed transition-all text-[10px]"
                      >▼</button>
                    </div>
                    <div className="flex-1 min-w-0">
                      <ParticipantCard
                        participant={p} isActive={i === activeIndex}
                        onUpdate={updateParticipant}
                        onEdit={p.type === "monster" ? () => setEditingMonster(p as MonsterParticipant) : undefined}
                        onRemove={() => removeParticipant(p.id)}
                        onLog={addLog}
                        sourceOptions={participants.map((x) => ({ id: x.id, name: x.name }))}
                        currentTurnId={participants[activeIndex]?.id}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-[rgb(var(--bg-card-rgb))] rounded-sm p-6 shadow-xl xl:sticky xl:top-48 border border-[rgb(var(--gilt-rgb))]/40 card-grain">
                <div className="flex items-center justify-between gap-2 mb-4 border-b border-[rgb(var(--accent-rgb))]/40 pb-3">
                  <h3 className="font-display text-sm uppercase tracking-widest text-heading font-bold">Log de Combate</h3>
                  <div className="flex items-center gap-1.5">
                    <button onClick={() => setSummary({ entries: log, final: false })} disabled={!log.length}
                      className="px-2.5 py-1 rounded-md border border-[rgb(var(--accent-rgb))]/50 text-[10px] font-bold uppercase tracking-widest text-amber-950/70 hover:text-heading hover:border-[rgb(var(--gilt-rgb))] disabled:opacity-30 disabled:cursor-not-allowed transition-all">Resumo</button>
                    <button onClick={() => downloadLogPdf(log)} disabled={!log.length} title="Baixar log em PDF"
                      className="px-2.5 py-1 rounded-md border border-[rgb(var(--accent-rgb))]/50 text-[10px] font-bold uppercase tracking-widest text-amber-950/70 hover:text-heading hover:border-[rgb(var(--gilt-rgb))] disabled:opacity-30 disabled:cursor-not-allowed transition-all">PDF</button>
                    <button onClick={() => downloadLogTxt(log)} disabled={!log.length} title="Baixar log em TXT"
                      className="px-2.5 py-1 rounded-md border border-[rgb(var(--accent-rgb))]/50 text-[10px] font-bold uppercase tracking-widest text-amber-950/70 hover:text-heading hover:border-[rgb(var(--gilt-rgb))] disabled:opacity-30 disabled:cursor-not-allowed transition-all">TXT</button>
                  </div>
                </div>
                <div className="space-y-3 max-h-[55vh] overflow-y-auto custom-scrollbar pr-2">
                  {log.map((entry, i) => (
                    <div key={entry.id} className={`text-xs md:text-sm font-medium leading-relaxed font-serif p-2.5 rounded-lg ${i === 0 ? "bg-[rgb(var(--bg-inset-rgb))] text-amber-950 border border-[rgb(var(--accent-rgb))]/40 shadow-sm" : "text-amber-950/70 border border-transparent"}`}>
                      {entry.text}
                    </div>
                  ))}
                  {!log.length && <p className="text-sm text-amber-950/50 italic font-serif p-4 text-center">Nenhum evento registrado ainda.</p>}
                </div>
              </div>
            </div>
          </div>

        )}
      </main>

      {/* Barra flutuante inferior — apenas durante o combate */}
      {phase === "combat" && (
        <div className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-between gap-4 px-6 py-3 bg-[rgb(var(--bg-card-rgb))]/95 backdrop-blur-md border-t-4 border-double border-[rgb(var(--gilt-rgb))]/40 shadow-2xl">
          <div className="flex items-center gap-4 min-w-0">
            <div className="flex flex-col items-center bg-[rgb(var(--bg-inset-rgb))] px-4 py-1.5 rounded-lg border border-[rgb(var(--accent-rgb))]/40 shrink-0">
              <span className="text-[9px] uppercase tracking-widest text-heading/70 font-bold">Rodada</span>
              <span className="text-xl font-black text-amber-950">{round}</span>
            </div>
            <div className="min-w-0">
              <span className="text-[9px] uppercase tracking-widest text-amber-950/60 font-bold block">Turno de</span>
              <span className="text-sm font-bold text-heading truncate block">{participants[activeIndex]?.name ?? "—"}</span>
            </div>
          </div>
          <button
            onClick={nextTurn}
            className="shrink-0 px-6 py-2.5 rpg-btn-blood font-display font-bold tracking-widest uppercase rounded transition-all text-xs flex items-center gap-2"
          >
            Próximo Turno →
          </button>
        </div>
      )}

      {editingMonster && (
        <EditMonsterModal monster={editingMonster} onSave={saveEditedMonster} onClose={() => setEditingMonster(null)} />
      )}

      {encounterGenOpen && (
        <EncounterGeneratorModal
          pool={[...allThreats, ...importedThreats, ...customMonsters.map((m) => m.threat)]}
          onAccept={handleEncounterAccept}
          onClose={() => setEncounterGenOpen(false)}
        />
      )}

      {wizardOpen && (
        <CreatureWizard
          mode={wizardMode}
          baseThreat={wizardBaseThreat}
          onComplete={handleWizardComplete}
          onCancel={() => setWizardOpen(false)}
        />
      )}

      {summary && (
        <CombatSummaryModal entries={summary.entries} final={summary.final} onClose={closeSummary} />
      )}

      {treasureModalOpen && (
        <TreasureModal
          suggestedNd={treasureSuggestedNd}
          onClose={() => setTreasureModalOpen(false)}
        />
      )}

      {rules.open && (
        <RulesModal
          title="Regras de Combate"
          intro={<p>Consulta rápida durante a luta: regras de combate, movimentação, situações especiais e condições.</p>}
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