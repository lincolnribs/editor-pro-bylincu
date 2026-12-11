// Peças do Editor Pro no HyperFrames (porta de Pecas.tsx e Pecas2.tsx do raea).
// Pilula · Card · Vidro · Contador · Lista · Fundo · Comparacao · Ranking · Mito · Checklist · Medidor · Etapas · Busca · Movimento
// + peças sob medida do cliente (edicao/extras.js, ver skills/montar/hyperframes.md)
// Cada peça é uma cena: PECA = {nome, props, dur}, TEMA = cores e fontes do cliente. Tempos em segundos locais;
// `tempos`/`riscaEm` das props vêm em quadros locais, como no raea.
// Passam do ponto e assentam, fade na entrada e na saída, saem acelerando. Sem "respiração" parada (sinal de IA).
(function () {
  var F = 1 / 30, U = 8 * F;
  function bezier(x1, y1, x2, y2) {
    function a(p1, p2) { return 1 - 3 * p2 + 3 * p1; }
    function b(p1, p2) { return 3 * p2 - 6 * p1; }
    function c(p1) { return 3 * p1; }
    function curva(t, p1, p2) { return ((a(p1, p2) * t + b(p1, p2)) * t + c(p1)) * t; }
    function incl(t, p1, p2) { return 3 * a(p1, p2) * t * t + 2 * b(p1, p2) * t + c(p1); }
    return function (x) {
      if (x <= 0) return 0;
      if (x >= 1) return 1;
      var t = x;
      for (var i = 0; i < 8; i++) {
        var d = curva(t, x1, x2) - x, s = incl(t, x1, x2);
        if (Math.abs(d) < 1e-6 || s === 0) break;
        t -= d / s;
      }
      return curva(t, y1, y2);
    };
  }
  var EASE = bezier(0.65, 0, 0.35, 1), SOFT = bezier(0.4, 0, 0.6, 1), SAIDA = bezier(0.55, 0, 1, 0.45), CHEGADA = bezier(0.16, 1, 0.3, 1);
  var POP = [0, 1.25, 0.9, 1.05, 1], POP_LEVE = [0.6, 1.05, 0.99, 1], FORMA = [0.02, 1.03, 0.985, 1];
  var T = TEMA, P = PECA.props || {}, DUR = PECA.dur;
  var tl = gsap.timeline({ paused: true });
  var root = document.getElementById(PECA.id + "-palco");

  function corrente(el, prop, vals, passos, t0) {
    var t = t0;
    var o = {}; o[prop] = vals[0]; tl.set(el, o, 0);
    for (var i = 0; i < vals.length - 1; i++) {
      var p = (Array.isArray(passos) ? passos[Math.min(i, passos.length - 1)] : passos) * F;
      var alvo = {}; alvo[prop] = vals[i + 1]; alvo.duration = p; alvo.ease = i === 0 ? EASE : SOFT;
      tl.to(el, alvo, t);
      t += p;
    }
  }
  function fade(el, t0, dur, ate) { tl.fromTo(el, { opacity: 0 }, { opacity: ate == null ? 1 : ate, duration: dur, ease: SOFT, immediateRender: true }, t0); }
  function desfoca(el, t0, dur, max) { tl.fromTo(el, { filter: "blur(" + max + "px)" }, { filter: "blur(0px)", duration: dur, ease: "none", immediateRender: true }, t0); }
  function entra(el, ini, dx, dy) {
    fade(el, ini, U); desfoca(el, ini, U, 8);
    if (dx) corrente(el, "x", [dx, -dx * 0.07, dx * 0.02, 0], 8, ini);
    if (dy) corrente(el, "y", [dy, -dy * 0.12, dy * 0.04, 0], 8, ini);
  }
  function el(tag, css, pai, txt) {
    var e = document.createElement(tag);
    if (css) e.style.cssText = css;
    if (txt != null) e.textContent = txt;
    (pai || root).appendChild(e);
    return e;
  }
  // lugar: centro do elemento em (x, y); a saída (fade + 0,9) fica nele, a entrada no filho
  function lugar() {
    var x = P.x != null ? P.x : T.largura / 2, y = P.y != null ? P.y : T.faixaY;
    var l = el("div", "position:absolute;left:" + x + "px;top:" + y + "px;transform:translate(-50%,-50%)");
    var s = Math.max(0, DUR - U);
    tl.to(l, { opacity: 0, scale: 0.9, duration: DUR - s, ease: SAIDA }, s);
    return l;
  }
  // grão de filme: imagem de ruído (assets/grao.png) que pula de lugar a cada 2 quadros, em overlay (sem filtro CSS)
  function grao(pai, forca) {
    var g = el("div", "position:absolute;inset:-64px;pointer-events:none;mix-blend-mode:overlay;background-image:url(assets/grao.png);background-size:256px 256px;opacity:" + forca, pai);
    var rel = { t: 0 };
    var mostra = function () {
      var k = Math.floor(rel.t / F / 2) % 97;
      g.style.backgroundPosition = ((k * 73) % 256) + "px " + ((k * 151) % 256) + "px";
    };
    mostra();
    tl.fromTo(rel, { t: 0 }, { t: DUR, duration: DUR, ease: "none", onUpdate: mostra, immediateRender: false }, 0);
    return g;
  }
  var corFundo = T.fundo || "#111", corSobre = T.corSobreFundo || "#fff", sobreDest = T.corSobreDestaque || "#000";
  var borda = "2px solid rgba(255,255,255,0.16)";
  var q = function (n) { return n * F; };
  var ini = function (lista, k, padrao) { return lista && lista[k] != null ? q(lista[k]) : padrao; };

  var PECAS = {
    Pilula: function () {
      var l = lugar();
      var p = el("div", "border-radius:999px;padding:22px 44px;font-family:" + T.familia + ";font-weight:700;font-size:46px;white-space:nowrap;background:" +
        (P.cor || T.destaque) + ";color:" + (P.corTexto || T.corSobreFundo || "#000"), l);
      fade(p, 0, 5 * F); corrente(p, "scaleX", FORMA, 8, 0);
      var t = el("span", "display:inline-block", p, P.texto);
      fade(t, U, U); desfoca(t, U, U, 8);
    },
    Card: function () {
      var l = lugar();
      var c = el("div", "box-sizing:border-box;border-radius:36px;padding:44px 52px;font-family:" + T.familia + ";width:" + (P.largura || 820) + "px;background:" +
        (P.fundo || corFundo) + ";color:" + (P.cor || corSobre), l);
      fade(c, 0, U); corrente(c, "y", [70, -5, 1.5, 0], 8, 0); corrente(c, "scale", POP_LEVE, 8, 0);
      var a = el("div", "font-weight:800;font-size:64px;line-height:1", c, P.titulo);
      fade(a, 2 * F, U); desfoca(a, 2 * F, U, 8);
      if (P.texto) { var b = el("div", "font-weight:500;font-size:40px;line-height:1.1;margin-top:14px", c, P.texto); fade(b, 4 * F, U, 0.85); desfoca(b, 4 * F, U, 8); }
    },
    Vidro: function () {
      // glassmorphism (receita do Lincoln, montar/hyperframes.md): fundo branco 10%, desfoque do que está atrás,
      // borda clara, brilho interno e dois filetes de luz (topo e lateral esquerda). Medidas do CSS original x `escala`.
      var k = P.escala || 3, l = lugar();
      var w = P.largura || 240 * k, h = P.altura || null;
      var c = el("div", "box-sizing:border-box;position:relative;overflow:hidden;width:" + w + "px;" + (h ? "height:" + h + "px;" : "") +
        "padding:" + (16 * k) + "px " + (18 * k) + "px;border-radius:" + (20 * k) + "px;" +
        "background:rgba(255,255,255," + (P.vidro != null ? P.vidro : 0.1) + ");" +
        "backdrop-filter:blur(" + (12 * k) + "px);-webkit-backdrop-filter:blur(" + (12 * k) + "px);" +
        "border:" + Math.max(1, Math.round(k / 2)) + "px solid rgba(255,255,255,0.3);" +
        "box-shadow:0 " + (8 * k) + "px " + (32 * k) + "px rgba(0,0,0,0.1),inset 0 " + k + "px 0 rgba(255,255,255,0.5)," +
        "inset 0 -" + k + "px 0 rgba(255,255,255,0.1),inset 0 0 " + (20 * k) + "px " + (10 * k) + "px rgba(255,255,255," + (P.brilho != null ? P.brilho : 1) + ");" +
        "font-family:" + T.familia + ";color:" + (P.cor || "#fff"), l);
      el("div", "position:absolute;top:0;left:0;right:0;height:" + Math.max(1, Math.round(k / 2)) + "px;" +
        "background:linear-gradient(90deg,transparent,rgba(255,255,255,0.8),transparent)", c);
      el("div", "position:absolute;top:0;left:0;width:" + Math.max(1, Math.round(k / 2)) + "px;height:100%;" +
        "background:linear-gradient(180deg,rgba(255,255,255,0.8),transparent,rgba(255,255,255,0.3))", c);
      fade(c, 0, U); corrente(c, "y", [70, -5, 1.5, 0], 8, 0); corrente(c, "scale", POP_LEVE, 8, 0);
      if (P.titulo) { var a = el("div", "position:relative;font-weight:800;font-size:" + (P.tamanho || 64) + "px;line-height:1.05", c, P.titulo); fade(a, 3 * F, U); desfoca(a, 3 * F, U, 8); }
      if (P.texto) { var b = el("div", "position:relative;font-weight:500;font-size:" + Math.round((P.tamanho || 64) * 0.62) + "px;line-height:1.15;margin-top:14px", c, P.texto); fade(b, 5 * F, U, 0.9); desfoca(b, 5 * F, U, 8); }
    },
    Contador: function () {
      var l = lugar();
      var c = el("div", "line-height:1;white-space:nowrap;font-variant-numeric:tabular-nums;font-family:" + T.impacto + ";font-size:" + (P.tamanho || 220) + "px;color:" + (P.cor || T.destaque), l);
      fade(c, 0, 5 * F); desfoca(c, 0, 5 * F, 10); corrente(c, "scale", POP, 8, 0);
      var de = P.de || 0, ate = P.ate, pre = P.prefixo || "", suf = P.sufixo || "";
      var conta = P.contaEm != null ? q(P.contaEm) : Math.max(2 * U, DUR - 4 * U);
      var v = { n: de };
      var mostra = function () { c.textContent = pre + Math.round(v.n).toLocaleString("pt-BR") + suf; };
      mostra();
      tl.fromTo(v, { n: de }, { n: ate, duration: conta, ease: EASE, onUpdate: mostra, immediateRender: false }, U / 2);
    },
    Lista: function () {
      var l = lugar();
      var c = el("div", "font-family:" + T.familia + ";font-weight:700;font-size:52px;color:" + (P.cor || T.cor), l);
      (P.itens || []).forEach(function (it, k) {
        var t0 = ini(P.tempos, k, k * U);
        var linha = el("div", "display:flex;align-items:center;gap:22px;margin:10px 0", c);
        var bola = el("span", "width:40px;height:40px;border-radius:999px;flex:none;background:" + T.destaque, linha);
        el("span", "", linha, it);
        fade(linha, t0, U); desfoca(linha, t0, U, 8); corrente(linha, "x", [-40, 3, -1, 0], 8, t0);
        corrente(bola, "scale", POP, 4, t0);
      });
    },
    Fundo: function () {
      // cor sólida com um brilho (cor de destaque) que anda devagar e grão.
      // desfocar: N = em vez da cor sólida, a própria imagem de baixo desfocada e escurecida (tela de cards sem "slide").
      var vidro = P.desfocar ? "backdrop-filter:blur(" + (P.desfocar === true ? 28 : P.desfocar) + "px) saturate(1.1);-webkit-backdrop-filter:blur(" + (P.desfocar === true ? 28 : P.desfocar) + "px);" : "";
      var f = el("div", "position:absolute;inset:0;overflow:hidden;" + vidro + "background:" + (P.desfocar ? (P.tinta || "rgba(5,6,7,0.38)") : (P.cor || T.fundo || "#050607")));
      var b = el("div", "position:absolute;inset:0", f);
      var cor = P.brilho || (P.desfocar ? "transparent" : T.destaque);
      var rel = { t: 0 };
      var mostra = function () {
        var x = 70 - 40 * Math.min(1, rel.t / DUR), y = 30 + Math.sin(rel.t / F / 60) * 8;
        b.style.background = "radial-gradient(55% 40% at " + x + "% " + y + "%, " + cor + "55, transparent 70%)";
      };
      mostra();
      tl.fromTo(rel, { t: 0 }, { t: DUR, duration: DUR, ease: "none", onUpdate: mostra, immediateRender: false }, 0);
      grao(f, P.grao != null ? P.grao : 0.06);
      fade(f, 0, U);
      var s = Math.max(0, DUR - U);
      tl.to(f, { opacity: 0, duration: DUR - s, ease: SAIDA }, s);
    },
    Movimento: function () {
      // texto, imagem ou forma andando por poses, cada passo com a sua curva (EP_CURVAS)
      var BASE = { x: 540, y: T.faixaY || 960, escala: 1, rot: 0, opacidade: 1, blur: 0 }, CH = Object.keys(BASE);
      var de = Object.assign({}, BASE, P.de || {});
      var passos = P.passos || [{ ate: P.ate || {}, curva: P.curva, dur: P.tempo || 0.8 }];
      var atraso = P.atraso || 0;
      function pose(t) {
        var atual = Object.assign({}, de), t0 = atraso;
        for (var i = 0; i < passos.length; i++) {
          var p = passos[i];
          t0 += p.espera || 0;
          var d = Math.max(F, p.dur == null ? 0.8 : p.dur);
          var alvo = Object.assign({}, atual, p.ate || {});
          if (t < t0) return atual;
          if (t < t0 + d) {
            var k = EP_CURVAS.progresso(p.curva || "pico", (t - t0) / d), out = {};
            CH.forEach(function (c) { out[c] = atual[c] + (alvo[c] - atual[c]) * k; });
            out.opacidade = Math.max(0, Math.min(1, out.opacidade));
            out.escala = Math.max(0, out.escala);
            return out;
          }
          atual = alvo; t0 += d;
        }
        return atual;
      }
      var tam = P.tamanho || T.tamanho || 96, corpo;
      var caixa = el("div", "position:absolute;left:0;top:0");
      if (P.imagem) corpo = el("img", "display:block;width:" + (P.largura || 400) + "px", caixa), corpo.src = P.imagem;
      else if (P.forma) {
        var w = P.largura || (P.forma === "barra" ? 600 : tam * 2), h = P.forma === "barra" ? tam * 0.3 : P.forma === "pilula" ? tam : w;
        corpo = el("div", "width:" + w + "px;height:" + h + "px;border-radius:" + (P.forma === "barra" ? h / 2 : 9999) + "px;background:" + (P.fundo || T.destaque), caixa);
      } else {
        corpo = el("div", "white-space:nowrap;line-height:1.05;font-family:" + (P.impacto ? T.impacto : T.familia) + ";font-weight:" + (T.peso || 800) +
          ";font-size:" + tam + "px;color:" + (P.cor || T.cor || "#fff") +
          (P.fundo ? ";background:" + P.fundo + ";padding:" + tam * 0.18 + "px " + tam * 0.4 + "px;border-radius:" + tam * 0.3 + "px" : ""), caixa, P.texto);
      }
      var rel = { t: 0 };
      var mostra = function () {
        var t = rel.t, s = pose(t), blur = s.blur;
        if (P.rastro) { var a = pose(t - F); blur += Math.min(14, Math.hypot(s.x - a.x, s.y - a.y) * 0.12); }
        var pr = Math.max(0, Math.min(1, (t - (DUR - U)) / U));
        caixa.style.opacity = s.opacidade * (P.sai === false ? 1 : 1 - SAIDA(pr));
        caixa.style.filter = blur > 0.2 ? "blur(" + blur + "px)" : "none";
        caixa.style.transform = "translate(" + s.x + "px," + s.y + "px) translate(-50%,-50%) scale(" + s.escala + ") rotate(" + s.rot + "deg)";
      };
      mostra();
      tl.fromTo(rel, { t: 0 }, { t: DUR, duration: DUR, ease: "none", onUpdate: mostra, immediateRender: false }, 0);
    },
    Comparacao: function () {
      var l = lugar();
      var c = el("div", "display:flex;align-items:center;gap:28px;font-family:" + T.familia, l);
      var certo = P.certo || "direita";
      function lado(d, k, ok) {
        var b = el("div", "width:400px;padding:40px 32px;border-radius:32px;box-sizing:border-box;border:" + (ok ? "2px solid transparent" : borda) +
          ";background:" + (ok ? T.destaque : corFundo) + ";color:" + (ok ? sobreDest : corSobre), c);
        el("div", "font-weight:800;font-size:56px;line-height:1", b, d.titulo);
        if (d.texto) el("div", "font-weight:500;font-size:36px;line-height:1.1;margin-top:12px;opacity:0.85", b, d.texto);
        entra(b, k * U, k ? 60 : -60, 0);
      }
      lado(P.esquerda || {}, 0, certo === "esquerda");
      var m = el("div", "font-size:90px;font-family:" + T.impacto + ";color:" + T.destaque, c, P.meio || "×");
      corrente(m, "scale", POP, 4, U / 2);
      lado(P.direita || {}, 1, certo === "direita");
    },
    Ranking: function () {
      var l = lugar();
      var c = el("div", "width:900px;font-family:" + T.familia + ";color:" + T.cor, l);
      var n = (P.itens || []).length;
      (P.itens || []).forEach(function (it, k) {
        var t0 = ini(P.tempos, k, k * U);
        var linha = el("div", "display:flex;align-items:center;gap:28px;margin:14px 0", c);
        var num = el("span", "display:inline-block;width:120px;text-align:right;line-height:1;font-size:110px;font-family:" + T.impacto + ";color:" + T.destaque, linha, String(P.desc ? n - k : k + 1));
        el("span", "font-weight:700;font-size:54px;line-height:1.05", linha, it);
        entra(linha, t0, -50, 0); corrente(num, "scale", POP, 4, t0);
      });
    },
    Mito: function () {
      var l = lugar();
      var c = el("div", "text-align:center;max-width:1010px;font-family:" + T.familia, l);
      var t = P.riscaEm != null ? q(P.riscaEm) : 2 * U;
      var tam = Math.min(64, Math.round(1750 / Math.max(1, (P.mito || "").length)));
      var m = el("div", "position:relative;display:inline-block;font-weight:700;line-height:1.05;white-space:nowrap;font-size:" + tam + "px;color:" + T.cor, c, P.mito);
      entra(m, 0, 0, 40);
      tl.to(m, { opacity: 0.55, duration: U, ease: "none" }, t);
      var r = el("span", "position:absolute;left:-10px;top:52%;height:10px;border-radius:6px;width:0;background:" + T.destaque, m);
      tl.fromTo(r, { width: "0%" }, { width: "calc(100% + 20px)", duration: U, ease: EASE, immediateRender: true }, t);
      if (P.verdade) {
        var v = el("div", "font-weight:800;font-size:76px;line-height:1;margin-top:30px;color:" + T.destaque, c, P.verdade);
        entra(v, t + U, 0, 40); corrente(v, "scale", POP_LEVE, 8, t + U);
      }
    },
    Checklist: function () {
      var l = lugar();
      var c = el("div", "padding:40px 48px;border-radius:36px;font-family:" + T.familia + ";border:" + borda + ";background:" + corFundo + ";color:" + corSobre, l);
      fade(c, 0, U); corrente(c, "scale", POP_LEVE, 8, 0);
      var nao = P.nao || [];
      (P.itens || []).forEach(function (it, k) {
        var t0 = ini(P.tempos, k, (k + 1) * U), ruim = nao.indexOf(k) >= 0;
        var linha = el("div", "display:flex;align-items:center;gap:24px;margin:12px 0;font-weight:700;font-size:50px", c);
        var cx = el("span", "width:58px;height:58px;border-radius:16px;flex:none;display:flex;align-items:center;justify-content:center;font-size:40px;font-weight:800;background:rgba(255,255,255,0.12);color:" + sobreDest, linha);
        var marca = el("span", "display:inline-block", cx, ruim ? "✗" : "✓");
        el("span", "", linha, it);
        fade(linha, (k + 1) * 2 * F, U, ruim ? 0.6 : 1);
        tl.set(cx, { background: ruim ? "rgba(255,255,255,0.15)" : T.destaque }, t0);
        corrente(marca, "scale", POP, 4, t0);
      });
    },
    Medidor: function () {
      var l = lugar();
      var R = 220, C = Math.PI * R, W = 2 * R + 60;
      var c = el("div", "position:relative;text-align:center;width:" + W + "px;font-family:" + T.familia, l);
      fade(c, 0, U); corrente(c, "scale", POP_LEVE, 8, 0);
      var ns = "http://www.w3.org/2000/svg", svg = document.createElementNS(ns, "svg");
      svg.setAttribute("width", W); svg.setAttribute("height", R + 60); svg.setAttribute("viewBox", "-30 -30 " + W + " " + (R + 60));
      var d = "M0 " + R + " A" + R + " " + R + " 0 0 1 " + 2 * R + " " + R;
      [["rgba(255,255,255,0.15)", false], [T.destaque, true]].forEach(function (a) {
        var p = document.createElementNS(ns, "path");
        p.setAttribute("d", d); p.setAttribute("fill", "none"); p.setAttribute("stroke", a[0]); p.setAttribute("stroke-width", 44); p.setAttribute("stroke-linecap", "round");
        if (a[1]) { p.setAttribute("stroke-dasharray", "0 " + C); svg.arco = p; }
        svg.appendChild(p);
      });
      c.appendChild(svg);
      var num = P.mostrarNumero !== false ? el("div", "position:absolute;left:0;right:0;font-variant-numeric:tabular-nums;font-size:120px;top:" + R * 0.62 + "px;font-family:" + T.impacto + ";color:" + T.cor, c) : null;
      var v = { p: 0 }, suf = P.sufixo == null ? "%" : P.sufixo;
      var mostra = function () { svg.arco.setAttribute("stroke-dasharray", C * v.p + " " + C); if (num) num.textContent = Math.round(v.p * 100) + suf; };
      mostra();
      tl.fromTo(v, { p: 0 }, { p: (P.valor || 0) / 100, duration: 3 * U, ease: EASE, onUpdate: mostra, immediateRender: false }, U / 2);
      if (P.rotulo) { var r = el("div", "font-weight:700;font-size:46px;margin-top:8px;color:" + T.cor, c, P.rotulo); entra(r, 2 * U, 0, 40); }
    },
    Etapas: function () {
      var l = lugar();
      var itens = P.itens || [], alt = 130;
      var t = function (k) { return ini(P.tempos, k, k * 1.5 * U); };
      var c = el("div", "position:relative;width:860px;height:" + ((itens.length - 1) * alt + 60) + "px;font-family:" + T.familia + ";color:" + T.cor, l);
      var linha = el("div", "position:absolute;left:28px;top:30px;width:6px;height:0;border-radius:3px;background:" + T.destaque, c);
      tl.fromTo(linha, { height: 0 }, { height: (itens.length - 1) * alt, duration: t(itens.length - 1) + U, ease: EASE, immediateRender: true }, 0);
      itens.forEach(function (it, k) {
        var row = el("div", "position:absolute;left:0;top:" + k * alt + "px;display:flex;align-items:center;gap:30px", c);
        var bola = el("span", "width:62px;height:62px;border-radius:999px;flex:none;box-sizing:border-box;display:flex;align-items:center;justify-content:center;font-size:34px;font-family:" +
          T.impacto + ";color:" + sobreDest + ";border:4px solid " + T.destaque + ";background:" + corFundo, row, String(k + 1));
        var tx = el("span", "font-weight:700;font-size:50px;line-height:1.05", row, it);
        corrente(bola, "scale", POP, 4, t(k));
        tl.set(bola, { background: T.destaque }, t(k));
        entra(tx, t(k), -40, 0);
      });
    },
    Busca: function () {
      var l = lugar();
      var c = el("div", "width:900px;display:flex;align-items:center;gap:24px;padding:30px 40px;border-radius:999px;box-sizing:border-box;background:#fff;color:#111;font-weight:600;font-size:44px;box-shadow:0 18px 50px rgba(0,0,0,0.25);font-family:" + T.familia, l);
      fade(c, 0, U); corrente(c, "scale", POP_LEVE, 8, 0);
      c.insertAdjacentHTML("beforeend", '<svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="' + T.destaque + '" stroke-width="3" stroke-linecap="round"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg>');
      var s = el("span", "white-space:nowrap", c);
      var tx = el("span", "", s, ""), cur = el("span", "color:" + T.destaque, s, "|");
      var texto = P.texto || "", vel = P.vel || 1.5;
      // texto e cursor pelo onUpdate (o HyperFrames roda onUpdate a cada quadro buscado)
      var relogio = { t: 0 };
      var mostra = function () {
        var f = relogio.t;
        var n = Math.max(0, Math.min(texto.length, Math.floor((f / F - 8) / vel)));
        tx.textContent = texto.slice(0, n);
        cur.style.opacity = Math.floor(f / F / 15) % 2 === 0 || n < texto.length ? 1 : 0;
      };
      mostra();
      tl.fromTo(relogio, { t: 0 }, { t: DUR, duration: DUR, ease: "none", onUpdate: mostra, immediateRender: false }, 0);
    },
  };
  // peças sob medida do cliente: edicao/extras.js define EP_EXTRAS = { Nome: function (kit) {...} }
  if (typeof EP_EXTRAS !== "undefined") {
    var kit = { tl: tl, root: root, el: el, fade: fade, desfoca: desfoca, entra: entra, corrente: corrente, lugar: lugar, grao: grao,
      bezier: bezier, EASE: EASE, SOFT: SOFT, SAIDA: SAIDA, CHEGADA: CHEGADA, POP: POP, POP_LEVE: POP_LEVE, FORMA: FORMA,
      U: U, F: F, T: T, P: P, DUR: DUR, q: q, video: document.getElementById(PECA.id + "-molde") };
    Object.keys(EP_EXTRAS).forEach(function (n) { PECAS[n] = function () { EP_EXTRAS[n](kit); }; });
  }
  if (!PECAS[PECA.nome]) throw new Error("Peça desconhecida no roteiro: " + PECA.nome);
  Promise.all((CARREGAR || []).map(function (f) { return document.fonts.load(f).catch(function () {}); })).then(function () {
    PECAS[PECA.nome]();
    window.__timelines[PECA.id] = tl;
  });
})();
