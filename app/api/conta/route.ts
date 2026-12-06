// Conta online do A-Tormenta: guarda as fichas e a Mesa do Mestre de cada conta.
//
// O navegador continua sendo o lugar principal dos dados. Esta rota só guarda uma
// cópia, para usar em mais de um aparelho. Se o banco estiver fora do ar ou o
// limite gratuito do mês acabar, as páginas seguem funcionando só no navegador.
//
// Banco: Upstash Redis (Vercel → Storage → Marketplace → Upstash). A integração
// cria as variáveis *_REST_API_URL e *_REST_API_TOKEN (com qualquer prefixo).
// Para criar contas, defina também CONTA_ADMIN (uma senha só sua) na Vercel.
//
// Chaves no banco:
//   contas                      conjunto com todos os códigos
//   conta:{COD}:meta            JSON { nome, criada }
//   conta:{COD}:{app}           hash  id → JSON { at, d } ou { at, del: 1 }
//   conta:{COD}:{app}:idx       hash  id → "at|tamanho"   (índice leve)
//   conta:{COD}:{app}:h:{id}    lista com as 5 versões anteriores do registro

import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// Acha as credenciais do Upstash com qualquer prefixo que a integração da Vercel tenha usado
// (KV_REST_API_URL, STORAGE_KV_REST_API_URL, UPSTASH_REDIS_REST_URL…). Nunca usa o token só de leitura.
const envAcha = (fins: string[]) => {
  const chaves = Object.keys(process.env).filter((k) => !/READ_ONLY/i.test(k));
  for (const fim of fins) {
    const exata = chaves.find((k) => k === fim);
    if (exata && process.env[exata]) return process.env[exata] as string;
  }
  for (const fim of fins) {
    const k = chaves.find((c) => c.endsWith("_" + fim) && process.env[c]);
    if (k) return process.env[k] as string;
  }
  return "";
};
const URL_ = envAcha(["KV_REST_API_URL", "UPSTASH_REDIS_REST_URL", "REDIS_REST_URL"]).replace(/\/+$/, "");
const TOKEN = envAcha(["KV_REST_API_TOKEN", "UPSTASH_REDIS_REST_TOKEN", "REDIS_REST_TOKEN"]);
// só os NOMES das variáveis parecidas com banco (nunca os valores), para ajudar a diagnosticar
const envNomes = () => Object.keys(process.env).filter((k) => /KV|REDIS|UPSTASH|STORAGE/i.test(k)).sort().join(", ") || "nenhuma";
const ADMIN = (process.env.CONTA_ADMIN || "").trim(); // ignora espaço/Enter colado sem querer

const APPS = ["fichas", "mesa"] as const;
type App = (typeof APPS)[number];
const ALFA = "23456789ABCDEFGHJKMNPQRSTUVWXYZ"; // sem 0/O, 1/I/L
const COD_RE = /^[2-9A-HJKMNP-Z]{4}-[2-9A-HJKMNP-Z]{4}-[2-9A-HJKMNP-Z]{4}$/;
const MAX_ITEM = 3_500_000; // a Vercel aceita ~4,5 MB por requisição
const HIST_INTERVALO = 15 * 60 * 1000; // guarda versão antiga se tiver mais de 15 min
const HIST_MAX_TAM = 300_000; // anexos grandes não entram no histórico

type Cmd = (string | number)[];
type Res = { result?: unknown; error?: string };

class LimiteError extends Error {}

