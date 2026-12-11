/* Conta online do A-Tormenta — sincroniza as fichas e a Mesa do Mestre.
 *
 * O navegador continua sendo o lugar principal: tudo é salvo nele primeiro.
 * A conta só guarda uma cópia na nuvem para abrir em outros aparelhos.
 * Se a nuvem falhar (sem internet, banco fora do ar, limite do mês), a página
 * segue funcionando normalmente e tenta de novo depois.
 *
 * Uso numa página:
 *   ContaSync.registrar('fichas', { itens, aplicar, status, copiaLocal })
 *   ContaSync.mudou('fichas')            // depois de salvar no navegador
 *   ContaSync.mudou('mesa', [id, ...])   // ids alterados (opcional)
 */
(function () {
  'use strict';
  var CONTA = 'a-tormenta-conta';
  var LOTE = 3000000; // cada envio/resposta fica abaixo de ~3 MB (limite da Vercel é 4,5 MB)
  var ESPERA = 30000; // envia 30 s depois da última mudança (o navegador salva na hora)
  var CICLO = 90000; // confere a nuvem a cada 90 s com a aba aberta

  function ler(k, def) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? def : v; } catch (e) { return def; } }
  function gravar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function conta() { return ler(CONTA, null); }

  // hash FNV-1a: só para saber se um registro mudou
  function hash(s) { var h = 0x811c9dc5; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36) + s.length.toString(36); }

  function api(acao, extra, codigo) {
    var c = conta();
    var corpo = Object.assign({ acao: acao, codigo: codigo || (c && c.codigo) }, extra || {});
    return fetch('/api/conta', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corpo) })
      .then(function (r) {
        return r.json().catch(function () { return { ok: false, erro: 'resposta inválida (' + r.status + ')' }; })
          .then(function (j) { if (!j.ok) { var e = new Error(j.erro || 'erro'); e.status = r.status; throw e; } return j; });
      });
  }

  var APPS = {};

  function chaveMapa(app) { var c = conta(); return 'a-tormenta-sync:' + app + ':' + (c ? c.codigo : '-'); }

  function registrar(app, op) {
    var a = APPS[app] = {
      app: app, op: op, mapa: ler(chaveMapa(app), {}), cache: {}, marcados: null, tudo: true,
      timer: null, rodando: false, denovo: false, ultimo: 0,
    };
    status(a, conta() ? 'Conectando à conta…' : '', conta() ? 'busy' : 'off');
    if (conta()) setTimeout(function () { sync(app); }, 600);
    return a;
  }

  function status(a, txt, tipo) { a.ultimoStatus = [txt, tipo]; try { a.op.status && a.op.status(txt, tipo || 'ok', conta()); } catch (e) {} }

  function mudou(app, ids) {
    var a = APPS[app]; if (!a || !conta()) return;
    if (ids && ids.length) { a.marcados = a.marcados || {}; ids.forEach(function (id) { a.marcados[id] = 1; delete a.cache[id]; }); }
    else a.tudo = true;
    clearTimeout(a.timer);
    a.timer = setTimeout(function () { a.timer = null; sync(app); }, ESPERA);
  }

  // hashes atuais dos registros locais (recalcula só o que mudou)
  function locais(a) {
    var lista = a.op.itens() || [], porId = {};
    var refazer = a.tudo || !a.cacheCheio;
    lista.forEach(function (it) {
      if (!it || !it.id) return;
      if (refazer || (a.marcados && a.marcados[it.id]) || !a.cache[it.id]) a.cache[it.id] = hash(JSON.stringify(it.data));
      porId[it.id] = { data: it.data, h: a.cache[it.id] };
    });
    Object.keys(a.cache).forEach(function (id) { if (!porId[id]) delete a.cache[id]; });
    a.cacheCheio = true; a.tudo = false; a.marcados = null;
    return porId;
  }

  function lotes(lista, tamanho) {
    var out = [], cur = [], t = 0;
    lista.forEach(function (x) { var s = tamanho(x); if (cur.length && t + s > LOTE) { out.push(cur); cur = []; t = 0; } cur.push(x); t += s; });
    if (cur.length) out.push(cur);
    return out;
  }

  function sync(app) {
    var a = APPS[app];
    if (!a || !conta()) return Promise.resolve();
    if (a.rodando) { a.denovo = true; return Promise.resolve(); }
    if (navigator.onLine === false) { status(a, 'Sem internet: salvo neste aparelho', 'off'); return Promise.resolve(); }
    a.rodando = true;
    status(a, 'Sincronizando…', 'busy');
    var primeira = !Object.keys(a.mapa).length;
    var loc, idx, grandes = [];

    return api('indice', { app: app }).then(function (j) {
      idx = j.idx; loc = locais(a);
      if (j.nome && conta() && conta().nome !== j.nome) gravar(CONTA, Object.assign(conta(), { nome: j.nome }));
      // o que mudou na nuvem desde a última vez
      var buscar = Object.keys(idx).filter(function (id) { return idx[id][0] > ((a.mapa[id] && a.mapa[id].at) || 0); });
      var grupos = lotes(buscar, function (id) { return idx[id][1] || 1000; });
      return grupos.reduce(function (p, ids) {
        return p.then(function (acc) { return api('pegar', { app: app, ids: ids }).then(function (r) { return acc.concat(r.itens); }); });
      }, Promise.resolve([]));
    }).then(function (remotos) {
      var aplicar = [], soHist = [], copias = [];
      remotos.forEach(function (r) {
        var l = loc[r.id], m = a.mapa[r.id];
        var sujo = l && (!m || m.h !== l.h);
        if (sujo && !r.del) {
          var rh = hash(JSON.stringify(r.d));
          if (rh === l.h) { a.mapa[r.id] = { at: r.at, h: l.h }; return; } // iguais: nada a fazer
          // conflito: a versão da nuvem fica; a deste aparelho não se perde
          if (a.op.copiaLocal) copias.push({ id: r.id, data: l.data });
          else soHist.push({ id: r.id, at: Date.now(), d: l.data, soHist: true });
        }
        if (sujo && r.del) return; // apagado lá, mas editado aqui: mantém e reenvia
        aplicar.push(r);
      });
      if (aplicar.length) {
        try { a.op.aplicar(aplicar.map(function (r) { return { id: r.id, data: r.del ? null : r.d }; }), copias); } catch (e) { console.error(e); }
        a.tudo = true; loc = locais(a);
        aplicar.forEach(function (r) { a.mapa[r.id] = { at: r.at, h: loc[r.id] ? loc[r.id].h : 'x', del: !!r.del }; });
      }
      // o que mudou aqui: envia
      var agora = Date.now(), envio = [];
      Object.keys(loc).forEach(function (id) {
        var m = a.mapa[id];
        if (!m || m.h !== loc[id].h || m.del) envio.push({ id: id, at: agora, d: loc[id].data, h: loc[id].h });
      });
      var apagar = Object.keys(a.mapa).filter(function (id) { return !loc[id] && !a.mapa[id].del && idx[id] ; });
      var vivos = Object.keys(a.mapa).filter(function (id) { return !a.mapa[id].del; }).length;
      // proteção: se de repente sumiu quase tudo deste aparelho, não apaga nada na nuvem
      if (apagar.length > 3 && apagar.length >= vivos * 0.5) {
        a.bloqueio = apagar.length;
      } else {
        a.bloqueio = 0;
        apagar.forEach(function (id) { envio.push({ id: id, at: agora, del: true }); });
      }
      envio = envio.concat(soHist);
      var tam = function (x) { return x.del ? 50 : (x._t = x._t || JSON.stringify(x.d || null).length); };
      envio = envio.filter(function (x) { if (tam(x) > LOTE) { grandes.push(x.id); return false; } return true; });
      return lotes(envio, tam).reduce(function (p, grupo) {
        return p.then(function () {
          return api('enviar', { app: app, itens: grupo.map(function (x) { return { id: x.id, at: x.at, d: x.d, del: x.del, soHist: x.soHist }; }) }).then(function (r) {
            var ok = {}; r.salvos.forEach(function (id) { ok[id] = 1; });
            grupo.forEach(function (x) {
              if (x.soHist || !ok[x.id]) return;
              a.mapa[x.id] = x.del ? { at: x.at, h: '', del: true } : { at: x.at, h: x.h };
            });
            if (r.recusados.length) a.denovo = true; // a nuvem tinha algo mais novo: busca de novo
          });
        });
      }, Promise.resolve());
    }).then(function () {
      gravar(chaveMapa(app), a.mapa);
      a.ultimo = Date.now();
      var h = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
      if (a.bloqueio) status(a, 'Sincronizado às ' + h + '. ' + a.bloqueio + ' registros sumiram deste aparelho de uma vez; por segurança, não foram apagados da conta', 'warn');
      else status(a, grandes.length ? 'Sincronizado às ' + h + ' (' + grandes.length + ' registro(s) grande(s) demais ficaram só aqui)' : 'Sincronizado às ' + h, grandes.length ? 'warn' : 'ok');
      if (primeira && a.op.primeira) try { a.op.primeira(); } catch (e) {}
    }).catch(function (e) {
      var txt = e.status === 429 ? 'Limite da nuvem acabou este mês: salvo neste aparelho'
        : e.status === 404 ? 'Código de conta não encontrado'
        : 'Nuvem indisponível: salvo neste aparelho';
      status(a, txt, e.status === 404 ? 'err' : 'off');
    }).then(function () {
      a.rodando = false;
      if (a.denovo) { a.denovo = false; setTimeout(function () { sync(app); }, 1500); }
    });
  }

  function entrar(codigo) {
    codigo = String(codigo || '').toUpperCase().replace(/[^0-9A-Z]/g, '');
    if (codigo.length === 12) codigo = codigo.slice(0, 4) + '-' + codigo.slice(4, 8) + '-' + codigo.slice(8);
    return api('entrar', {}, codigo).then(function (j) {
      gravar(CONTA, { codigo: codigo, nome: j.nome, desde: new Date().toISOString() });
      Object.keys(APPS).forEach(function (k) { var a = APPS[k]; a.mapa = ler(chaveMapa(k), {}); a.tudo = true; sync(k); });
      return j.nome;
    });
  }

  function sair() {
    try { localStorage.removeItem(CONTA); } catch (e) {}
    Object.keys(APPS).forEach(function (k) { var a = APPS[k]; a.mapa = {}; status(a, '', 'off'); });
  }

  function versoes(app, id) { return api('versoes', { app: app, id: id }).then(function (j) { return j.versoes; }); }

  // confere a nuvem ao voltar para a aba e de tempos em tempos
  // ao trocar de aba, minimizar ou fechar: envia já o que estava esperando os 30 s
  function enviarPendentes() {
    if (!conta()) return;
    Object.keys(APPS).forEach(function (k) { var a = APPS[k]; if (a.timer) { clearTimeout(a.timer); a.timer = null; sync(k); } });
  }
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') enviarPendentes(); });
  window.addEventListener('pagehide', enviarPendentes);

  function conferir() { if (document.visibilityState !== 'visible' || !conta()) return; Object.keys(APPS).forEach(function (k) { if (Date.now() - APPS[k].ultimo > 20000) sync(k); }); }
  document.addEventListener('visibilitychange', conferir);
  window.addEventListener('focus', conferir);
  window.addEventListener('online', conferir);
  setInterval(conferir, CICLO);

  window.ContaSync = { conta: conta, entrar: entrar, sair: sair, registrar: registrar, mudou: mudou, sync: sync, versoes: versoes };
})();