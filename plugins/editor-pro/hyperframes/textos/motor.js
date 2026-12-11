// Texto cinético do Editor Pro no HyperFrames (porta do Texto.tsx do raea).
// Estilos: linha · karaoke · palavra · hierarquia · marca-texto · caixa · lateral
// Entradas: blur · pop · deslizar · onda · maquina · letras · mascara · corte · tracking
// Só a entrada "blur" desfoca: desfoque em toda entrada é a marca do texto genérico.
// Dados: TEXTOS (blocos com o tempo de cada palavra, em segundos) e TEMA, escritos pelo hf.py.
// Mede a largura das palavras depois que as fontes carregam e só então registra a timeline.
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
  var EASE = bezier(0.65, 0, 0.35, 1), SOFT = bezier(0.4, 0, 0.6, 1), SAIDA = bezier(0.55, 0, 1, 0.45);
  var POP_LEVE = [0.6, 1.05, 0.99, 1], FORMA = [0.02, 1.03, 0.985, 1];

  // luminância de uma cor #rrggbb: destaque escuro sobre vídeo some; ganha tarja da própria cor com texto claro
  function luz(hex) {
    var m = /^#?([0-9a-f]{6})$/i.exec(String(hex || "").trim());
    if (!m) return 1;
    var n = parseInt(m[1], 16), c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  var tl = gsap.timeline({ paused: true });
  var T = TEMA, ESPACO = 0.2;  // espaço entre palavras, fração do corpo da menor das duas

  // anda por uma corrente de valores: 1º passo na 65/65, os outros na SOFT (passos em quadros)
  function corrente(el, prop, vals, passos, t0, fmt) {
    var t = t0;
    var v = function (x) { var o = {}; o[prop] = fmt ? fmt(x) : x; return o; };
    tl.set(el, v(vals[0]), t0);
    for (var i = 0; i < vals.length - 1; i++) {
      var p = (Array.isArray(passos) ? passos[Math.min(i, passos.length - 1)] : passos) * F;
      var alvo = v(vals[i + 1]);
      alvo.duration = p; alvo.ease = i === 0 ? EASE : SOFT;
      tl.to(el, alvo, t);
      t += p;
    }
  }
  var blur = function (x) { return "blur(" + x + "px)"; };
  function de0(el, prop, a, b, dur, t0, ease, fmt) {
    var o1 = {}, o2 = {};
    o1[prop] = fmt ? fmt(a) : a; o2[prop] = fmt ? fmt(b) : b;
    o2.duration = dur; o2.ease = ease || "none"; o2.immediateRender = false;
    tl.fromTo(el, o1, o2, t0);
  }

  function animar(entrada, w, letras, t0, lado) {
    if (entrada === "pop") {
      de0(w, "opacity", 0, 1, 3 * F, t0, SOFT);
      corrente(w, "scale", POP_LEVE, 8, t0);
    } else if (entrada === "deslizar") {
      de0(w, "opacity", 0, 1, 5 * F, t0, SOFT);
      corrente(w, "x", [260 * lado, -6 * lado, 2 * lado, 0], [24, 8, 8], t0);
    } else if (entrada === "mascara") {
      // sobe de dentro de uma janela invisível (a linha corta o que está abaixo)
      tl.set(w, { opacity: 1 }, t0);
      de0(w, "clipPath", 100, 0, 6 * F, t0, "expo.out", function (x) { return "inset(" + x + "% -20% -10% -20%)"; });
      corrente(w, "y", [60, -4, 0], [6, 6], t0);
    } else if (entrada === "corte") {
      // aparece seco no quadro da palavra, com um assentar mínimo
      tl.set(w, { opacity: 1 }, t0);
      corrente(w, "scale", [1.06, 1], 3, t0);
    } else if (entrada === "tracking") {
      de0(w, "opacity", 0, 1, 5 * F, t0, SOFT);
      de0(w, "letterSpacing", 0.35, -0.02, 14 * F, t0, "expo.out", function (x) { return x + "em"; });
    } else if (entrada === "onda" || entrada === "maquina" || entrada === "letras") {
      tl.set(w, { opacity: 1 }, t0);
      letras.forEach(function (l, i) {
        if (entrada === "onda") {
          var s = t0 + i * F;
          de0(l, "opacity", 0, 1, 4 * F, s, SOFT);
          corrente(l, "y", [34, -6, 2, 0], [8, 4, 4], s);
        } else if (entrada === "maquina") {
          var m = t0 + i * 1.3 * F;
          de0(l, "opacity", 0, 1, 1 * F, m);
        } else {
          var e = t0 + i * 2 * F;
          de0(l, "opacity", 0, 1, U / 2, e, SOFT);
          corrente(l, "y", [-40, 4, -1, 0], 8, e);
        }
      });
    } else {
      de0(w, "opacity", 0, 1, U, t0, SOFT);
      de0(w, "filter", 12, 0, U, t0, "none", blur);
      corrente(w, "y", [22, -3, 1, 0], 8, t0);
    }
  }

  function fonteDe(b, p, base) {
    var caixaAlta = b.caixaAlta ? "uppercase" : "none";
    function serifa(tam) { return { fontFamily: T.serifa, fontStyle: "italic", fontWeight: 400, fontSize: Math.round(tam * 1.12), letterSpacing: "-0.01em", textTransform: "none" }; }
    if (b.estilo === "hierarquia") {
      if (p.destaque && b.destaqueFonte === "serifa") return serifa(base * 1.55);
      return p.destaque
        ? { fontFamily: T.impacto, fontWeight: T.pesoImpacto || 400, fontSize: Math.round(base * 1.55), letterSpacing: "0.005em", textTransform: "uppercase" }
        : { fontFamily: T.familia, fontWeight: 700, fontSize: Math.round(base * 0.74), letterSpacing: "-0.01em", textTransform: caixaAlta };
    }
    var tam = b.estilo === "palavra" ? Math.round(base * 1.45) : base;
    if (p.destaque && b.destaqueFonte === "serifa") return serifa(tam);
    if (p.destaque && b.destaqueFonte === "impacto")
      return { fontFamily: T.impacto, fontWeight: T.pesoImpacto || 400, fontSize: Math.round(tam * 1.08), letterSpacing: "0.01em", textTransform: "uppercase" };
    var imp = b.tipo === "impacto", leg = b.tipo === "legenda";
    return { fontFamily: imp ? T.impacto : T.familia, fontWeight: imp ? 400 : leg ? 700 : T.peso, fontSize: tam,
      letterSpacing: imp ? "0.01em" : "-0.02em", textTransform: caixaAlta };
  }
  function aplicar(el, css) { for (var k in css) el.style[k] = typeof css[k] === "number" && k === "fontSize" ? css[k] + "px" : css[k]; }

  var palco = document.getElementById("txt-palco");
  var medidor = document.getElementById("txt-medidor");

  function montar() {
    TEXTOS.forEach(function (b, bi) {
      var leg = b.tipo === "legenda", imp = b.tipo === "impacto";
      var base = b.tamanho || (leg ? T.tamanhoLegenda : imp ? Math.round(T.tamanho * 1.35) : T.tamanho);
      var acentoAlto = /[ÁÀÂÃÉÊÍÓÔÕÚ]/.test(b.caixaAlta || b.estilo === "hierarquia" ? b.texto.toUpperCase() : b.texto);
      var lh = leg ? 1.05 : acentoAlto ? 1.12 : 0.98;
      var ps = b.palavras, fontes = ps.map(function (p) { return fonteDe(b, p, base); });
      // medir
      var larg = ps.map(function (p, k) {
        var s = document.createElement("span");
        s.style.display = "inline-block"; s.style.whiteSpace = "pre";
        aplicar(s, fontes[k]); s.textContent = p.p; medidor.appendChild(s);
        var w = s.getBoundingClientRect().width; medidor.removeChild(s); return w;
      });
      var nl = 0; ps.forEach(function (p) { nl = Math.max(nl, p.linha + 1); });
      var porLinha = []; for (var li = 0; li < nl; li++) porLinha.push([]);
      ps.forEach(function (p, k) { porLinha[p.linha].push(k); });
      var altLinha = porLinha.map(function (ks) { return Math.max.apply(null, ks.map(function (k) { return fontes[k].fontSize; })) * lh; });
      var altura = b.estilo === "palavra" ? Math.max.apply(null, altLinha) : altLinha.reduce(function (s, x) { return s + x; }, 0);
      var top = b.centro ? (T.altura - altura) / 2 : Math.min(Math.max(b.y != null ? b.y : T.faixaY, T.topo), T.altura - T.baseSegura - altura);
      var lateral = b.estilo === "lateral", alinha = lateral ? (b.lado === "direita" ? 1 : 0) : 0.5;
      var justify = alinha === 0 ? "flex-start" : alinha === 1 ? "flex-end" : "center";
      var fixa = b.estilo === "karaoke" || b.estilo === "caixa";
      var caixa = b.estilo === "caixa";

      var bloco = document.createElement("div");
      bloco.id = "txt" + bi; bloco.className = "txt-bloco";
      bloco.style.top = top + "px";
      bloco.style.left = (lateral && alinha === 1 ? T.largura * 0.3 : T.margemX) + "px";
      bloco.style.right = (lateral && alinha === 0 ? T.largura * 0.3 : T.margemX) + "px";
      bloco.style.justifyContent = justify;
      bloco.style.color = b.cor || T.cor;
      bloco.style.transformOrigin = alinha === 0 ? "left center" : alinha === 1 ? "right center" : "center";
      var sombra = document.createElement("div");
      sombra.style.position = "relative";
      var corpo = document.createElement("div");
      corpo.style.position = "relative";
      if (caixa) { corpo.style.padding = base * 0.28 + "px " + base * 0.4 + "px"; corpo.style.color = T.corSobreFundo || T.cor; }
      if (b.estilo === "palavra") { corpo.style.width = "100%"; corpo.style.height = altura + "px"; sombra.style.width = "100%"; }
      var fundo = null;
      if (caixa) {
        fundo = document.createElement("div");
        fundo.style.cssText = "position:absolute;inset:0;border-radius:" + base * 0.3 + "px;background:" + (T.fundo || "#111");
        corpo.appendChild(fundo);
      }
      var miolo = document.createElement("div"); miolo.style.position = "relative";
      corpo.appendChild(miolo); sombra.appendChild(corpo); bloco.appendChild(sombra); palco.appendChild(bloco);

      tl.set(bloco, { visibility: "visible" }, b.de);
      tl.set(bloco, { visibility: "hidden" }, b.fim);
      if (fundo) {
        de0(fundo, "opacity", 0, 1, U / 2, b.de, SOFT);
        corrente(fundo, "scaleX", FORMA, 8, b.de);
      }
      var linhas = porLinha.map(function (ks, li) {
        var L = document.createElement("div");
        L.style.cssText = "display:flex;align-items:baseline;justify-content:" + justify + ";height:" + altLinha[li] + "px";
        if (b.estilo === "palavra") { L.style.position = "absolute"; L.style.left = "0"; L.style.right = "0"; L.style.top = "0"; }
        miolo.appendChild(L);
        ks.forEach(function (k, pi) {
          var viz = pi > 0 ? Math.min(fontes[k].fontSize, fontes[ks[pi - 1]].fontSize) : fontes[k].fontSize;
          var p = ps[k], gap = viz * (leg ? 0.18 : ESPACO), w = larg[k] + (pi > 0 ? gap : 0);
          var wrap = document.createElement("div");
          wrap.style.cssText = "flex:none;box-sizing:border-box;padding-left:" + (pi > 0 ? gap : 0) + "px;width:" + (fixa ? w : 0) + "px";
          var sp = document.createElement("span");
          sp.style.cssText = "position:relative;display:inline-block;white-space:pre;padding:0.22em 0.1em 0.08em;margin:-0.22em -0.1em -0.08em;line-height:" + lh;
          aplicar(sp, fontes[k]);
          var tarja = p.destaque && !caixa && b.estilo !== "marca-texto" && luz(T.destaque) < 0.18 && luz(b.cor || T.cor) > 0.5;
          if (p.destaque) sp.style.color = tarja ? (T.corSobreDestaque || "#fff") : T.destaque;
          if (tarja) {
            var bg = document.createElement("span");
            bg.style.cssText = "position:absolute;left:-0.04em;right:-0.04em;top:16%;bottom:6%;border-radius:0.1em;background:" + T.destaque;
            sp.appendChild(bg);
            if (b.estilo !== "karaoke") { tl.set(bg, { scaleX: 0, transformOrigin: "left center" }, b.de); corrente(bg, "scaleX", FORMA, 6, p.ini); }
          }
          var barra = null;
          if (b.estilo === "marca-texto" && p.destaque) {
            barra = document.createElement("span");
            barra.style.cssText = "position:absolute;left:-0.12em;right:-0.12em;top:14%;bottom:4%;border-radius:0.12em;transform-origin:left center;transform:scaleX(0);background:" + T.destaque;
            sp.appendChild(barra);
          }
          var tx = document.createElement("span"); tx.style.position = "relative";
          var letras = [];
          var porLetra = !fixa && b.estilo !== "karaoke" && (b.entrada === "onda" || b.entrada === "maquina" || b.entrada === "letras");
          if (porLetra) {
            Array.from(p.p).forEach(function (c) { var l = document.createElement("span"); l.style.display = "inline-block"; l.textContent = c; tx.appendChild(l); letras.push(l); });
          } else tx.textContent = p.p;
          sp.appendChild(tx); wrap.appendChild(sp); L.appendChild(wrap);

          var t0 = p.ini;
          if (!fixa) {
            if (b.entrada === "deslizar") tl.set(wrap, { width: w }, t0);
            else de0(wrap, "width", 0, w, U, t0, SOFT);
          }
          if (b.estilo === "karaoke") {
            tl.set(sp, { opacity: 0.32 }, b.de);
            de0(sp, "opacity", 0.32, 1, U / 2, t0, SOFT);
            corrente(sp, "scale", [1, 1.05, 0.99, 1], 4, t0);
            if (p.destaque && !tarja) { tl.set(sp, { color: T.cor }, b.de); tl.set(sp, { color: T.destaque }, t0 + U / 4); }
            if (tarja) { tl.set(bg, { opacity: 0 }, b.de); tl.set(bg, { opacity: 1 }, t0); }
          } else {
            tl.set(sp, { opacity: 0 }, b.de);
            animar(b.entrada, sp, letras, t0, li % 2 === 0 ? 1 : -1);
          }
          if (barra) {
            tl.set(barra, { scaleX: 0 }, b.de);
            corrente(barra, "scaleX", FORMA, 8, t0 + U / 2);
            tl.set(sp, { color: T.sobreDestaque }, t0 + U);
          }
        });
        return L;
      });
      // estilo palavra: um bloco por vez; o anterior sai rápido quando o próximo entra
      if (b.estilo === "palavra") {
        linhas.forEach(function (L, li) {
          var ini = ps[porLinha[li][0]].ini;
          var prox = li + 1 < linhas.length ? ps[porLinha[li + 1][0]].ini : null;
          // opacidade (não visibility): um filho "visible" furaria o bloco escondido
          tl.set(L, { opacity: 0 }, b.de);
          tl.set(L, { opacity: 1, scale: 1 }, ini);
          if (prox !== null) {
            tl.fromTo(L, { opacity: 1, scale: 1 }, { opacity: 0, scale: 0.94, duration: U / 3, ease: SAIDA, immediateRender: false }, Math.max(ini, prox - U / 3));
            tl.set(L, { opacity: 0 }, prox);
          }
        });
      }
      var fimEntrada = Math.max.apply(null, ps.map(function (p) { return p.ini; })) + 2 * U;
      // sombra dupla (justa + difusa): texto claro sobre roupa clara ou fundo movimentado continua legível. Legenda: sempre.
      if ((T.sombra || leg) && !caixa) {
        var somb = function (a) { return "drop-shadow(0 2px 3px rgba(0,0,0," + a + ")) drop-shadow(0 6px 20px rgba(0,0,0," + (a * 0.75).toFixed(3) + "))"; };
        tl.set(sombra, { filter: somb(0.7) }, b.de);
      }
      // saída do bloco: rápida, acelerando
      var s0 = Math.max(b.de, b.fim - (leg ? U / 2 : U));  // legenda sai rápido: a próxima frase já vem
      de0(bloco, "opacity", 1, 0, b.fim - s0, s0, SAIDA);
      de0(bloco, "y", 0, -12, b.fim - s0, s0, SAIDA);
    });
    window.__timelines[CENA] = tl;
  }
  // carrega cada fonte usada antes de medir (fonte só baixa quando é usada)
  Promise.all((CARREGAR || []).map(function (f) { return document.fonts.load(f).catch(function () {}); }))
    .then(function () { return document.fonts.ready; })
    .then(montar);
})();