async function redis(cmds: Cmd[]): Promise<unknown[]> {
  if (!URL_ || !TOKEN) throw new Error(`banco não configurado (variáveis de banco encontradas neste deploy: ${envNomes()}). Ligue o Upstash a este projeto no ambiente Production e faça um Redeploy`);
  if (!cmds.length) return [];
  const r = await fetch(`${URL_}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(cmds),
    cache: "no-store",
  });
  const txt = await r.text();
  if (/max requests limit|max daily request/i.test(txt)) throw new LimiteError("limite do mês atingido");
  if (!r.ok) throw new Error(`banco respondeu ${r.status}`);
  const out = JSON.parse(txt) as Res[];
  const err = out.find((x) => x.error);
  if (err) {
    if (/limit/i.test(err.error || "")) throw new LimiteError("limite do mês atingido");
    throw new Error(err.error);
  }
  return out.map((x) => x.result);
}

const k = (cod: string, app?: App, ...rest: string[]) => ["conta", cod, ...(app ? [app] : []), ...rest].join(":");
const pares = (flat: unknown): [string, string][] => {
  const a = (flat as string[]) || [];
  const o: [string, string][] = [];
  for (let i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]);
  return o;
};
const novoCodigo = () => {
  const b = new Uint32Array(12);
  crypto.getRandomValues(b);
  const s = Array.from(b, (n) => ALFA[n % ALFA.length]).join("");
  return `${s.slice(0, 4)}-${s.slice(4, 8)}-${s.slice(8)}`;
};
const erro = (msg: string, status = 400) => NextResponse.json({ ok: false, erro: msg }, { status });

async function contaExiste(cod: string) {
  if (!COD_RE.test(cod)) return null;
  const [meta] = await redis([["GET", k(cod, undefined, "meta")]]);
  return meta ? (JSON.parse(meta as string) as { nome: string; criada: string }) : null;
}

type Item = { id: string; at: number; d?: unknown; del?: boolean; soHist?: boolean };

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return erro("pedido inválido");
  }
  const acao = String(body.acao || "");
  const cod = String(body.codigo || "").toUpperCase().trim();
  const app = String(body.app || "") as App;

  try {
    // ── Administração (só com a senha CONTA_ADMIN) ──────────────────────────
    if (acao.startsWith("admin-")) {
      if (!ADMIN) return erro("CONTA_ADMIN não está configurada neste deploy: crie a variável na Vercel e faça um Redeploy", 500);
      if ((req.headers.get("x-admin") || "").trim() !== ADMIN) return erro("senha de administrador incorreta", 401);

      if (acao === "admin-criar") {
        const nome = String(body.nome || "").trim().slice(0, 80) || "Sem nome";
        let novo = novoCodigo();
        for (let i = 0; i < 5 && (await contaExiste(novo)); i++) novo = novoCodigo();
        await redis([
          ["SET", k(novo, undefined, "meta"), JSON.stringify({ nome, criada: new Date().toISOString() })],
          ["SADD", "contas", novo],
        ]);
        return NextResponse.json({ ok: true, codigo: novo, nome });
      }

      if (acao === "admin-listar") {
        const [cods] = (await redis([["SMEMBERS", "contas"]])) as [string[]];
        const lista = cods || [];
        const res = await redis(lista.flatMap((c) => [["GET", k(c, undefined, "meta")], ["HLEN", k(c, "fichas")], ["HLEN", k(c, "mesa")]] as Cmd[]));
        const contas = lista.map((c, i) => {
          const meta = res[i * 3] ? JSON.parse(res[i * 3] as string) : { nome: "?", criada: "" };
          return { codigo: c, ...meta, fichas: res[i * 3 + 1] || 0, mesa: res[i * 3 + 2] || 0 };
        });
        contas.sort((a, b) => String(b.criada).localeCompare(String(a.criada)));
        return NextResponse.json({ ok: true, contas });
      }

      if (acao === "admin-renomear") {
        const meta = await contaExiste(cod);
        if (!meta) return erro("conta não encontrada", 404);
        await redis([["SET", k(cod, undefined, "meta"), JSON.stringify({ ...meta, nome: String(body.nome || "").trim().slice(0, 80) || meta.nome })]]);
        return NextResponse.json({ ok: true });
      }

      if (acao === "admin-apagar") {
        if (!COD_RE.test(cod)) return erro("código inválido");
        const chaves: string[] = [];
        let cursor = "0";
        do {
          const [r] = (await redis([["SCAN", cursor, "MATCH", `conta:${cod}:*`, "COUNT", 500]])) as [[string, string[]]];
          cursor = r[0];
          chaves.push(...r[1]);
        } while (cursor !== "0");
        await redis([...(chaves.length ? [["DEL", ...chaves] as Cmd] : []), ["SREM", "contas", cod]]);
        return NextResponse.json({ ok: true, apagadas: chaves.length });
      }

      return erro("ação desconhecida");
    }

    // ── Jogadores e mestres (só com o código da conta) ──────────────────────
    const meta = await contaExiste(cod);
    if (!meta) return erro("código de conta não encontrado", 404);

    if (acao === "entrar") return NextResponse.json({ ok: true, nome: meta.nome });

    if (!APPS.includes(app)) return erro("app inválido");

    // índice leve: id → [at, tamanho]
    if (acao === "indice") {
      const [flat] = await redis([["HGETALL", k(cod, app, "idx")]]);
      const idx: Record<string, [number, number]> = {};
      for (const [id, v] of pares(flat)) {
        const [at, tam] = String(v).split("|").map(Number);
        idx[id] = [at || 0, tam || 0];
      }
      return NextResponse.json({ ok: true, nome: meta.nome, idx });
    }

    // registros completos (o navegador pede em lotes que caibam numa resposta)
    if (acao === "pegar") {
      const ids = (Array.isArray(body.ids) ? body.ids : []).map(String).slice(0, 500);
      if (!ids.length) return NextResponse.json({ ok: true, itens: [] });
      const [vals] = (await redis([["HMGET", k(cod, app), ...ids]])) as [(string | null)[]];
      const itens = ids.map((id, i) => (vals[i] ? { id, ...JSON.parse(vals[i] as string) } : { id, at: 0, del: 1 }));
      return NextResponse.json({ ok: true, itens });
    }

    // envio: nunca sobrescreve uma versão mais nova; guarda a anterior no histórico
    if (acao === "enviar") {
      const itens = (Array.isArray(body.itens) ? body.itens : []) as Item[];
      const validos = itens.filter((x) => x && typeof x.id === "string" && x.id.length <= 120 && Number.isFinite(+x.at));
      if (!validos.length) return NextResponse.json({ ok: true, salvos: [], recusados: [] });

      const ids = validos.map((x) => x.id);
      const [idxVals] = (await redis([["HMGET", k(cod, app, "idx"), ...ids]])) as [(string | null)[]];
      const atual = idxVals.map((v) => (v ? String(v).split("|").map(Number) : [0, 0]));

      // registros que vão para o histórico: versão atual com mais de 15 min e pequena
      const paraHist = validos
        .map((x, i) => ({ x, i }))
        .filter(({ x, i }) => !x.soHist && atual[i][0] && +x.at - atual[i][0] > HIST_INTERVALO && atual[i][1] <= HIST_MAX_TAM);
      const antigos = paraHist.length ? ((await redis([["HMGET", k(cod, app), ...paraHist.map((p) => p.x.id)]])) as [(string | null)[]])[0] : [];

      const cmds: Cmd[] = [];
      const salvos: string[] = [];
      const recusados: { id: string; at: number }[] = [];
      paraHist.forEach((p, j) => {
        if (antigos[j]) cmds.push(["LPUSH", k(cod, app, "h", p.x.id), antigos[j] as string], ["LTRIM", k(cod, app, "h", p.x.id), 0, 4]);
      });
      validos.forEach((x, i) => {
        const json = JSON.stringify(x.del ? { at: +x.at, del: 1 } : { at: +x.at, d: x.d });
        if (json.length > MAX_ITEM) return recusados.push({ id: x.id, at: atual[i][0] });
        if (x.soHist) {
          // versão local que perdeu um conflito: vai só para o histórico, nada se perde
          cmds.push(["LPUSH", k(cod, app, "h", x.id), json], ["LTRIM", k(cod, app, "h", x.id), 0, 4]);
          return salvos.push(x.id);
        }
        if (atual[i][0] > +x.at) return recusados.push({ id: x.id, at: atual[i][0] }); // o banco tem versão mais nova
        cmds.push(["HSET", k(cod, app), x.id, json], ["HSET", k(cod, app, "idx"), x.id, `${+x.at}|${json.length}`]);
        salvos.push(x.id);
      });
      await redis(cmds);
      return NextResponse.json({ ok: true, salvos, recusados });
    }

    // versões anteriores de um registro (para desfazer)
    if (acao === "versoes") {
      const id = String(body.id || "");
      const [lista] = (await redis([["LRANGE", k(cod, app, "h", id), 0, 4]])) as [string[]];
      return NextResponse.json({ ok: true, versoes: (lista || []).map((s) => JSON.parse(s)) });
    }

    return erro("ação desconhecida");
  } catch (e) {
    if (e instanceof LimiteError) return erro("limite gratuito do mês atingido; os dados continuam salvos no navegador", 429);
    return erro("nuvem indisponível: " + (e as Error).message, 503);
  }
}