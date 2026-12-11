// Câmera e camadas do vídeo inteiro (porta de Transicoes.tsx, Acabamento.tsx e Fechos.tsx do raea).
// Tudo é função do quadro: um tween de relógio na timeline main chama quadro(f) a cada quadro buscado.
// Transições: corte · flash · blur · obturador · zoom · camera · chicote (whip pan com borrão direcional) ·
// luz (light leak quente) · mergulho (zoom com bordas borradas e centro nítido). Tudo em CSS/SVG, sem WebGL.
// DADOS = {fps, total, largura, transicoes, deriva, grao, fecho}
(function () {
  var D = DADOS, FPS = D.fps, U = 8;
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
  var lin = function (x) { return x; };
  // interpolate com clamp (entradas crescentes, 2 ou 3 pontos)
  function interp(f, xs, ys, ease) {
    ease = ease || lin;
    if (f <= xs[0]) return ys[0];
    for (var i = 0; i < xs.length - 1; i++) {
      if (f <= xs[i + 1]) return ys[i] + (ys[i + 1] - ys[i]) * ease((f - xs[i]) / (xs[i + 1] - xs[i]));
    }
    return ys[ys.length - 1];
  }
  function corrente(f, vals, passo, ini) {
    if (f <= ini) return vals[0];
    var a = ini;
    for (var i = 0; i < vals.length - 1; i++) {
      var b = a + passo;
      if (f < b) return vals[i] + (vals[i + 1] - vals[i]) * (i === 0 ? EASE : SOFT)((f - a) / passo);
      a = b;
    }
    return vals[vals.length - 1];
  }
  var DIR = { esquerda: [-1, 0], direita: [1, 0], cima: [0, -1], baixo: [0, 1] };
  var $ = function (id) { return document.getElementById(id); };
  var camera = $("camera"), deriva = $("deriva"), flash = $("tr-flash"), desfoque = $("tr-blur"),
    obtA = $("tr-obt-a"), obtB = $("tr-obt-b"), grao = $("grao"),
    luzA = $("tr-luz-a"), luzB = $("tr-luz-b"), radial = $("tr-radial"), chic = $("ep-chicote-b");
  var trs = (D.transicoes || []).map(function (t) { return { f: Math.round(t.t * FPS), tipo: t.tipo, forca: t.forca == null ? 1 : t.forca, dir: DIR[t.direcao || "esquerda"] }; });

  function quadro(f) {
    // câmera das transições zoom/camera
    var escala = 1, x = 0, y = 0, blur = 0, fl = 0, bk = 0, ob = 0, dx = 0, dy = 0, lz = 0, lzp = 0, rb = 0, brilho = 1;
    trs.forEach(function (tr) {
      var t = tr.f, k = tr.forca;
      if (f < t - U * 1.5 || f > t + U * 3) return;
      if (tr.tipo === "zoom") {
        escala *= f < t ? interp(f, [t - U, t], [1, 1 + 0.25 * k], SAIDA) : interp(f, [t, t + U * 2], [1 + 0.12 * k, 1], CHEGADA);
        blur = Math.max(blur, interp(f, [t - 4, t, t + 4], [0, 8 * k, 0]));
      } else if (tr.tipo === "camera") {
        var d = f < t ? interp(f, [t - U, t], [0, 320 * k], SAIDA) : interp(f, [t, t + U * 2], [-260 * k, 0], CHEGADA);
        x += d * tr.dir[0]; y += d * tr.dir[1];
        escala *= 1 + (2 * Math.abs(d)) / D.largura + 0.02;
        blur = Math.max(blur, interp(f, [t - U / 2, t, t + U / 2], [0, 14 * k, 0]));
      } else if (tr.tipo === "chicote") {
        // whip pan: acelera para um lado, borrão só na direção do movimento; no corte vem do lado oposto e freia
        var c = f < t ? interp(f, [t - U * 0.75, t], [0, 1], SAIDA) : interp(f, [t, t + U * 1.5], [1, 0], CHEGADA);
        var lado = f < t ? 1 : -1, desl = 0.24 * D.largura * k * c * lado;
        x += desl * tr.dir[0]; y += desl * tr.dir[1];
        escala *= 1 + 0.5 * c * k + 0.02;
        var bb = 90 * k * Math.pow(c, 0.7);
        dx = Math.max(dx, bb * Math.abs(tr.dir[0])); dy = Math.max(dy, bb * Math.abs(tr.dir[1]));
      } else if (tr.tipo === "luz") {
        // light leak: luz quente estoura de um canto, um risco de flare atravessa, a imagem superexpõe e o corte some no pico
        var v = f < t ? interp(f, [t - U * 1.5, t], [0, 1], SOFT) : interp(f, [t, t + U * 3], [1, 0], SOFT);
        lz = Math.max(lz, v * k); lzp = (f - (t - U * 1.5)) / (U * 4.5);
        brilho = Math.max(brilho, 1 + 0.18 * v * k);
      } else if (tr.tipo === "mergulho") {
        // zoom que acelera para dentro com as bordas borradas (centro nítido) e assenta do outro lado
        escala *= f < t ? interp(f, [t - U, t], [1, 1 + 0.4 * k], SAIDA) : interp(f, [t, t + U * 2], [1 + 0.18 * k, 1], CHEGADA);
        rb = Math.max(rb, interp(f, [t - U, t, t + U * 1.5], [0, 26 * k, 0], EASE));
      } else if (tr.tipo === "flash") {
        fl = Math.max(fl, interp(f, [t - 2, t, t + U], [0, 0.7 * k, 0]));
      } else if (tr.tipo === "blur") {
        bk = Math.max(bk, interp(f, [t - U, t, t + U], [0, 18 * k, 0], EASE));
      } else if (tr.tipo === "obturador") {
        ob = Math.max(ob, f < t ? interp(f, [t - U, t], [0, 50], SAIDA) : interp(f, [t, t + U], [50, 0], CHEGADA));
      }
    });
    camera.style.transform = "translate(" + x + "px," + y + "px) scale(" + escala + ")";
    var filtros = [];
    if (chic && (dx > 0.3 || dy > 0.3)) { chic.setAttribute("stdDeviation", dx.toFixed(1) + " " + dy.toFixed(1)); filtros.push("url(#ep-chicote)"); }
    if (blur > 0.05) filtros.push("blur(" + blur + "px)");
    if (brilho > 1.001) filtros.push("brightness(" + brilho.toFixed(3) + ") saturate(" + (1 + (brilho - 1) * 0.6).toFixed(3) + ")");
    camera.style.filter = filtros.length ? filtros.join(" ") : "none";
    if (luzA) {
      luzA.style.opacity = lz.toFixed(3); luzB.style.opacity = (lz * 0.6).toFixed(3);  // o risco fica no terço de cima: flare sobre o rosto vira mancha
      var cx = 118 - 40 * Math.max(0, Math.min(1, lzp)), cy = -12 + 18 * Math.max(0, Math.min(1, lzp));
      luzA.style.background = "radial-gradient(80% 62% at " + cx + "% " + cy + "%, rgba(255,196,120,1) 0%, rgba(255,112,36,0.95) 26%, rgba(232,48,52,0.5) 54%, rgba(200,30,60,0) 82%)";
      luzB.style.transform = "translateX(" + (-30 + 60 * lzp) + "%) rotate(-14deg)";
    }
    if (radial) radial.style.backdropFilter = radial.style.webkitBackdropFilter = rb > 0.05 ? "blur(" + rb.toFixed(1) + "px)" : "none";
    if (D.deriva) {
      var p = f / Math.max(1, D.total * FPS);
      deriva.style.transform = "translate(" + Math.sin(f / 90) * 6 + "px," + Math.cos(f / 120) * 4 + "px) scale(" + (1.02 + 0.03 * p) + ")";
    }
    if (flash) flash.style.opacity = fl;
    if (desfoque) desfoque.style.backdropFilter = desfoque.style.webkitBackdropFilter = bk > 0.05 ? "blur(" + bk + "px)" : "none";
    if (obtA) { obtA.style.height = obtB.style.height = ob + "%"; }
    if (grao) { var s = Math.floor(f / 2) % 97; grao.style.backgroundPosition = ((s * 73) % 256) + "px " + ((s * 151) % 256) + "px"; }
    // fecho: logo (vídeo desfoca, logo aparece) · fade (escurece) · cartela (fundo + texto + logo)
    var fe = D.fecho;
    if (fe) {
      var lf = f - Math.round(fe.inicio * FPS), dur = Math.round(D.total * FPS) - Math.round(fe.inicio * FPS);
      var caixa = $("fecho");
      caixa.style.visibility = lf >= 0 ? "visible" : "hidden";
      if (lf >= 0) {
        var logo = $("fecho-logo");
        var mostraLogo = function (ini) {
          if (!logo) return;
          logo.style.opacity = interp(lf, [ini, ini + U], [0, 1], SOFT);
          logo.style.filter = "blur(" + interp(lf, [ini, ini + U], [12, 0]) + "px)";
          logo.style.transform = "scale(" + corrente(lf, [0.9, 1.03, 0.995, 1], U, ini) + ")";
        };
        if (fe.tipo === "fade") {
          $("fecho-fundo").style.opacity = interp(lf, [dur - U * 2, dur], [0, 1], EASE);
        } else if (fe.tipo === "logo") {
          var b = interp(lf, [0, U * 2], [0, 22], EASE);
          $("fecho-blur").style.backdropFilter = $("fecho-blur").style.webkitBackdropFilter = "blur(" + b + "px)";
          mostraLogo(U / 2);
        } else {
          $("fecho-fundo").style.opacity = interp(lf, [0, U], [0, 1], SOFT);
          var tx = $("fecho-texto");
          if (tx) {
            var ini = U;
            tx.style.opacity = interp(lf, [ini, ini + U], [0, 1], SOFT);
            tx.style.filter = "blur(" + interp(lf, [ini, ini + U], [12, 0]) + "px)";
            tx.style.transform = "scale(" + corrente(lf, [0.6, 1.05, 0.99, 1], U, U) + ")";
          }
          mostraLogo(U * 2);
        }
      }
    }
  }
  var rel = { f: 0 };
  quadro(0);
  tl.fromTo(rel, { f: 0 }, { f: D.total * FPS, duration: D.total, ease: "none", immediateRender: false, onUpdate: function () { quadro(Math.round(rel.f)); } }, 0);
})();
